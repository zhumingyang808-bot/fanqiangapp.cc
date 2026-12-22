import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const targetUrl = 'http://127.0.0.1:4325/';
const outDir = path.resolve('reports/v2.4.1');
fs.mkdirSync(outDir, { recursive: true });

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function runSuite(preset, count = 5) {
  const runs = [];
  let lastLongTasks = [];
  let lastMainThread = [];
  let lastBootup = [];
  for (let i = 1; i <= count; i++) {
    const tmpJson = path.join(outDir, `_lh241_${preset}_${i}.json`);
    const args = [
      '--yes',
      'lighthouse',
      targetUrl,
      '--output=json',
      `--output-path=${tmpJson}`,
      '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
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
    if (i === count) {
      lastLongTasks = (data.audits['long-tasks']?.details?.items || []).map((t) => ({
        url: t.url,
        startTimeMs: Math.round(t.startTime || 0),
        durationMs: Math.round(t.duration || 0),
      }));
      lastMainThread = (data.audits['mainthread-work-breakdown']?.details?.items || [])
        .slice(0, 8)
        .map((x) => ({ group: x.groupLabel, durationMs: Math.round(x.duration || 0) }));
      lastBootup = (data.audits['bootup-time']?.details?.items || [])
        .slice(0, 6)
        .map((x) => ({ url: x.url, totalMs: Math.round(x.total || 0), scriptingMs: Math.round(x.scripting || 0) }));
    }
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
    sampleDiagnostics: {
      longTasks: lastLongTasks,
      mainThreadBreakdown: lastMainThread,
      bootupTime: lastBootup,
    },
  };
}

const desktop = runSuite('desktop', 5);
const mobile = runSuite('mobile', 5);
const report = {
  url: targetUrl,
  condition: 'Serial uncontested runs (no parallel browser QA), Chrome headless via Lighthouse CLI, 5 runs per preset',
  realUserINP: '未验证（实验室 TBT 不等同于真实用户现场 INP）',
  desktop,
  mobile,
};
fs.writeFileSync(path.join(outDir, 'lighthouse-5x-serial.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ desktopMedian: desktop.median, mobileMedian: mobile.median, mobileLongTasks: mobile.sampleDiagnostics.longTasks, mobileMainThread: mobile.sampleDiagnostics.mainThreadBreakdown }, null, 2));
