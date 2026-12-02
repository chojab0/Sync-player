/* =========================================================
   SYNC 서비스 워커 — 오프라인에서도 앱이 열린다 (12/02)
   ---------------------------------------------------------
   · HTML 문서 : Network-First — 온라인이면 항상 최신 배포본을 받고,
                 끊겼을 때만 캐시 → 그래서 새로 배포한 화면이 바로 반영된다
   · 아이콘·정적 : Stale-While-Revalidate — 일단 캐시로 그리고 뒤에서 갱신
   · 유튜브·중계 서버·Supabase 등 다른 출처는 건드리지 않는다 (그대로 통과)
   ========================================================= */
const VER = 'sync-pwa-v1';
const CORE = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    const cache = await caches.open(VER);
    await Promise.all(CORE.map(function(u){
      return cache.add(new Request(u, { cache: 'reload' })).catch(function(){});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    const keys = await caches.keys();
    await Promise.all(keys.filter(function(k){ return k !== VER; }).map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});

const OFFLINE_HTML = '<!doctype html><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>SYNC</title><body style="margin:0;height:100vh;display:grid;place-items:center;background:#050506;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif">' +
  '<div style="text-align:center;padding:24px">' +
  '<b style="display:block;font-size:22px;letter-spacing:.24em">SYNC</b>' +
  '<p style="margin:14px 0 0;font-size:13px;line-height:1.7;color:#a1a1a6">오프라인이라 앱을 불러오지 못했어요.<br>인터넷에 연결한 뒤 다시 열어 주세요.</p>' +
  '</div></body>';

async function docResponse(req){
  const cache = await caches.open(VER);
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      cache.put('./index.html', res.clone()).catch(function(){});
      return res;
    }
    throw new Error('bad-status');
  } catch (err) {
    const hit = (await cache.match(req, { ignoreSearch: true })) ||
      (await cache.match('./index.html')) || (await cache.match('./'));
    if (hit) return hit;
    return new Response(OFFLINE_HTML, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
}

self.addEventListener('fetch', function(e){
  const req = e.request;
  if (!req || req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;          // 유튜브·중계 서버는 손대지 않는다

  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  if (isDoc) { e.respondWith(docResponse(req)); return; }

  e.respondWith((async function(){
    const cache = await caches.open(VER);
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(function(res){
      if (res && res.ok) cache.put(req, res.clone()).catch(function(){});
      return res;
    }).catch(function(){ return null; });
    if (hit) { net.catch(function(){}); return hit; }
    const res = await net;
    if (res) return res;
    if (/\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname)) {
      const icon = await cache.match('./icon-192.png');
      if (icon) return icon;
    }
    return new Response('', { status: 504, statusText: 'offline' });
  })());
});
