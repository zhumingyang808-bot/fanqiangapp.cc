import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('public');
const logoSvg = fs.readFileSync(path.join(publicDir, 'logo.svg'));

const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F8FAFF"/>
      <stop offset="55%" stop-color="#DCEBFF"/>
      <stop offset="100%" stop-color="#EEF5FF"/>
    </linearGradient>
    <linearGradient id="ogCard" x1="80" y1="80" x2="1120" y2="550" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="ogAccent" x1="120" y1="120" x2="260" y2="260" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1545FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  <circle cx="1040" cy="120" r="190" fill="#1545FF" fill-opacity="0.12"/>
  <circle cx="160" cy="540" r="160" fill="#59DCC2" fill-opacity="0.22"/>
  <rect x="72" y="72" width="1056" height="486" rx="36" fill="url(#ogCard)" stroke="#FFFFFF" stroke-width="3"/>
  <rect x="128" y="132" width="84" height="84" rx="22" fill="url(#ogAccent)"/>
  <rect x="142" y="150" width="42" height="32" rx="8" fill="#FFFFFF" fill-opacity="0.92"/>
  <rect x="172" y="164" width="26" height="34" rx="7" fill="#DCEBFF" stroke="#FFFFFF" stroke-width="2"/>
  <rect x="178" y="173" width="14" height="10" rx="3" fill="#59DCC2"/>
  <text x="236" y="186" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="38" font-weight="800" fill="#0B1020">翻墙应用指南</text>
  <text x="128" y="294" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="56" font-weight="800" fill="#0B1020">电脑和手机，怎么选翻墙软件？</text>
  <text x="128" y="362" font-family="Microsoft YaHei, PingFang SC, sans-serif" font-size="28" fill="#475569">选好设备，比较客户端，再看订阅费用。</text>
  <rect x="128" y="424" width="144" height="48" rx="24" fill="#1545FF"/>
  <text x="200" y="455" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="700" fill="#FFFFFF">Windows</text>
  <rect x="288" y="424" width="132" height="48" rx="24" fill="#DCEBFF"/>
  <text x="354" y="455" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="700" fill="#1036D8">macOS</text>
  <rect x="436" y="424" width="116" height="48" rx="24" fill="#DCEBFF"/>
  <text x="494" y="455" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="700" fill="#1036D8">Linux</text>
  <rect x="568" y="424" width="176" height="48" rx="24" fill="#DCEBFF"/>
  <text x="656" y="455" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="700" fill="#1036D8">iPhone / iPad</text>
  <rect x="760" y="424" width="136" height="48" rx="24" fill="#DCEBFF"/>
  <text x="828" y="455" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="20" font-weight="700" fill="#1036D8">Android</text>
  <text x="1072" y="516" text-anchor="end" font-family="Segoe UI, sans-serif" font-size="22" font-weight="700" fill="#1545FF">fanqiangapp.cc</text>
</svg>`);

async function main() {
  try {
    const sharp = (await import('sharp')).default;
    await sharp(logoSvg).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
    const png32 = await sharp(logoSvg).resize(32, 32).png().toBuffer();
    // Minimal ICO wrapper around 32x32 PNG
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0);
    header.writeUInt16LE(1, 2);
    header.writeUInt16LE(1, 4);
    const entry = Buffer.alloc(16);
    entry.writeUInt8(32, 0);
    entry.writeUInt8(32, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png32.length, 8);
    entry.writeUInt32LE(22, 12);
    fs.writeFileSync(path.join(publicDir, 'favicon.ico'), Buffer.concat([header, entry, png32]));
    await sharp(ogSvg).webp({ quality: 88 }).toFile(path.join(publicDir, 'og-cover.webp'));
    console.log('Generated apple-touch-icon.png, favicon.ico, og-cover.webp via sharp.');
  } catch (err) {
    console.error('Sharp asset generation failed:', err);
    process.exit(1);
  }
}

main();
