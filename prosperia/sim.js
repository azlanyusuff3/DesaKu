/* Prosperia: simulasi. Tiada DOM. Langkah tetap DATA.LANGKAH saat, jadi 1x, 2x dan 5x beri keputusan sama.
   Muatan: barang ditolak dari sumber bila kereta bertolak dan ditambah bila sampai. Ruang yang ditempah
   sentiasa dikira dari senarai kereta, tak pernah disimpan berasingan, jadi tak boleh berganda. */
(function (G) {
'use strict';
const P = G.PETA, D = G.DATA, N = P.N, B = D.BANGUNAN, VER = 1;
const PETAASAL = P.binaPeta(), T = PETAASAL.t;
const kunci = Object.keys(D.BARANG);
let S = null, jalan = null, isi = null, pokok = null, komp = null, vj = 0, cache = new Map(), acara = [];
const idx = (x, y) => y * N + x, dalam = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
const beri = (n, d) => acara.push({ n, ...d });

/* ---------- keadaan ---------- */
function baru() {
  S = { v: VER, wang: 10000, t: 0, laju: 1, idn: 1, b: [], jl: [], tb: {}, k: [], misi: 0, tahap: 0, jualan: 0, hantar: 0, bantu: 0, sejuk: 0,
    dagang: { pesan: {}, f: {}, log: [] }, kapal: { f: 'sauh', t: 10, u: 1, siap: true }, statistik: { hasil: {}, makan: 0 }, sd: 77 };
  for (const g of kunci) { S.dagang.pesan[g] = { m: '', simpan: D.BARANG[g].simpan, kuota: 40 }; S.dagang.f[g] = 1; }
  bina();
  for (let y = 28; y <= 38; y++) letakJalan(14, y); for (let x = 8; x <= 32; x++) letakJalan(x, 33);
  for (const [k, x, y] of [['pasar', 15, 34], ['jeti', 13, 39], ['rumah', 12, 31], ['rumah', 10, 31], ['rumah', 15, 31], ['rumah', 17, 31]]) tambah(k, x, y);
  for (const b of S.b) if (b.k == 'rumah') { b.p = 5; b.kny = 1; }
  cari('pasar').s = { papan: 50, batu: 30, ikan: 20 }; segar(); kerahan(); return S;
}
const cari = k => S.b.find(b => b.k == k), dgn = id => S.b.find(b => b.id == id);
// bina semula jadual terbitan dari S
function bina() { jalan = new Uint8Array(N * N); isi = new Int32Array(N * N); pokok = PETAASAL.p.slice(); for (const i of S.jl) { jalan[i] = 1; pokok[i] = 0; } for (const i in S.tb) pokok[i] = S.tb[i]; for (const b of S.b) for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; } segar(); }
function petak(b) { const s = B[b.k].s, o = []; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) o.push(idx(b.x + i, b.y + j)); return o; }
function segar() { // rangkaian jalan
  vj++; cache.clear(); komp = new Int32Array(N * N); let c = 0; for (let i = 0; i < N * N; i++) if (jalan[i] && !komp[i]) { c++; const q = [i]; komp[i] = c; while (q.length) { const a = q.pop(); for (const n of jiran(a)) if (jalan[n] && !komp[n]) { komp[n] = c; q.push(n); } } } for (const b of S.b) b.pt = null; }
const jiran = i => { const x = i % N, y = i / N | 0, o = []; if (y) o.push(i - N); if (x < N - 1) o.push(i + 1); if (y < N - 1) o.push(i + N); if (x) o.push(i - 1); return o; };
// petak jalan yang menyentuh bangunan
function pintu(b) { if (b.pt) return b.pt; const s = B[b.k].s, o = []; for (let i = 0; i < s; i++) for (const [x, y] of [[b.x + i, b.y - 1], [b.x + i, b.y + s], [b.x - 1, b.y + i], [b.x + s, b.y + i]]) if (dalam(x, y) && jalan[idx(x, y)]) o.push(idx(x, y)); return b.pt = o; }
const sambung = (a, b) => { const q = pintu(a); if (!q.length) return false; const w = new Set(pintu(b).map(i => komp[i])); return q.some(i => w.has(komp[i])); };
function laluan(dari, ke) { // BFS dari senarai petak ke senarai petak
  const key = dari.join() + '>' + ke.join(); if (cache.has(key)) return cache.get(key); const w = new Set(ke), d = new Int32Array(N * N).fill(-1); let q = dari.filter(i => jalan[i]), h = null; for (const i of q) d[i] = i;
  while (q.length && h === null) { const n = []; for (const a of q) { if (w.has(a)) { h = a; break; } for (const b of jiran(a)) if (jalan[b] && d[b] < 0) { d[b] = a; n.push(b); } } q = n; }
  let o = null; if (h !== null) { o = [h]; while (d[h] != h) { h = d[h]; o.push(h); } o.reverse(); } cache.set(key, o); return o; }

