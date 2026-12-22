import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve('.');
const distProd = path.join(root, 'dist-prod');
const outDir = path.join(root, 'reports', 'v2.4');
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

function fileToRoute(file) {
  const rel = path.relative(distProd, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function sha256(file) {
  if (!fs.existsSync(file)) return 'N/A';
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

const htmlFiles = walkHtml(distProd);
const routes = [];
const indexable = [];
for (const f of htmlFiles) {
  const r = fileToRoute(f);
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title>([^<]+)<\/title>/i) || [])[1] || '';
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
  const h1 = ((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').replace(/<[^>]+>/g, '').trim();
  const mainM = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = (mainM ? mainM[1] : html).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');
  const cnChars = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  routes.push({ route: r, title, h1, canon, robots, cnChars });
  if (robots.includes('index') && !robots.includes('noindex')) indexable.push(r);
}
routes.sort((a, b) => a.route.localeCompare(b.route));

const srcZip = path.join(root, 'releases', 'fanqiangapp-cc-github-src.zip');
const staticZip = path.join(root, 'releases', 'fanqiangapp-cc-cloudflare-static.zip');

const md = [
  '# V2.4 修改前 SEO 资产基线（基于 V2.3）',
  '',
  `- 记录时间：2026-12-22 17:58 (+08:00)`,
  `- 正式域名：\`https://fanqiangapp.cc/\``,
  `- 备份目录：\`backups/v2.3-baseline-20261222/\``,
  `- HTML 页面总数：\`${routes.length}\``,
  `- 规范可索引 URL：\`${indexable.length}\`（\`/search/\` 与 \`/404.html\` 为 \`noindex, follow\`）`,
  `- 品牌：\`30\` 家｜套餐：\`40\` 条｜通用客户端：\`12\` 款｜专用客户端专题：\`8\` 页｜交互工具：\`4\` 款`,
  `- V2.3 源码包 SHA-256：\`${sha256(srcZip)}\``,
  `- V2.3 静态部署包 SHA-256：\`${sha256(staticZip)}\``,
  '',
  '| # | URL | 有效中文字符 | Robots | Title | H1 |',
  '|---|---|---|---|---|---|',
  ...routes.map((r, i) => `| ${i + 1} | \`${r.route}\` | ${r.cnChars} | \`${r.robots}\` | ${r.title.replace(/\|/g, '｜')} | ${r.h1} |`),
  '',
].join('\n');

fs.writeFileSync(path.join(outDir, '01-V23-BASELINE.md'), md, 'utf8');
console.log(`Saved V2.3 baseline: ${routes.length} HTML, ${indexable.length} indexable.`);
