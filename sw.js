const VERSION = 'desaku-0.10.0';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.svg', 
  'kebun/', 'kebun/index.html', 'kebun/kebun.css', 'kebun/data.js', 'kebun/sembang.js', 'kebun/lukis.js', 'kebun/kebun.js', 'kebun/art/air.webp?v=2', 'kebun/art/buluh.webp?v=2', 'kebun/art/durian.webp?v=2', 'kebun/art/jalan_lelaki.webp?v=2', 'kebun/art/kedai.webp?v=2', 'kebun/art/kelapa.webp?v=2', 'kebun/art/muka_abu_0.webp?v=2', 'kebun/art/muka_abu_1.webp?v=2', 'kebun/art/muka_abu_2.webp?v=2', 'kebun/art/muka_aina_0.webp?v=2', 'kebun/art/muka_aina_1.webp?v=2', 'kebun/art/muka_aina_2.webp?v=2', 'kebun/art/muka_senah_0.webp?v=2', 'kebun/art/muka_senah_1.webp?v=2', 'kebun/art/muka_senah_2.webp?v=2', 'kebun/art/pasar.webp?v=2', 'kebun/art/pisang.webp?v=2', 'kebun/art/rimbun.webp?v=2', 'kebun/art/rumah_0.webp?v=2', 'kebun/art/rumah_1.webp?v=2', 'kebun/art/rumah_2.webp?v=2', 'kebun/art/rumah_abu.webp?v=2', 'kebun/art/rumah_aina.webp?v=2', 'kebun/art/rumah_senah.webp?v=2', 'kebun/art/sekolah.webp?v=2', 'kebun/art/semak.webp?v=2', 'kebun/art/surau.webp?v=2', 'kebun/art/tanah.webp?v=2', 'kebun/art/warung.webp?v=2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