/* ---------- membina ---------- */
const stor = b => B[b.k].stor > 0;
const jumlah = g => { let n = 0; for (const b of S.b) if (stor(b)) n += b.s[g] || 0; return n; };
function ambilStok(g, n) { for (const k of ['gudang', 'pasar', 'jeti']) for (const b of S.b) if (b.k == k && n > 0) { const q = Math.min(n, b.s[g] || 0); b.s[g] = (b.s[g] || 0) - q; n -= q; } return n <= 0; }
const terbuka = k => { const p = B[k].perlu; return !p || ((!p.pop || pop() >= p.pop || S.b.some(b => b.k == k)) && (!p.tahap || S.tahap >= p.tahap)); };
const pop = () => { let n = 0; for (const b of S.b) if (b.k == 'rumah') n += b.p; return n; };
const HALANG = { luar: 'Luar kawasan Teluk Bayu', isi: 'Ada bangunan di sini', jalan: 'Ada jalan di sini', air: 'Tak boleh bina atas air' };
function semak(k, x, y) { // -> { ok, sebab, kos, papan, batu, buruk: petak bermasalah }
  const d = B[k], o = { ok: true, sebab: '', kos: d.kos, papan: d.papan || 0, batu: d.batu || 0, buruk: [] }, gagal = (m, i) => { if (o.ok) { o.ok = false; o.sebab = m; } if (i != null) o.buruk.push(i); };
  if (!terbuka(k)) gagal(d.perlu.tahap && S.tahap < d.perlu.tahap ? 'Buka bila jadi ' + D.TAHAP[d.perlu.tahap].nama : 'Perlu ' + d.perlu.pop + ' penduduk');
  if (d.had && S.b.filter(b => b.k == k).length >= d.had) gagal('Cuma boleh ada satu ' + d.nama);
  let subur = 0, laut = 0, darat = 0;
  for (let j = 0; j < d.s; j++) for (let i = 0; i < d.s; i++) { const X = x + i, Y = y + j, q = idx(X, Y);
    if (!dalam(X, Y) || !P.dalamRantau(X, Y)) { gagal(HALANG.luar, dalam(X, Y) ? q : null); continue; } if (isi[q]) { gagal(HALANG.isi, q); continue; }
    if (jalan[q]) { if (k == 'jalan') { gagal('Dah ada jalan', q); } else gagal(HALANG.jalan, q); continue; }
    const t = T[q]; if (pokok[q]) o.kos += 5; if (t == P.SUBUR) subur++;
    if (d.tempat == 'pantai') { if (j == 0) { if (t == P.LAUT) laut++; else darat++; } else if (t != P.LAUT && j == 2) gagal('Bahagian depan jeti kena atas laut', q); }
    else if (k == 'jalan') { if (t == P.LAUT) gagal('Jambatan cuma boleh atas sungai', q); if (t == P.SUNGAI) { o.kos += D.SEBERANG.jalan; o.papan += D.SEBERANG.papan; } }
    else if (t == P.LAUT || t == P.SUNGAI) gagal(HALANG.air, q); }
  if (d.tempat == 'pantai' && o.ok && darat < 2) gagal('Belakang jeti kena sentuh darat');
  if (d.tempat == 'subur' && o.ok && subur < 7) gagal('Sawah perlukan tanah subur di seberang sungai');
  const cx = x + d.s / 2, cy = y + d.s / 2, kira = (r, f) => { let n = 0; for (let j = Math.floor(cy - r); j <= cy + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) if (dalam(i, j) && f(idx(i, j))) n++; return n; };
  if (d.tempat == 'air' && o.ok && !kira(1.9, i => T[i] == P.LAUT || T[i] == P.SUNGAI)) gagal('Kena rapat dengan laut atau sungai');
  if (d.tempat == 'hutan' && o.ok && kira(4.5, i => pokok[i] > 0 && pokok[i] < 6) < 12) gagal('Pokok tak cukup di sekeliling');
  if (d.tempat == 'batu' && o.ok && kira(2.6, i => T[i] == P.BATU) < 4) gagal('Kena dekat kawasan berbatu');
  if (o.ok && S.wang < o.kos) gagal('Duit tak cukup, perlu RM' + o.kos);
  if (o.ok && jumlah('papan') < o.papan) gagal('Papan tak cukup, perlu ' + o.papan); if (o.ok && jumlah('batu') < o.batu) gagal('Batu tak cukup, perlu ' + o.batu); return o; }
