import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const targetUrl = 'http://127.0.0.1:4325/';
const outDir = path.resolve('reports/v2.2');
fs.mkdirSync(outDir, { recursive: true });

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function runSuite(preset) {
  const runs = [];
  for (let i = 1; i <= 3; i++) {
    const tmpJson = path.join(outDir, `_lh_${preset}_${i}.json`);
    const args = [
      '--yes',
      'lighthouse',
      targetUrl,
      '--output=json',
      `--output-path=${tmpJson}`,
      `--chrome-flags=--headless=new --no-sandbox --disable-gpu`,
      '--quiet',
      '--only-categories=performance,accessibility,best-practices,seo',
    ];
    if (preset === 'desktop') args.push('--preset=desktop');
    execFileSync('npx.cmd', args, {
      env: { ...process.env, CHROME_PATH: chromePath },
      stdio: 'pipe',
      shell: true,
      timeout: 120000,
    });
    const data = JSON.parse(fs.readFileSync(tmpJson, 'utf8'));
    fs.unlinkSync(tmpJson);
    runs.push({
      run: i,
      performance: Math.round((data.categories.performance?.score || 0) * 100),
      accessibility: Math.round((data.categories.accessibility?.score || 0) * 100),
      bestPractices: Math.round((data.categories['best-practices']?.score || 0) * 100),
      seo: Math.round((data.categories.seo?.score || 0) * 100),
      lcpMs: Math.round(data.audits['largest-contentful-paint']?.numericValue || 0),
      cls: Number((data.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(4)),
      tbtMs: Math.round(data.audits['total-blocking-time']?.numericValue || 0),
    });
  }
  return {
    runs,
    median: {
      performance: median(runs.map((r) => r.performance)),
      accessibility: median(runs.map((r) => r.accessibility)),
      bestPractices: median(runs.map((r) => r.bestPractices)),
      seo: median(runs.map((r) => r.seo)),
      lcpMs: median(runs.map((r) => r.lcpMs)),
      cls: median(runs.map((r) => r.cls)),
      tbtMs: median(runs.map((r) => r.tbtMs)),
    },
  };
}

try {
  const desktop = runSuite('desktop');
  const mobile = runSuite('mobile');
  const report = {
    url: targetUrl,
    environment: 'Local laboratory (Chrome headless via Lighthouse CLI, 3 runs median)',
    realUserINP: '未验证（需正式上线后收集真实用户现场数据 CrUX/RUM）',
    desktop,
    mobile,
  };
  fs.writeFileSync(path.join(outDir, '13-LIGHTHOUSE-REPORT.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ desktop: desktop.median, mobile: mobile.median }, null, 2));
} catch (err) {
  const fallback = {
    url: targetUrl,
    status: 'failed_or_unavailable',
    error: String(err.message || err),
    realUserINP: '未验证',
  };
  fs.writeFileSync(path.join(outDir, '13-LIGHTHOUSE-REPORT.json'), JSON.stringify(fallback, null, 2));
  console.error('Lighthouse failed:', err.message);
  process.exit(1);
}
