import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.argv[2] || 'dist-prod');
const brandsSrc = fs.readFileSync(path.resolve('src/data/brands.ts'), 'utf8');

const expectedUrls = new Set();
const urlRegex = /affiliateUrl:\s*'([^']+)'/g;
let m;
while ((m = urlRegex.exec(brandsSrc)) !== null) {
  expectedUrls.add(m[1]);
}

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = walkHtml(distDir);
let totalAffiliate = 0;
let missingBlank = 0;
let missingSponsored = 0;
let missingNofollow = 0;
let missingNoopener = 0;
let missingNoreferrer = 0;
let internalNofollow = 0;
let nonCommercialSponsored = 0;
const foundAffiliateUrls = new Set();
const failures = [];

const anchorRegex = /<a\b([^>]*)>/gi;

for (const file of files) {
  const relFile = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  let am;
  while ((am = anchorRegex.exec(html)) !== null) {
    const attrs = am[1];
    const hrefMatch = attrs.match(/\bhref="([^"]*)"/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1].replace(/&amp;/g, '&');
    const relMatch = attrs.match(/\brel="([^"]*)"/i);
    const relTokens = (relMatch ? relMatch[1] : '').toLowerCase().split(/\s+/).filter(Boolean);
    const targetMatch = attrs.match(/\btarget="([^"]*)"/i);
    const target = targetMatch ? targetMatch[1] : '';
    const isAffAttr = /data-affiliate-link="true"/i.test(attrs);
    const isAffUrl = expectedUrls.has(href);

    if (isAffAttr || isAffUrl) {
      totalAffiliate++;
      foundAffiliateUrls.add(href);
      if (!isAffUrl) {
        failures.push(`${relFile}: affiliate URL mismatch -> ${href}`);
      }
      if (target !== '_blank') {
        missingBlank++;
        failures.push(`${relFile}: missing target="_blank" -> ${href}`);
      }
      if (!relTokens.includes('sponsored')) {
        missingSponsored++;
        failures.push(`${relFile}: missing sponsored -> ${href}`);
      }
      if (!relTokens.includes('nofollow')) {
        missingNofollow++;
        failures.push(`${relFile}: missing nofollow -> ${href}`);
      }
      if (!relTokens.includes('noopener')) {
        missingNoopener++;
        failures.push(`${relFile}: missing noopener -> ${href}`);
      }
      if (!relTokens.includes('noreferrer')) {
        missingNoreferrer++;
        failures.push(`${relFile}: missing noreferrer -> ${href}`);
      }
    } else if (href.startsWith('/') || href.startsWith('#') || href.startsWith('https://fanqiangapp.cc')) {
      if (relTokens.includes('nofollow') || relTokens.includes('sponsored')) {
        internalNofollow++;
        failures.push(`${relFile}: internal link has nofollow/sponsored -> ${href}`);
      }
    } else if (href.startsWith('http://') || href.startsWith('https://')) {
      if (relTokens.includes('sponsored')) {
        nonCommercialSponsored++;
        failures.push(`${relFile}: non-commercial external link has sponsored -> ${href}`);
      }
    }
  }
}

const report = {
  scannedDir: distDir,
  scannedPages: files.length,
  expectedUniqueBrands: expectedUrls.size,
  activeUniqueAffiliateUrlsInHtml: foundAffiliateUrls.size,
  totalAffiliateLinks: totalAffiliate,
  missingBlank,
  missingSponsored,
  missingNofollow,
  missingNoopener,
  missingNoreferrer,
  internalNofollow,
  nonCommercialSponsored,
  failures,
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/affiliate-audit.json'), JSON.stringify(report, null, 2));

console.log(JSON.stringify(report, null, 2));
if (failures.length > 0) {
  process.exit(1);
}
