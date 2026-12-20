/**
 * Umakant Bangle Store — Service Worker (sw.js)
 * Strategy:
 *  - App shell static files: Cache-First with background refresh (instant offline load)
 *  - Public storefront GET API (?action=get_storefront): Network-First with cache fallback
 *  - All POST / authenticated / ERP / mutation requests: STRICT Network-Only (never cached for security/RBAC)
 */

const CACHE_NAME = 'umakant-shell-v15';
const API_CACHE = 'umakant-api-v15';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './tailwind.css',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-192.svg',
  './icon-512.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== API_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;

  // SECURITY: Never cache POST or non-GET requests (auth, orders, ERP mutations)
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Public storefront API GET: Network-first with offline cache fallback
  if (url.hostname.includes('script.google.com') && url.searchParams.get('action') === 'get_storefront') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(API_CACHE).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Skip other cross-origin requests (let browser handle normally)
  if (url.origin !== self.location.origin) return;

  // Local static app shell: Cache-first for instant load + offline support
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok) {
            const clone = networkRes.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return networkRes;
        })
        .catch(() => cached || caches.match('./index.html'));

      return cached || fetchPromise;
    })
  );
});
