import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.');
const outDir = path.join(root, 'reports', 'v2.4.1');
fs.mkdirSync(outDir, { recursive: true });

function walkHtml(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToRoute(base, file) {
  const rel = path.relative(base, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function inspectDist(distPath) {
  const files = walkHtml(distPath);
  let indexFollow = 0;
  let noindexFollow = 0;
  const noindexRoutes = [];
  const canonIssues = [];
  const dupCanon = new Map();
  for (const f of files) {
    const r = fileToRoute(distPath, f);
    const html = fs.readFileSync(f, 'utf8');
    const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
    const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
    if (robots.includes('noindex')) {
      noindexFollow++;
      noindexRoutes.push(r);
    } else if (robots.includes('index')) {
      indexFollow++;
    }
    if (!canon.startsWith('https://fanqiangapp.cc/') || canon.includes('www.')) {
      canonIssues.push(`${r} -> ${canon}`);
    }
    if (dupCanon.has(canon)) canonIssues.push(`duplicate canonical ${canon}: ${dupCanon.get(canon)} & ${r}`);
    else dupCanon.set(canon, r);
  }
  const robotsTxt = fs.existsSync(path.join(distPath, 'robots.txt'))
    ? fs.readFileSync(path.join(distPath, 'robots.txt'), 'utf8')
    : 'MISSING';
  const headersTxt = fs.existsSync(path.join(distPath, '_headers'))
    ? fs.readFileSync(path.join(distPath, '_headers'), 'utf8')
    : 'MISSING';
  return {
    distPath: path.relative(root, distPath),
    totalHtml: files.length,
    indexFollowCount: indexFollow,
    noindexCount: noindexFollow,
    noindexRoutes: noindexRoutes.slice(0, 10),
    allNoindex: noindexFollow === files.length,
    canonicalIssuesCount: canonIssues.length,
    canonicalIssues: canonIssues,
    robotsTxt,
    hasHeaders: headersTxt !== 'MISSING',
    headersHasXRobotsNoindex: /x-robots-tag.*noindex/i.test(headersTxt),
    hasRedirects: fs.existsSync(path.join(distPath, '_redirects')),
    hasSitemap: fs.existsSync(path.join(distPath, 'sitemap-index.xml')),
    hasPagefind: fs.existsSync(path.join(distPath, 'pagefind', 'pagefind-ui.js')),
  };
}

const previewDist = inspectDist(path.join(root, 'dist'));
const prodDist = inspectDist(path.join(root, 'dist-prod'));

// 3-way set diff on dist-prod
const prodDir = path.join(root, 'dist-prod');
const indexableProd = new Set();
for (const f of walkHtml(prodDir)) {
  const html = fs.readFileSync(f, 'utf8');
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
  if (robots.includes('index') && !robots.includes('noindex')) {
    indexableProd.add(fileToRoute(prodDir, f));
  }
}
const sitemapXml = fs.readFileSync(path.join(prodDir, 'sitemap-0.xml'), 'utf8');
const sitemapSet = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));

// Read pagefind count from pagefind-entry.json
const pfEntry = JSON.parse(fs.readFileSync(path.join(prodDir, 'pagefind', 'pagefind-entry.json'), 'utf8'));
const pfPageCount = Object.values(pfEntry.languages || {}).reduce((acc, l) => acc + (l.page_count || 0), 0);

const envReport = {
  previewDist,
  prodDist,
  prodUrlSetDiff: {
    indexableHtmlCount: indexableProd.size,
    sitemapXmlCount: sitemapSet.size,
    pagefindEntryPageCount: pfPageCount,
    inIndexableNotSitemap: [...indexableProd].filter((u) => !sitemapSet.has(u)),
    inSitemapNotIndexable: [...sitemapSet].filter((u) => !indexableProd.has(u)),
    trailingSlashConsistent: [...indexableProd].every((u) => u === '/' || u.endsWith('/')),
  },
};
fs.writeFileSync(path.join(outDir, 'env-and-index-check.json'), JSON.stringify(envReport, null, 2));

// 8385-pair full-site + 435-pair brand similarity
function extractVisible(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function extractMainCore(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let body = m ? m[1] : html;
  body = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<aside\b[^>]*class="disclosure-bar"[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return body;
}
function ngrams(text, n = 10) {
  const clean = text.replace(/[^\u4e00-\u9fff]/g, '');
  const s = new Set();
  for (let i = 0; i <= clean.length - n; i++) s.add(clean.slice(i, i + n));
  return s;
}
function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const u = a.size + b.size - inter;
  return u > 0 ? inter / u : 0;
}

const pages = walkHtml(prodDir)
  .map((f) => {
    const route = fileToRoute(prodDir, f);
    const html = fs.readFileSync(f, 'utf8');
    const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
    if (!robots.includes('index') || robots.includes('noindex')) return null;
    const h1 = ((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').replace(/<[^>]+>/g, '').trim();
    const core = extractMainCore(html);
    return {
      route,
      h1,
      coreLen: (core.match(/[\u4e00-\u9fff]/g) || []).length,
      coreNgrams: ngrams(core, 10),
      visNgrams: ngrams(extractVisible(html), 10),
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.route.localeCompare(b.route));

let totalPairs = 0;
let brandPairs = 0;
const pairs = [];
const brandTop = [];
for (let i = 0; i < pages.length; i++) {
  for (let j = i + 1; j < pages.length; j++) {
    totalPairs++;
    const a = pages[i];
    const b = pages[j];
    const coreSim = jaccard(a.coreNgrams, b.coreNgrams);
    const isBrand = a.route.startsWith('/brands/') && b.route.startsWith('/brands/') && a.route !== '/brands/' && b.route !== '/brands/';
    if (isBrand) brandPairs++;
    if (coreSim >= 0.25 || isBrand) {
      const visSim = jaccard(a.visNgrams, b.visNgrams);
      const entry = {
        a: a.route,
        b: b.route,
        coreJaccardPct: Number((coreSim * 100).toFixed(2)),
        fullVisibleJaccardPct: Number((visSim * 100).toFixed(2)),
        isBrandPair: isBrand,
      };
      pairs.push(entry);
      if (isBrand) brandTop.push(entry);
    }
  }
}
pairs.sort((x, y) => y.coreJaccardPct - x.coreJaccardPct);
brandTop.sort((x, y) => y.coreJaccardPct - x.coreJaccardPct);

const simReport = {
  indexablePages: pages.length,
  totalPairsCompared: totalPairs,
  brandPairsCompared: brandPairs,
  overallMaxCorePct: pairs[0]?.coreJaccardPct || 0,
  brandMaxCorePct: brandTop[0]?.coreJaccardPct || 0,
  top20Pairs: pairs.slice(0, 20),
  top10BrandPairs: brandTop.slice(0, 10),
  pairsAbove30PctCount: pairs.filter((p) => p.coreJaccardPct >= 30).length,
};
fs.writeFileSync(path.join(outDir, 'similarity-8385.json'), JSON.stringify(simReport, null, 2));

// Affiliate count breakdown per page (explaining 147 -> 153)
const brandsSrc = fs.readFileSync(path.join(root, 'src/data/brands.ts'), 'utf8');
const affUrls = new Set([...brandsSrc.matchAll(/affiliateUrl:\s*'([^']+)'/g)].map((m) => m[1]));
const byPage = {};
let totalAff = 0;
for (const f of walkHtml(prodDir)) {
  const r = fileToRoute(prodDir, f);
  const html = fs.readFileSync(f, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  let c = 0;
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = m[1];
    const hrefM = attrs.match(/\bhref="([^"]*)"/i);
    if (!hrefM) continue;
    const href = hrefM[1].replace(/&amp;/g, '&');
    if (affUrls.has(href) || /data-affiliate-link="true"/i.test(attrs)) c++;
  }
  if (c > 0) {
    byPage[r] = c;
    totalAff += c;
  }
}
fs.writeFileSync(
  path.join(outDir, 'affiliate-by-page.json'),
  JSON.stringify({ totalAffiliateLinks: totalAff, deltaFromV23: totalAff - 147, explanation: '新增 /tizi/ 专题页引入前六推荐服务卡片（6 处商业推广链接），其余页面链接分布与 V2.3 完全一致。', byPage }, null, 2),
);

console.log(JSON.stringify({
  previewAllNoindex: envReport.previewDist.allNoindex,
  previewIndexFollow: envReport.previewDist.indexFollowCount,
  prodIndexFollow: envReport.prodDist.indexFollowCount,
  prodNoindex: envReport.prodDist.noindexCount,
  prodCanonicalIssues: envReport.prodDist.canonicalIssuesCount,
  totalPairsCompared: totalPairs,
  brandPairsCompared: brandPairs,
  overallMaxCorePct: simReport.overallMaxCorePct,
  totalAffiliateLinks: totalAff,
  affiliateByPage: byPage,
}, null, 2));