function letakJalan(x, y) { const i = idx(x, y); jalan[i] = 1; pokok[i] = 0; if (!S.jl.includes(i)) S.jl.push(i); }
function tambah(k, x, y) { for (let j = 0; j < B[k].s; j++) for (let i = 0; i < B[k].s; i++) delete S.tb[idx(x + i, y + j)]; const b = { id: S.idn++, k, x, y, s: {}, o: {}, w: 0, u: 0, hdp: 1 }; if (k == 'rumah') Object.assign(b, { lv: 0, p: 0, kny: .6, lap: 0, tm: 0, sd: 0, mb: -999, mi: -999, rp: (x + y) % 2 }); S.b.push(b); for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; } return b; }
function binaan(k, x, y) { const c = semak(k, x, y); if (!c.ok) return c; S.wang -= c.kos; ambilStok('papan', c.papan); ambilStok('batu', c.batu); const i = idx(x, y);
  if (k == 'jalan') { letakJalan(x, y); } else if (B[k].pokok) { S.tb[i] = B[k].pokok; pokok[i] = B[k].pokok; } else { c.b = tambah(k, x, y); if (k == 'rumah') c.b.p = 2; } segar(); kerahan(); beri('bina', { k, x, y }); return c; }
// senarai petak jalan sekali jalan: semua atau tiada
function semakJalan(L) { const o = { ok: true, sebab: '', kos: 0, papan: 0, batu: 0, buruk: [], baru: [] }; for (const [x, y] of L) { const i = dalam(x, y) ? idx(x, y) : -1; if (i >= 0 && jalan[i]) continue; const w = S.wang; S.wang = 1e9; const c = semak('jalan', x, y); S.wang = w; if (!c.ok && !c.sebab.startsWith('Papan')) { if (o.ok) { o.ok = false; o.sebab = c.sebab; } o.buruk.push(i); } o.kos += c.kos; o.papan += c.papan; o.baru.push([x, y]); }
  if (o.ok && !o.baru.length) { o.ok = false; o.sebab = 'Dah ada jalan'; } if (o.ok && S.wang < o.kos) { o.ok = false; o.sebab = 'Duit tak cukup, perlu RM' + o.kos; } if (o.ok && jumlah('papan') < o.papan) { o.ok = false; o.sebab = 'Jambatan perlu ' + o.papan + ' papan'; } return o; }
function binaJalan(L) { const c = semakJalan(L); if (!c.ok) return c; S.wang -= c.kos; ambilStok('papan', c.papan); for (const [x, y] of c.baru) { delete S.tb[idx(x, y)]; letakJalan(x, y); } segar(); kerahan(); beri('jalan', {}); return c; }
function roboh(b) { const d = B[b.k], r = Math.round(d.kos / 2); S.wang += r; S.b = S.b.filter(q => q != b); for (const i of petak(b)) isi[i] = 0; const pulang = (g, n) => { for (const t of S.b) if (stor(t) && n > 0) { const q = Math.min(n, ruang(t, g)); t.s[g] = (t.s[g] || 0) + q; n -= q; } }; pulang('papan', (d.papan || 0) >> 1); pulang('batu', (d.batu || 0) >> 1); for (const g in b.s) pulang(g, b.s[g]); for (const g in b.o) pulang(g, b.o[g]);
  for (const k of S.k) { if (k.b == b.id) k.b = 0; if (k.ke == b.id) k.ke = 0; } S.k = S.k.filter(k => k.b || k.n); segar(); kerahan(); beri('roboh', { x: b.x, y: b.y, k: b.k }); return r; }
