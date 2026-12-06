const C = 'spelling-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then((r) => {
    if (r && r.ok) { const copy = r.clone(); caches.open(C).then((c) => c.put(req, copy)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(req).then((m) => m || caches.match('./'))));
});
