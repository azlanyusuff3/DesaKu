'use strict';
/* Lukisan SEMENTARA untuk ayam, reban, telur dan 2 masakan. Diganti bila art ChatGPT (Batch 12) masuk. */
const BULU = [ // badan terang, badan gelap, sayap, ekor
  ['#fffaf0', '#ecdcc0', '#f3e6cd', '#e0cba8'], ['#d99a5b', '#b06f38', '#c07f45', '#7a4526'], ['#8d8792', '#5f5968', '#736d7b', '#403b49'], ['#f4c95d', '#d99a2e', '#e6b044', '#b4702a']];
const H2 = '#6fa83e', H3 = '#5a9136';
const POSE = { diri: 0, langkahA: 1, langkahB: 2, patuk: 3, duduk: 4, tidur: 5 };
function lukisAyam(w, p) { return q => { // kanvas 52x52, kaki di (25,47), menghadap kanan
  const [a, b, s, e] = BULU[w], ddk = p > 3, y = ddk ? 6 : p === 1 || p === 2 ? -.8 : 0;
  q.beginPath(); q.ellipse(25, 47, 13, 3.6, 0, 0, 7); q.fillStyle = '#3a2a1433'; q.fill();
  if (!ddk) { const kaki = (x, dx, up) => { for (const [t, c] of [[4, GARIS], [2, '#f0a23a']]) { q.strokeStyle = c; q.lineWidth = t; q.beginPath(); q.moveTo(x, 37); q.lineTo(x + dx, 45 - up); q.lineTo(x + dx + 4, 46 - up); q.moveTo(x + dx, 45 - up); q.lineTo(x + dx - 2.4, 46.4 - up); q.stroke(); } }; kaki(21, p === 1 ? -4 : p === 2 ? 3 : 0, p === 2 ? 2 : 0); kaki(28, p === 1 ? 3 : p === 2 ? -4 : 0, p === 1 ? 2 : 0); }
  q.save(); q.translate(0, y);
  // ekor dan badan
  q.beginPath(); q.moveTo(13, 30); q.quadraticCurveTo(3, 25, 5, 15); q.quadraticCurveTo(9, 17, 10, 20); q.quadraticCurveTo(10, 14, 14, 13); q.quadraticCurveTo(17, 19, 19, 25); q.closePath(); isi(q, e, 1.3);
  q.beginPath(); q.moveTo(11, 27); q.bezierCurveTo(9, 41, 20, 42, 26, 41.5); q.bezierCurveTo(37, 41, 40, 32, 37, 24); q.bezierCurveTo(30, 20, 17, 27, 11, 27); isi(q, cerun(q, 22, 42, a, b), 1.4);
  // kepala
  const hx = p === 3 ? 42 : p === 5 ? 33 : 37, hy = p === 3 ? 36 : p === 5 ? 22 : 15;
  if (p !== 3) { q.beginPath(); q.moveTo(27, 28); q.quadraticCurveTo(29, hy + 2, hx - 6, hy); q.lineTo(hx + 5, hy + 3); q.quadraticCurveTo(39, 26, 36, 31); q.closePath(); q.fillStyle = a; q.fill(); q.strokeStyle = GARIS; q.lineWidth = 1.4; q.beginPath(); q.moveTo(27, 25); q.quadraticCurveTo(29, hy + 4, hx - 6.4, hy); q.moveTo(hx + 4, hy + 4); q.quadraticCurveTo(39.4, 25, 37.4, 31); q.stroke(); }
  else { q.beginPath(); q.moveTo(30, 24); q.quadraticCurveTo(38, 26, hx + 3, hy - 5); q.lineTo(hx - 5, hy + 3); q.quadraticCurveTo(36, 36, 31, 37); q.closePath(); q.fillStyle = a; q.fill(); q.strokeStyle = GARIS; q.lineWidth = 1.4; q.beginPath(); q.moveTo(31, 23.6); q.quadraticCurveTo(38, 26, hx + 2, hy - 6); q.stroke(); }
  for (const [dx, dy] of [[-3, -7.4], [.6, -8.6], [4, -7]]) bujur(q, hx + dx, hy + dy, 2.5, 2.8, '#e2432f', 1);
  bujur(q, hx, hy, 6.8, 6.6, a, 1.3); q.beginPath(); q.arc(hx - 1, hy + 1, 5.6, 0, 7); q.fillStyle = a; q.fill();
  q.beginPath(); if (p === 3) { q.moveTo(hx + 1, hy + 5.4); q.lineTo(hx + 4, hy + 10.4); q.lineTo(hx + 6, hy + 3.6); } else { q.moveTo(hx + 5.6, hy - 1.6); q.lineTo(hx + 11, hy + 1.2); q.lineTo(hx + 5.4, hy + 3); } q.closePath(); isi(q, '#f0a23a', 1.1);
  if (p !== 3) bujur(q, hx + 4, hy + 5.8, 1.9, 2.6, '#e2432f', .9);
  if (p === 5) { q.strokeStyle = '#3b2417'; q.lineWidth = 1.4; q.beginPath(); q.arc(hx + 2, hy - 1, 2, .3, 2.8); q.stroke(); } else { q.beginPath(); q.arc(hx + 2, hy - .8, 1.5, 0, 7); q.fillStyle = '#3b2417'; q.fill(); q.beginPath(); q.arc(hx + 2.5, hy - 1.3, .55, 0, 7); q.fillStyle = '#fff'; q.fill(); }
  // sayap
  q.beginPath(); q.moveTo(17, 29); q.quadraticCurveTo(24, 24, 31, 28); q.quadraticCurveTo(29, 37, 20, 37); q.quadraticCurveTo(22, 35, 18, 34.6); q.quadraticCurveTo(20, 32.6, 17, 29); isi(q, s, 1.2);
  q.restore();
}; }
function lukisTelur(q) { q.beginPath(); q.ellipse(32, 61, 13, 3.4, 0, 0, 7); q.fillStyle = '#3a241430'; q.fill(); for (const [x, y, r] of [[25, 53, -.2], [40, 54, .25], [32, 50, 0]]) { q.save(); q.translate(x, y); q.rotate(r); q.beginPath(); q.moveTo(0, -11); q.bezierCurveTo(6, -11, 9, -2, 9, 2); q.bezierCurveTo(9, 11, -9, 11, -9, 2); q.bezierCurveTo(-9, -2, -6, -11, 0, -11); isi(q, cerun(q, -11, 9, '#fbe3c8', '#e3b48a'), 1.4); q.beginPath(); q.ellipse(-3, -3, 2, 3, .4, 0, 7); q.fillStyle = '#ffffff99'; q.fill(); q.restore(); } }
function lukisDadar(q) { bujur(q, 32, 51, 26, 10, '#fffaf0'); q.beginPath(); q.moveTo(12, 49); q.quadraticCurveTo(14, 38, 34, 39); q.quadraticCurveTo(53, 40, 52, 50); q.quadraticCurveTo(32, 60, 12, 49); isi(q, cerun(q, 38, 56, '#ffd968', '#eda93a')); for (const [x, y, c] of [[22, 46, H2], [32, 44, '#e2432f'], [41, 47, H2], [28, 51, '#e2432f'], [37, 51, H3], [45, 50, '#e2432f']]) bujur(q, x, y, 2.6, 1.5, c, .8, .4); }
function lukisBahulu(q) { bujur(q, 32, 53, 26, 9.6, '#7fb2c9'); for (const [x, y] of [[20, 49], [43, 49], [32, 52], [32, 41]]) { q.beginPath(); q.moveTo(x - 10, y + 3); q.quadraticCurveTo(x - 11, y - 8, x, y - 8.6); q.quadraticCurveTo(x + 11, y - 8, x + 10, y + 3); q.quadraticCurveTo(x, y + 7, x - 10, y + 3); isi(q, cerun(q, y - 8, y + 6, '#f8cf72', '#c98a3c'), 1.3); q.strokeStyle = '#a0632699'; q.lineWidth = 1.1; for (const d of [-5, 0, 5]) { q.beginPath(); q.moveTo(x + d * .5, y - 7); q.quadraticCurveTo(x + d, y - 2, x + d * 1.1, y + 4); q.stroke(); } } }
function lukisDedak(q) { q.beginPath(); q.moveTo(14, 60); q.quadraticCurveTo(8, 40, 19, 27); q.lineTo(45, 27); q.quadraticCurveTo(56, 40, 50, 60); q.quadraticCurveTo(32, 65, 14, 60); isi(q, cerun(q, 27, 62, '#e9cd9d', '#c39a62')); bujur(q, 32, 26, 14, 4.6, '#d8b27a'); bujur(q, 32, 24.6, 10.6, 3.4, '#f0c95c', 1); q.save(); q.translate(17, 27); q.scale(.62, .62); lukisAyam(0, 0)(q); q.restore(); }
const SEMENTARA = { telur: lukisTelur, m_dadar: lukisDadar, m_bahulu: lukisBahulu, dedak: lukisDedak };
function lukisReban() { return kanvas(130, 118, 2.6, q => { // rumah ayam kecil atas tiang, muka ke kiri bawah
  const P = (...p) => { q.beginPath(); p.forEach(([x, y]) => q.lineTo(x, y)); q.closePath(); };
  for (const [x, y] of [[22, 72], [66, 94], [106, 74]]) { q.beginPath(); q.roundRect(x - 3.5, y, 7, 20, 2.5); isi(q, '#9a6637', 1.4); bujur(q, x, y + 20, 5, 2.6, '#c9bfb0', 1.1); }
  P([18, 44], [66, 68], [66, 97], [18, 73]); isi(q, cerun(q, 44, 97, '#dba768', '#c58c4d')); P([66, 68], [110, 46], [110, 75], [66, 97]); isi(q, cerun(q, 46, 97, '#b9804a', '#a06a3a'));
  q.strokeStyle = '#5a3a2466'; q.lineWidth = 1.1; for (const t of [.34, .67]) { q.beginPath(); q.moveTo(18, 44 + 29 * t); q.lineTo(66, 68 + 29 * t); q.lineTo(110, 46 + 29 * t); q.stroke(); }
  P([18, 44], [42, 18], [66, 68]); isi(q, '#dba768'); // tebar layar
  q.beginPath(); q.moveTo(31, 78.5); q.lineTo(31, 62); q.quadraticCurveTo(32, 53, 40, 57); q.quadraticCurveTo(49, 62, 49, 71); q.lineTo(49, 87.5); q.closePath(); isi(q, '#4a2c1c'); q.save(); q.clip(); for (let i = 0; i < 7; i++) { q.strokeStyle = i % 2 ? '#f0cf74' : '#d9a94f'; q.lineWidth = 2; q.beginPath(); q.moveTo(29 + i * 3, 86 + i); q.lineTo(33 + i * 3, 76 + i * 1.6); q.stroke(); } q.restore();
  P([31, 78], [49, 87], [37, 108], [19, 99]); isi(q, '#e0b27a'); q.strokeStyle = GARIS; q.lineWidth = 1.8; for (const t of [.25, .5, .75]) { q.beginPath(); q.moveTo(31 - 12 * t, 78 + 21 * t); q.lineTo(49 - 12 * t, 87 + 21 * t); q.stroke(); }
  P([78, 71], [98, 61], [98, 71], [78, 81]); isi(q, '#f0cf74', 1.2); q.strokeStyle = '#a0713f'; q.lineWidth = 1; for (let i = 0; i < 6; i++) { q.beginPath(); q.moveTo(80 + i * 3.3, 80 - i * 1.6); q.lineTo(82 + i * 3, 70 - i * 1.5); q.stroke(); }
  // bumbung zink hijau
  P([10, 48], [40, 11], [90, -8 + 0 + 10], [120, 42], [70, 70], [42, 17]); q.fillStyle = '#6f9f6a'; P([42, 13], [92, 3], [120, 45], [70, 72]); isi(q, cerun(q, 3, 72, '#9cc48f', '#6f9f6a')); q.strokeStyle = '#4f7d4e88'; q.lineWidth = 1.6; for (let i = 1; i < 7; i++) { const t = i / 7; q.beginPath(); q.moveTo(42 + 50 * t, 13 - 10 * t); q.lineTo(70 + 50 * t, 72 - 27 * t); q.stroke(); }
  P([42, 13], [47, 12], [16, 50], [9, 47]); isi(q, '#83b07b'); q.strokeStyle = GARIS; q.lineWidth = 6; q.beginPath(); q.moveTo(41, 12); q.lineTo(92, 3); q.stroke(); q.strokeStyle = '#a9cf9c'; q.lineWidth = 3.4; q.stroke();
}); }
function lukisTapak() { return kanvas(70, 74, 2.6, q => { for (const [t, c] of [[7, GARIS], [4.4, '#b07a45']]) { q.strokeStyle = c; q.lineWidth = t; q.beginPath(); q.moveTo(35, 70); q.lineTo(35, 34); q.stroke(); } q.beginPath(); q.roundRect(6, 8, 58, 32, 7); isi(q, cerun(q, 8, 40, '#e9c28a', '#cf9c5f'), 1.8); q.save(); q.translate(14, 3); q.scale(.8, .76); lukisAyam(1, 0)(q); q.restore(); }); }