// pindah bangunan sedia ada: 10% kos, stok dan penduduk kekal
function pindah(b, x, y, cuba) { const lama = petak(b), d = B[b.k], had = d.had, perlu = d.perlu; for (const i of lama) isi[i] = 0; d.had = 0; d.perlu = null; const w = S.wang, p = d.papan, q = d.batu; S.wang = 1e9; d.papan = 0; d.batu = 0; const c = semak(b.k, x, y); S.wang = w; d.papan = p; d.batu = q; d.had = had; d.perlu = perlu; c.kos = Math.round(d.kos * .1) + (c.kos - d.kos); c.papan = c.batu = 0;
  if (c.ok && x == b.x && y == b.y) { c.ok = false; c.sebab = 'Pilih tempat baru'; } if (c.ok && S.wang < c.kos) { c.ok = false; c.sebab = 'Duit tak cukup, perlu RM' + c.kos; } if (!c.ok || cuba) { for (const i of lama) isi[i] = b.id; return c; } S.wang -= c.kos; b.x = x; b.y = y; for (const i of petak(b)) { isi[i] = b.id; pokok[i] = 0; delete S.tb[i]; } segar(); kerahan(); beri('bina', { k: b.k, x, y }); return c; }
function buangJalan(x, y) { const i = idx(x, y); if (!jalan[i]) return false; jalan[i] = 0; S.jl = S.jl.filter(q => q != i); segar(); beri('jalan', {}); return true; }
function buangPokok(x, y) { const i = idx(x, y); if (!pokok[i] || S.wang < 5) return false; S.wang -= 5; pokok[i] = 0; S.tb[i] = 0; beri('jalan', {}); return true; }

/* ---------- logistik ---------- */
const datang = (id, g) => { let n = 0; for (const k of S.k) if (k.ke == id && k.g == g && k.n && k.f != 'balik') n += k.n; return n; };
const hadS = (b, g) => b.k == 'jeti' ? 60 : B[b.k].stor;
const ruang = (b, g) => Math.max(0, hadS(b, g) - (b.s[g] || 0) - datang(b.id, g));
const HADM = 12, HADK = 12;
const perluM = (b, g) => { const m = B[b.k].masuk; return m && m[g] && !b.rehat ? Math.max(0, HADM - (b.s[g] || 0) - datang(b.id, g)) : 0; };
const mahuJeti = (j, g) => { const p = S.dagang.pesan[g]; return p.m == 'jual' ? Math.max(0, Math.min(p.kuota, 60) - (j.s[g] || 0) - datang(j.id, g)) : 0; };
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
  for (const g of L) { if (b.k == 'jeti' && S.dagang.pesan[g].m == 'jual') continue; const n = Math.min(D.LOT, Math.floor(sumber[g])); if (!d.stor && n < Math.min(4, d.keluar[g])) continue; const t = tujuan(b, g, n); if (!t || t.n < 1) continue;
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
  b.s[k.g] = (b.s[k.g] || 0) + k.n; if (k.g in D.BARANG) beri('sampai', { k: b.id, g: k.g, jumlah: k.n }); k.n = 0; k.f = 'punggah'; k.t = .8; }
function semula(k, di) { // cari laluan baru dari petak semasa; muatan tak pernah hilang
  let mula = jalan[di] ? [di] : jiran(di).filter(i => jalan[i]); if (k.n) { const b = dgn(k.ke); let l = b && mula.length ? laluan(mula, pintu(b)) : null; if (!l && mula.length) { const lama = k.ke; k.ke = 0; const t = tujuan(dgn(k.b) || null, k.g, k.n, mula); if (t && t.n >= k.n) { k.ke = t.b.id; l = t.l; } else k.ke = lama && dgn(lama) ? lama : 0; } if (l) { k.jl = l; k.i = 0; k.f = 'pergi'; return; } k.jl = [di]; k.i = 0; k.f = 'putus'; k.t = 1.5; return; }
  const b = dgn(k.b), l = b && mula.length ? laluan(mula, pintu(b)) : null; if (l) { k.jl = l; k.i = 0; k.f = 'balik'; } else k.mati = 1; }

