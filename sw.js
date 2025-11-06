const CACHE_NAME = 'organizare-cache-v1';
const OFFLINE_URL = '/';
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((r) => {
      return r || fetch(event.request).then(response => {
        return caches.open(CACHE_NAME).then(cache => {
          try{ cache.put(event.request, response.clone()); }catch(e){}
          return response;
        });
      });
    }).catch(()=>caches.match('/index.html'))
  );
});
