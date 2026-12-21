const CACHE_NAME = 'tka-offline-suite-v5.8.1';

const KATEX_ASSETS = [
  './assets/vendor/katex/katex.min.css',
  './assets/vendor/katex/katex.min.js',
  './assets/vendor/katex/contrib/auto-render.min.js',
  './assets/vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  './assets/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  './assets/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  './assets/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  './assets/vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  './assets/vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  './assets/vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  './assets/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  './assets/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  './assets/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  './assets/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2'
];

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/css/style.css?v=5.8.1',
  './assets/js/config.js?v=5.8.1',
  './assets/js/db.js?v=5.8.1',
  './assets/js/tka-framework.js?v=5.8.1',
  './assets/js/analytics.js?v=5.8.1',
  './assets/js/exam-engine.js?v=5.8.1',
  './assets/js/app.js?v=5.8.1',
  './assets/icons/icon.svg',
  './data/demo-mtk-smp.json?v=5.6',
  './data/demo-bind-smp.json?v=5.6',
  './data/demo-mtk-sd.json?v=5.6',
  './data/demo-bind-sd.json?v=5.6',
  ...KATEX_ASSETS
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
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'GET_CACHE_INFO' && event.ports && event.ports[0]) {
    caches.open(CACHE_NAME)
      .then((cache) => cache.keys())
      .then((keys) => {
        event.ports[0].postMessage({
          cacheName: CACHE_NAME,
          assetCount: keys.length,
          assets: keys.map((req) => new URL(req.url).pathname)
        });
      })
      .catch(() => {
        event.ports[0].postMessage({
          cacheName: CACHE_NAME,
          assetCount: 0,
          assets: []
        });
      });
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;

  // Immutable KaTeX fonts & vendor files: cache-first for instant offline rendering
  if (url.pathname.includes('/assets/vendor/katex/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  const isCodeOrHtml =
    request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.json');

  // Network-first for HTML, JS, CSS, and JSON packages so online reloads never serve
  // mismatched HTML + stale scripts/data. Offline falls back cleanly to cache.
  if (isCodeOrHtml) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((matched) => {
            if (matched) return matched;
            if (request.mode === 'navigate') return caches.match('./index.html');
            return caches.match(request, { ignoreSearch: true });
          })
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
