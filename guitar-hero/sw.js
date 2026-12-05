/* Halo CE Spawn Timer Guitar Hero V18: offline cache. Bump CACHE when the files change. */
const CACHE = 'spawn-timer-v18';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('spawn-timer-') && key !== CACHE).map(key => caches.delete(key))))   // only this timer's own old caches: other timers on the same site keep theirs
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const fresh = fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      return caches.open(CACHE).then(cache => cache.put(request, copy)).then(() => response);
    }
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith(caches.match(request, { ignoreSearch: true }).then(hit => hit || fresh));
});
