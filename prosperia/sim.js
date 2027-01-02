/* Prosperia: simulasi. Tiada DOM. Langkah tetap DATA.LANGKAH saat, jadi 1x, 2x dan 5x beri keputusan sama.
   Muatan: barang ditolak dari sumber bila kereta bertolak dan ditambah bila sampai. Ruang yang ditempah
   sentiasa dikira dari senarai kereta, tak pernah disimpan berasingan, jadi tak boleh berganda. */
(function (G) {
'use strict';
const P = G.PETA, D = G.DATA, N = P.N, B = D.BANGUNAN, VER = 1;
const PETA2 = { prosperia: P.binaPeta(), daulat: P.binaPeta(true) }; let PETAASAL = PETA2.prosperia, T = PETAASAL.t;
const DLT = D.set('daulat'), daulat = () => S && S.mod == 'daulat';
function tukar(mod) { D.pakai(mod); PETAASAL = PETA2[D.mod]; T = PETAASAL.t; }
const kunci = () => Object.keys(D.BARANG);
let S = null, jalan = null, isi = null, pokok = null, pagar = null, parit = null, komp = null, vj = 0, cache = new Map(), acara = [];
const idx = (x, y) => y * N + x, dalam = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
const beri = (n, d) => acara.push({ n, ...d });

/* ---------- keadaan ---------- */
function baru(mod) {
  tukar(mod); S = { v: VER, wang: 10000, t: 0, laju: 1, idn: 1, b: [], jl: [], tb: {}, k: [], misi: 0, tahap: 0, jualan: 0, hantar: 0, bantu: 0, sejuk: 0,
    dagang: { pesan: {}, f: {}, log: [] }, kapal: { f: 'sauh', t: 10, u: 1, siap: true }, statistik: { hasil: {}, makan: 0 }, sd: 77 };
  for (const g of kunci()) { S.dagang.pesan[g] = { m: '', simpan: D.BARANG[g].simpan, kuota: 40 }; S.dagang.f[g] = 1; }
  if (mod == 'daulat') return baruDaulat();
  bina();
  for (let y = 28; y <= 38; y++) letakJalan(14, y); for (let x = 8; x <= 32; x++) letakJalan(x, 33);
  for (const [k, x, y] of [['pasar', 15, 34], ['jeti', 13, 39], ['rumah', 12, 31], ['rumah', 10, 31], ['rumah', 15, 31], ['rumah', 17, 31]]) tambah(k, x, y);
  for (const b of S.b) if (b.k == 'rumah') { b.p = 5; b.kny = 1; }
  cari('pasar').s = { papan: 50, batu: 30, ikan: 20 }; segar(); kerahan(); return S;
}
// Muara sekitar 1400: tiga keluarga, sebuah pengkalan dan jambatan kayu. Pemain bina yang lain. Simpanan permulaan cukup untuk siapkan rantaian beras.
function baruDaulat() {
  Object.assign(S, { mod: 'daulat', skema: 1, mv: 2, wang: 8000, restu: 0, pg: [], makanOk: 0, untung: 0, tiba: 0, seberang: 0, bukit: 0, utusan: null, notis: { makan: 0, t: -999 }, kapal: { f: 'laut', t: 45, u: 0, siap: false } }); bina();
  for (let y = 29; y <= 38; y++) letakJalan(14, y); for (let x = 9; x <= 32; x++) letakJalan(x, 33);
  for (const [k, x, y] of [['jeti', 13, 39], ['rumah', 12, 31], ['rumah', 15, 31], ['rumah', 12, 34]]) tambah(k, x, y);
  for (const b of S.b) if (b.k == 'rumah') { b.p = 5; b.kny = 1; }
  cari('jeti').s = { papan: 75, batu: 30, ikan: 15, beras: 10 }; segar(); kerahan(); kiraHati(); return S;
}
const cari = k => S.b.find(b => b.k == k), dgn = id => S.b.find(b => b.id == id);
// bina semula jadual terbitan dari S
function bina() { jalan = new Uint8Array(N * N); isi = new Int32Array(N * N); pagar = new Uint8Array(N * N); pokok = PETAASAL.p.slice(); for (const i of S.jl) { jalan[i] = 1; pokok[i] = 0; } for (const i in S.tb) pokok[i] = S.tb[i]; for (const i of S.pg || []) { pagar[i] = 1; pokok[i] = 0; } parit = new Uint8Array(N * N); for (const i of S.tr || []) { parit[i] = 1; pokok[i] = 0; } for (const b of S.b) for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; } segar(); }
function petak(b) { const s = B[b.k].s, o = []; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) o.push(idx(b.x + i, b.y + j)); return o; }
function segar() { // rangkaian jalan
  vj++; cache.clear(); komp = new Int32Array(N * N); let c = 0; for (let i = 0; i < N * N; i++) if (jalan[i] && !komp[i]) { c++; const q = [i]; komp[i] = c; while (q.length) { const a = q.pop(); for (const n of jiran(a)) if (jalan[n] && !komp[n]) { komp[n] = c; q.push(n); } } } for (const b of S.b) b.pt = null; }
const jiran = i => { const x = i % N, y = i / N | 0, o = []; if (y) o.push(i - N); if (x < N - 1) o.push(i + 1); if (y < N - 1) o.push(i + N); if (x) o.push(i - 1); return o; };
// petak jalan yang menyentuh bangunan
function pintu(b) { if (b.pt) return b.pt; if (B[b.k].tempat == 'bukit') return b.pt = kakiBukit(); const s = B[b.k].s, o = []; for (let i = 0; i < s; i++) for (const [x, y] of [[b.x + i, b.y - 1], [b.x + i, b.y + s], [b.x - 1, b.y + i], [b.x + s, b.y + i]]) if (dalam(x, y) && jalan[idx(x, y)]) o.push(idx(x, y)); return b.pt = o; }
const kakiBukit = () => P.BUKIT.kaki.map(k => idx(k[0], k[1])).filter(i => jalan[i]);
const sambung = (a, b) => { const q = pintu(a); if (!q.length) return false; const w = new Set(pintu(b).map(i => komp[i])); return q.some(i => w.has(komp[i])); };
function laluan(dari, ke) { // BFS dari senarai petak ke senarai petak
  const key = dari.join() + '>' + ke.join(); if (cache.has(key)) return cache.get(key); const w = new Set(ke), d = new Int32Array(N * N).fill(-1); let q = dari.filter(i => jalan[i]), h = null; for (const i of q) d[i] = i;
  while (q.length && h === null) { const n = []; for (const a of q) { if (w.has(a)) { h = a; break; } for (const b of jiran(a)) if (jalan[b] && d[b] < 0) { d[b] = a; n.push(b); } } q = n; }
  let o = null; if (h !== null) { o = [h]; while (d[h] != h) { h = d[h]; o.push(h); } o.reverse(); } cache.set(key, o); return o; }

/* ---------- membina ---------- */
const stor = b => B[b.k].stor > 0;
const jumlah = g => { let n = 0; for (const b of S.b) if (stor(b)) n += b.s[g] || 0; return n; };
function ambilStok(g, n) { for (const k of ['gudang', 'pasar', 'jeti']) for (const b of S.b) if (b.k == k && n > 0) { const q = Math.min(n, b.s[g] || 0); b.s[g] = (b.s[g] || 0) - q; n -= q; } return n <= 0; }
const terbuka = k => { const p = B[k].perlu; return !p || ((!p.pop || pop() >= p.pop || S.b.some(b => b.k == k)) && (!p.tahap || S.tahap >= p.tahap) && (!p.kaum || !!(S.rky && rky && rky.izin(p.kaum))) && (!p.bukit || S.bukit) && (!p.utusan || (S.utusan && S.utusan.f == 'selesai')) && (!p.port || !!S.plb) && (!p.balai || S.b.some(b => b.k == 'balai'))); };
const pop = () => { let n = 0; for (const b of S.b) if (b.k == 'rumah') n += b.p; return n; };
const HALANG = { luar: 'Luar kawasan ni', bukit: 'Bukit Diraja disimpan untuk istana', lereng: 'Kena atas puncak Bukit Diraja', isi: 'Ada bangunan di sini', jalan: 'Ada jalan di sini', air: 'Tak boleh bina atas air' };
const hadB = k => k == 'jeti' && S.plb ? 3 : B[k].had;
const kunciT = k => { const p = B[k].perlu || {}; return p.kaum ? 'Beri tanah bila mereka memohon' : p.tahap && S.tahap < p.tahap ? 'Buka bila jadi ' + D.TAHAP[p.tahap].nama : p.bukit && !S.bukit ? 'Tempah Bukit Diraja dulu' : p.utusan ? 'Terima utusan pertama dulu' : p.port ? 'Perlu Rumah Syahbandar' : p.balai ? 'Bina Balai Penghadapan dulu' : 'Perlu ' + p.pop + ' penduduk'; };
function semak(k, x, y) { // -> { ok, sebab, kos, papan, batu, buruk: petak bermasalah }
  const d = B[k], o = { ok: true, sebab: '', kos: d.kos, papan: d.papan || 0, batu: d.batu || 0, buruk: [] }, gagal = (m, i) => { if (o.ok) { o.ok = false; o.sebab = m; } if (i != null) o.buruk.push(i); };
  if (!terbuka(k)) gagal(kunciT(k));
  if (hadB(k) && d.had && S.b.filter(b => b.k == k).length >= hadB(k)) gagal(hadB(k) > 1 ? 'Cukup ' + hadB(k) + ' ' + d.nama : 'Cuma boleh ada satu ' + d.nama);
  let subur = 0, laut = 0, darat = 0;
  for (let j = 0; j < d.s; j++) for (let i = 0; i < d.s; i++) { const X = x + i, Y = y + j, q = idx(X, Y);
    if (!dalam(X, Y) || !P.dalamRantau(X, Y)) { gagal(HALANG.luar, dalam(X, Y) ? q : null); continue; } if (isi[q]) { gagal(HALANG.isi, q); continue; }
    if (jalan[q]) { if (k == 'jalan') { gagal('Dah ada jalan', q); } else gagal(HALANG.jalan, q); continue; }
    if (pagar[q] && !(k == 'jalan' && paksiPintu(q))) { gagal('Ada pagar di sini', q); continue; }
    if (parit[q] && k != 'jalan') { gagal('Ada terusan di sini', q); continue; } if (parit[q]) { o.kos += 40; o.papan++; }
    const t = T[q]; if (pokok[q]) o.kos += 5; if (t == P.SUBUR) subur++;
    if (d.tempat == 'bukit') { if (t != P.TBUKIT || P.jarakBukit(X + .5, Y + .5) > P.BUKIT.r - (k == 'istana' ? .3 : .4)) gagal(HALANG.lereng, q); }
    else if (t == P.TBUKIT) gagal(HALANG.bukit, q);
    else if (d.tempat == 'pantai') { if (j == 0) { if (t == P.LAUT) laut++; else darat++; } else if (t != P.LAUT && j == 2) gagal('Bahagian depan jeti kena atas laut', q); }
    else if (k == 'jalan') { if (t == P.LAUT) gagal('Jambatan cuma boleh atas sungai', q); if (t == P.SUNGAI) { o.kos += D.SEBERANG.jalan; o.papan += D.SEBERANG.papan; } }
    else if (t == P.LAUT || t == P.SUNGAI) gagal(HALANG.air, q); }
  if (d.tempat == 'pantai' && o.ok && darat < 2) gagal('Belakang jeti kena sentuh darat');
  if (d.tempat == 'subur' && o.ok && subur < 7) gagal('Sawah perlukan tanah subur di seberang sungai');
  const cx = x + d.s / 2, cy = y + d.s / 2, kira = (r, f) => { let n = 0; for (let j = Math.floor(cy - r); j <= cy + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) if (dalam(i, j) && f(idx(i, j))) n++; return n; };
  if (d.tempat == 'air' && o.ok && !kira(1.9, i => T[i] == P.LAUT || T[i] == P.SUNGAI)) gagal('Kena rapat dengan laut atau sungai');
  if (d.tempat == 'sungai' && o.ok && !kira(1.1, i => T[i] == P.SUNGAI)) gagal('Kena rapat dengan sungai');
  if (d.tempat == 'hutan' && o.ok && kira(4.5, i => pokok[i] > 0 && pokok[i] < 6) < 12) gagal('Pokok tak cukup di sekeliling');
  if (d.tempat == 'batu' && o.ok && kira(2.6, i => T[i] == P.BATU) < 4) gagal('Kena dekat kawasan berbatu');
  if (o.ok && S.wang < o.kos) gagal('Duit tak cukup, perlu ' + D.duit(o.kos));
  if (o.ok && jumlah('papan') < o.papan) gagal('Papan tak cukup, perlu ' + o.papan); if (o.ok && jumlah('batu') < o.batu) gagal('Batu tak cukup, perlu ' + o.batu); return o; }
