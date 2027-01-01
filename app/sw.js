// Service worker: network first, so a new version shows at once; the cache makes the app work offline.
// tests/unit/sw-assets.test.mjs checks that ASSETS lists every file in app/.
const CACHE = 'piano';
const ASSETS = [
  './',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon.svg',
  'index.html',
  'manifest.webmanifest',
  'src/lesson-run.js',
  'src/lesson-view.js',
  'src/lessons.js',
  'src/main.js',
  'src/microphone.js',
  'src/note-row.js',
  'src/note-staff.js',
  'src/note-tracker.js',
  'src/notes.js',
  'src/overview-view.js',
  'src/piano-keys.js',
  'src/pitch-detector.js',
  'src/posture-view.js',
  'src/progress.js',
  'src/result-view.js',
  'src/star-row.js',
  'src/storage.js',
  'src/test-view.js',
  'src/use-listening.js',
  'src/vendor/vue.esm-browser.prod.js',
  'styles.css',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request.url, { cache: 'no-cache' });
        if (response.ok) event.waitUntil(cache.put(request.url, response.clone()));
        return response;
      } catch (error) {
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        throw error;
      }
    })(),
  );
});
