import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const prodDir = path.resolve('dist-prod');
if (fs.existsSync(prodDir)) {
  fs.rmSync(prodDir, { recursive: true, force: true });
}

console.log('[build:prod] Building production candidate into dist-prod with PUBLIC_INDEXABLE=true ...');
execSync('npx astro build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    PUBLIC_INDEXABLE: 'true',
    ASTRO_OUT_DIR: './dist-prod',
  },
});

console.log('[build:prod] Generating Pagefind index inside dist-prod/pagefind ...');
execSync('npx pagefind --site dist-prod --output-subdir pagefind', {
  stdio: 'inherit',
});

console.log('[build:prod] Production candidate build complete: dist-prod/');