/* ---------- penduduk dan kerja ---------- */
const URUT = ['pasar', 'jeti', 'nelayan', 'sawah', 'kilangpadi', 'gudang'];
let kerja = { ada: 0, guna: 0, minta: 0 };
function kerahan() { const ada = Math.floor(pop() * .6); let baki = ada, minta = 0; const L = S.b.filter(b => B[b.k].kerja).sort((a, b) => { const p = k => { const i = URUT.indexOf(k); return i < 0 ? 9 : i; }; return p(a.k) - p(b.k) || a.id - b.id; }); for (const b of L) { const m = b.rehat ? 0 : B[b.k].kerja; b.w = Math.min(m, baki); baki -= b.w; minta += m; } kerja = { ada, guna: ada - baki, minta }; }
const dekat = (b, k) => { const d = B[k], cx = b.x + 1, cy = b.y + 1; return S.b.some(q => q.k == k && q.w > 0 && Math.hypot(q.x + d.s / 2 - cx, q.y + d.s / 2 - cy) <= d.jejari + 1); };
function keperluan(b) { // keperluan rumah untuk naik ke tahap seterusnya
  const n = D.RUMAH[b.lv + 1], o = []; if (!n) return o; const ps = S.b.some(q => q.k == 'pasar' && sambung(b, q)); o.push({ k: 'pasar', t: 'Jalan ke pasar', ok: ps, baiki: 'jalan' }); o.push({ k: 'makan', t: 'Makanan cukup', ok: b.kny > .75, baiki: 'nelayan' }); o.push({ k: 'beras', t: 'Dapat beras', ok: S.t - b.mb < 150, baiki: 'kilangpadi' });
  if (b.lv == 0) o.push({ k: 'kerja', t: 'Ada kerja', ok: kerja.guna >= kerja.ada * .5, baiki: 'nelayan' });
  else { o.push({ k: 'ikan', t: 'Dapat ikan', ok: S.t - b.mi < 150, baiki: 'nelayan' }); o.push({ k: 'tahap', t: 'Jadi Pekan Pasar', ok: S.tahap >= n.tahap }); o.push({ k: 'air', t: 'Air bersih dekat', ok: dekat(b, 'menara'), baiki: 'menara' }); o.push({ k: 'warung', t: 'Warung dekat', ok: dekat(b, 'warung'), baiki: 'warung' }); o.push({ k: 'surau', t: 'Surau dekat', ok: dekat(b, 'surau'), baiki: 'surau' }); } return o; }
function rumah(b, dt) { const L = D.RUMAH[b.lv]; b.lap += b.p * D.MAKAN * dt;
  if (b.lap >= 1) { b.lap -= 1; const g1 = S.t - b.mb > S.t - b.mi ? 'beras' : 'ikan', g2 = g1 == 'beras' ? 'ikan' : 'beras'; let ok = 0; for (const g of [g1, g2]) { const q = S.b.find(q => q.k == 'pasar' && (q.s[g] || 0) >= 1 && sambung(b, q)); if (q) { q.s[g]--; S.wang += D.BARANG[g].runcit; S.statistik.makan++; b[g == 'beras' ? 'mb' : 'mi'] = S.t; ok = 1; break; } } b.kny = ok ? Math.min(1, b.kny + .2) : Math.max(0, b.kny - .2); }
  if (b.kny > .2) S.wang += b.p * L.cukai * (b.skl ? 1.25 : 1) * (S.hati >= 80 ? 1.1 : 1) * dt / 60; b.tm += dt;
  if (b.kny >= .5 && b.p < L.muat && b.tm > (b.kln ? 2.5 : 5) * (S.hati < 35 ? 2 : 1) && kerja.guna >= kerja.ada * .5) { b.p++; b.tm = 0; } else if (b.kny < .15 && b.p > 2 && b.tm > 10) { b.p--; b.tm = 0; } if (b.tm > 30) b.tm = 30; }