// ---------- terusan. Jalan yang melintas jadi jambatan kecil
function semakTerusan(L) { const o = { ok: true, sebab: '', kos: 0, papan: 0, batu: 0, buruk: [], baru: [] }, gagal = (m, i) => { if (o.ok) { o.ok = false; o.sebab = m; } if (i != null) o.buruk.push(i); }; if (!terbuka('terusan')) gagal(kunciT('terusan'));
  for (const [x, y] of L) { const i = dalam(x, y) ? idx(x, y) : -1; if (i < 0 || !P.dalamRantau(x, y)) { gagal(HALANG.luar); continue; } if (parit[i]) continue; if (isi[i]) { gagal(HALANG.isi, i); continue; } if (pagar[i]) { gagal('Ada pagar di sini', i); continue; } if (T[i] == P.LAUT || T[i] == P.SUNGAI) { gagal('Dah ada air di sini', i); continue; } if (T[i] == P.TBUKIT) { gagal(HALANG.bukit, i); continue; } o.kos += B.terusan.kos + (jalan[i] ? 40 : 0) + (pokok[i] ? 5 : 0); o.batu += B.terusan.batu; o.baru.push([x, y]); }
  if (o.ok && !o.baru.length) gagal('Dah ada terusan'); if (o.ok && (S.tr || []).length + o.baru.length > 160) gagal('Had 160 petak terusan'); if (o.ok && S.wang < o.kos) gagal('Duit tak cukup, perlu ' + D.duit(o.kos)); if (o.ok && jumlah('batu') < o.batu) gagal('Batu tak cukup, perlu ' + o.batu); return o; }
function binaTerusan(L) { const c = semakTerusan(L); if (!c.ok) return c; S.wang -= c.kos; ambilStok('batu', c.batu); S.tr ??= []; for (const [x, y] of c.baru) { const i = idx(x, y); parit[i] = 1; pokok[i] = 0; delete S.tb[i]; S.tr.push(i); } vj++; beri('terusan', {}); return c; }
function buangTerusan(x, y) { const i = idx(x, y); if (!parit[i]) return false; parit[i] = 0; S.tr = S.tr.filter(j => j != i); vj++; beri('terusan', {}); return true; }
// ---------- pagar kayu. Pintu gerbang wujud sendiri bila jalan melintas pagar yang lurus
const adaPg = (i, L) => pagar[i] || (L && L.has(i));
function paksiPintu(i, L) { const x = i % N, y = i / N | 0, lurus = (a, b) => adaPg(a, L) && adaPg(b, L) && !jalan[a] && !jalan[b]; if (x > 0 && x < N - 1 && lurus(i - 1, i + 1)) return 'x'; if (y > 0 && y < N - 1 && lurus(i - N, i + N)) return 'y'; return ''; }
function semakPagar(L) { const o = { ok: true, sebab: '', kos: 0, papan: 0, batu: 0, buruk: [], baru: [] }, gagal = (m, i) => { if (o.ok) { o.ok = false; o.sebab = m; } if (i != null) o.buruk.push(i); }, set = new Set(L.filter(([x, y]) => dalam(x, y)).map(([x, y]) => idx(x, y))); if (!terbuka('pagar')) gagal(kunciT('pagar'));
  for (const [x, y] of L) { const i = dalam(x, y) ? idx(x, y) : -1; if (i < 0 || !P.dalamRantau(x, y)) { gagal(HALANG.luar); continue; } if (pagar[i]) continue; if (isi[i]) { gagal(HALANG.isi, i); continue; } if (parit[i]) { gagal('Ada terusan di sini', i); continue; } if (T[i] == P.LAUT || T[i] == P.SUNGAI) { gagal('Pagar tak boleh atas air', i); continue; } if (T[i] == P.TBUKIT) { gagal(HALANG.bukit, i); continue; } if (jalan[i] && !paksiPintu(i, set)) { gagal('Pintu gerbang perlu pagar lurus di kiri dan kanan jalan', i); continue; } o.kos += B.pagar.kos + (jalan[i] ? 60 : 0) + (pokok[i] ? 5 : 0); o.papan += B.pagar.papan; o.baru.push([x, y]); }
  if (o.ok && !o.baru.length) gagal('Dah ada pagar'); if (o.ok && S.wang < o.kos) gagal('Duit tak cukup, perlu ' + D.duit(o.kos)); if (o.ok && jumlah('papan') < o.papan) gagal('Papan tak cukup, perlu ' + o.papan); return o; }
function binaPagar(L) { const c = semakPagar(L); if (!c.ok) return c; S.wang -= c.kos; ambilStok('papan', c.papan); S.pg ??= []; for (const [x, y] of c.baru) { const i = idx(x, y); pagar[i] = 1; pokok[i] = 0; delete S.tb[i]; S.pg.push(i); } vj++; beri('pagar', {}); return c; }
function buangPagar(x, y) { const i = idx(x, y); if (!pagar[i]) return false; pagar[i] = 0; for (let ubah = true; ubah;) { ubah = false; for (const j of S.pg) if (pagar[j] && jalan[j] && !paksiPintu(j)) { pagar[j] = 0; ubah = true; } } S.pg = S.pg.filter(j => pagar[j]); vj++; beri('pagar', {}); return true; }
function letakJalan(x, y) { const i = idx(x, y); jalan[i] = 1; pokok[i] = 0; if (!S.jl.includes(i)) S.jl.push(i); }
function tambah(k, x, y) { for (let j = 0; j < B[k].s; j++) for (let i = 0; i < B[k].s; i++) delete S.tb[idx(x + i, y + j)]; const b = { id: S.idn++, k, x, y, s: {}, o: {}, w: 0, u: 0, hdp: 1 }; if (k == 'rumah') Object.assign(b, { lv: 0, p: 0, kny: .6, lap: 0, tm: 0, sd: 0, mb: -999, mi: -999, rp: (x + y) % 2 }); S.b.push(b); for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; } return b; }
function binaan(k, x, y) { const c = semak(k, x, y); if (!c.ok) return c; S.wang -= c.kos; ambilStok('papan', c.papan); ambilStok('batu', c.batu); const i = idx(x, y);
  if (k == 'jalan') { letakJalan(x, y); } else if (B[k].pokok) { S.tb[i] = B[k].pokok; pokok[i] = B[k].pokok; } else { c.b = tambah(k, x, y); if (k == 'rumah') c.b.p = 2; } segar(); kerahan(); beri('bina', { k, x, y }); return c; }
// senarai petak jalan sekali jalan: semua atau tiada
function semakJalan(L) { const o = { ok: true, sebab: '', kos: 0, papan: 0, batu: 0, buruk: [], baru: [] }; for (const [x, y] of L) { const i = dalam(x, y) ? idx(x, y) : -1; if (i >= 0 && jalan[i]) continue; const w = S.wang; S.wang = 1e9; const c = semak('jalan', x, y); S.wang = w; if (!c.ok && !c.sebab.startsWith('Papan')) { if (o.ok) { o.ok = false; o.sebab = c.sebab; } o.buruk.push(i); } o.kos += c.kos; o.papan += c.papan; o.baru.push([x, y]); }
  if (o.ok && !o.baru.length) { o.ok = false; o.sebab = 'Dah ada jalan'; } if (o.ok && S.wang < o.kos) { o.ok = false; o.sebab = 'Duit tak cukup, perlu ' + D.duit(o.kos); } if (o.ok && jumlah('papan') < o.papan) { o.ok = false; o.sebab = 'Jambatan perlu ' + o.papan + ' papan'; } return o; }
function binaJalan(L) { const c = semakJalan(L); if (!c.ok) return c; S.wang -= c.kos; ambilStok('papan', c.papan); for (const [x, y] of c.baru) { delete S.tb[idx(x, y)]; letakJalan(x, y); } segar(); kerahan(); beri('jalan', {}); return c; }
// stor terakhir tak boleh dirobohkan: bekalan kecemasan perlukan tempat
const bolehRoboh = b => !daulat() || b.k != 'istana' && !(b.k == 'balai' && S.b.some(q => q.k == 'istana')) && (!stor(b) || S.b.some(q => q != b && stor(q)));
function roboh(b) { if (!bolehRoboh(b)) return -1; const d = B[b.k], r = Math.round(d.kos / 2); S.wang += r; S.b = S.b.filter(q => q != b); for (const i of petak(b)) isi[i] = 0; const pulang = (g, n) => { for (const t of S.b) if (stor(t) && n > 0) { const q = Math.min(n, ruang(t, g)); t.s[g] = (t.s[g] || 0) + q; n -= q; } }; pulang('papan', (d.papan || 0) >> 1); pulang('batu', (d.batu || 0) >> 1); for (const g in b.s) pulang(g, b.s[g]); for (const g in b.o) pulang(g, b.o[g]);
  for (const k of S.k) { if (k.b == b.id) k.b = 0; if (k.ke == b.id) k.ke = 0; } S.k = S.k.filter(k => k.b || k.n); segar(); kerahan(); beri('roboh', { x: b.x, y: b.y, k: b.k }); return r; }
