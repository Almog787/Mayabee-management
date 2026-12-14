// Service Worker for Maya & Bruno Escape Rooms PWA (Almog787)
const CACHE_NAME = 'maya-bruno-escape-v3';
const IS_DEV_HOST =
  /^(localhost|127\.0\.0\.1)$/.test(self.location.hostname) ||
  self.location.hostname.startsWith('ais-dev-');

const STATIC_SHELL_URLS = [
  '/manifest.webmanifest',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
  '/shared/css/main.css',
  '/shared/css/animations.css',
  '/shared/css/title.css',
  '/shared/js/engine.js',
  '/shared/js/state.js',
  '/shared/js/audio.js',
  '/shared/js/solo-relay.js',
  '/shared/js/bruno-avatar.js',
  '/shared/js/landscape-pwa.js',
];

const SHELL_URLS = IS_DEV_HOST ? STATIC_SHELL_URLS : ['/', ...STATIC_SHELL_URLS];

function isDevBundlerRequest(url) {
  const p = url.pathname;
  return (
    p.startsWith('/node_modules/') ||
    p.startsWith('/src/') ||
    p.startsWith('/.astro/') ||
    p.startsWith('/@') ||
    url.searchParams.has('astro-retry') ||
    url.searchParams.has('v') ||
    url.searchParams.has('t') ||
    url.searchParams.has('direct') ||
    url.searchParams.has('html-proxy') ||
    url.searchParams.has('import')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_URLS)).catch(() => undefined)
  );
  self.skipWaiting();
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
  if (url.origin !== self.location.origin) return;

  // Never intercept Vite/Astro dev module fetches or hot-reoptimized deps
  if (isDevBundlerRequest(url)) return;

  // Navigation requests: network-only on dev hosts to avoid stale Vite dep hashes; network-first in production
  if (request.mode === 'navigate') {
    if (IS_DEV_HOST) return;
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => undefined);
          }
          return res;
        })
        .catch(() => caches.match(request).then((m) => m || caches.match('/')))
    );
    return;
  }

  // In dev mode, don't serve stale cached assets over live dev files
  if (IS_DEV_HOST) return;

  // Static game assets & shared engine: stale-while-revalidate in production
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => undefined);
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
