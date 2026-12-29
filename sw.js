/**
 * Resort TV Channel — Lightweight PWA Service Worker
 * - Network-First for HTML / CSS / JS so GitHub Pages updates appear immediately on every device
 * - Cache-First for static HD scene JPGs & app icons
 * - Pass-through (never intercept) for live APIs & audio Range requests (MP3/WAV)
 */
const CACHE_NAME = 'resort-tv-static-v2';
const STATIC_ASSETS = [
  './',
  './manifest.json',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/share-qr.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never intercept cross-origin APIs (ThemeParks, Open-Meteo, YouTube, Fonts)
  if (url.origin !== self.location.origin) return;

  // Never intercept audio or byte-range media requests (preserves smooth mobile/TV audio streaming)
  if (req.headers.has('range') || /\.(mp3|wav|ogg|m4a)$/i.test(url.pathname)) return;

  // Cache-first for static scene artwork & app icons
  if (/\/assets\/(scenes|icons)\//.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first for HTML, CSS, JS (always pulls latest GitHub Pages update when online)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