// pindah bangunan sedia ada: 10% kos, stok dan penduduk kekal
function pindah(b, x, y, cuba) { const lama = petak(b), d = B[b.k], had = d.had, perlu = d.perlu; for (const i of lama) isi[i] = 0; d.had = 0; d.perlu = null; const w = S.wang, p = d.papan, q = d.batu; S.wang = 1e9; d.papan = 0; d.batu = 0; const c = semak(b.k, x, y); S.wang = w; d.papan = p; d.batu = q; d.had = had; d.perlu = perlu; c.kos = Math.round(d.kos * .1) + (c.kos - d.kos); c.papan = c.batu = 0;
  if (c.ok && x == b.x && y == b.y) { c.ok = false; c.sebab = 'Pilih tempat baru'; } if (c.ok && S.wang < c.kos) { c.ok = false; c.sebab = 'Duit tak cukup, perlu ' + D.duit(c.kos); } if (!c.ok || cuba) { for (const i of lama) isi[i] = b.id; return c; } S.wang -= c.kos; b.x = x; b.y = y; for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; delete S.tb[i]; } segar(); kerahan(); beri('bina', { k: b.k, x, y }); return c; }
function buangJalan(x, y) { const i = idx(x, y); if (!jalan[i]) return false; jalan[i] = 0; S.jl = S.jl.filter(q => q != i); segar(); beri('jalan', {}); return true; }
function buangPokok(x, y) { const i = idx(x, y); if (!pokok[i] || S.wang < 5) return false; S.wang -= 5; pokok[i] = 0; S.tb[i] = 0; beri('jalan', {}); return true; }

/* ---------- logistik ---------- */
const datang = (id, g) => { let n = 0; for (const k of S.k) if (k.ke == id && k.g == g && k.n && k.f != 'balik') n += k.n; return n; };
const hadS = (b, g) => b.k == 'jeti' ? 60 : B[b.k].stor;
const ruang = (b, g) => Math.max(0, hadS(b, g) - (b.s[g] || 0) - datang(b.id, g));
const HADM = 12, HADK = 12;
const perluM = (b, g) => { const m = B[b.k].masuk; return m && m[g] && !b.rehat ? Math.max(0, HADM - (b.s[g] || 0) - datang(b.id, g)) : 0; };
const mahuJeti = (j, g) => { const p = S.dagang.pesan[g]; if (S.plb && p.m == 'transit') return 0; return p.m == 'jual' ? Math.max(0, Math.min(p.kuota, 60) - (j.s[g] || 0) - datang(j.id, g)) : 0; };
const darat = g => { let n = 0; for (const b of S.b) if (stor(b) && b.k != 'jeti') n += (b.s[g] || 0) + datang(b.id, g); return n; };
function tujuan(a, g, n, pt) { // destinasi terbaik untuk n barang g dari bangunan a (atau petak pt)
  const dari = pt || pintu(a); if (!dari.length) return null; const sb = b => b != a && pintu(b).length && laluan(dari, pintu(b)), C = [];
  const uji = (f, minm) => { let best = null, bd = 1e9; for (const b of S.b) { if (b == a) continue; const q = f(b); if (q < minm) continue; const l = sb(b); if (l && l.length < bd) { bd = l.length; best = { b, n: Math.min(n, q), l }; } } return best; };
  const asalStor = a && stor(a); let r = uji(b => perluM(b, g), Math.min(n, 2)); if (r) return r;
  const jt = b => b.k == 'jeti' && !(a && a.k == 'jeti') ? mahuJeti(b, g) : 0;
  if (asalStor && a.k != 'jeti') { const lebih = Math.min(a.s[g] || 0, darat(g) - S.dagang.pesan[g].simpan); if (lebih >= 1) { r = uji(jt, 1); if (r) { r.n = Math.min(r.n, lebih); return r; } } if (a.k == 'gudang' && D.BARANG[g].runcit) { r = uji(b => b.k == 'pasar' && (b.s[g] || 0) + datang(b.id, g) < 15 ? ruang(b, g) : 0, 1); if (r) return r; } return null; }
  if (!(a && a.k == 'jeti') && darat(g) >= S.dagang.pesan[g].simpan) { r = uji(jt, 1); if (r) return r; }
  if (D.BARANG[g].runcit) { r = uji(b => b.k == 'pasar' ? ruang(b, g) : 0, 1); if (r) return r; }
  return uji(b => (b.k == 'gudang' || b.k == 'pasar') ? ruang(b, g) : 0, 1); }
function hantar(b) { // cuba keluarkan satu kereta
  const d = B[b.k]; if (!d.gerobak || b.w < 1 || !pintu(b).length || S.k.filter(k => k.b == b.id).length >= d.gerobak) return; const sumber = d.stor ? b.s : b.o;
  const L = Object.keys(sumber).filter(g => sumber[g] >= 1).sort((p, q) => sumber[q] - sumber[p]);
  for (const g of L) { if (b.k == 'jeti' && (S.dagang.pesan[g].m == 'jual' || S.dagang.pesan[g].m == 'transit')) continue; const n = Math.min(D.LOT, Math.floor(sumber[g])); if (!d.stor && n < Math.min(4, d.keluar[g])) continue; const t = tujuan(b, g, n); if (!t || t.n < 1) continue;
    sumber[g] -= t.n; S.k.push({ id: S.idn++, b: b.id, ke: t.b.id, g, n: t.n, f: 'muat', t: 1, jl: t.l, i: 0 }); return; } }
function jalanKereta(k, dt) {
  if (k.f == 'muat') { if ((k.t -= dt) <= 0) k.f = 'pergi'; return; }
  if (k.f == 'punggah') { if ((k.t -= dt) > 0) return; const b = dgn(k.b); if (!b) { k.mati = 1; return; } const l = laluan([k.jl[k.jl.length - 1]], pintu(b)); if (!l) { k.mati = 1; return; } k.jl = l; k.i = 0; k.f = 'balik'; return; }
  const di = k.jl[Math.min(k.jl.length - 1, Math.round(k.i))];
  if (k.f == 'putus') { if ((k.t -= dt) > 0) return; k.t = 1.5; semula(k, di); return; }
  const nx = k.jl[Math.min(k.jl.length - 1, Math.floor(k.i) + 1)]; if (!jalan[nx] || !jalan[di] || (k.f == 'pergi' && !k.ke)) { k.i = Math.round(k.i); semula(k, di); return; }
  k.i += D.LAJU * dt; if (k.i < k.jl.length - 1) return; k.i = k.jl.length - 1;
  if (k.f == 'balik') { k.mati = 1; return; }
  const b = dgn(k.ke); if (!b || !pintu(b).includes(k.jl[k.jl.length - 1])) { semula(k, di); return; }
  b.s[k.g] = (b.s[k.g] || 0) + k.n; if (daulat() && (k.g == 'padi' || k.g == 'beras') && k.jl.some(i => T[i] == P.SUNGAI)) { if (!S.seberang) beri('seberang', { g: k.g, jumlah: k.n }); S.seberang += k.n; } if (k.g in D.BARANG) beri('sampai', { k: b.id, g: k.g, jumlah: k.n }); k.n = 0; k.f = 'punggah'; k.t = .8; }
function semula(k, di) { // cari laluan baru dari petak semasa; muatan tak pernah hilang
  let mula = jalan[di] ? [di] : jiran(di).filter(i => jalan[i]); if (k.n) { const b = dgn(k.ke); let l = b && mula.length ? laluan(mula, pintu(b)) : null; if (!l && mula.length) { const lama = k.ke; k.ke = 0; const t = tujuan(dgn(k.b) || null, k.g, k.n, mula); if (t && t.n >= k.n) { k.ke = t.b.id; l = t.l; } else k.ke = lama && dgn(lama) ? lama : 0; } if (l) { k.jl = l; k.i = 0; k.f = 'pergi'; return; } k.jl = [di]; k.i = 0; k.f = 'putus'; k.t = 1.5; return; }
  const b = dgn(k.b), l = b && mula.length ? laluan(mula, pintu(b)) : null; if (l) { k.jl = l; k.i = 0; k.f = 'balik'; } else k.mati = 1; }

/* ---------- penduduk dan kerja ---------- */
const URUT = ['pasar', 'jeti', 'nelayan', 'sawah', 'kilangpadi', 'gudang'];
let kerja = { ada: 0, guna: 0, minta: 0 };
function kerahan() { const ada = Math.floor(pop() * .6 * (S.hdp && hdp ? 1 - (1 - hdp.tenaga()) * (S.rky && S.hdp.h && S.hdp.h.j == 'demam' ? rky.kesan.demam() : 1) : 1)); let baki = ada, minta = 0; const L = S.b.filter(b => B[b.k].kerja).sort((a, b) => { const p = k => { const i = URUT.indexOf(k); return i < 0 ? 9 : i; }; return p(a.k) - p(b.k) || a.id - b.id; }); for (const b of L) { const m = b.rehat ? 0 : B[b.k].kerja; b.w = Math.min(m, baki); baki -= b.w; minta += m; } kerja = { ada, guna: ada - baki, minta }; }
const dekat = (b, k) => { const d = B[k], cx = b.x + 1, cy = b.y + 1; return S.b.some(q => q.k == k && q.w > 0 && Math.hypot(q.x + d.s / 2 - cx, q.y + d.s / 2 - cy) <= d.jejari + 1); };
function keperluan(b) { // keperluan rumah untuk naik ke tahap seterusnya
  const n = D.RUMAH[b.lv + 1], o = []; if (!n) return o; const ps = S.b.some(q => q.k == 'pasar' && sambung(b, q)); o.push({ k: 'pasar', t: 'Jalan ke pasar', ok: ps, baiki: 'jalan' }); o.push({ k: 'makan', t: 'Makanan cukup', ok: b.kny > .75, baiki: 'nelayan' }); o.push({ k: 'beras', t: 'Dapat beras', ok: S.t - b.mb < 150, baiki: 'kilangpadi' });
  if (b.lv == 0) o.push({ k: 'kerja', t: 'Ada kerja', ok: kerja.guna >= kerja.ada * .5, baiki: 'nelayan' });
  else if (daulat() && bdr) o.push(...bdr.perlu(b, dekat, S.t - b.mi < 150)); else { o.push({ k: 'ikan', t: 'Dapat ikan', ok: S.t - b.mi < 150, baiki: 'nelayan' }); o.push({ k: 'tahap', t: 'Jadi Pekan Pasar', ok: S.tahap >= n.tahap }); o.push({ k: 'air', t: 'Air bersih dekat', ok: dekat(b, 'menara'), baiki: 'menara' }); o.push({ k: 'warung', t: 'Warung dekat', ok: dekat(b, 'warung'), baiki: 'warung' }); o.push({ k: 'surau', t: 'Surau dekat', ok: dekat(b, 'surau') || daulat() && dekat(b, 'masjid'), baiki: 'surau' }); } return o; }
