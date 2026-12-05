const CACHE = 'brumbrum-tv-static-v3';
const assets = ['/tv.css?v=2', '/tv.js?v=3'];

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(assets);
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('brumbrum-tv-') && key !== CACHE) await caches.delete(key);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (assets.includes(url.pathname + url.search)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
    return;
  }
  if (request.mode !== 'navigate' || !/^\/tv(?:\/|$)/.test(url.pathname)) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="pl"><meta charset="utf-8"><title>Brak połączenia</title><style>body{font:32px sans-serif;background:#101b28;color:white;padding:8vh 7vw}a{display:inline-block;padding:1rem;color:white}a:focus{outline:5px solid #329dff}</style><h1>Brak połączenia</h1><p>Sprawdź połączenie telewizora z internetem.</p><a autofocus href="">Ponów</a></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
