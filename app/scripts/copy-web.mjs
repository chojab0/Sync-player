// 루트의 웹앱(단일 index.html + PWA 자산)을 앱 껍데기가 먹는 www/ 로 복사한다.
//   · 원본은 저장소 루트 — Vercel·GitHub Pages 배포는 그대로 루트를 쓴다.
//   · 앱(안드로이드·아이폰)은 여기 복사본을 WebView 에 넣는다.
//   실행: node scripts/copy-web.mjs   (또는 npm run web:copy)
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)); // app/scripts
const appDir = resolve(here, '..');                   // app
const root = resolve(appDir, '..');                   // 저장소 루트
const out = resolve(appDir, 'www');

const FILES = [
  'index.html',
  'yt-embed.html',   // 앱 안에서 쓰는 https 유튜브 브리지(배포본과 같은 파일)
  'manifest.json',
  'sw.js',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png'
];

mkdirSync(out, { recursive: true });
let total = 0;
for (const name of FILES) {
  const from = resolve(root, name);
  const to = resolve(out, name);
  copyFileSync(from, to);
  total += statSync(to).size;
  console.log('  copied ' + name.padEnd(24) + statSync(to).size.toLocaleString() + ' bytes');
}
console.log('www/ ready — ' + FILES.length + ' files, ' + total.toLocaleString() + ' bytes');
