/* DAULAT (dulu Prosperia). Awalan 'prosperia-' dikekalkan supaya butang kemas kini dalam app versi lama masih kenal versi baru. Selaraskan VERSI dengan versiMain dalam utama.js setiap keluaran; gambar dan skrip ber-?v= dibaca dari cache dulu.
   Cache app lain pada domain yang sama tak disentuh. Data localStorage langsung tak disentuh. */
const VERSI = 'prosperia-1.9.0', V = '?v=3', P = 'prosperia/';
const FAIL = ['./', 'index.html', 'manifest.json', 'ikon-32.png?v=5', 'ikon-180.png?v=5', 'ikon-192.png?v=5', 'ikon-512.png?v=5', 'ikon-mask-512.png?v=5', P, P + 'gaya.css?v=22', P + 'utama.js?v=22', P + 'sim.js?v=14', P + 'sembang.js?v=13', P + 'gambar/muka.webp?v=1', P + 'lukis.js?v=21', P + 'gambar/kediaman.webp?v=1', P + 'gambar/pokok.webp?v=1', P + 'gambar/warga.webp?v=1', P + 'peta.js?v=4', P + 'pelabuhan.js?v=4', P + 'data_daulat.js?v=8', P + 'carta.js?v=5', P + 'alam.js?v=3', ...['gambar/daulat.js', 'gambar/daulat.webp'].map(f => P + f + '?v=10'), ...['istana.js', 'sembang_daulat.js'].map(f => P + f + '?v=2'), ...['armada.js', 'darat.js'].map(f => P + f + '?v=3'), P + 'gambar/potret.webp?v=5', P + 'gambar/kapal.webp?v=2', ...['ekspedisi.js', 'jauh.js', 'hidup.js', 'rakyat.js', 'gambar/adegan_banjir.webp', 'gambar/adegan_api.webp', 'gambar/adegan_kemarau.webp', 'gambar/adegan_demam.webp', 'gambar/adegan_ribut.webp', 'gambar/adegan_pelabuhan.webp', 'gambar/adegan_feringgi.webp', 'gambar/adegan_gudang.webp', 'gambar/adegan_kepung.webp', 'gambar/adegan_pecah.webp', 'gambar/adegan_bantu.webp', 'gambar/adegan_damai.webp', 'gambar/bukit.webp', 'gambar/carta_selat.webp', 'gambar/carta_lautan.webp'].map(f => P + f + '?v=1'), ...['data', 'gambar/atlas'].map(f => P + f + '.js' + V), ...['atlas_0', 'atlas_1', 'jalan', 'mini'].map(f => P + 'gambar/' + f + '.webp' + V), P + 'fon/marcellus.woff2', P + 'fon/figtree.woff2'];
for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) FAIL.push(`${P}gambar/tanah_${i}_${j}.webp${V}`);
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil((async () => {
  const ks = await caches.keys(), lama = ks.some(k => k.startsWith('desaku-')); await Promise.all(ks.filter(k => /^(desaku|prosperia)-/.test(k) && k !== VERSI).map(k => caches.delete(k))); await self.clients.claim();
  // app DesaKu yang dah dipasang: pindahkan sekali sahaja dari Kebun ke Prosperia
  if (lama) for (const c of await self.clients.matchAll({ type: 'window' })) if (new URL(c.url).pathname.endsWith('/kebun/')) c.navigate(new URL(P, self.registration.scope).href).catch(() => {});   // jangan await: laman baru tunggu SW ni siap aktif dulu
})()); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname === new URL('sw.js', self.registration.scope).pathname) return;
  const simpan = s => { if (s.ok) { const c = s.clone(); caches.open(VERSI).then(k => k.put(r, c)); } return s; };
  if (u.search.startsWith('?v=') || /\.(woff2|png)$/.test(u.pathname)) { e.respondWith(caches.open(VERSI).then(c => c.match(r)).then(m => m || fetch(r).then(simpan))); return; }
  e.respondWith(fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : r).then(simpan).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match(P) : Response.error()))));
});