function rumah(b, dt) { const L = D.RUMAH[b.lv]; b.lap += b.p * D.MAKAN * dt;
  if (b.lap >= 1) { b.lap -= 1; const g1 = S.t - b.mb > S.t - b.mi ? 'beras' : 'ikan', g2 = g1 == 'beras' ? 'ikan' : 'beras'; let ok = 0; for (const g of [g1, g2]) { const q = S.b.find(q => q.k == 'pasar' && (q.s[g] || 0) >= 1 && sambung(b, q)); if (q) { q.s[g]--; S.wang += D.BARANG[g].runcit; S.statistik.makan++; b[g == 'beras' ? 'mb' : 'mi'] = S.t; ok = 1; break; } } b.kny = ok ? Math.min(1, b.kny + .2) : Math.max(0, b.kny - .2); }
  if (b.kny > .2) S.wang += b.p * L.cukai * (daulat() && S.ist ? ist.kesan.cukai() : 1) * (S.rky && rky ? rky.kesan.cukai() : 1) * (S.klg && klg ? klg.cukai() : 1) * (b.skl ? 1.25 : 1) * (S.hati >= 80 ? 1.1 : 1) * dt / 60; b.tm += dt;
  if (b.kny >= .5 && b.p < L.muat && b.tm > (b.kln ? 2.5 : 5) * (S.hati < 35 ? 2 : 1) * (S.klg && klg ? klg.cepat() : 1) && kerja.guna >= kerja.ada * .5) { b.p++; b.tm = 0; S.klg && klg && klg.masuk(); } else if (b.kny < .15 && b.p > 2 && b.tm > 10) { b.p--; b.tm = 0; } if (b.tm > 30) b.tm = 30; }
const bolehNaik = b => { const n = D.RUMAH[b.lv + 1]; return !!n && b.sd >= 20 && !b.waris; };
function naik(b) { const n = D.RUMAH[b.lv + 1]; if (!n) return { ok: false, sebab: 'Dah tahap tertinggi' }; if (b.sd < 20) return { ok: false, sebab: 'Keperluan belum cukup' }; if (S.wang < n.kos) return { ok: false, sebab: 'Duit tak cukup, perlu ' + D.duit(n.kos) }; for (const g of ['papan', 'batu']) if (jumlah(g) < n[g]) return { ok: false, sebab: D.BARANG[g].nama + ' tak cukup, perlu ' + n[g] }; S.wang -= n.kos; ambilStok('papan', n.papan); ambilStok('batu', n.batu); b.lv++; b.sd = 0; const sb = S.klg && klg ? klg.sumbang(b, n.kos) : 0; S.wang += sb; beri('naik', { x: b.x, y: b.y, lv: b.lv, sb }); return { ok: true, sb }; }

/* ---------- pengeluaran ---------- */
function keluar(b, dt) { const d = B[b.k]; if (!d.kitar || b.rehat || b.w < 1) return; if (!b.jln) { for (const g in d.keluar) if ((b.o[g] || 0) + d.keluar[g] > HADK) return; for (const g in d.masuk || {}) if ((b.s[g] || 0) < d.masuk[g]) return; for (const g in d.masuk || {}) b.s[g] -= d.masuk[g]; b.jln = 1; b.u = 0; }
  b.u += dt * (b.w / d.kerja) / d.kitar * (S.hdp && hdp ? hdp.kadar(b) : 1) * (S.klg && klg ? klg.kadar(b) : 1) * (S.brt && brt ? brt.kesan.kadar() : 1) * (daulat() && bdr ? bdr.kadar(b) : 1); if (b.u >= 1) { b.u = 0; b.jln = 0; for (const g in d.keluar) { b.o[g] = (b.o[g] || 0) + d.keluar[g]; S.statistik.hasil[g] = (S.statistik.hasil[g] || 0) + d.keluar[g]; } } }
function status(b) { const d = B[b.k]; if (b.rehat) return ['rehat', 'Direhatkan']; if (b.k == 'istana') return !pintu(b).length ? ['merah', 'Sambung jalan ke kaki bukit'] : S.ist && S.ist.hal ? ['emas', 'Ada perkara menunggu baginda'] : ['ok', 'Istana berjalan lancar']; if (b.k == 'balai') return !pintu(b).length ? ['merah', 'Sambung jalan ke kaki bukit'] : S.utusan && S.utusan.f == 'tunggu' ? ['emas', 'Utusan sedang menunggu'] : ['ok', 'Balai sedia menerima tetamu']; if (!pintu(b).length) return ['merah', 'Tak sambung jalan']; { const q = S.hdp && hdp && hdp.status(b); if (q) return q; } if (b.k == 'rumah') { if (!S.b.some(q => q.k == 'pasar' && sambung(b, q))) return ['merah', 'Jalan tak sampai pasar']; if (b.kny < .3) return ['merah', 'Kekurangan makanan']; return bolehNaik(b) ? ['emas', 'Sedia naik taraf'] : ['ok', 'Penduduk selesa']; }
  if (d.kerja && b.w < 1) return ['merah', 'Tiada pekerja, bina rumah lagi']; if (S.k.some(k => k.b == b.id && k.f == 'putus')) return ['merah', 'Kereta tersekat, jalan terputus'];
  if (d.kitar && !b.jln) { for (const g in d.masuk || {}) if ((b.s[g] || 0) < d.masuk[g]) return ['kuning', 'Tunggu ' + D.BARANG[g].nama.toLowerCase()]; const g = Object.keys(d.keluar)[0]; return tujuan(b, g, 1) ? ['kuning', 'Stor penuh, tunggu kereta'] : B2(b, g); }
  if (d.kerja && b.w < d.kerja) return ['kuning', 'Kurang pekerja (' + b.w + '/' + d.kerja + ')']; return ['ok', d.kitar ? 'Sedang bekerja' : 'Berjalan lancar']; }
function B2(b, g) { const n = D.BARANG[g].nama.toLowerCase(), olah = Object.keys(B).filter(k => B[k].masuk && B[k].masuk[g]); if (olah.length) return S.b.some(q => olah.includes(q.k) && sambung(b, q)) ? ['kuning', 'Kilang dah penuh ' + n + ', tambah kilang'] : ['merah', 'Tiada ' + B[olah[0]].nama + ' yang bersambung']; return S.b.some(q => stor(q) && sambung(b, q)) ? ['kuning', 'Stor bandar penuh ' + n + ', jual atau bina gudang'] : ['merah', 'Jalan tak sampai pasar']; }

/* ---------- dagang ---------- */
const hargaJual = g => Math.round(D.BARANG[g].harga * D.RAKAN.suka[g] * S.dagang.f[g]), hargaBeli = g => Math.round(D.BARANG[g].harga * D.RAKAN.untungJual * (2 - S.dagang.f[g]));
function urusNiaga() { const j = cari('jeti'); if (!j) return; const r = { t: S.t, jual: {}, beli: {}, untung: 0 }; let ada = 0;
  for (const g of kunci()) { const p = S.dagang.pesan[g]; if (p.m == 'jual') { const n = Math.min(Math.floor(j.s[g] || 0), p.kuota, D.RAKAN.muatan); if (n > 0) { const w = n * hargaJual(g); j.s[g] -= n; S.wang += w; S.jualan += w; r.jual[g] = [n, w]; r.untung += w; S.dagang.f[g] = Math.max(.65, S.dagang.f[g] - n * .003); ada = 1; } } }
  for (const g of kunci()) { const p = S.dagang.pesan[g]; if (p.m == 'beli') { const h = hargaBeli(g), kurang = Math.max(0, p.simpan - jumlah(g)), n = Math.min(kurang, p.kuota, ruang(j, g), Math.floor(S.wang / h)); if (n > 0) { const w = n * h; S.wang -= w; j.s[g] = (j.s[g] || 0) + n; r.beli[g] = [n, w]; r.untung -= w; ada = 1; } } }
  if (ada) { S.hantar++; if (daulat() && r.untung > 0) S.untung++; S.dagang.log.unshift(r); S.dagang.log.length = Math.min(S.dagang.log.length, 12); beri('niaga', r); } else beri('kosong', {}); }
function kapal(dt) { const k = S.kapal; for (const g of kunci()) { const sasar = 1 + .12 * Math.sin(S.t / 190 + g.length * 2.3 + g.charCodeAt(0)); S.dagang.f[g] += (sasar - S.dagang.f[g]) * dt / 160; }
  if (k.f == 'laut') { if (pel && daulat() && pel.buka()) return; if ((k.t -= dt) <= 0) { if (cari('jeti')) { k.f = 'masuk'; k.u = 0; k.siap = false; beri('kapal', {}); } else k.t = 10; } } else if (k.f == 'masuk') { if ((k.u += dt / 22) >= 1) { k.u = 1; k.f = 'sauh'; k.t = D.RAKAN.sauh; if (daulat()) beri('tiba', { ke: ++S.tiba }); } } else if (k.f == 'sauh') { k.t -= dt; if (!k.siap && k.t < D.RAKAN.sauh - 4) { k.siap = true; urusNiaga(); } if (k.t <= 0) { k.f = 'keluar'; k.u = 0; } } else if ((k.u += dt / 20) >= 1) { k.f = 'laut'; k.t = D.RAKAN.selang; } }
const kapalLagi = () => { const k = S.kapal, r = D.RAKAN; return k.f == 'laut' ? k.t + 22 : k.f == 'masuk' ? (1 - k.u) * 22 : k.f == 'sauh' ? 0 : (1 - k.u) * 20 + r.selang + 22; };
// bekalan kecemasan: sentiasa boleh, walaupun duit habis
function kecemasan() { if (S.bantu > 0) return { ok: false, sebab: 'Bantuan dalam perjalanan' }; if (S.sejuk > 0) return { ok: false, sebab: 'Boleh minta lagi dalam ' + Math.ceil(S.sejuk) + ' saat' }; const c = Math.min(150, Math.max(0, Math.floor(S.wang))); S.wang -= c; S.bantu = 15; S.sejuk = 180; return { ok: true, kos: c }; }

