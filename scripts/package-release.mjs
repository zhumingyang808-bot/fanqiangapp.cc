import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = path.resolve('.');
const releasesDir = path.resolve('releases');
const prodDir = path.resolve('dist-prod');

if (!fs.existsSync(prodDir)) {
  console.error('dist-prod/ not found. Run npm run build:prod first.');
  process.exit(1);
}

fs.mkdirSync(releasesDir, { recursive: true });

// 1. Clean GitHub source staging (excludes node_modules, dist, dist-prod, .astro, reports, releases, docs)
const srcStage = path.join(releasesDir, '_stage_src');
if (fs.existsSync(srcStage)) fs.rmSync(srcStage, { recursive: true, force: true });
fs.mkdirSync(srcStage, { recursive: true });

const includeItems = [
  'src',
  'public',
  'scripts',
  'package.json',
  'package-lock.json',
  'astro.config.mjs',
  'tsconfig.json',
  '.gitignore',
  '.env.example',
];

for (const item of includeItems) {
  const from = path.join(root, item);
  const to = path.join(srcStage, item);
  if (fs.existsSync(from)) {
    fs.cpSync(from, to, { recursive: true });
  }
}

const srcZip = path.join(releasesDir, 'fanqiangapp-cc-github-src.zip');
const staticZip = path.join(releasesDir, 'fanqiangapp-cc-cloudflare-static.zip');
if (fs.existsSync(srcZip)) fs.rmSync(srcZip);
if (fs.existsSync(staticZip)) fs.rmSync(staticZip);

execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${srcStage}\\*' -DestinationPath '${srcZip}' -Force"`, { stdio: 'inherit' });
execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${prodDir}\\*' -DestinationPath '${staticZip}' -Force"`, { stdio: 'inherit' });

fs.rmSync(srcStage, { recursive: true, force: true });

const srcSize = (fs.statSync(srcZip).size / 1024).toFixed(1);
const staticSize = (fs.statSync(staticZip).size / 1024).toFixed(1);
console.log(`Created ${srcZip} (${srcSize} KB)`);
console.log(`Created ${staticZip} (${staticSize} KB)`);
