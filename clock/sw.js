/* =========================================================================
   시계 서비스 워커 — 범위는 /Sync-player/clock/ 안으로만 제한한다.
   (루트 Sync-player 의 sw.js 와 캐시·범위가 섞이지 않게)
   · 문서        : Network-First — 새 배포가 바로 보이고, 끊기면 캐시
   · 정적 자원   : Stale-While-Revalidate
   · 다른 출처   : 손대지 않음
   ========================================================================= */
const VER = 'clock-v6';
const CORE = [
  './',
  './index.html',
  './css/clock.css',
  './js/sound.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-180.png',
  // Apple 원본 음원은 처음 쓸 때 받아 캐시한다(아래 fetch 핸들러). 기본음만 미리 받아 둔다.
  './sounds/radial.m4a'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VER);
    await Promise.all(CORE.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('clock-') && k !== VER).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL('./', self.location.href).pathname)) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(VER);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        const cached = await caches.match(req);
        return cached || caches.match('./index.html');
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(VER);
    const cached = await cache.match(req);
    const network = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    return cached || (await network) || Response.error();
  })());
});
