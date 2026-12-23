// Hisab service worker: lets the app open and work without internet.
// index.html and other files of this app are fetched from the network first, so an updated
// version is picked up as soon as the phone is online. If the network fails, the saved copy is used.
// Fonts and the Excel library (other websites) are saved the first time and reused after that.
const V = 'hisab-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
const CDN = ['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(CORE);
    for (const u of CDN) { try { await c.add(new Request(u, { mode: 'no-cors' })); } catch (x) {} }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin) {
    // this app: network first, saved copy when offline
    e.respondWith((async () => {
      try {
        const f = await fetch(r);
        if (f && f.ok) { const c = await caches.open(V); c.put(r, f.clone()); }
        return f;
      } catch (x) {
        const m = (await caches.match(r)) || (r.mode === 'navigate' ? await caches.match(new URL('./index.html', self.location).href) : undefined);
        if (m) return m;
        throw x;
      }
    })());
    return;
  }
  // other websites (fonts, Excel library): saved copy first, then network and save it
  e.respondWith((async () => {
    const m = await caches.match(r);
    if (m) return m;
    try {
      const f = await fetch(r);
      const c = await caches.open(V);
      c.put(r, f.clone());
      return f;
    } catch (x) {
      return Response.error();
    }
  })());
});
