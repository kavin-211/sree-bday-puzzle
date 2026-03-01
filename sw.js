const CACHE_NAME = 'puzzle-master-v3';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './assets/images/stage_1.jpg',
  './assets/images/stage_2.jpg',
  './assets/images/stage_3.jpg',
  './assets/images/stage_4.jpg',
  './assets/images/stage_5.jpg',
  './assets/images/stage_6.jpg',
  './assets/images/stage_7.jpg',
  './assets/images/stage_8.jpg',
  './assets/images/stage_9.jpg',
  './assets/images/stage_10.jpg',
  './assets/images/stage_11.jpg',
  './assets/images/stage_12.jpg',
  './assets/images/stage_13.jpg',
  './assets/images/stage_14.jpg',
  './assets/images/stage_15.jpg',
  './assets/images/stage_16.jpg',
  './assets/images/stage_17.jpg',
  './assets/images/stage_18.jpg',
  './assets/images/stage_19.jpg',
  './assets/images/stage_20.jpg',
  './assets/images/stage_21.jpg',
  './assets/images/stage_22.jpg',
  './assets/images/stage_23.jpg',
  './assets/images/stage_24.jpg',
  './assets/images/stage25.jpg',
  './assets/images/stage_26.jpg',
  './assets/images/stage_27.jpg',
  './assets/images/stage_28.jpg',
  './assets/images/stage_29.jpg',
  './assets/images/stage_30.jpg',
  './assets/images/stage_31.jpg',
  './assets/images/stage_32.jpg',
  './assets/images/stage_33.jpg',
  './assets/images/stage_34.jpg',
  './assets/images/stage_35.jpg',
  './assets/images/stage_36.jpg',
  './assets/images/stage_37.jpg',
  './assets/images/stage_38.jpg',
  './assets/images/stage_39.jpg',
  './assets/images/stage_40.jpg',
  './assets/images/stage_41.jpg',
  './assets/images/stage_42.jpg',
  './assets/images/stage_43.jpg'
];

// Install event - cache assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('SW: Caching assets');
      return cache.addAll(ASSETS);
    })
  );
  // Activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('SW: Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Take control immediately
  self.clients.claim();
});

// Fetch event - different strategies for different resources
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  
  // Network-first for HTML pages (always get fresh content)
  if (e.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname === '/') {
    e.respondWith(
      fetch(e.request)
        .then((response) => {
          // Clone and cache the fresh response
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseClone);
          });
          return response;
        })
        .catch(() => {
          // If network fails, try cache
          return caches.match(e.request).then((response) => {
            return response || caches.match('./index.html');
          });
        })
    );
    return;
  }
  
  // Cache-first for static assets (images, CSS, JS)
  e.respondWith(
    caches.match(e.request).then((response) => {
      if (response) {
        return response;
      }
      
      // If not in cache, fetch from network and cache it
      return fetch(e.request).then((networkResponse) => {
        // Only cache valid responses
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseClone);
          });
        }
        return networkResponse;
      });
    })
  );
});
