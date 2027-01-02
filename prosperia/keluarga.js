/* DAULAT: keluarga yang menua, beranak, mewarisi, menabung dan bertukar kerja. Tiada DOM. Keadaan dalam S.klg.
   Satu rekod bagi setiap rumah. Jumlah penduduk tetap diurus oleh rumah(), jadi simpanan lama tak terusik. */
(function (G) {
'use strict';
const KERJA = {
  nelayan: { nama: 'Nelayan', b: ['nelayan'] }, tani: { nama: 'Petani', b: ['sawah', 'kilangpadi'] }, kayu: { nama: 'Tukang kayu', b: ['pembalak', 'kilangpapan', 'limbungan'] }, galian: { nama: 'Pelombong', b: ['kuari', 'lombong'] },
  niaga: { nama: 'Peniaga', b: ['pasar', 'warung', 'tumpangan', 'syahbandar'] }, kuli: { nama: 'Buruh pengkalan', b: ['jeti', 'gudang'] }, awam: { nama: 'Guru dan penjaga', b: ['surau', 'masjid', 'madrasah', 'pengadilan', 'kawal', 'api', 'kububatu'] },
};
const NAMA = ['Awang', 'Daud', 'Salleh', 'Lebai Musa', 'Mamat', 'Kassim', 'Uda', 'Jusoh', 'Bongsu', 'Hitam', 'Ngah', 'Leman', 'Seman', 'Alang', 'Deraman', 'Puteh', 'Sulong', 'Idris', 'Talib', 'Long', 'Karim', 'Yunus', 'Harun', 'Busu'];
const C = { dewasa: 16, anak: 4, subur: 42, tua: 54, latih: 60, naik: 7, had: 400 }, KK = Object.keys(KERJA), no = Number.isFinite, had = (a, b, v) => Math.max(a, Math.min(b, v));
G.KELUARGA = api => {
  const S = () => api.S(), q = () => S().klg, D = api.D, beri = api.beri, aktif = () => !!q(), th = () => S().t / D.ini.setahun;
  const rawak = () => { const s = q(); s.sd = Math.imul(s.sd ^ (s.sd >>> 15), 2246822519) + 0x6d2b79f5 | 0; return ((s.sd ^ (s.sd >>> 13)) >>> 0) / 4294967296; };
  const catat = x => { const s = q(); s.log.unshift({ t: S().t, x }); s.log.length = Math.min(8, s.log.length); }, umur = l => Math.max(0, Math.floor(th() - l));
  const tempat = () => Object.fromEntries(KK.map(k => [k, S().b.reduce((a, b) => a + (KERJA[k].b.includes(b.k) && !b.rehat ? D.BANGUNAN[b.k].kerja || 0 : 0), 0)]));
  const rumahL = () => S().b.filter(b => b.k == 'rumah' && b.p > 0 && q().r[b.id]), bilK = () => { const o = Object.fromEntries(KK.map(k => [k, 0])); for (const b of rumahL()) o[q().r[b.id].j]++; return o; };
  // kerja yang paling kurang orang berbanding tempat yang ada
  function perlu(kecuali) { const T = tempat(), B = bilK(), jt = KK.reduce((a, k) => a + T[k], 0) || 1, jb = KK.reduce((a, k) => a + B[k], 0) || 1; let m = null, v = -9; for (const k of KK) { if (!T[k]) continue; const e = T[k] / jt - (B[k] - (k == kecuali ? 1 : 0)) / jb; if (e > v) { v = e; m = k; } } return [m, v, k => T[k] / jt - B[k] / jb, T]; }
  function baru(b) { const t = th(), u = 21 + rawak() * 27, a = []; for (let i = 0; i < 3; i++) if (rawak() < .5) a.push(t - rawak() * Math.min(15, u - 19)); q().r[b.id] = { n: Math.floor(rawak() * NAMA.length), k: t - u, p: t - u + rawak() * 4 - 1, a, j: perlu()[0] || 'nelayan', m: 20 + Math.floor(rawak() * 25), w: Math.floor(rawak() * 20), g: 1, ty: Math.floor(t + b.id % 9 / 9) }; }
  const namaK = r => 'Keluarga ' + NAMA[r.n];
  function setahun(b, r) { const W = S(), u = umur(r.k), n = D.RUMAH[b.lv]; r.m = had(0, 100, r.m + C.naik * (b.kny > .5 ? 1 : .4)); r.w = had(0, C.had, r.w + (b.kny > .5 ? 6 + r.m * .12 + (r.j == 'niaga' ? 5 : 0) : -6));
    const pu = r.p ? umur(r.p) : 99; if (pu >= 18 && pu <= C.subur && r.a.length < C.anak && b.kny > .4 && rawak() < .24) { r.a.push(th()); if (rawak() < .25) catat(namaK(r) + ' menyambut anak baru.'); }
    const bs = r.a.filter(l => umur(l) >= C.dewasa); if (bs.length && (u < C.tua || bs.length > 1)) { r.a.splice(r.a.indexOf(bs[bs.length > 1 ? 1 : 0]), 1); q().muda = Math.min(12, q().muda + 1); if (rawak() < .3) catat('Anak ' + namaK(r) + ' berkahwin dan mencari rumah sendiri.'); }
    if (u > C.tua && rawak() < (u - C.tua) * .05 + .03) { const w = r.a.find(l => umur(l) >= 14); q().ganti++; if (w) { r.a.splice(r.a.indexOf(w), 1); r.k = w; r.p = th() - umur(w) + 1; r.g++; r.m = Math.round(r.m * .55); catat(namaK(r) + ' kini diketuai generasi ke-' + r.g + '.'); beri('waris', { x: namaK(r) + ' kini diketuai generasi ke-' + r.g + '.' }); } else { const lama = namaK(r); baru(b); q().r[b.id].j = r.j; catat('Rumah ' + lama + ' kini didiami ' + namaK(q().r[b.id]) + '.'); } return; }
    const [m, , e, T] = perlu(r.j); if (m && m != r.j && (!T[r.j] || e(r.j) < -.05 && e(m) > .05 && rawak() < .5 - r.m / 260)) { const l = r.j; tukar(r, m); if (rawak() < .5) catat(namaK(r) + ' beralih dari ' + KERJA[l].nama.toLowerCase() + ' kepada ' + KERJA[m].nama.toLowerCase() + '.'); }
    if ((W.hati || 0) < 30 && b.kny < .3 && rawak() < .3) { const l = namaK(r); baru(b); q().pindah++; catat(l + ' berpindah keluar mencari tempat yang lebih tenang.'); } }
  const tukar = (r, j) => { r.j = j; r.m = Math.max(S().rky && S().rky.il.length && api.cari('madrasah') ? 35 : 20, Math.round(r.m * .35)); };
  function latih(b, j) { const r = aktif() && q().r[b.id]; if (!r || !KERJA[j]) return { ok: false, sebab: 'Tak boleh sekarang' }; if (r.j == j) return { ok: false, sebab: 'Itu kerja mereka sekarang' }; if (!tempat()[j]) return { ok: false, sebab: 'Belum ada tempat kerja untuk ' + KERJA[j].nama.toLowerCase() }; if (S().wang < C.latih) return { ok: false, sebab: 'Duit tak cukup, perlu ' + D.duit(C.latih) }; S().wang -= C.latih; tukar(r, j); segar(); return { ok: true, x: namaK(r) + ' kini ' + KERJA[j].nama.toLowerCase() + '.' }; }
  // ---------- kesan: kemahiran purata setiap kerja, paling tinggi 15% lebih hasil
  let simpanM = null, simpanS = null; function segar() { simpanS = S(); const A = Object.fromEntries(KK.map(k => [k, [0, 0]])); if (aktif()) for (const b of rumahL()) { const r = q().r[b.id]; A[r.j][0] += r.m; A[r.j][1]++; } simpanM = Object.fromEntries(KK.map(k => [k, A[k][1] ? A[k][0] / A[k][1] : 0])); }
  const mahir = k => { if (!simpanM || simpanS != S()) segar(); return simpanM[k]; }, kelas = m => m >= 75 ? 'Pakar' : m >= 45 ? 'Mahir' : m >= 25 ? 'Biasa' : 'Baru belajar';
  const PETA = {}; for (const k of KK) for (const b of KERJA[k].b) PETA[b] = k;
  const kadar = b => aktif() && PETA[b.k] ? 1 + mahir(PETA[b.k]) * .0015 : 1, cukai = () => aktif() ? 1 + mahir('niaga') * .0008 : 1;
  const sumbang = (b, kos) => { const r = aktif() && q().r[b.id]; if (!r) return 0; const n = Math.floor(Math.min(r.w, kos * .3)); r.w -= n; return n; }, cepat = () => aktif() && q().muda > 0 ? .5 : 1, masuk = () => { if (aktif() && q().muda > 0) q().muda--; };
  function langkah(dt) { const W = S(); if (!W.klg) { if (W.tahap < 1) return; W.klg = { v: 1, sd: 3331, t: 0, r: {}, muda: 0, ganti: 0, pindah: 0, log: [] }; segar(); } const s = q(); if ((s.t += dt) < 5) return; s.t -= 5; for (const id in s.r) if (!api.dgn(+id) || api.dgn(+id).k != 'rumah') delete s.r[id]; for (const b of W.b) { if (b.k != 'rumah' || b.p < 1) continue; const r = s.r[b.id]; if (!r) { baru(b); continue; } const y = Math.floor(th() + b.id % 9 / 9); if (y > r.ty) { r.ty = y; setahun(b, r); } } segar(); }
  function masalah(a) { if (!a || a.v !== 1 || ![a.sd, a.t, a.muda, a.ganti, a.pindah].every(no) || !a.r || typeof a.r != 'object' || !Array.isArray(a.log)) return 'keluarga'; for (const id in a.r) { const r = a.r[id]; if (!r || !KERJA[r.j] || !NAMA[r.n] || ![r.k, r.p, r.m, r.w, r.g, r.ty].every(no) || !Array.isArray(r.a) || r.a.length > C.anak || !r.a.every(no)) return 'keluarga'; } return ''; }
  return { KERJA, NAMA, C, aktif, umur, namaK, tempat, bilK, mahir, kelas, kadar, cukai, sumbang, cepat, masuk, latih, langkah, masalah };
};
})(typeof globalThis !== 'undefined' ? globalThis : self);
