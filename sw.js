// Winemark: keeps the app, the wine list and the photo reader on the phone so it opens offline.
// Bump VERSION whenever any file changes, so phones pick up the new copy.
const VERSION = 'wm-2026-12-22c';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'lwin-gz-b64.txt', 'somm.json', 'supabase.js', 'terms.html', 'privacy.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // the page itself: network first so updates arrive, cache when offline
  if (req.mode === 'navigate') {
    const isApp = /\/(index\.html)?$/.test(new URL(req.url).pathname); // only the app itself may replace the saved app
    e.respondWith(fetch(req).then(r => { if (isApp && r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); } return r; })
      .catch(() => isApp ? caches.match('index.html') : caches.match(req, { ignoreSearch: true })));
    return;
  }
  // everything else: cache first; the photo reader's files are saved the first time they're used
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok && new URL(req.url).pathname.includes('/ocr/')) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
