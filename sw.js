const VERSION = 'desaku-0.4.0';
const FILES = ['./', 'index.html', 'style.css', 'game.js', 'manifest.json', 'icon.svg', 'sprites/list.json',
  'kebun/', 'kebun/index.html', 'kebun/kebun.css', 'kebun/data.js', 'kebun/lukis.js', 'kebun/kebun.js', 'kebun/art/air.webp', 'kebun/art/kedai.webp', 'kebun/art/kelapa.webp', 'kebun/art/pasar.webp', 'kebun/art/rimbun.webp', 'kebun/art/rumah_0.webp', 'kebun/art/rumah_1.webp', 'kebun/art/rumah_2.webp', 'kebun/art/sekolah.webp', 'kebun/art/surau.webp', 'kebun/art/tanah.webp', 'kebun/art/warung.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
