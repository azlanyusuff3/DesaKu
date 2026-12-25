'use strict';
/* Watak dan tanaman. Garisan coklat nipis + warna pastel, ikut gaya bangunan DesaKu.
   Semua dilukis sekali ke kanvas kecil, lepas tu cuma ditampal (jimat bateri). */
const GARIS = '#5a3a24';
function kanvas(w, h, s, f) { const c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const q = c.getContext('2d'); q.scale(s, s); q.lineJoin = q.lineCap = 'round'; f(q); c.w = w; c.h = h; return c; }
function isi(q, warna, tebal = 1.5) { q.fillStyle = warna; q.fill(); if (tebal) { q.strokeStyle = GARIS; q.lineWidth = tebal; q.stroke(); } }
function cerun(q, y0, y1, a, b) { const g = q.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function bujur(q, x, y, rx, ry, warna, t = 1.5, r = 0) { q.beginPath(); q.ellipse(x, y, rx, ry, r, 0, 7); isi(q, warna, t); }
const RUPA = {
  kau:   { kulit: '#f1c08f', baju: ['#6fb0dd', '#4b8cc0'], bawah: ['#5b6fa8', '#46588c'], topi: 1, rambut: '#4a2e1e', kaki: '#8a5a34' },
  abu:   { kulit: '#d99f6c', baju: ['#fdf6e6', '#e6d8bd'], bawah: ['#7f9c5a', '#5f7b41'], songkok: 1, rambut: '#b9b2a8', misai: 1, kain: 1, kaki: '#8a5a34' },
  senah: { kulit: '#eab683', baju: ['#f08aa0', '#d9657f'], bawah: ['#a8576f', '#8a425a'], tudung: ['#ffd98a', '#f0b957'], kain: 1, apron: 1, kaki: '#a04a3c' },
  aina:  { kulit: '#f3c799', baju: ['#8fd0b8', '#66b196'], bawah: ['#5d8f86', '#47756d'], tudung: ['#fbf1f4', '#e6c9d4'], kain: 1, kaki: '#b06a7c' },
};
// fasa 0..1 kitaran langkah, gerak 0/1, blk = nampak belakang
function watak(q, r, fasa, gerak, blk) {
  const s = Math.sin(fasa * Math.PI * 2) * gerak, lompat = Math.abs(Math.cos(fasa * Math.PI * 2)) * 2 * gerak, cx = 32;
  q.beginPath(); q.ellipse(cx, 80, 15, 5, 0, 0, 7); q.fillStyle = '#3a2a1430'; q.fill();
  const kaki = (x, k) => { const a = Math.max(0, k) * 4; q.beginPath(); q.roundRect(x - 4, 64 - a * .3, 8, 13 - a * .7, 3.5); isi(q, r.kain ? r.kulit : r.bawah[1]); bujur(q, x + k * 1.5 + (blk ? 0 : 1), 78 - a, 5.6, 3.5, r.kaki); };
  kaki(cx - 6, s); kaki(cx + 6, -s);
  q.save(); q.translate(0, -lompat);
  const tangan = (sisi, k) => { q.save(); q.translate(cx + sisi * 12, 47); q.rotate(sisi * -.18 + k * .65); q.beginPath(); q.roundRect(-3.8, -2, 7.6, 14, 3.8); isi(q, r.baju[1]); bujur(q, 0, 14, 3.6, 3.6, r.kulit); q.restore(); };
  tangan(blk ? 1 : -1, blk ? -s : s);
  if (r.kain) { q.beginPath(); q.moveTo(cx - 11, 54); q.quadraticCurveTo(cx - 14 - s, 66, cx - 13 - s, 73); q.quadraticCurveTo(cx, 77, cx + 13 - s, 73); q.quadraticCurveTo(cx + 14 - s, 66, cx + 11, 54); q.closePath(); isi(q, cerun(q, 54, 76, ...r.bawah)); if (r.rupa !== 'x') { q.strokeStyle = '#ffffff40'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(cx - 12, 66); q.quadraticCurveTo(cx, 70, cx + 12, 66); q.stroke(); } }
  else { q.beginPath(); q.roundRect(cx - 11, 54, 22, 13, 5); isi(q, cerun(q, 54, 67, ...r.bawah)); }
  q.beginPath(); q.moveTo(cx - 8, 41); q.quadraticCurveTo(cx - 14, 43, cx - 13, 58); q.quadraticCurveTo(cx, 62, cx + 13, 58); q.quadraticCurveTo(cx + 14, 43, cx + 8, 41); q.closePath(); isi(q, cerun(q, 41, 61, ...r.baju));
  if (r.topi && !blk) { q.strokeStyle = r.bawah[0]; q.lineWidth = 3.4; q.beginPath(); q.moveTo(cx - 7, 43); q.lineTo(cx - 6, 57); q.moveTo(cx + 7, 43); q.lineTo(cx + 6, 57); q.stroke(); }
  if (r.apron && !blk) { q.beginPath(); q.moveTo(cx - 7, 50); q.lineTo(cx + 7, 50); q.lineTo(cx + 9, 68); q.quadraticCurveTo(cx, 72, cx - 9, 68); q.closePath(); isi(q, '#fffaf0', 1.1); }
  tangan(blk ? -1 : 1, blk ? s : -s);
  // kepala
  const ky = 27;
  if (r.tudung) { q.beginPath(); q.moveTo(cx - 16, ky); q.quadraticCurveTo(cx - 17, ky - 17, cx, ky - 17.5); q.quadraticCurveTo(cx + 17, ky - 17, cx + 16, ky); q.quadraticCurveTo(cx + 17, ky + 14, cx + 10, ky + 22); q.quadraticCurveTo(cx, ky + 27, cx - 10, ky + 22); q.quadraticCurveTo(cx - 17, ky + 14, cx - 16, ky); q.closePath(); isi(q, cerun(q, 10, 52, ...r.tudung));
    if (!blk) bujur(q, cx, ky + 1, 11.6, 11.6, r.kulit, 1.1); }
  else { bujur(q, cx - 14.5, ky + 2, 3, 3.6, r.kulit); bujur(q, cx + 14.5, ky + 2, 3, 3.6, r.kulit); bujur(q, cx, ky, 15, 14.4, blk ? r.rambut : r.kulit);
    if (!blk) { q.beginPath(); q.moveTo(cx - 14.6, ky - 1); q.quadraticCurveTo(cx - 15, ky - 15, cx, ky - 15); q.quadraticCurveTo(cx + 15, ky - 15, cx + 14.6, ky - 1); q.quadraticCurveTo(cx + 8, ky - 8, cx + 1, ky - 6); q.quadraticCurveTo(cx - 7, ky - 7, cx - 14.6, ky - 1); isi(q, r.rambut, 1.1); } }
  if (!blk) {
    for (const d of [-5, 5]) { q.beginPath(); q.ellipse(cx + d, ky + 2.4, 1.9, 2.6, 0, 0, 7); q.fillStyle = '#3b2417'; q.fill(); q.beginPath(); q.arc(cx + d + .6, ky + 1.5, .75, 0, 7); q.fillStyle = '#fff'; q.fill(); q.beginPath(); q.ellipse(cx + d * 1.65, ky + 6, 2.4, 1.5, 0, 0, 7); q.fillStyle = '#ec7f6f66'; q.fill(); }
    q.strokeStyle = GARIS; q.lineWidth = 1.2; q.beginPath(); q.arc(cx, ky + 5.4, 2.3, .3, 2.84); q.stroke();
    if (r.misai) { q.beginPath(); q.moveTo(cx - 6, ky + 6.4); q.quadraticCurveTo(cx - 3, ky + 2.8, cx, ky + 4.6); q.quadraticCurveTo(cx + 3, ky + 2.8, cx + 6, ky + 6.4); q.quadraticCurveTo(cx, ky + 5.8, cx - 6, ky + 6.4); isi(q, '#d9d3ca', .9); }
  }
  if (r.topi) { q.beginPath(); q.ellipse(cx, ky - 8, 22, 6.4, 0, 0, 7); isi(q, cerun(q, 14, 26, '#f3d183', '#d9a94f')); q.beginPath(); q.moveTo(cx - 12, ky - 9.4); q.quadraticCurveTo(cx - 11, ky - 23, cx, ky - 23); q.quadraticCurveTo(cx + 11, ky - 23, cx + 12, ky - 9.4); q.quadraticCurveTo(cx, ky - 5.6, cx - 12, ky - 9.4); isi(q, cerun(q, 4, 20, '#f9dd97', '#e3b65c')); q.strokeStyle = '#c9574a'; q.lineWidth = 2.8; q.beginPath(); q.moveTo(cx - 11.2, ky - 11.2); q.quadraticCurveTo(cx, ky - 7.4, cx + 11.2, ky - 11.2); q.stroke(); }
  if (r.songkok) { q.beginPath(); q.moveTo(cx - 14, ky - 6); q.lineTo(cx - 11.5, ky - 17); q.quadraticCurveTo(cx, ky - 21, cx + 11.5, ky - 17); q.lineTo(cx + 14, ky - 6); q.quadraticCurveTo(cx, ky - 10.5, cx - 14, ky - 6); isi(q, cerun(q, 6, 22, '#4c4668', '#2c2840')); }
  q.restore();
}
/* tanaman: kanvas 64x72, pangkal di (32,60) */
function daun(q, x, y, l, w, a, c) { q.save(); q.translate(x, y); q.rotate(a); q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(l * .25, -w, l * .8, -w * .8, l, 0); q.bezierCurveTo(l * .8, w * .6, l * .25, w * .8, 0, 0); isi(q, c, 1.1); q.strokeStyle = '#ffffff55'; q.lineWidth = .9; q.beginPath(); q.moveTo(l * .15, 0); q.lineTo(l * .8, 0); q.stroke(); q.restore(); }
function biji(q) { for (const [x, y] of [[24, 58], [33, 62], [41, 57], [31, 54]]) bujur(q, x, y, 2.3, 1.7, '#e8cf9a', .9); }
const H1 = '#8cc152', H2 = '#6fa83e', H3 = '#5a9136';
function pokokTanam(j, t) { // t: 0 biji, 1 tunas, 2 membesar, 3 masak
  return q => {
    if (t === 0) return biji(q);
    q.beginPath(); q.ellipse(32, 61, t === 1 ? 7 : 16, t === 1 ? 2.6 : 5, 0, 0, 7); q.fillStyle = '#3a241430'; q.fill();
    if (t === 1) { daun(q, 32, 60, 13, 4.5, -2.4, H1); daun(q, 32, 60, 13, 4.5, -.7, H1); daun(q, 32, 60, 11, 3.6, -1.57, H2); return; }
    const m = t === 3;
    if (j === 'bayam') { const l = m ? 25 : 17; for (const a of [-2.9, -.24, -2.45, -.7, -2, -1.15, -1.57]) daun(q, 32, 60, l * (1 - Math.abs(a + 1.57) * .1), m ? 8 : 5.5, a, Math.abs(a + 1.57) > .9 ? H3 : Math.abs(a + 1.57) > .3 ? H2 : H1); }
    if (j === 'cili') { q.strokeStyle = GARIS; q.lineWidth = 4; q.beginPath(); q.moveTo(32, 61); q.lineTo(32, 44); q.stroke(); q.strokeStyle = '#7da548'; q.lineWidth = 2; q.stroke(); const k = m ? 1 : .72; for (const [x, y, a] of [[32, 48, -2.9], [32, 48, -.24], [32, 42, -2.4], [32, 42, -.75], [32, 38, -1.9], [32, 38, -1.2], [32, 50, 2.7], [32, 50, .45]]) daun(q, x, y, 19 * k, 6 * k, a, y > 45 ? H3 : H2); if (m) for (const [x, y, a] of [[20, 46, .3], [27, 53, .1], [38, 54, -.1], [45, 47, -.3], [33, 41, 0]]) { q.save(); q.translate(x, y); q.rotate(a); q.beginPath(); q.moveTo(-2.8, 0); q.quadraticCurveTo(-3, 9, 1, 13); q.quadraticCurveTo(3.4, 8, 2.8, 0); q.closePath(); isi(q, '#e2432f', 1.1); q.strokeStyle = '#5a8f34'; q.lineWidth = 2; q.beginPath(); q.moveTo(0, 0); q.lineTo(0, -3); q.stroke(); q.restore(); } }
    if (j === 'jagung') { const h = m ? 48 : 30; q.strokeStyle = GARIS; q.lineWidth = 5.4; q.beginPath(); q.moveTo(32, 61); q.lineTo(32, 61 - h); q.stroke(); q.strokeStyle = '#8fbd52'; q.lineWidth = 3; q.stroke(); for (const [f, a] of [[.12, -2.75], [.2, -.4], [.4, -2.5], [.5, -.65], [.72, -2.2], [.8, -.95]]) daun(q, 32, 61 - h * f, m ? 23 : 16, 4.6, a, f > .45 ? H1 : H2); if (m) { for (const [x, y, a] of [[25, 38, -.35], [39, 32, .35]]) { q.save(); q.translate(x, y); q.rotate(a); bujur(q, 0, 0, 5, 10, '#ffd34f'); q.fillStyle = '#e9ab2c'; for (let i = -2; i < 3; i++) for (let k = -1; k < 2; k++) q.fillRect(k * 2.8 - .6, i * 3.2, 1.2, 1.4); q.beginPath(); q.moveTo(-5.6, 1); q.quadraticCurveTo(-5, 12, 0, 13); q.quadraticCurveTo(5, 12, 5.6, 1); q.quadraticCurveTo(0, 8, -5.6, 1); isi(q, H2, 1.1); q.restore(); } for (const a of [-2, -1.57, -1.1]) { q.strokeStyle = '#d9a94f'; q.lineWidth = 2; q.beginPath(); q.moveTo(32, 14); q.lineTo(32 + Math.cos(a) * 9, 14 + Math.sin(a) * 9); q.stroke(); } } }
    if (j === 'tembikai') { q.strokeStyle = H3; q.lineWidth = 2.4; q.beginPath(); q.moveTo(12, 58); q.quadraticCurveTo(24, 48, 32, 58); q.quadraticCurveTo(42, 66, 53, 55); q.stroke(); for (const [x, y, a] of [[14, 57, -2.3], [22, 53, -1.4], [44, 60, -.4], [50, 56, -1.1]]) daun(q, x, y, 13, 6, a, H2); if (m) { bujur(q, 32, 50, 16, 13, cerun(q, 37, 63, '#7cbf55', '#4f9440')); q.save(); q.beginPath(); q.ellipse(32, 50, 15, 12, 0, 0, 7); q.clip(); q.strokeStyle = '#2f6d33'; q.lineWidth = 2.6; for (const d of [-11, -5.5, 0, 5.5, 11]) { q.beginPath(); q.moveTo(32 + d * .3, 37); q.quadraticCurveTo(32 + d * 1.7, 50, 32 + d * .3, 63); q.stroke(); } q.fillStyle = '#ffffff50'; q.beginPath(); q.ellipse(26, 43, 5, 2.6, -.5, 0, 7); q.fill(); q.restore(); daun(q, 32, 38, 12, 5, -.5, H1); daun(q, 32, 38, 12, 5, -2.6, H1); } else bujur(q, 33, 56, 5, 4.4, '#8fcf62', 1.1); }
    if (j === 'nanas') { for (const a of [-3, -.14, -2.6, -.55, -2.2, -.95, -1.8, -1.35]) daun(q, 32, 60, m ? 25 : 21, 3.6, a, Math.abs(a + 1.57) > .8 ? H3 : H2); if (m) { for (const a of [-2.3, -.85, -1.95, -1.2, -1.57]) daun(q, 32, 29, 15, 3.2, a, H1); bujur(q, 32, 40, 9.6, 13, cerun(q, 27, 53, '#ffcf4d', '#e8962e')); q.save(); q.beginPath(); q.ellipse(32, 40, 9, 12.4, 0, 0, 7); q.clip(); q.strokeStyle = '#b9691f'; q.lineWidth = 1.1; for (let i = -6; i < 7; i++) { q.beginPath(); q.moveTo(20, 40 + i * 5); q.lineTo(44, 52 + i * 5); q.moveTo(44, 40 + i * 5); q.lineTo(20, 52 + i * 5); q.stroke(); } q.restore(); } }
  };
}
function tanahBatas(basah) { return q => { // berlian lembut 96x52
  const a = basah ? ['#8a5a3a', '#6f4429'] : ['#c08b57', '#a56f41'];
  q.beginPath(); q.moveTo(48, 5); q.quadraticCurveTo(52, 5, 88, 23); q.quadraticCurveTo(94, 26, 88, 29); q.quadraticCurveTo(52, 47, 48, 47); q.quadraticCurveTo(44, 47, 8, 29); q.quadraticCurveTo(2, 26, 8, 23); q.quadraticCurveTo(44, 5, 48, 5); isi(q, cerun(q, 5, 47, ...a), 1.2);
  for (const d of [-1, 0, 1]) { const x = 48 + d * 19, y = 26 + d * 9.5; q.strokeStyle = basah ? '#55321d' : '#8a5a34'; q.lineWidth = 3.4; q.beginPath(); q.moveTo(x + 15, y - 7.5); q.lineTo(x - 15, y + 7.5); q.stroke(); q.strokeStyle = basah ? '#a0714d' : '#d8a873'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(x + 13, y - 9.4); q.lineTo(x - 17, y + 5.6); q.stroke(); }
}; }
function alat(j) { return q => { // 44x44
  if (j === 'cangkul') { q.strokeStyle = GARIS; q.lineWidth = 5; q.beginPath(); q.moveTo(8, 38); q.lineTo(32, 10); q.stroke(); q.strokeStyle = '#c98f55'; q.lineWidth = 2.6; q.stroke(); q.beginPath(); q.moveTo(26, 6); q.lineTo(42, 18); q.lineTo(38, 25); q.quadraticCurveTo(30, 20, 26, 6); isi(q, '#b8c4cc'); }
  else { q.strokeStyle = GARIS; q.lineWidth = 5; q.beginPath(); q.moveTo(26, 28); q.lineTo(40, 17); q.stroke(); q.strokeStyle = '#7fb2c9'; q.lineWidth = 2.6; q.stroke(); bujur(q, 40, 16, 4, 3, '#a9d2e2', 1.2, .8); q.strokeStyle = GARIS; q.lineWidth = 2.4; q.beginPath(); q.arc(13, 22, 8, 1.8, 5); q.stroke(); q.beginPath(); q.roundRect(10, 17, 19, 18, 4); isi(q, '#7fb2c9'); }
}; }
/* ikan: kanvas 64x72 juga, tengah di (32,42) */
function lukisIkan(j) { return q => {
  const badan = (rx, ry, a, b, ekor) => { q.beginPath(); q.moveTo(32 - rx + 4, 42); q.quadraticCurveTo(32 - rx - 7, 42 - ry - 3, 32 - rx - 9, 42 - ry * .9); q.quadraticCurveTo(32 - rx - 5, 42, 32 - rx - 9, 42 + ry * .9); q.quadraticCurveTo(32 - rx - 7, 42 + ry + 3, 32 - rx + 4, 42); isi(q, ekor); q.beginPath(); q.moveTo(26, 42 - ry + 1); q.quadraticCurveTo(32, 42 - ry - 9, 41, 42 - ry + 2); q.closePath(); isi(q, ekor); bujur(q, 32, 42, rx, ry, cerun(q, 42 - ry, 42 + ry, a, b)); q.beginPath(); q.ellipse(29, 45, 5, 3, .5, 0, 7); isi(q, ekor, 1.1); q.strokeStyle = GARIS; q.lineWidth = 1.1; q.beginPath(); q.arc(32 + rx - 14, 42, ry * .7, -1.1, 1.1); q.stroke(); mata(32 + rx - 6.5, 40); };
  const mata = (x, y) => { bujur(q, x, y, 2.7, 2.7, '#fff', 1); q.beginPath(); q.arc(x + .5, y, 1.4, 0, 7); q.fillStyle = '#3b2417'; q.fill(); };
  if (j === 'puyu') { badan(17, 11, '#a9b56a', '#e8dfa6', '#8b9a4e'); q.strokeStyle = '#6f7a3a88'; q.lineWidth = 2; for (const x of [22, 27, 32]) { q.beginPath(); q.moveTo(x, 34); q.lineTo(x - 1, 49); q.stroke(); } }
  if (j === 'keli') { badan(21, 8, '#6d6672', '#d9cfc4', '#575060'); q.strokeStyle = GARIS; q.lineWidth = 1.3; for (const a of [-7, -2, 5, 9]) { q.beginPath(); q.moveTo(52, 43); q.quadraticCurveTo(57, 43 + a * .4, 60, 42 + a); q.stroke(); } }
  if (j === 'haruan') { badan(22, 8, '#5f6b47', '#ded6a8', '#4b5638'); q.fillStyle = '#3f482e'; for (const x of [16, 23, 30, 37]) { q.beginPath(); q.ellipse(x, 40, 2.4, 3.4, .3, 0, 7); q.fill(); } }
  if (j === 'patin') badan(22, 10.5, '#8fa9bd', '#f4f6f5', '#7690a5');
  if (j === 'kelah') { badan(22, 11, '#e8a13c', '#ffe9a8', '#d9653a'); q.strokeStyle = '#b9691f99'; q.lineWidth = 1.1; for (let x = 16; x < 40; x += 6) for (const y of [38, 43, 48]) { q.beginPath(); q.arc(x + (y === 43 ? 3 : 0), y, 3, -1.2, 1.2); q.stroke(); } }
  if (j === 'udang') { q.strokeStyle = GARIS; q.lineWidth = 1.3; for (const [a, b] of [[60, 24], [62, 32]]) { q.beginPath(); q.moveTo(46, 36); q.quadraticCurveTo(54, 24, a, b); q.stroke(); } for (const y of [0, 5]) { q.strokeStyle = GARIS; q.lineWidth = 4.4; q.beginPath(); q.moveTo(44, 43 + y); q.lineTo(54, 48 + y * 1.6); q.stroke(); q.strokeStyle = '#5b8fc7'; q.lineWidth = 2.2; q.stroke(); bujur(q, 57, 48.5 + y * 1.6, 4.6, 2.6, '#5b8fc7', 1.2, .3); } for (const [x, y, r] of [[9, 53, 4], [12, 47, 5], [17, 42, 6], [24, 39, 7], [31, 38, 7.6]]) bujur(q, x, y, r, r * .9, '#8fc0d9'); bujur(q, 41, 38, 10, 7.4, cerun(q, 30, 46, '#a9d6e6', '#6ba3c6')); mata(47, 36); }
  if (j === 'selipar') { q.save(); q.translate(32, 42); q.rotate(-.5); q.beginPath(); q.roundRect(-22, -9, 44, 18, 9); isi(q, '#4b8cc0'); q.beginPath(); q.roundRect(-20, -8, 40, 14, 7); isi(q, '#fffaf0', 1); q.strokeStyle = GARIS; q.lineWidth = 5; q.beginPath(); q.moveTo(-3, -8); q.quadraticCurveTo(6, -2, 12, -1); q.quadraticCurveTo(6, 2, -3, 6); q.stroke(); q.strokeStyle = '#4b8cc0'; q.lineWidth = 2.8; q.stroke(); q.restore(); }
}; }