const bolehNaik = b => { const n = D.RUMAH[b.lv + 1]; return !!n && b.sd >= 20 && !b.waris; };
function naik(b) { const n = D.RUMAH[b.lv + 1]; if (!n) return { ok: false, sebab: 'Dah tahap tertinggi' }; if (b.sd < 20) return { ok: false, sebab: 'Keperluan belum cukup' }; if (S.wang < n.kos) return { ok: false, sebab: 'Duit tak cukup, perlu RM' + n.kos }; for (const g of ['papan', 'batu']) if (jumlah(g) < n[g]) return { ok: false, sebab: D.BARANG[g].nama + ' tak cukup, perlu ' + n[g] }; S.wang -= n.kos; ambilStok('papan', n.papan); ambilStok('batu', n.batu); b.lv++; b.sd = 0; beri('naik', { x: b.x, y: b.y, lv: b.lv }); return { ok: true }; }

/* ---------- pengeluaran ---------- */
function keluar(b, dt) { const d = B[b.k]; if (!d.kitar || b.rehat || b.w < 1) return; if (!b.jln) { for (const g in d.keluar) if ((b.o[g] || 0) + d.keluar[g] > HADK) return; for (const g in d.masuk || {}) if ((b.s[g] || 0) < d.masuk[g]) return; for (const g in d.masuk || {}) b.s[g] -= d.masuk[g]; b.jln = 1; b.u = 0; }
  b.u += dt * (b.w / d.kerja) / d.kitar; if (b.u >= 1) { b.u = 0; b.jln = 0; for (const g in d.keluar) { b.o[g] = (b.o[g] || 0) + d.keluar[g]; S.statistik.hasil[g] = (S.statistik.hasil[g] || 0) + d.keluar[g]; } } }
function status(b) { const d = B[b.k]; if (b.rehat) return ['rehat', 'Direhatkan']; if (!pintu(b).length) return ['merah', 'Tak sambung jalan']; if (b.k == 'rumah') { if (!S.b.some(q => q.k == 'pasar' && sambung(b, q))) return ['merah', 'Jalan tak sampai pasar']; if (b.kny < .3) return ['merah', 'Kekurangan makanan']; return bolehNaik(b) ? ['emas', 'Sedia naik taraf'] : ['ok', 'Penduduk selesa']; }
  if (d.kerja && b.w < 1) return ['merah', 'Tiada pekerja, bina rumah lagi']; if (S.k.some(k => k.b == b.id && k.f == 'putus')) return ['merah', 'Kereta tersekat, jalan terputus'];
  if (d.kitar && !b.jln) { for (const g in d.masuk || {}) if ((b.s[g] || 0) < d.masuk[g]) return ['kuning', 'Tunggu ' + D.BARANG[g].nama.toLowerCase()]; const g = Object.keys(d.keluar)[0]; return tujuan(b, g, 1) ? ['kuning', 'Stor penuh, tunggu kereta'] : B2(b, g); }
  if (d.kerja && b.w < d.kerja) return ['kuning', 'Kurang pekerja (' + b.w + '/' + d.kerja + ')']; return ['ok', d.kitar ? 'Sedang bekerja' : 'Berjalan lancar']; }
function B2(b, g) { const n = D.BARANG[g].nama.toLowerCase(), olah = Object.keys(B).filter(k => B[k].masuk && B[k].masuk[g]); if (olah.length) return S.b.some(q => olah.includes(q.k) && sambung(b, q)) ? ['kuning', 'Kilang dah penuh ' + n + ', tambah kilang'] : ['merah', 'Tiada ' + B[olah[0]].nama + ' yang bersambung']; return S.b.some(q => stor(q) && sambung(b, q)) ? ['kuning', 'Stor bandar penuh ' + n + ', jual atau bina gudang'] : ['merah', 'Jalan tak sampai pasar']; }

