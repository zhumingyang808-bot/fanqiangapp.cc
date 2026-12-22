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

const BANNED_PHRASES = [
  '未核实',
  '未测试',
  '商业指定顺序',
  '非实测排名',
  '本站尚未独立实测',
  '尚未实测',
  '规则待核实',
  'Answer-First',
  'SEO优化',
  'SEO关键词',
  '字数达标',
  '万字级生产任务',
  '小狸12元',
  '12元/月100gb',
  '15元/月100gb',
  '森狸30GB',
  'xk808',
  'sujie888',
  'jly888',
  'JLY888',
  'gnt80',
  'GNT80',
  '绝对安全',
  '绝对隐私',
  '100%匿名',
  '永不泄露',
  '零日志',
  '零数据收集',
  '军用级加密',
  '完全无法追踪',
  '比所有第三方客户端更安全',
  '永久稳定',
  '不支持订阅',
];

const files = walkHtml(distDir);
const titles = new Map();
const descriptions = new Map();
const issues = [];
let jsonLdChecked = 0;

for (const file of files) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleM = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleM) issues.push(`${rel}: missing <title>`);
  else {
    const t = titleM[1].trim();
    if (titles.has(t)) issues.push(`${rel}: duplicate title "${t}" (also in ${titles.get(t)})`);
    else titles.set(t, rel);
  }

  const descM = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descM) issues.push(`${rel}: missing meta description`);
  else {
    const d = descM[1].trim();
    if (descriptions.has(d)) issues.push(`${rel}: duplicate description (also in ${descriptions.get(d)})`);
    else descriptions.set(d, rel);
  }

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) issues.push(`${rel}: expected 1 H1, found ${h1Matches.length}`);

  const canonM = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonM || !canonM[1].startsWith('https://fanqiangapp.cc/')) {
    issues.push(`${rel}: invalid canonical -> ${canonM ? canonM[1] : 'missing'}`);
  }

  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const lm of ldMatches) {
    try {
      JSON.parse(lm[1]);
      jsonLdChecked++;
    } catch (e) {
      issues.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  const mainM = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const bodyText = (mainM ? mainM[1] : html).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  for (const banned of BANNED_PHRASES) {
    if (bodyText.includes(banned)) {
      issues.push(`${rel}: contains banned/paused phrase "${banned}"`);
    }
  }
}

const robotsPath = path.join(distDir, 'robots.txt');
const rssPath = path.join(distDir, 'rss.xml');
const pagefindDir = path.join(distDir, 'pagefind');

if (!fs.existsSync(robotsPath)) issues.push('Missing robots.txt');
if (!fs.existsSync(rssPath)) issues.push('Missing rss.xml');
if (!fs.existsSync(pagefindDir)) issues.push('Missing pagefind/ index directory');

const report = {
  scannedDir: distDir,
  htmlPages: files.length,
  uniqueTitles: titles.size,
  uniqueDescriptions: descriptions.size,
  jsonLdBlocksValid: jsonLdChecked,
  robotsExists: fs.existsSync(robotsPath),
  rssExists: fs.existsSync(rssPath),
  pagefindExists: fs.existsSync(pagefindDir),
  issuesCount: issues.length,
  issues,
};

fs.mkdirSync(path.resolve('reports'), { recursive: true });
fs.writeFileSync(path.resolve('reports/site-audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

if (issues.length > 0) {
  process.exit(1);
}