/* ---------- misi ---------- */
const MISI_P = [
  { t: 'Bina sawah di seberang sungai', d: 'Bina, Hasil, Sawah Padi. Letak rapat dengan jalan lepas jambatan.', k: 'sawah', ok: () => S.b.some(b => b.k == 'sawah'), h: 200 },
  { t: 'Sambung kilang padi ke pasar', d: 'Bina Kilang Padi tepi jalan yang sampai ke pasar dan sawah.', k: 'kilangpadi', ok: () => { const p = S.b.filter(b => b.k == 'pasar'); return S.b.some(b => b.k == 'kilangpadi' && p.some(q => sambung(b, q)) && S.b.some(s => s.k == 'sawah' && sambung(s, b))); }, h: 300 },
  { t: 'Jual beras lebihan di jeti', d: 'Buka Dagang, pilih Jual untuk beras. Kapal ambil sendiri.', k: 'dagang', ok: () => S.dagang.log.some(r => r.jual.beras), h: 300 },
  { t: 'Bina bangsal nelayan', d: 'Letak tepi laut atau sungai, sambung jalan.', k: 'nelayan', ok: () => (S.statistik.hasil.ikan || 0) > 0, h: 200 },
  { t: 'Naik taraf sebuah rumah', d: 'Rumah yang cukup makan beras akan tunjuk anak panah emas. Tekan rumah tu.', ok: () => S.b.some(b => b.k == 'rumah' && b.lv > 0), h: 300 },
  { t: 'Cecah 40 penduduk', d: 'Bina rumah baru dan pastikan ada kerja.', k: 'rumah', ok: () => pop() >= 40, h: 500 },
  { t: 'Buat papan sendiri', d: 'Kem Balak dekat hutan, lepas tu Kilang Papan.', k: 'pembalak', ok: () => (S.statistik.hasil.papan || 0) > 0, h: 400 },
  { t: 'Buka kuari batu', d: 'Cari kawasan berbatu di utara pekan.', k: 'kuari', ok: () => (S.statistik.hasil.batu || 0) > 0, h: 400 },
  { t: 'Jadikan Teluk Bayu sebuah pekan', d: '80 penduduk dan jualan RM2,000.', ok: () => S.tahap >= 1, h: 1000 },
  { t: 'Dirikan rumah kedai pertama', d: 'Perlu menara air, warung dan surau berdekatan.', ok: () => S.b.some(b => b.k == 'rumah' && b.lv > 1), h: 1500 },
];
const nyawa = (k, f) => S.b.some(b => b.k == k && (!f || f(b)));
const MISI_D = [
  { t: 'Bina bangsal nelayan', d: 'Letak tepi laut atau sungai, rapat dengan jalan.', k: 'nelayan', ok: () => (S.statistik.hasil.ikan || 0) > 0, h: 200 },
  { t: 'Buka Pasar Muara', d: 'Letak tepi jalan supaya rumah, bangsal dan pengkalan bersambung.', k: 'pasar', ok: () => S.b.some(p => p.k == 'pasar' && S.b.some(r => r.k == 'rumah' && sambung(r, p)) && S.b.some(n => n.k == 'nelayan' && sambung(n, p))), h: 300 },
  { t: 'Sambut dua keluarga lagi', d: 'Bina dua rumah. Lebih orang, lebih tangan bekerja.', k: 'rumah', ok: () => S.b.filter(b => b.k == 'rumah').length >= 5, h: 200 },
  { t: 'Buka sawah di tebing timur', d: 'Tanah subur ada di seberang jambatan. Letak rapat dengan jalan.', k: 'sawah', ok: () => nyawa('sawah'), h: 200 },
  { t: 'Dirikan lesung padi', d: 'Padi ditumbuk jadi beras. Sambung ke sawah dan pasar.', k: 'kilangpadi', ok: () => S.b.some(b => b.k == 'kilangpadi' && S.b.some(s => s.k == 'sawah' && sambung(s, b)) && S.b.some(p => p.k == 'pasar' && sambung(p, b))), h: 300 },
  { t: 'Ikut guni pertama ke seberang', d: 'Tengok pedati bawa hasil sawah melintas jambatan.', a: 'ikut', ok: () => S.seberang > 0 && (S.statistik.hasil.beras || 0) > 0, h: 200 },
  { t: 'Untung dari kapal pertama', d: 'Beras ni untuk keluarga atau untuk kapal? Kau tetapkan berapa disimpan dan berapa dijual.', k: 'dagang', ok: () => S.untung > 0, h: 300 },
  { t: 'Jadikan Muara sebuah Pekan', d: 'Semak syarat rumah, makanan dan dagang.', a: 'dunia', ok: () => S.tahap >= 1, h: 800 },
  { b: 1, t: 'Gali perigi pertama', d: 'Api yang dekat dengan perigi padam terus. Letak antara rumah dan tepi jalan.', k: 'perigi', ok: () => S.b.some(b => b.k == 'perigi' && pintu(b).length > 0), h: 250 },
  { t: 'Tempah Bukit Diraja', d: 'Simpan puncak bukit di tebing timur untuk istana.', a: 'istana', ok: () => !!S.bukit, h: 200 },
  { t: 'Bina Balai Penghadapan', d: 'Atas puncak bukit. Sambung jalan sampai tangga di kaki bukit.', a: 'istana', ok: () => S.b.some(b => b.k == 'balai' && pintu(b).length > 0), h: 500 },
  { t: 'Terima utusan pertama', d: 'Bila tiba, dia menghadap di balai. Jawapan kau direkod dalam Warkah Rakyat.', a: 'istana', ok: () => !!S.utusan && S.utusan.f == 'selesai', h: 300 },
  { t: 'Naik taraf lima rumah', d: 'Rumah yang cukup beras dan kerja akan tunjuk anak panah emas.', ok: () => S.b.filter(b => b.k == 'rumah' && b.lv > 0).length >= 5, h: 500 },
  { b: 1, t: 'Lahirkan keluarga mahir', d: 'Tekan sebuah rumah untuk kenal keluarganya. Yang kekal dengan satu kerja akan jadi mahir.', a: 'rakyat', ok: () => !!S.klg && Object.values(S.klg.r).some(r => r.m >= 45), h: 400 },
  { t: 'Papan dan batu sendiri', d: 'Tempat balak dekat hutan, bengkel papan, dan kuari di kawasan berbatu.', k: 'pembalak', ok: () => (S.statistik.hasil.papan || 0) > 0 && (S.statistik.hasil.batu || 0) > 0, h: 600 },
  { t: 'Lantik Syahbandar', d: 'Bina Rumah Syahbandar supaya kapal dari banyak negeri boleh singgah.', k: 'syahbandar', ok: () => pel.buka(), h: 600 },
  { t: 'Tetapkan dasar pelabuhan', d: 'Lihat anggaran hasil dulu, kemudian tandatangan duti dan yuran.', a: 'dasar', ok: () => !!S.plb && S.plb.sah > 0, h: 300 },
  { t: 'Jaga kuala', d: 'Menara kawal dekat pengkalan kurangkan bahaya dan tarik lebih banyak kapal.', k: 'kawal', ok: () => S.b.some(b => b.k == 'kawal' && b.w > 0), h: 400 },
  { t: 'Untung sebagai orang tengah', d: 'Pilih Pusing untuk lada atau kain: beli dari satu kapal, jual kepada kapal lain.', a: 'dagang', ok: () => !!S.plb && S.dagang.log.some(r => r.jual.lada || r.jual.kain), h: 600 },
  { t: 'Lancang pertama', d: 'Bina Limbungan, kemudian siapkan lancang pengiring.', k: 'limbungan', ok: () => !!S.plb && S.plb.lancang > 0, h: 600 },
  { t: 'Hantar lancang berdagang', d: 'Muat barang, pilih pelabuhan, dan bawa balik sesuatu yang berharga.', a: 'lancar', ok: () => !!S.plb && (S.plb.lyrN || 0) > 0, h: 600 },
  { t: 'Kenali kuasa sekeliling', d: 'Buka Nusantara, pilih satu negeri dan hantar utusan.', a: 'nusantara', ok: () => !!S.alam && (!!S.alam.utus || Object.values(S.alam.r).some(r => r.hd || r.dg || r.sb)), h: 400 },
  { t: 'Ikat perjanjian dagang', d: 'Hubungan 20 ke atas. Hadiah dan dagangan yang jujur membantu.', a: 'nusantara', ok: () => !!S.alam && Object.values(S.alam.r).some(r => r.dg), h: 700 },
  { t: 'Jadikan Muara sebuah Negeri', d: 'Semak syarat pelabuhan, rumah dan kestabilan.', a: 'dunia', ok: () => S.tahap >= 2, h: 1500 },
  { b: 1, t: 'Beri tanah kepada saudagar', d: 'Kapal yang kerap singgah membawa saudagar yang mahu menetap. Jawab permohonan mereka.', a: 'rakyat', ok: () => !!S.rky && Object.values(S.rky.km).some(r => r.iz), h: 900 },
  { b: 1, t: 'Tegakkan keadilan', d: 'Bina Balai Temenggung dan turunkan jenayah ke 35% atau kurang.', k: 'pengadilan', ok: () => !!S.rky && S.rky.jy <= 35 && S.b.some(b => b.k == 'pengadilan' && b.w > 0), h: 1000 },
  { b: 1, t: 'Kuasai satu ilmu', d: 'Bina Madrasah, pilih satu ilmu dan tunggu guru selesai mengkaji.', k: 'madrasah', ok: () => !!S.rky && S.rky.il.length > 0, h: 1200 },
  { t: 'Bina Istana Kayu', d: 'Kumpul 45 papan dan 20 batu. Balai digeser sendiri supaya muat di puncak.', a: 'istana', ok: () => !!S.ist, h: 1200 },
  { t: 'Lantik lima pembesar', d: 'Pilih ikut kemahiran. Yang paling mahir tak semestinya paling setia.', a: 'istana', ok: () => ist.bilJawat() >= 5, h: 800 },
  { t: 'Pastikan ada pewaris', d: 'Perkahwinan diraja, kemudian namakan anakanda sebagai pewaris.', a: 'istana', ok: () => !!S.ist && !!S.ist.waris, h: 1000 },
  { b: 1, t: 'Adakan keramaian', d: 'Perarakan dari pasar. Rakyat gembira dan lebih banyak kapal singgah.', a: 'rakyat', ok: () => !!S.rky && (S.rky.rt > 0 || S.rky.rs > 0), h: 700 },
  { t: 'Jadikan Melaka sebuah Kesultanan', d: 'Semak syarat istana, pembesar, pewaris dan perjanjian.', a: 'dunia', ok: () => S.tahap >= 3, h: 2500 },
  { t: 'Amankan selat', d: 'Menang satu pertempuran dan turunkan bahaya selat ke 25% atau kurang.', a: 'tentera', ok: () => !!S.arm && S.arm.menang > 0 && pel.bahaya() <= 25, h: 1500 },
  { t: 'Pertahankan Melaka', d: 'Bina Berek Hulubalang, latih tiga pasukan dan patahkan satu serangan darat.', a: 'tentera', ok: () => !!S.drt && S.drt.menang > 0 && S.drt.pas.length + drt.luar.pas() >= 3, h: 1800 },
  { b: 1, t: 'Hantar perisik pertama', d: 'Buka satu negeri dalam Dunia, upah perisik dan intip niat mereka.', a: 'nusantara', ok: () => !!S.rsk && (S.rsk.log.length > 0 || Object.keys(S.rsk.th).length > 0), h: 1200 },
  { t: 'Belayar sebagai kuasa selat', d: 'Hantar ekspedisi: bantu sahabat yang dikepung, atau tundukkan musuh.', a: 'dunia', ok: () => !!S.eks && S.eks.menang > 0, h: 2000 },
  { t: 'Bina sebuah Empayar', d: 'Dua negeri bernaung dan rakyat yang kekal percaya.', a: 'dunia', ok: () => S.tahap >= 4, h: 4000 },
  { b: 1, t: 'Ganti pagar dengan batu', d: 'Naik taraf sekurang-kurangnya 10 petak pagar dalam Tentera, tab Kota.', a: 'tentera', ok: () => !!S.drt && (S.drt.bt || []).length >= 10, h: 2500 },
  { t: 'Hantar jong merentas lautan', d: 'Bina jong di Limbungan dan bawa pulang barang mewah pertama.', a: 'dunia', ok: () => !!S.jauh && Object.values(S.jauh.tj).some(r => r.n > 0), h: 2500 },
  { t: 'Jadi Kuasa Dunia', d: 'Tiga pangkalan dagang, pengaruh yang luas dan keputusan tentang Feringgi.', a: 'dunia', ok: () => S.tahap >= 5, h: 8000 },
  { b: 1, t: 'Jawab empat kuasa dari jauh', d: 'Uthmaniyah, Sepanyol, Belanda dan Inggeris akan datang seorang demi seorang.', a: 'dunia', ok: () => !!S.brt && Object.values(S.brt.r).every(r => r.f == 'tamat'), h: 6000 },
  { b: 1, t: 'Tinggalkan warisan', d: 'Kumpul 360 mata warisan dan kekalkan kestabilan 70%. Buka Warisan untuk lihat lima tiang.', a: 'warisan', ok: () => !!S.wrs && !!S.wrs.tamat, h: 10000 },
  { b: 1, t: 'Alirkan air ke sawah', d: 'Bina Pintu Air di tepi sungai dan seret terusan sampai dekat dengan sawah.', k: 'pintuair', ok: () => !!bdr && S.b.some(b => b.k == 'sawah' && bdr.basah(b)), h: 1500 },
  { b: 1, t: 'Tiga Rumah Berada', d: 'Rumah Kampung yang dekat dengan air, gerai dan surau boleh naik lagi.', ok: () => S.b.filter(b => b.k == 'rumah' && b.lv > 1).length >= 3, h: 2500 },
  { b: 1, t: 'Kalahkan pesaing dagang', d: 'Singkirkan atau berkongsi dengan satu pangkalan pesaing di pelabuhan jauh.', a: 'dunia', ok: () => !!S.zmn && (Object.keys(S.zmn.pk).length > 0 || Object.keys(S.zmn.am).length > 0), h: 4000 },
  { b: 1, t: 'Lalui empat zaman', d: 'Empat peristiwa besar akan tiba. Lihat Garis zaman dalam Warisan.', a: 'warisan', ok: () => !!zmn && zmn.selesai() >= 4, h: 12000 },
];
// simpanan sebelum 2.1.0 kira misi tanpa yang bertanda b: pindahkan ke misi yang sama dalam senarai baru
const pindahMisi = i => { const L = MISI_D.map((m, j) => m.b ? -1 : j).filter(j => j >= 0); return i < L.length ? L[i] : L[L.length - 1] + 1; };
const misi = () => daulat() ? MISI_D : MISI_P;
/* ---------- DAULAT: tahap, bukit, utusan, amaran ---------- */
const makanan = () => jumlah('ikan') + jumlah('beras');
function syaratTahap() { // syarat untuk tahap seterusnya, setiap satu dengan cara capai
  const n = D.TAHAP[S.tahap + 1]; if (!n || n.nanti) return []; if (!n.syarat) return [{ t: 'Penduduk', ada: pop(), perlu: n.pop, ok: pop() >= n.pop }, { t: 'Jualan', ada: S.jualan, perlu: n.jualan, ok: S.jualan >= n.jualan }];
  const q = n.syarat, r = S.b.filter(b => b.k == 'rumah' && b.p >= 4).length, m = makanan(), caraR = kerja.guna < kerja.ada * .5 ? 'Ramai tak ada kerja, jadi keluarga baru tak mahu menetap. Buka tempat kerja dulu.' : 'Bina rumah dekat jalan pasar. Empat penghuni dikira penuh.';
  if (q.pengaruh) { const J = S.jauh, pg = jauh && J ? jauh.pengaruh().n : 0, bp = jauh ? jauh.bilP() : 0, sl = J && J.luar.f == 'tamat' ? 1 : 0; return [{ k: 'pang', t: 'Pangkalan dagang', ada: bp, perlu: q.pang, ok: bp >= q.pang, cara: 'Hantar jong, naikkan kepercayaan, kemudian buka pangkalan.', buka: 'dunia' }, { k: 'pengaruh', t: 'Pengaruh', ada: pg, perlu: q.pengaruh, ok: pg >= q.pengaruh, cara: 'Pangkalan, sahabat, naungan dan barang mewah.', buka: 'dunia' }, { k: 'luar', t: 'Urusan Feringgi selesai', ada: sl, perlu: 1, ok: !!sl, cara: 'Mereka datang selepas pangkalan pertama dibuka.', buka: 'dunia' }, { k: 'hati', t: 'Kestabilan', ada: S.hati || 0, perlu: q.hati, ok: (S.hati || 0) >= q.hati, cara: 'Lihat Apa kata rakyat.', buka: 'rakyat' }]; }
  if (q.wil) { const E = S.eks, w = eks ? eks.bil() : 0, m = E ? E.menang : 0, p = S.drt ? S.drt.pas.length + drt.luar.pas() : 0; const sb = S.alam ? Object.values(S.alam.r).filter(r => r.sb).length : 0, mk = w * 2 + sb; return [{ k: 'wil', t: 'Mata naungan dan sahabat', ada: mk, perlu: q.wil * 2, ok: mk >= q.wil * 2, cara: 'Negeri bernaung 2 mata, ikatan persahabatan 1 mata. Jalan damai pun boleh.', buka: 'dunia' }, { k: 'menang', t: 'Ekspedisi berjaya', ada: m, perlu: q.menang, ok: m >= q.menang, cara: 'Membantu sahabat dan memadam pemberontakan juga dikira.', buka: 'dunia' }, { k: 'pas', t: 'Pasukan darat', ada: p, perlu: q.pas, ok: p >= q.pas, cara: 'Latih di Berek Hulubalang.', buka: 'tentera' }, { k: 'hati', t: 'Kestabilan', ada: S.hati || 0, perlu: q.hati, ok: (S.hati || 0) >= q.hati, cara: 'Lihat Apa kata rakyat.', buka: 'rakyat' }]; }
  if (q.istana) { const I = S.ist, j = ist.bilJawat(), w = I && I.waris ? 1 : 0, ik = S.alam ? Object.values(S.alam.r).reduce((a, e) => a + (e.dg ? 1 : 0) + (e.sb ? 1 : 0), 0) : 0; return [{ k: 'istana', t: 'Istana Kayu', ada: I ? 1 : 0, perlu: 1, ok: !!I, cara: 'Bina dalam panel Istana, sambung jalan ke kaki bukit.', buka: 'istana' }, { k: 'jawat', t: 'Pembesar dilantik', ada: j, perlu: q.jawat, ok: j >= q.jawat, cara: 'Lantik dari senarai calon.', buka: 'istana' }, { k: 'waris', t: 'Pewaris dinamakan', ada: w, perlu: 1, ok: !!w, cara: I && I.ratu ? 'Tunggu anakanda lahir, kemudian namakan pewaris.' : 'Baginda perlu berkahwin dulu.', buka: 'istana' }, { k: 'ikat', t: 'Perjanjian dengan kuasa lain', ada: ik, perlu: q.ikat, ok: ik >= q.ikat, cara: 'Perjanjian dagang atau persahabatan.', buka: 'dunia' }, { k: 'hati', t: 'Kestabilan', ada: S.hati || 0, perlu: q.hati, ok: (S.hati || 0) >= q.hati, cara: 'Lihat Apa kata rakyat.', buka: 'rakyat' }]; }
  if (q.syahbandar) { const p = S.plb || { lawat: 0, hasil: 0 }, ada = pel.buka() ? 1 : 0; return [{ k: 'syahbandar', t: 'Rumah Syahbandar', ada, perlu: 1, ok: !!ada, cara: S.utusan && S.utusan.f == 'selesai' ? 'Bina dan sambung jalan, pastikan ada pekerja.' : 'Terima utusan pertama di balai dulu.', bina: terbuka('syahbandar') ? 'syahbandar' : '' }, { k: 'rumah', t: 'Rumah berpenghuni', ada: r, perlu: q.rumah, ok: r >= q.rumah, cara: caraR, bina: 'rumah' }, { k: 'lawat', t: 'Kunjungan kapal pelabuhan', ada: p.lawat, perlu: q.lawat, ok: p.lawat >= q.lawat, cara: 'Naikkan daya tarikan pelabuhan.', buka: 'dagang' }, { k: 'hasil', t: 'Hasil duti dan yuran', ada: Math.floor(p.hasil), perlu: q.hasil, ok: p.hasil >= q.hasil, cara: 'Duti sederhana, kapal ramai.', buka: 'dagang' }, { k: 'hati', t: 'Kestabilan', ada: S.hati || 0, perlu: q.hati, ok: (S.hati || 0) >= q.hati, cara: 'Lihat Apa kata rakyat.', buka: 'rakyat' }]; }
  return [{ k: 'rumah', t: 'Rumah berpenghuni', ada: r, perlu: q.rumah, ok: r >= q.rumah, cara: caraR, bina: 'rumah' },
    { k: 'makan', t: 'Simpanan makanan', ada: m, perlu: q.makan, ok: S.makanOk >= q.tahan, cara: m < q.makan ? 'Ikan dan beras kena cecah ' + q.makan + '. Kalau semua dijual, naikkan "Simpan untuk bandar" dalam Dagang.' : S.makanOk >= q.tahan ? 'Bekalan terjamin.' : 'Kekalkan ' + Math.ceil(q.tahan - S.makanOk) + ' saat lagi.', buka: 'dagang' },
    { k: 'niaga', t: 'Kunjungan kapal yang untung', ada: S.untung, perlu: q.niaga, ok: S.untung >= q.niaga, cara: 'Tetapkan jualan dalam Dagang, kemudian tunggu kapal.', buka: 'dagang' }]; }
