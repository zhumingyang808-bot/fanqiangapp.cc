import fs from 'node:fs';
import path from 'node:path';

/**
 * Bing / IndexNow 正式提交脚本（支持上线后手动或 GitHub Actions 自动执行）
 */
const INDEXNOW_KEY = 'f7b274c8599300da645fae7aa2b53b3b';
const HOST = 'fanqiangapp.cc';
const KEY_URL = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap-0.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function fetchUrls() {
  const localSitemap = path.resolve('dist-prod/sitemap-0.xml');
  if (fs.existsSync(localSitemap)) {
    const xml = fs.readFileSync(localSitemap, 'utf8');
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  }
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const keyRes = await fetch(KEY_URL);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (!keyRes.ok || keyBody !== INDEXNOW_KEY) {
    console.log(`[IndexNow] Key file not live yet at ${KEY_URL} (HTTP ${keyRes.status}). Skipping submit until Cloudflare Pages finishes deploying.`);
    return;
  }

  const urlList = await fetchUrls();
  if (!urlList.length) {
    console.log('[IndexNow] No URLs found in sitemap.');
    return;
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_URL,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`[IndexNow] Submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
  if (!res.ok && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[IndexNow] Error:', err.message);
  process.exit(1);
});
