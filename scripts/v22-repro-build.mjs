import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const root = path.resolve('.');
const outDir = path.join(root, 'reports', 'v2.2');
const srcZip = path.join(root, 'releases', 'fanqiangapp-cc-github-src.zip');
const staticZip = path.join(root, 'releases', 'fanqiangapp-cc-cloudflare-static.zip');
const tmpSrc = path.join(os.tmpdir(), `fanqiangapp-repro-src-${Date.now()}`);
const tmpStatic = path.join(os.tmpdir(), `fanqiangapp-repro-static-${Date.now()}`);

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

fs.mkdirSync(tmpSrc, { recursive: true });
fs.mkdirSync(tmpStatic, { recursive: true });

let reproPassed = false;
let reproLog = '';
let staticChecks = {};

try {
  // 1. Extract & inspect Cloudflare static zip
  execSync(`powershell -NoProfile -Command "Expand-Archive -Path '${staticZip}' -DestinationPath '${tmpStatic}' -Force"`, { stdio: 'pipe' });
  const indexHtml = fs.readFileSync(path.join(tmpStatic, 'index.html'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(tmpStatic, 'robots.txt'), 'utf8');
  staticChecks = {
    rootIndexHtml: fs.existsSync(path.join(tmpStatic, 'index.html')),
    root404Html: fs.existsSync(path.join(tmpStatic, '404.html')),
    rootRobotsTxt: fs.existsSync(path.join(tmpStatic, 'robots.txt')),
    rootSitemapIndex: fs.existsSync(path.join(tmpStatic, 'sitemap-index.xml')),
    rootSitemap0: fs.existsSync(path.join(tmpStatic, 'sitemap-0.xml')),
    rootRssXml: fs.existsSync(path.join(tmpStatic, 'rss.xml')),
    rootPagefind: fs.existsSync(path.join(tmpStatic, 'pagefind', 'pagefind-ui.js')),
    rootHeaders: fs.existsSync(path.join(tmpStatic, '_headers')),
    indexHasIndexFollow: indexHtml.includes('content="index, follow"'),
    robotsHasSitemap: robotsTxt.includes('https://fanqiangapp.cc/sitemap-index.xml'),
    noLocalhostInIndex: !indexHtml.includes('localhost') && !indexHtml.includes('127.0.0.1'),
    noInternalFolders: !fs.existsSync(path.join(tmpStatic, 'reports')) && !fs.existsSync(path.join(tmpStatic, 'docs')) && !fs.existsSync(path.join(tmpStatic, 'backups')),
  };

  // 2. Extract GitHub source zip to clean temp dir and run npm ci + check + build:prod + audit
  execSync(`powershell -NoProfile -Command "Expand-Archive -Path '${srcZip}' -DestinationPath '${tmpSrc}' -Force"`, { stdio: 'pipe' });
  const run = (cmd) => execSync(cmd, { cwd: tmpSrc, encoding: 'utf8', stdio: 'pipe' });
  run('npm ci');
  run('npm run check');
  run('npm run build:prod');
  const auditOut = run('npm run audit');
  run('npm run audit:affiliate');
  run('npm run audit:links');
  reproPassed = true;
  reproLog = [
    'npm ci: EXIT 0',
    'npm run check: EXIT 0',
    'npm run build:prod: EXIT 0',
    'npm run audit: EXIT 0',
    'npm run audit:affiliate: EXIT 0',
    'npm run audit:links: EXIT 0',
    '',
    '### 独立构建审计摘录',
    '```json',
    auditOut.trim().slice(-400),
    '```',
  ].join('\n');
} catch (err) {
  reproLog = `FAILED: ${err.message}`;
} finally {
  fs.rmSync(tmpSrc, { recursive: true, force: true });
  fs.rmSync(tmpStatic, { recursive: true, force: true });
}

const srcSha = sha256(srcZip);
const staticSha = sha256(staticZip);
const srcSizeKB = (fs.statSync(srcZip).size / 1024).toFixed(1);
const staticSizeKB = (fs.statSync(staticZip).size / 1024).toFixed(1);

const md = [
  '# 14-BUILD-REPRODUCTION｜独立临时目录解压构建复现与部署包校验',
  '',
  `- 复现结果：**${reproPassed ? '通过（独立临时目录完全可重现构建）' : '失败'}**`,
  `- GitHub 源码包：\`releases/fanqiangapp-cc-github-src.zip\`（${srcSizeKB} KB）`,
  `  - SHA-256：\`${srcSha}\``,
  `- Cloudflare 静态部署包：\`releases/fanqiangapp-cc-cloudflare-static.zip\`（${staticSizeKB} KB）`,
  `  - SHA-256：\`${staticSha}\``,
  '',
  '## Cloudflare 静态部署包根目录逐项核验',
  ...Object.entries(staticChecks).map(([k, v]) => `- \`${k}\`: **${v ? 'PASS' : 'FAIL'}**`),
  '',
  '## 独立临时目录复现命令记录',
  reproLog,
  '',
].join('\n');

fs.writeFileSync(path.join(outDir, '14-BUILD-REPRODUCTION.md'), md, 'utf8');
console.log(JSON.stringify({ reproPassed, staticChecks, srcSha, staticSha }, null, 2));
if (!reproPassed || Object.values(staticChecks).some((v) => !v)) process.exit(1);