function tempahBukit() { if (!daulat() || S.bukit) return { ok: false, sebab: 'Bukit dah ditempah' }; if (S.tahap < 1) return { ok: false, sebab: 'Buka bila jadi Pekan' }; S.bukit = 1; beri('bukit', {}); return { ok: true }; }
function utusanHidup(dt) { const q = S.utusan; if (!q) { const b = cari('balai'); if (S.tahap >= 1 && b && pintu(b).length) S.utusan = { f: 'jalan', t: DLT.UTUSAN.tunggu }; } else if (q.f == 'jalan' && (q.t -= dt) <= 0) { q.f = 'tunggu'; q.t = 0; beri('utusan', {}); } }
// pilihan dikira sekali sahaja: fasa bertukar sebelum apa-apa bayaran
function jawabUtusan(pilih) { const q = S.utusan, U = DLT.UTUSAN; if (!daulat() || !q || q.f != 'tunggu') return { ok: false, sebab: 'Tiada utusan menunggu' }; if (pilih != 'jual' && pilih != 'simpan') return { ok: false, sebab: 'Pilihan tak sah' };
  if (pilih == 'jual' && jumlah('beras') < U.beras) return { ok: false, sebab: 'Beras belum cukup, ada ' + Math.floor(jumlah('beras')) + ' daripada ' + U.beras };
  const w0 = S.wang, b0 = jumlah('beras'), h0 = S.hati; q.f = 'selesai'; q.pilih = pilih; q.t = S.t; if (pilih == 'jual') { ambilStok('beras', U.beras); S.wang += U.beras * U.harga; S.restu += U.restuJual; } else S.restu += U.restuSimpan; kiraHati();
  const r = { ok: true, pilih, wang: S.wang - w0, beras: jumlah('beras') - b0, hati: S.hati - h0 }; q.kesan = { wang: r.wang, beras: r.beras, hati: r.hati }; beri('jawabUtusan', r); return r; }
