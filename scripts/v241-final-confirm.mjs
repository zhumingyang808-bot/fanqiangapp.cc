import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve('.');
const prodDir = path.join(root, 'dist-prod');
const outDir = path.join(root, 'reports', 'v2.4.1');
fs.mkdirSync(outDir, { recursive: true });

function walkHtml(dir) {
  const out = [];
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

// 1. Actual 3-way URL set diff: HTML vs Sitemap vs Pagefind fragments
const indexableSet = new Set();
const noindexSet = new Set();
for (const f of walkHtml(prodDir)) {
  const r = fileToRoute(prodDir, f);
  const html = fs.readFileSync(f, 'utf8');
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
  if (robots.includes('noindex')) noindexSet.add(r);
  else if (robots.includes('index')) indexableSet.add(r);
}

const sitemapXml = fs.readFileSync(path.join(prodDir, 'sitemap-0.xml'), 'utf8');
const sitemapSet = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));

// Extract real URLs from dist-prod/pagefind/fragment/*.pf_fragment (Pagefind uses gzip with "pagefind_dcd" magic prefix)
const fragDir = path.join(prodDir, 'pagefind', 'fragment');
const pagefindSet = new Set();
const fragFiles = fs.readdirSync(fragDir).filter((x) => x.endsWith('.pf_fragment'));
for (const f of fragFiles) {
  const buf = fs.readFileSync(path.join(fragDir, f));
  let str = '';
  const tries = [
    () => zlib.gunzipSync(buf),
    () => zlib.inflateSync(buf),
    () => zlib.inflateRawSync(buf),
    () => zlib.gunzipSync(buf.subarray(12)),
    () => zlib.inflateSync(buf.subarray(12)),
    () => zlib.inflateRawSync(buf.subarray(12)),
  ];
  for (const fn of tries) {
    try {
      const out = fn().toString('utf8');
      if (out.includes('"url"')) {
        str = out;
        break;
      }
    } catch {}
  }
  if (!str) {
    // Also check raw utf8 for uncompressed fragment
    const raw = buf.toString('utf8');
    if (raw.includes('"url"')) str = raw;
  }
  if (str) {
    const start = str.indexOf('{');
    if (start >= 0) {
      try {
        const obj = JSON.parse(str.slice(start));
        if (obj.url) pagefindSet.add(obj.url);
      } catch {
        const um = str.match(/"url"\s*:\s*"([^"]+)"/);
        if (um) pagefindSet.add(um[1]);
      }
    }
  }
}

const threeWayDiff = {
  counts: {
    indexableHtml: indexableSet.size,
    noindexHtml: noindexSet.size,
    noindexRoutes: [...noindexSet].sort(),
    sitemapXml: sitemapSet.size,
    pagefindFragmentFiles: fragFiles.length,
    pagefindExtractedUrls: pagefindSet.size,
  },
  inIndexableNotSitemap: [...indexableSet].filter((u) => !sitemapSet.has(u)),
  inSitemapNotIndexable: [...sitemapSet].filter((u) => !indexableSet.has(u)),
  inIndexableNotPagefind: pagefindSet.size > 0 ? [...indexableSet].filter((u) => !pagefindSet.has(u)) : ['UNABLE_TO_DECOMPRESS'],
  inPagefindNotIndexable: pagefindSet.size > 0 ? [...pagefindSet].filter((u) => !indexableSet.has(u)) : [],
};

// 2. Explain exact 397/435 brand pairs >= 30%
const brandsSrc = fs.readFileSync(path.join(root, 'src/data/brands.ts'), 'utf8');
const plansSrc = fs.readFileSync(path.join(root, 'src/data/plans.ts'), 'utf8');
const brandList = [...brandsSrc.matchAll(/rank:\s*(\d+),\s*id:\s*'([^']+)',\s*name:\s*'([^']+)'/g)].map((m) => ({
  rank: Number(m[1]),
  id: m[2],
  name: m[3],
}));
const planCount = new Map();
for (const m of plansSrc.matchAll(/brandId:\s*'([^']+)'/g)) {
  planCount.set(m[1], (planCount.get(m[1]) || 0) + 1);
}

const simData = JSON.parse(fs.readFileSync(path.join(outDir, 'similarity-8385.json'), 'utf8'));
// Re-measure full 435 pairs breakdown by category
function extractMainCore(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let body = m ? m[1] : html;
  return body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<aside\b[^>]*class="disclosure-bar"[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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

const brandPages = brandList.map((b) => {
  const html = fs.readFileSync(path.join(prodDir, 'brands', b.id, 'index.html'), 'utf8');
  return { ...b, plans: planCount.get(b.id) || 0, ng: ngrams(extractMainCore(html), 10) };
});

const breakdown = {
  totalPairs: 0,
  above30Total: 0,
  singleVsSingle_above30: 0,
  singleVsTwoPlan_above30: 0,
  twoPlanVsTwoPlan_above30: 0,
  kuailiVsAny_above30: 0,
  below30Total: 0,
};
for (let i = 0; i < brandPages.length; i++) {
  for (let j = i + 1; j < brandPages.length; j++) {
    const a = brandPages[i];
    const b = brandPages[j];
    const sim = jaccard(a.ng, b.ng);
    breakdown.totalPairs++;
    if (sim >= 0.3) {
      breakdown.above30Total++;
      if (a.id === 'kuaili' || b.id === 'kuaili') breakdown.kuailiVsAny_above30++;
      else if (a.plans === 1 && b.plans === 1) breakdown.singleVsSingle_above30++;
      else if (a.plans === 2 && b.plans === 2) breakdown.twoPlanVsTwoPlan_above30++;
      else breakdown.singleVsTwoPlan_above30++;
    } else {
      breakdown.below30Total++;
    }
  }
}

console.log(JSON.stringify({ threeWayDiff, brandPairBreakdown: breakdown, brandPlansSummary: { total: brandPages.length, singlePlan: brandPages.filter((x) => x.plans === 1).length, twoPlan: brandPages.filter((x) => x.plans === 2).length, kuailiPlans: brandPages.find((x) => x.id === 'kuaili')?.plans } }, null, 2));
fs.writeFileSync(path.join(outDir, 'final-confirm.json'), JSON.stringify({ threeWayDiff, brandPairBreakdown: breakdown }, null, 2));
