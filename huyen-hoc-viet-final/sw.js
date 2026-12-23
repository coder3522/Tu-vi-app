const CACHE_NAME = 'hhv-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/core/amlich.js',
  './js/data/sao-data.js',
  './js/data/luan-cung.js',
  './js/data/luan-hop.js',
  './js/tuvi/engine.js',
  './js/tuvi/render.js',
  './js/tuvi/so-sanh.js',
  './js/maihoa/maihoa.js',
  './js/battrach/battrach.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
