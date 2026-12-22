import fs from 'node:fs';
import path from 'node:path';

/**
 * IndexNow 增量提交干跑脚本（默认 DRY RUN，不向公网发起请求）
 */
const INDEXNOW_KEY = 'f7b274c8599300da645fae7aa2b53b3b';
const HOST = 'fanqiangapp.cc';
const distDir = path.resolve('dist-prod');
const stateFile = path.resolve('reports/indexnow-state.json');
const sitemapFile = path.join(distDir, 'sitemap-0.xml');

if (!fs.existsSync(sitemapFile)) {
  console.error('Missing dist-prod/sitemap-0.xml. Run npm run build:prod first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapFile, 'utf8');
const currentUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();

let prevUrls = [];
if (fs.existsSync(stateFile)) {
  try {
    prevUrls = JSON.parse(fs.readFileSync(stateFile, 'utf8')).urls || [];
  } catch {}
}

const prevSet = new Set(prevUrls);
const currSet = new Set(currentUrls);
const added = currentUrls.filter((u) => !prevSet.has(u));
const removed = prevUrls.filter((u) => !currSet.has(u));

const dryRunReport = {
  mode: 'DRY_RUN (no external network requests sent)',
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
  endpoint: 'https://api.indexnow.org/indexnow',
  totalSitemapUrls: currentUrls.length,
  incrementalAdded: added.length,
  incrementalRemoved: removed.length,
  samplePayload: {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
    urlList: added.slice(0, 10),
  },
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/indexnow-dry-run.json'), JSON.stringify(dryRunReport, null, 2));
console.log(JSON.stringify(dryRunReport, null, 2));
