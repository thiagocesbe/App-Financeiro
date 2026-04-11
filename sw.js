const VERSION = 'v1'; // ← mude para v2, v3... a cada atualização

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION).then(cache => {
      return cache.addAll(['./', 'index.html']);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== VERSION).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
