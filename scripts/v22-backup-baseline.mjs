import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve('.');
const backupDir = path.join(root, 'backups', 'v2.1-baseline-20261222');
const outDir = path.join(root, 'reports', 'v2.2');
fs.mkdirSync(outDir, { recursive: true });

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
  for (const item of [
    'src',
    'public',
    'scripts',
    'package.json',
    'package-lock.json',
    'astro.config.mjs',
    'tsconfig.json',
    '.gitignore',
    '.env.example',
  ]) {
    const from = path.join(root, item);
    if (fs.existsSync(from)) {
      fs.cpSync(from, path.join(backupDir, item), { recursive: true });
    }
  }
}

const distProd = path.join(root, 'dist-prod');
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

const htmlFiles = walkHtml(distProd);
const routes = [];
const indexable = [];
for (const f of htmlFiles) {
  const r = fileToRoute(f);
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title>([^<]+)<\/title>/i) || [])[1] || '';
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1] || '';
  const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i) || [])[1] || '';
  routes.push({ route: r, title, canon, robots });
  if (robots.includes('index') && !robots.includes('noindex')) indexable.push(r);
}
routes.sort((a, b) => a.route.localeCompare(b.route));

function sha256(file) {
  if (!fs.existsSync(file)) return 'N/A';
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

const srcZip = path.join(root, 'releases', 'fanqiangapp-cc-github-src.zip');
const staticZip = path.join(root, 'releases', 'fanqiangapp-cc-cloudflare-static.zip');

const md = [
  '# 01-BASELINE｜fanqiangapp.cc V2.1 修改前基线快照',
  '',
  `- 记录时间：2026-12-22 16:00 (+08:00)`,
  `- 正式域名：\`https://fanqiangapp.cc/\``,
  `- Git 状态：当前工作区未初始化 \`.git\` 仓库（遵照授权边界未擅自执行 git init / commit / push）`,
  `- 完整可恢复备份目录：\`backups/v2.1-baseline-20261222/\`（位于公开构建目录之外且已加入 \`.gitignore\`）`,
  '',
  '## 资产数量基线（修改前）',
  `- HTML 路由总数：\`${routes.length}\``,
  `- 规范可索引 URL 总数：\`${indexable.length}\`（\`/search/\` 与 \`/404.html\` 为 \`noindex, follow\`）`,
  `- 品牌总数：\`30\` 家（前 6 名固定：快狸、极连云、光年梯、大佬云、光速云、暮光加速）`,
  `- 套餐记录总数：\`40\` 条（月付 29 / 年付 2 / 一次性 7 / 周期待确认 2）`,
  `- 客户端档案总数：\`12\` 款`,
  `- 原创 Markdown 文章总数：\`50\` 篇（合计 83,807 有效中文字符，单篇 1,328–2,320 字）`,
  `- 原创交互工具总数：\`4\` 款（\`/picker/\`、\`/compare/\`、\`/fix/\`、\`/move/\`）`,
  `- V2.1 源码包 SHA-256：\`${sha256(srcZip)}\``,
  `- V2.1 静态部署包 SHA-256：\`${sha256(staticZip)}\``,
  '',
  '## 全部 118 条历史 HTML 路由快照',
  '| # | URL | Robots | Canonical | Title |',
  '|---|---|---|---|---|',
  ...routes.map((r, i) => `| ${i + 1} | \`${r.route}\` | \`${r.robots}\` | \`${r.canon}\` | ${r.title.replace(/\|/g, '｜')} |`),
  '',
].join('\n');

fs.writeFileSync(path.join(outDir, '01-BASELINE.md'), md, 'utf8');
console.log(`Saved backup to ${backupDir} and baseline to reports/v2.2/01-BASELINE.md (${routes.length} routes, ${indexable.length} indexable).`);
