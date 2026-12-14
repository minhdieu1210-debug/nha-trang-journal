const CACHE_NAME = 'nha-trang-journal-v19';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './tokens.css',
  './base.css',
  './styles.css',
  './data.js',
  './app.js',
  './manifest.webmanifest',
  './assets/map-style.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/hero-bay.jpg',
  './assets/chapter-dining.jpg',
  './assets/chapter-shopping.jpg',
  './assets/chapter-art.jpg',
  './assets/places/dining/livin-1.jpeg',
  './assets/places/dining/livin-2.jpg',
  './assets/places/dining/livin-3.jpeg',
  './assets/places/dining/livin-4.jpg',
  './assets/places/dining/sailing-1.jpeg',
  './assets/places/dining/sailing-2.jpg',
  './assets/places/dining/sailing-3.jpg',
  './assets/places/dining/sailing-4.jpg',
  './assets/places/dining/lola-1.jpg',
  './assets/places/dining/lola-2.jpg',
  './assets/places/dining/lola-3.jpg',
  './assets/places/dining/lola-4.jpg',
  './assets/places/dining/barrique.jpg',
  './assets/places/dining/barrique-2.jpg',
  './assets/places/dining/barrique-3.jpg',
  './assets/places/dining/barrique-4.jpg',
  './assets/places/dining/ye-1.jpg',
  './assets/places/dining/ye-2.jpg',
  './assets/places/dining/ye-3.jpg',
  './assets/places/dining/lacala.jpg',
  './assets/places/dining/lacala-1.jpg',
  './assets/places/dining/lacala-2.jpg',
  './assets/places/dining/lacala-4.jpg',
  './assets/places/dining/bottega-1.jpg',
  './assets/places/dining/bottega-2.jpg',
  './assets/places/dining/bottega-3.jpg',
  './assets/places/dining/bottega-5.jpg',
  './assets/places/dining/bottega-6.jpeg',
  './assets/places/dining/kiwami-1.png',
  './assets/places/dining/kiwami-2.webp',
  './assets/places/dining/kiwami-3.webp',
  './assets/places/dining/kiwami-4.webp',
  './assets/places/dining/kiwami-5.webp',
  './assets/places/dining/ramenkaji-1.jpg',
  './assets/places/dining/ramenkaji-2.jpg',
  './assets/places/dining/ramenkaji-3.jpg',
  './assets/places/dining/roysushi.jpg',
  './assets/places/dining/roysushi-2.jpg',
  './assets/places/dining/roysushi-4.jpg',
  './assets/places/dining/chuonchuonkim-1.jpeg',
  './assets/places/dining/chuonchuonkim-2.jpeg',
  './assets/places/dining/chuonchuonkim-3.jpg',
  './assets/places/dining/chuonchuonkim-4.jpg',
  './assets/places/dining/chuonchuonkim-5.jpg',
  './assets/places/dining/chuonchuonkim-6.jpg',
  './assets/places/dining/nhatrangxua-1.jpeg',
  './assets/places/dining/nhatrangxua-2.jpeg',
  './assets/places/dining/nhatrangxua-3.jpeg',
  './assets/places/dining/samlor-1.jpg',
  './assets/places/dining/samlor-2.jpg',
  './assets/places/dining/samlor-3.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Cache-first for same-origin app shell & place images, with background refresh
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Stale-while-revalidate for map tiles & Leaflet CDN so previously viewed areas work offline
  if (
    url.hostname.includes('tiles.openfreemap.org') ||
    url.hostname.includes('server.arcgisonline.com') ||
    url.hostname.includes('tile.openstreetmap.org') ||
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