function amaranMakan() { const n = S.notis, A = DLT.AMARAN, p = pop(), m = makanan(); if (!p || S.t < 40) return; if (!n.makan && m < Math.max(A.lantai, p * A.bawah) && S.t - n.t > A.rehat) { n.makan = 1; n.t = S.t; beri('amaran', { stok: Math.floor(m), minit: m / (p * D.MAKAN * 60) }); } else if (n.makan && m > Math.max(A.lantai * 2, p * A.pulih)) n.makan = 0; }
const tahun = () => daulat() ? DLT.tahunMula + Math.floor(S.t / DLT.setahun) : 1 + Math.floor(S.t / 120);
// punca sebenar sesuatu bangunan tersekat: { lihat: id } atau { bina: kunci } atau { jalan: 1 } atau { kereta: id }
function punca(b) { const d = B[b.k], [w] = status(b); if (w == 'ok' || w == 'emas' || w == 'rehat') return null; if (!pintu(b).length) return { jalan: 1, t: 'Sambung jalan' }; if (S.hdp && hdp) { if (hdp.membakar(b)) return { buka: 'cuaca', t: 'Padamkan api' }; if (hdp.rosak(b)) return { baiki: b.id, t: 'Baiki sekarang, ' + D.duit(hdp.C.duitB) + ' dan ' + hdp.C.papanB + ' papan' }; }
  const pekat = S.k.find(k => k.b == b.id && k.f == 'putus'); if (pekat) return { kereta: pekat.id, t: 'Tunjuk pedati tersekat' }; const cariB = k => { const L = S.b.filter(q => q.k == k); const q = L.find(q => sambung(b, q)) || L[0]; return q ? sambung(b, q) ? { lihat: q.id, t: 'Lihat ' + B[k].nama } : { jalan: 1, lihat: q.id, t: 'Sambung jalan ke ' + B[k].nama } : { bina: k, t: 'Bina ' + B[k].nama }; };
  if (b.k == 'rumah') { const p = S.b.find(q => q.k == 'pasar' && sambung(b, q)); return p ? (nyawa('nelayan') ? { lihat: p.id, t: 'Lihat stok pasar' } : { bina: 'nelayan', t: 'Bina Bangsal Nelayan' }) : cariB('pasar'); }
  if (d.kerja && b.w < d.kerja) return { bina: 'rumah', t: 'Tambah rumah untuk pekerja' };
  if (d.kitar && !b.jln) { for (const g in d.masuk || {}) if ((b.s[g] || 0) < d.masuk[g]) { const a = Object.keys(B).find(k => B[k].keluar && B[k].keluar[g]); if (a) return cariB(a); } const g = Object.keys(d.keluar)[0]; if (!tujuan(b, g, 1)) { const o = Object.keys(B).find(k => B[k].masuk && B[k].masuk[g]); return o ? (S.b.some(q => q.k == o && sambung(b, q)) ? { bina: o, t: 'Tambah ' + B[o].nama } : cariB(o)) : S.b.some(q => q.k == 'pasar' && sambung(b, q)) ? { buka: 'dagang', t: 'Jual lebihan' } : cariB('pasar'); } const k = S.k.find(k => k.b == b.id); if (k) return { kereta: k.id, t: 'Ikut pedati' }; }
  return null; }
// suka hati penduduk: senarai sebab sebenar, dipakai oleh cukai, kemasukan penduduk dan group chat
function suasana() { const R = S.b.filter(b => b.k == 'rumah'), n = R.length || 1, liput = k => R.filter(b => dekat(b, k)).length / n; let ny = 0, lv = 0; for (const b of R) { ny += b.kny; lv += b.lv; } const kj = kerja.ada ? Math.min(1, kerja.guna / kerja.ada / .7) : 1, o = [];
  const t = (k, nama, mata, v, saran) => o.push({ k, nama, mata: Math.round(mata * v), had: mata, ok: v >= .6, saran });
  t('makan', 'Makanan', 36, ny / n, 'Makan dulu. Perut kosong, semua benda jadi salah'); t('kerja', 'Kerja', 18, kj, 'Bagi orang kerja. Duduk saja ni yang buat fikir bukan-bukan'); t('warung', 'Tempat lepak', 9, liput('warung'), daulat() ? 'Buat la gerai dekat dengan rumah. Ada tempat berborak' : 'Buat la warung dekat dengan rumah. Hilang sikit stres'); t('surau', 'Surau', 9, daulat() ? R.filter(b => dekat(b, 'surau') || dekat(b, 'masjid')).length / n : liput('surau'), 'Surau dekat dengan rumah, itu yang orang tua-tua minta'); if (S.tahap > 0 && !daulat()) { t('klinik', 'Klinik', 6, liput('klinik'), 'Klinik kena ada. Sakit tak pilih hari'); t('sekolah', 'Sekolah', 6, liput('sekolah'), 'Fikirkan sekolah budak-budak tu'); } t('rumah', 'Rumah selesa', 8, Math.min(1, lv / n), 'Rumah kami ni dah patut dibaiki'); return o; }
function kiraHati() { const L = suasana(), had = L.reduce((a, q) => a + q.had, 0), m = L.reduce((a, q) => a + q.mata, 0); S.hati = Math.max(0, Math.min(100, Math.round(8 + m / had * 82 + (S.smb && Number.isFinite(S.smb.bonus) ? S.smb.bonus : 0) + (S.restu || 0) + (S.ist ? ist.kesan.kestabilan() : 0) + (S.jauh && jauh ? jauh.kesan.hati() : 0) + (S.hdp && hdp ? hdp.hati() : 0) + (S.rky && rky ? rky.kesan.hati() : 0) + (daulat() && bdr ? bdr.hati() : 0)))); }
// pagar yang dirobohkan musuh: pulangkan semua petak yang hilang, termasuk pintu yang tak lagi bersokong
function runtuhPagar(i) { const L = S.pg.slice(); buangPagar(i % N, i / N | 0); return L.filter(j => !pagar[j]); }
const apiL = { S: () => S, grid: () => ({ T, isi, jalan, pagar, pokok, vj }), runtuh: runtuhPagar, semakPagar: L => semakPagar(L), binaPagar: L => binaPagar(L), D, pop, makanan, jumlah, darat, ruang, dgn, pintu, beri, ambil: (g, n) => jumlah(g) >= n && ambilStok(g, n), rekod: r => { S.hantar++; if (r.untung > 0) S.untung++; S.dagang.log.unshift(r); S.dagang.log.length = Math.min(S.dagang.log.length, 12); beri('niaga', r); if (S.alam && r.p && r.untung > 0) { const k = Object.keys(pel.PORT).find(k => pel.PORT[k].nama == r.p); if (k) { alam.ubah(k, .6); rky && rky.lawat(k); } } }, cari: k => cari(k) };
// istana dan balai berkongsi puncak: balai digeser ke kanan supaya dua-dua muat
const PUNCAK = { istana: [24, 14], balai: [28, 14] };
function semakIstana() { const b = cari('balai'), d = B.istana; if (!terbuka('istana')) return { ok: false, sebab: kunciT('istana') }; if (cari('istana')) return { ok: false, sebab: 'Istana dah ada' }; if (S.wang < d.kos) return { ok: false, sebab: 'Duit tak cukup, perlu ' + D.duit(d.kos) }; for (const g of ['papan', 'batu']) if (jumlah(g) < d[g]) return { ok: false, sebab: (g == 'papan' ? 'Papan' : 'Batu') + ' tak cukup, ada ' + Math.floor(jumlah(g)) + ' daripada ' + d[g] }; return { ok: true }; }
function binaIstana() { const c = semakIstana(); if (!c.ok) return c; const b = cari('balai'), lama = [b.x, b.y], isiB = () => { for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; delete S.tb[i]; } }; for (const i of petak(b)) isi[i] = 0; [b.x, b.y] = PUNCAK.balai; isiB(); const r = semak('istana', ...PUNCAK.istana); if (!r.ok) { for (const i of petak(b)) isi[i] = 0; [b.x, b.y] = lama; isiB(); return r; } segar(); return binaan('istana', ...PUNCAK.istana); }
const pel = G.PELABUHAN ? G.PELABUHAN(apiL) : null, alam = G.ALAM ? G.ALAM(apiL, pel) : null, ist = G.ISTANA ? G.ISTANA(apiL, pel, alam) : null; if (ist && pel) { const b0 = pel.luar.bahaya; pel.luar.bahaya = () => b0() + ist.kesan.bahaya(); pel.luar.tarikan = ist.kesan.tarikan; alam.luar.gerun = ist.kesan.gerun; }
const arm = G.ARMADA && pel ? G.ARMADA(apiL, pel, ist) : null; if (arm) { const b1 = pel.luar.bahaya; pel.luar.bahaya = () => b1() + arm.bahaya(); pel.luar.sibuk = () => arm.sibuk('l'); pel.luar.tahan = arm.tahan; }
const drt = G.DARAT && arm ? G.DARAT(apiL, pel, alam, ist, arm) : null, eks = G.EKSPEDISI && drt ? G.EKSPEDISI(apiL, pel, alam, ist, arm, drt) : null, jauh = G.JAUH && eks ? G.JAUH({ ...apiL, tahun: () => tahun() }, pel, alam, ist, arm, drt, eks) : null; if (jauh) { const t0 = pel.luar.tarikan; pel.luar.tarikan = () => t0() + jauh.kesan.tarikan(); arm.luar.meriam = jauh.kesan.meriam; drt.luar.meriam = jauh.kesan.meriam; }
const hdp = G.HIDUP && drt ? G.HIDUP(apiL, pel, arm, drt) : null;
const rky = G.RAKYAT && hdp ? G.RAKYAT({ ...apiL, kerja: () => kerja }, pel, alam, ist, drt, hdp) : null; if (rky) { const t1 = pel.luar.tarikan, b2 = pel.luar.bahaya; pel.luar.tarikan = () => t1() + rky.kesan.tarikan(); pel.luar.bahaya = () => b2() + rky.kesan.bahaya(); }
const klg = G.KELUARGA && rky ? G.KELUARGA(apiL) : null, rsk = G.RISIK && rky ? G.RISIK(apiL, alam, ist, rky, hdp) : null, brt = G.BARAT && jauh ? G.BARAT({ ...apiL, tahun: () => tahun() }, jauh, drt) : null; if (brt) { const t2 = pel.luar.tarikan, m0 = jauh.kesan.meriam; pel.luar.tarikan = () => t2() + brt.kesan.tarikan(); arm.luar.meriam = drt.luar.meriam = () => m0() || brt.kesan.meriam(); }
const wrs = G.WARISAN && brt ? G.WARISAN(apiL, { ist, jauh, eks, klg }) : null;
const lt = G.LAUT && rsk ? G.LAUT(apiL, { pel, alam, ist, arm, drt, eks, jauh, rsk }) : null;
const bdr = G.BANDAR && hdp ? G.BANDAR(apiL, hdp) : null; if (bdr) { hdp.luar.air = bdr.disiram; hdp.luar.sawah = bdr.basah; drt.luar.besi = bdr.pas; if (rky) { rky.luar.ilmu = bdr.ilmu; rky.luar.jenayah = bdr.jenayah; } }
const zmn = G.ZAMAN && bdr && rsk ? G.ZAMAN({ ...apiL, tahun: () => tahun() }, { alam, ist, drt, eks, jauh, rsk, bdr }) : null; if (zmn) { jauh.luar.faktor = zmn.faktor; const t3 = pel.luar.tarikan; pel.luar.tarikan = () => t3() + zmn.tarikan(); }
let kira = 0;
function langkah() { const dt = D.LANGKAH; S.t += dt; for (const b of S.b) b.k == 'rumah' ? rumah(b, dt) : keluar(b, dt); for (const k of S.k) jalanKereta(k, dt); if (S.k.some(k => k.mati)) S.k = S.k.filter(k => !k.mati); kapal(dt); if (S.sejuk > 0) S.sejuk -= dt;
  if (S.bantu > 0 && (S.bantu -= dt) <= 0) { S.bantu = 0; const b = cari('pasar') || cari('jeti'); if (b) { b.s.beras = (b.s.beras || 0) + 20; if (jumlah('papan') < 10) b.s.papan = (b.s.papan || 0) + 15; beri('bantuan', {}); } }
  if (daulat()) { pel.langkah(dt); alam.langkah(dt); ist.langkah(dt); arm && arm.langkah(dt); drt && drt.langkah(dt); eks && eks.langkah(dt); jauh && jauh.langkah(dt); hdp && hdp.langkah(dt); rky && rky.langkah(dt); klg && klg.langkah(dt); rsk && rsk.langkah(dt); brt && brt.langkah(dt); wrs && wrs.langkah(dt); lt && lt.langkah(dt); zmn && zmn.langkah(dt); } if (Math.round(S.t / dt) % 4 == 0) { kerahan(); kiraHati(); for (const b of S.b) if (b.k == 'rumah') { const L = keperluan(b); b.sd = L.length && L.every(q => q.ok) ? Math.min(60, b.sd + 1) : Math.max(0, b.sd - 2); if (Math.round(S.t) % 5 == 0) { b.skl = dekat(b, 'sekolah') ? 1 : 0; b.kln = dekat(b, 'klinik') ? 1 : 0; } } else hantar(b); const n = D.TAHAP[S.tahap + 1]; if (daulat()) { S.makanOk = n && n.syarat && makanan() >= n.syarat.makan ? S.makanOk + 1 : 0; amaranMakan(); utusanHidup(1); } if (n && !n.nanti && syaratTahap().every(q => q.ok)) { S.tahap++; beri('tahap', { ke: S.tahap }); } const m = misi()[S.misi]; if (m && m.ok()) { S.misi++; S.wang += m.h; beri('misi', { m }); } } }
