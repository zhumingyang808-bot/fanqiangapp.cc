import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.argv[2] || 'dist-prod');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToRoute(file) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

const htmlFiles = walkHtml(distDir);
const validRoutes = new Set(htmlFiles.map(fileToRoute));
const inboundCount = new Map([...validRoutes].map((r) => [r, 0]));
const indexableRoutes = new Set();

let totalInternalLinks = 0;
const brokenLinks = [];
const emptyOrFakeLinks = [];
const localhostLeaks = [];

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  const html = fs.readFileSync(file, 'utf8');
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  if (robotsMatch && robotsMatch[1].includes('index') && !robotsMatch[1].includes('noindex')) {
    indexableRoutes.add(route);
  }

  const htmlNoScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const anchorRegex = /<a\b[^>]*\bhref="([^"]*)"/gi;
  let m;
  while ((m = anchorRegex.exec(htmlNoScripts)) !== null) {
    const rawHref = m[1].trim();
    if (!rawHref || rawHref === '#' || rawHref.toLowerCase().startsWith('javascript:')) {
      emptyOrFakeLinks.push(`${route} -> "${rawHref}"`);
      continue;
    }
    if (rawHref.includes('localhost') || rawHref.includes('127.0.0.1')) {
      localhostLeaks.push(`${route} -> ${rawHref}`);
      continue;
    }
    if (rawHref.startsWith('#') || rawHref.startsWith('http://') || rawHref.startsWith('https://') || rawHref.startsWith('mailto:')) {
      continue;
    }
    totalInternalLinks++;
    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (cleanPath === '/rss.xml' || cleanPath === '/sitemap-index.xml' || cleanPath === '/robots.txt') {
      const staticFile = path.join(distDir, cleanPath.slice(1));
      if (!fs.existsSync(staticFile)) brokenLinks.push(`${route} -> ${rawHref}`);
      continue;
    }
    const normalized = cleanPath.endsWith('/') || cleanPath.includes('.') ? cleanPath : `${cleanPath}/`;
    if (!validRoutes.has(normalized)) {
      brokenLinks.push(`${route} -> ${rawHref}`);
    } else {
      inboundCount.set(normalized, (inboundCount.get(normalized) || 0) + 1);
    }
  }
}

const orphanPages = [...indexableRoutes].filter((r) => r !== '/' && (inboundCount.get(r) || 0) === 0);

// Sitemap bidirectional diff
const sitemapRoutes = new Set();
const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
const sitemapErrors = [];
if (!fs.existsSync(sitemapIndexPath)) {
  sitemapErrors.push('Missing sitemap-index.xml');
} else {
  const idxXml = fs.readFileSync(sitemapIndexPath, 'utf8');
  const childMatches = [...idxXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  for (const childUrl of childMatches) {
    const childFile = path.join(distDir, new URL(childUrl).pathname.replace(/^\//, ''));
    if (!fs.existsSync(childFile)) {
      sitemapErrors.push(`Missing child sitemap: ${childUrl}`);
      continue;
    }
    const xml = fs.readFileSync(childFile, 'utf8');
    for (const loc of [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])) {
      sitemapRoutes.add(new URL(loc).pathname);
    }
  }
}

const inIndexableNotSitemap = [...indexableRoutes].filter((r) => !sitemapRoutes.has(r));
const inSitemapNotIndexable = [...sitemapRoutes].filter((r) => !indexableRoutes.has(r));

const report = {
  scannedPages: htmlFiles.length,
  indexablePages: indexableRoutes.size,
  sitemapUrls: sitemapRoutes.size,
  totalInternalLinks,
  brokenLinksCount: brokenLinks.length,
  emptyOrFakeLinksCount: emptyOrFakeLinks.length,
  localhostLeaksCount: localhostLeaks.length,
  orphanPagesCount: orphanPages.length,
  inIndexableNotSitemap,
  inSitemapNotIndexable,
  sitemapErrors,
  brokenLinks: brokenLinks.slice(0, 30),
  emptyOrFakeLinks: emptyOrFakeLinks.slice(0, 20),
  orphanPages: orphanPages.slice(0, 20),
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/links-audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

if (
  brokenLinks.length > 0 ||
  emptyOrFakeLinks.length > 0 ||
  localhostLeaks.length > 0 ||
  orphanPages.length > 0 ||
  inIndexableNotSitemap.length > 0 ||
  inSitemapNotIndexable.length > 0 ||
  sitemapErrors.length > 0
) {
  process.exit(1);
}