/* ---------- dagang ---------- */
const hargaJual = g => Math.round(D.BARANG[g].harga * D.RAKAN.suka[g] * S.dagang.f[g]), hargaBeli = g => Math.round(D.BARANG[g].harga * D.RAKAN.untungJual * (2 - S.dagang.f[g]));
function urusNiaga() { const j = cari('jeti'); if (!j) return; const r = { t: S.t, jual: {}, beli: {}, untung: 0 }; let ada = 0;
  for (const g of kunci) { const p = S.dagang.pesan[g]; if (p.m == 'jual') { const n = Math.min(Math.floor(j.s[g] || 0), p.kuota, D.RAKAN.muatan); if (n > 0) { const w = n * hargaJual(g); j.s[g] -= n; S.wang += w; S.jualan += w; r.jual[g] = [n, w]; r.untung += w; S.dagang.f[g] = Math.max(.65, S.dagang.f[g] - n * .003); ada = 1; } } }
  for (const g of kunci) { const p = S.dagang.pesan[g]; if (p.m == 'beli') { const h = hargaBeli(g), kurang = Math.max(0, p.simpan - jumlah(g)), n = Math.min(kurang, p.kuota, ruang(j, g), Math.floor(S.wang / h)); if (n > 0) { const w = n * h; S.wang -= w; j.s[g] = (j.s[g] || 0) + n; r.beli[g] = [n, w]; r.untung -= w; ada = 1; } } }
  if (ada) { S.hantar++; S.dagang.log.unshift(r); S.dagang.log.length = Math.min(S.dagang.log.length, 12); beri('niaga', r); } else beri('kosong', {}); }
function kapal(dt) { const k = S.kapal; for (const g of kunci) { const sasar = 1 + .12 * Math.sin(S.t / 190 + g.length * 2.3 + g.charCodeAt(0)); S.dagang.f[g] += (sasar - S.dagang.f[g]) * dt / 160; }
  if (k.f == 'laut') { if ((k.t -= dt) <= 0) { if (cari('jeti')) { k.f = 'masuk'; k.u = 0; k.siap = false; beri('kapal', {}); } else k.t = 10; } } else if (k.f == 'masuk') { if ((k.u += dt / 22) >= 1) { k.u = 1; k.f = 'sauh'; k.t = D.RAKAN.sauh; } } else if (k.f == 'sauh') { k.t -= dt; if (!k.siap && k.t < D.RAKAN.sauh - 4) { k.siap = true; urusNiaga(); } if (k.t <= 0) { k.f = 'keluar'; k.u = 0; } } else if ((k.u += dt / 20) >= 1) { k.f = 'laut'; k.t = D.RAKAN.selang; } }
const kapalLagi = () => { const k = S.kapal, r = D.RAKAN; return k.f == 'laut' ? k.t + 22 : k.f == 'masuk' ? (1 - k.u) * 22 : k.f == 'sauh' ? 0 : (1 - k.u) * 20 + r.selang + 22; };
// bekalan kecemasan: sentiasa boleh, walaupun duit habis
function kecemasan() { if (S.bantu > 0) return { ok: false, sebab: 'Bantuan dalam perjalanan' }; if (S.sejuk > 0) return { ok: false, sebab: 'Boleh minta lagi dalam ' + Math.ceil(S.sejuk) + ' saat' }; const c = Math.min(150, Math.max(0, Math.floor(S.wang))); S.wang -= c; S.bantu = 15; S.sejuk = 180; return { ok: true, kos: c }; }

