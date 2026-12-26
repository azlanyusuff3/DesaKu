'use strict';
/* Tanah batas dan benda kecil. Garisan coklat nipis + warna pastel, ikut gaya bangunan DesaKu.
   Semua dilukis sekali ke kanvas kecil, lepas tu cuma ditampal (jimat bateri). */
const GARIS = '#5a3a24';
function kanvas(w, h, s, f) { const c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const q = c.getContext('2d'); q.scale(s, s); q.lineJoin = q.lineCap = 'round'; f(q); c.w = w; c.h = h; return c; }
function isi(q, warna, tebal = 1.5) { q.fillStyle = warna; q.fill(); if (tebal) { q.strokeStyle = GARIS; q.lineWidth = tebal; q.stroke(); } }
function cerun(q, y0, y1, a, b) { const g = q.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function bujur(q, x, y, rx, ry, warna, t = 1.5, r = 0) { q.beginPath(); q.ellipse(x, y, rx, ry, r, 0, 7); isi(q, warna, t); }
/* Benda dari helaian art (kedudukan dalam ikon.js) */
const URUT = {
  tanaman: ['bayam', 'cili', 'jagung', 'tembikai', 'nanas'],   // setiap baris: tunas, membesar, masak, dah dikutip
  ikan: ['puyu', 'keli', 'haruan', 'patin', 'udang', 'kelah', 'selipar', 'joran'],
  hutan_alat: ['paku', 'cendawan', 'rebung', 'durian', 'cangkul', 'siram', 'beg', 'benih'],
  ternak: ['telur', 'dedak', 'tapak', 'm_dadar', 'm_bahulu', 'sarang'],
  ayam: [],   // 4 baris warna (putih, coklat, kelabu, kuning) x 6 pose (diri, langkah, langkah, patuk, duduk, tidur)
  masakan: ['m_bayamair', 'm_kerabu', 'm_sup', 'm_jagungbakar', 'm_rojak', 'm_keli', 'm_rebunglemak', 'm_udanglemak', 'm_serawa'],
};
const SUMBER = {}; for (const h in URUT) URUT[h].forEach((j, i) => { SUMBER[j] = h === 'tanaman' ? [h, i * 4 + 3] : [h, i]; });
function tampalKotak(q, art, h, i, x, y, w, t) { q.imageSmoothingQuality = 'high'; q.drawImage(art[h], ...KOTAK[h][i], x, y, w, t); }
function pokokTanam(art, j, t) { return q => { // kanvas 64x72, pangkal (32,60); t: 0 biji, 1 tunas, 2 membesar, 3 masak
  if (!t) return biji(q); const i = URUT.tanaman.indexOf(j) * 4 + t - 1, [, , w, h] = KOTAK.tanaman[i], k = .362;
  q.beginPath(); q.ellipse(32, 60, w * k * .42, 4.4, 0, 0, 7); q.fillStyle = '#3a241433'; q.fill(); tampalKotak(q, art, 'tanaman', i, 32 - w * k / 2, 61.5 - h * k, w * k, h * k);
}; }
function bendaKecil(art, j, L = 56, T = 50) { return q => { // muat dalam LxT; ikan di tengah, lain duduk atas pangkal
  const [h, i] = SUMBER[j], [, , w, t] = KOTAK[h][i], k = Math.min(L / w, T / t); tampalKotak(q, art, h, i, 32 - w * k / 2, h === 'ikan' ? 42 - t * k / 2 : 61 - t * k, w * k, t * k); }; }
function ayamKecil(art, w, p) { return q => { // kanvas 52x52, kaki di (25,47)
  const i = w * 6 + p, [x, , l, t] = KOTAK.ayam[i], k = 45 / KOTAK.ayam[0][3], tengah = art.ayam.width / 6 * (p + .5);
  q.beginPath(); q.ellipse(25, 47, 13, 3.6, 0, 0, 7); q.fillStyle = '#3a2a1433'; q.fill(); tampalKotak(q, art, 'ayam', i, 26 + (x - tengah) * k, 48 - t * k, l * k, t * k); }; }
function petikan(art, h, i) { const [, , w, t] = KOTAK[h][i], c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(t); tampalKotak(c.getContext('2d'), art, h, i, 0, 0, w, t); return c; }
function ikonUrl(art, j) { return petikan(art, ...SUMBER[j]).toDataURL(); }
function biji(q) { for (const [x, y] of [[24, 58], [33, 62], [41, 57], [31, 54]]) bujur(q, x, y, 2.3, 1.7, '#e8cf9a', .9); }
function tanahBatas(basah) { return q => { // berlian lembut 96x52
  const a = basah ? ['#8a5a3a', '#6f4429'] : ['#c08b57', '#a56f41'];
  q.beginPath(); q.moveTo(48, 5); q.quadraticCurveTo(52, 5, 88, 23); q.quadraticCurveTo(94, 26, 88, 29); q.quadraticCurveTo(52, 47, 48, 47); q.quadraticCurveTo(44, 47, 8, 29); q.quadraticCurveTo(2, 26, 8, 23); q.quadraticCurveTo(44, 5, 48, 5); isi(q, cerun(q, 5, 47, ...a), 1.2);
  for (const d of [-1, 0, 1]) { const x = 48 + d * 19, y = 26 + d * 9.5; q.strokeStyle = basah ? '#55321d' : '#8a5a34'; q.lineWidth = 3.4; q.beginPath(); q.moveTo(x + 15, y - 7.5); q.lineTo(x - 15, y + 7.5); q.stroke(); q.strokeStyle = basah ? '#a0714d' : '#d8a873'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(x + 13, y - 9.4); q.lineTo(x - 17, y + 5.6); q.stroke(); }
}; }