let lebih = 0;
function maju(saat) { lebih += saat; let n = 0; while (lebih >= D.LANGKAH && n < 400) { langkah(); lebih -= D.LANGKAH; n++; } if (n >= 400) lebih = 0; return n; }

/* ---------- simpan ---------- */
const simpan = () => JSON.stringify(S, (k, v) => k == 'pt' ? undefined : v);
const no = Number.isFinite, petakAda = i => Number.isInteger(i) && i >= 0 && i < N * N;
// pulang sebab simpanan ditolak, atau '' kalau sah. Semak dahulu, baru keadaan semasa diganti.
function masalah(s) { if (!s || typeof s != 'object' || s.v !== VER) return 'versi'; if (s.mod !== undefined && s.mod !== 'daulat') return 'mod'; const dl = s.mod == 'daulat', X = D.set(s.mod), BB = X.BANGUNAN, t = PETA2[dl ? 'daulat' : 'prosperia'].t;
  if (!no(s.wang) || !no(s.t) || ![s.b, s.jl, s.k].every(Array.isArray) || !s.dagang || !s.dagang.pesan || !s.dagang.f || !Array.isArray(s.dagang.log) || !s.kapal || !['laut', 'masuk', 'sauh', 'keluar'].includes(s.kapal.f)) return 'bentuk'; if (!Number.isInteger(s.tahap) || s.tahap < 0 || !X.TAHAP[s.tahap] || X.TAHAP[s.tahap].nanti || !Number.isInteger(s.misi) || s.misi < 0) return 'tahap'; if (dl && s.skema !== 1) return 'skema';
  const isi = new Set(), jl = new Set(), id = new Set(), stok = o => o && typeof o == 'object' && Object.entries(o).every(([g, n]) => X.BARANG[g] && no(n) && n >= 0); for (const i of s.jl) { if (!petakAda(i) || t[i] == P.LAUT || t[i] == P.TBUKIT) return 'jalan'; jl.add(i); }
  for (const b of s.b) { const d = b && BB[b.k]; if (!d || d.pokok || b.k == 'jalan' || !Number.isInteger(b.x) || !Number.isInteger(b.y) || id.has(b.id) || !no(b.id)) return 'bangunan'; id.add(b.id); if (!stok(b.s) || !stok(b.o)) return 'stok'; if (b.k == 'rumah' && (!X.RUMAH[b.lv] || !no(b.p) || b.p < 0 || b.p > X.RUMAH[b.lv].muat || !no(b.kny))) return 'rumah';
    for (let j = 0; j < d.s; j++) for (let i = 0; i < d.s; i++) { const x = b.x + i, y = b.y + j, q = idx(x, y); if (!dalam(x, y) || isi.has(q) || jl.has(q)) return 'bertindih'; isi.add(q); if (d.tempat == 'bukit' ? t[q] != P.TBUKIT : t[q] == P.TBUKIT || (d.tempat != 'pantai' && (t[q] == P.LAUT || t[q] == P.SUNGAI))) return 'tapak'; } }
  for (const k of s.k) if (!k || !Array.isArray(k.jl) || !k.jl.length || !k.jl.every(petakAda) || k.jl.some((q, i) => i && !jiran(q).includes(k.jl[i - 1])) || !X.BARANG[k.g] || !no(k.n) || k.n < 0 || !no(k.i) || k.i < 0) return 'pedati';
  if (dl && s.pg !== undefined) { if (!Array.isArray(s.pg) || s.pg.some(i => !petakAda(i) || isi.has(i) || t[i] == P.LAUT || t[i] == P.SUNGAI || t[i] == P.TBUKIT)) return 'pagar'; }
  if (dl && s.tr !== undefined) { if (!Array.isArray(s.tr) || new Set(s.tr).size != s.tr.length || s.tr.some(i => !petakAda(i) || isi.has(i) || (s.pg || []).includes(i) || t[i] == P.LAUT || t[i] == P.SUNGAI || t[i] == P.TBUKIT)) return 'terusan'; }
  if (dl && s.plb) { const m = pel.masalah(s.plb); if (m) return m; if (s.plb.kp.some(k => [k.m, k.b].some(o => Object.keys(o).some(g => !X.BARANG[g])))) return 'kapal'; }
  if (dl && s.alam) { const m = alam.masalah(s.alam); if (m) return m; }
  if (dl && s.arm && arm) { const m = arm.masalah(s.arm, s); if (m) return m; }
  if (dl && s.jauh && jauh) { const m = !s.plb || !s.alam ? 'jauh' : jauh.masalah(s.jauh); if (m) return m; }
  if (dl && s.eks && eks) { const m = !s.drt || !s.arm || !s.alam ? 'ekspedisi' : eks.masalah(s.eks); if (m) return m; }
  for (const [k, m, perlu] of [['klg', klg, 1], ['rsk', rsk, s.alam], ['brt', brt, s.jauh && s.plb], ['wrs', wrs, 1], ['lt', lt, s.arm && s.alam && s.plb], ['zmn', zmn, s.alam && s.plb]]) if (dl && s[k] && m) { const e = !perlu ? k : m.masalah(s[k]); if (e) return e; }
  if (dl && s.rky && rky) { const m = !s.plb || !s.alam ? 'rakyat' : rky.masalah(s.rky); if (m) return m; }
  if (dl && s.hdp && hdp) { const m = hdp.masalah(s.hdp); if (m) return m; }
  if (dl && s.drt && drt) { const m = drt.masalah(s.drt, s); if (m) return m; }
  if (dl && s.ist) { const m = ist.masalah(s.ist); if (m) return m; }
  if (dl && s.utusan && !['jalan', 'tunggu', 'selesai'].includes(s.utusan.f)) return 'utusan'; return ''; }
const sah = s => !masalah(s);
// syarat asal Prosperia 0.5: dipakai hanya bila salinan simpanan lama gagal semakan penuh, supaya ia masih boleh dimainkan
const sahLama = s => { const BB = D.set().BANGUNAN; return !!s && s.v === VER && s.mod === undefined && no(s.wang) && no(s.t) && [s.b, s.jl, s.k].every(Array.isArray) && !!s.dagang && !!s.dagang.pesan && !!s.dagang.f && !!s.kapal && s.b.every(b => b && BB[b.k] && no(b.x) && no(b.y) && dalam(b.x, b.y) && dalam(b.x + BB[b.k].s - 1, b.y + BB[b.k].s - 1) && b.s && b.o) && s.jl.every(petakAda) && s.k.every(k => Array.isArray(k.jl) && k.jl.length && D.BARANG[k.g]); };
function muat(teks, longgar) { let s; try { s = JSON.parse(teks); } catch (e) { return false; } if (!sah(s) && !(longgar && sahLama(s))) return false; tukar(s.mod); S = s; for (const g of kunci()) { S.dagang.pesan[g] ??= { m: '', simpan: D.BARANG[g].simpan, kuota: 40 }; S.dagang.f[g] ??= 1; } S.tb ??= {}; S.statistik ??= { hasil: {}, makan: 0 }; if (daulat()) { S.notis ??= { makan: 0, t: -999 }; S.restu ??= 0; S.makanOk ??= 0; S.untung ??= 0; S.tiba ??= 0; S.seberang ??= 0; S.bukit ??= 0; S.pg ??= []; if (S.mv !== 2) { S.misi = pindahMisi(S.misi); S.mv = 2; } alam.lengkap(S.alam); } lebih = 0; acara = []; bina(); kerahan(); return true; }
G.SIM = { suasana, get S() { return S; }, get jalan() { return jalan; }, get isi() { return isi; }, get pokok() { return pokok; }, get vj() { return vj; }, get kerja() { return kerja; }, get lebih() { return lebih; }, get T() { return T; }, get pagar() { return pagar; }, paksiPintu, semakPagar, binaPagar, buangPagar, hadB, pel, alam, ist, arm, drt, eks, jauh, hdp, rky, klg, rsk, brt, wrs, lt, bdr, zmn, get parit() { return parit; }, semakTerusan, binaTerusan, buangTerusan, pindahMisi, semakIstana, binaIstana, get daulat() { return daulat(); }, masalah, syaratTahap, tempahBukit, jawabUtusan, makanan, tahun, punca, kunciT, kakiBukit, bolehRoboh, N, idx, dalam, baru, muat, simpan, sah, maju, langkah, semak, binaan, semakJalan, binaJalan, roboh, pindah, buangJalan, buangPokok, dgn, cari, pop, jumlah, status, keperluan, bolehNaik, naik, terbuka, pintu, sambung, laluan, hargaJual, hargaBeli, kapalLagi, kecemasan, get MISI() { return misi(); }, petak, datang, ambilAcara: () => { const a = acara; acara = []; return a; } };
})(typeof globalThis !== 'undefined' ? globalThis : self);