/* ---------- misi ---------- */
const MISI = [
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
// suka hati penduduk: senarai sebab sebenar, dipakai oleh cukai, kemasukan penduduk dan group chat
function suasana() { const R = S.b.filter(b => b.k == 'rumah'), n = R.length || 1, liput = k => R.filter(b => dekat(b, k)).length / n; let ny = 0, lv = 0; for (const b of R) { ny += b.kny; lv += b.lv; } const kj = kerja.ada ? Math.min(1, kerja.guna / kerja.ada / .7) : 1, o = [];
  const t = (k, nama, mata, v, saran) => o.push({ k, nama, mata: Math.round(mata * v), had: mata, ok: v >= .6, saran });
  t('makan', 'Makanan', 36, ny / n, 'Makan dulu. Perut kosong, semua benda jadi salah'); t('kerja', 'Kerja', 18, kj, 'Bagi orang kerja. Duduk saja ni yang buat fikir bukan-bukan'); t('warung', 'Tempat lepak', 9, liput('warung'), 'Buat la warung dekat dengan rumah. Hilang sikit stres'); t('surau', 'Surau', 9, liput('surau'), 'Surau dekat dengan rumah, itu yang orang tua-tua minta'); if (S.tahap > 0) { t('klinik', 'Klinik', 6, liput('klinik'), 'Klinik kena ada. Sakit tak pilih hari'); t('sekolah', 'Sekolah', 6, liput('sekolah'), 'Fikirkan sekolah budak-budak tu'); } t('rumah', 'Rumah selesa', 8, Math.min(1, lv / n), 'Rumah kami ni dah patut dibaiki'); return o; }
function kiraHati() { const L = suasana(), had = L.reduce((a, q) => a + q.had, 0), m = L.reduce((a, q) => a + q.mata, 0); S.hati = Math.max(0, Math.min(100, Math.round(8 + m / had * 82 + (S.smb && Number.isFinite(S.smb.bonus) ? S.smb.bonus : 0)))); }
let kira = 0;
function langkah() { const dt = D.LANGKAH; S.t += dt; for (const b of S.b) b.k == 'rumah' ? rumah(b, dt) : keluar(b, dt); for (const k of S.k) jalanKereta(k, dt); if (S.k.some(k => k.mati)) S.k = S.k.filter(k => !k.mati); kapal(dt); if (S.sejuk > 0) S.sejuk -= dt;
  if (S.bantu > 0 && (S.bantu -= dt) <= 0) { S.bantu = 0; const b = cari('pasar') || cari('jeti'); if (b) { b.s.beras = (b.s.beras || 0) + 20; if (jumlah('papan') < 10) b.s.papan = (b.s.papan || 0) + 15; beri('bantuan', {}); } }
  if (Math.round(S.t / dt) % 4 == 0) { kerahan(); kiraHati(); for (const b of S.b) if (b.k == 'rumah') { const L = keperluan(b); b.sd = L.length && L.every(q => q.ok) ? Math.min(60, b.sd + 1) : Math.max(0, b.sd - 2); if (Math.round(S.t) % 5 == 0) { b.skl = dekat(b, 'sekolah') ? 1 : 0; b.kln = dekat(b, 'klinik') ? 1 : 0; } } else hantar(b); const n = D.TAHAP[S.tahap + 1]; if (n && !n.nanti && pop() >= n.pop && S.jualan >= n.jualan) { S.tahap++; beri('tahap', { n: S.tahap }); } const m = MISI[S.misi]; if (m && m.ok()) { S.misi++; S.wang += m.h; beri('misi', { m }); } } }
let lebih = 0;
function maju(saat) { lebih += saat; let n = 0; while (lebih >= D.LANGKAH && n < 400) { langkah(); lebih -= D.LANGKAH; n++; } if (n >= 400) lebih = 0; return n; }

/* ---------- simpan ---------- */
const simpan = () => JSON.stringify(S, (k, v) => k == 'pt' ? undefined : v);
function sah(s) { const no = Number.isFinite; return !!s && s.v === VER && no(s.wang) && no(s.t) && Array.isArray(s.b) && Array.isArray(s.jl) && Array.isArray(s.k) && !!s.dagang && !!s.kapal && s.b.every(b => B[b.k] && no(b.x) && no(b.y) && dalam(b.x, b.y) && dalam(b.x + B[b.k].s - 1, b.y + B[b.k].s - 1) && b.s && b.o) && s.jl.every(i => i >= 0 && i < N * N) && s.k.every(k => Array.isArray(k.jl) && k.jl.length && D.BARANG[k.g]); }
function muat(teks) { let s; try { s = JSON.parse(teks); } catch (e) { return false; } if (!sah(s)) return false; S = s; for (const g of kunci) { S.dagang.pesan[g] ??= { m: '', simpan: D.BARANG[g].simpan, kuota: 40 }; S.dagang.f[g] ??= 1; } S.tb ??= {}; S.statistik ??= { hasil: {}, makan: 0 }; lebih = 0; bina(); kerahan(); return true; }
G.SIM = { suasana, get S() { return S; }, get jalan() { return jalan; }, get isi() { return isi; }, get pokok() { return pokok; }, get vj() { return vj; }, get kerja() { return kerja; }, get lebih() { return lebih; }, T, N, idx, dalam, baru, muat, simpan, sah, maju, langkah, semak, binaan, semakJalan, binaJalan, roboh, pindah, buangJalan, buangPokok, dgn, cari, pop, jumlah, status, keperluan, bolehNaik, naik, terbuka, pintu, sambung, laluan, hargaJual, hargaBeli, kapalLagi, kecemasan, MISI, petak, datang, ambilAcara: () => { const a = acara; acara = []; return a; } };
})(typeof globalThis !== 'undefined' ? globalThis : self);
