/* Prosperia: bentuk tanah Teluk Bayu. Tiada DOM: dipakai oleh game, ujian node dan alat bakar tanah.
   Paksi: x ke kanan bawah, y ke kiri bawah. Skrin = ((x-y)*32, (x+y)*16) unit dunia. */
(function (G) {
'use strict';
const N = 64;
const RANTAU = { x0: -1500, y0: 100, x1: 1500, y1: 1800 };   // kawasan dunia yang dilukis
function h2(x, y) { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function ns(x, y) { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (h2(i, j) * (1 - f) + h2(i + 1, j) * f) * (1 - g) + (h2(i, j + 1) * (1 - f) + h2(i + 1, j + 1) * f) * g; }
const fb = (x, y) => ns(x, y) * .55 + ns(x * 2.1 + 7, y * 2.1 + 3) * .3 + ns(x * 4.3 + 1, y * 4.3 + 9) * .15;
const lem = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

const pantai = x => 41 + 1.6 * Math.sin(x * .2 + 1.2) + .7 * Math.sin(x * .55) - 2.4 * Math.exp(-Math.pow((x - 29) / 5, 2));
const PULAU = { x: 13, y: 51, r: 2.1 };
// > 0 = laut (jarak petak ke dalam laut)
function laut(x, y) { const d = y - pantai(x) + (fb(x * .5, y * .5) - .5) * .9, p = Math.hypot(x - PULAU.x, (y - PULAU.y) * 1.1) - PULAU.r + (ns(x * 1.3, y * 1.3) - .5) * .9; return Math.min(d, p); }
const sungaiX = y => 10 + 19 * lem(-4, 44, y) + 1.5 * Math.sin(y * .24 + .6);
// > 0 = dalam sungai
function sungai(x, y) { return 1.45 + .8 * lem(24, 42, y) - Math.abs(x - sungaiX(y)) * .94 + (ns(x * .8, y * .8) - .5) * .35; }
const BATUAN = [[9, 21, 2.6], [47, 17, 3.2], [40, 6, 2.6]];
const batuan = (x, y) => { let m = -9; for (const b of BATUAN) m = Math.max(m, b[2] - Math.hypot(x - b[0], y - b[1]) + (ns(x, y) - .5) * 1.4); return m; };
// kesuburan tebing kanan
const subur = (x, y) => lem(-1.2, 1.5, Math.min(x - sungaiX(y) - 1.5, 17 - (x - sungaiX(y)), y - 17, pantai(x) - 2.2 - y) + (fb(x * .4, y * .4) - .5) * 2);
function hutan(x, y) {
  const tepi = Math.max(8 - x, 7 - y, x - 55) * .16, kiri = lem(27, 14, y) * lem(23, 17, x) * .55, utara = lem(17, 7, y) * .5, kanan = lem(43, 51, x) * .6;
  let f = fb(x * .23 + 4, y * .23 + 8) - .42 + Math.max(tepi, kiri, utara, kanan) - subur(x, y) * .5;
  const d = Math.hypot(x - 15, (y - 34) * 1.1); if (d < 11) f -= (11 - d) * .12;                       // ruang lapang di pekan
  return f;
}
const DARAT = 0, PASIR = 1, LAUT = 2, SUNGAI = 3, BATU = 4, SUBUR = 5, TBUKIT = 6;
function jenis(x, y) {
  const cx = x + .5, cy = y + .5, l = laut(cx, cy);
  if (l > -.12) return LAUT;
  if (sungai(cx, cy) > -.12) return SUNGAI;
  if (l > -1.3) return PASIR;
  if (batuan(cx, cy) > .3) return BATU;
  return subur(cx, cy) > .5 ? SUBUR : DARAT;
}
// DAULAT: Bukit Diraja di tebing timur. Lapisan atas peta asal, jadi save Prosperia lama tak terjejas. Gambar: alat/bukit.js
const BUKIT = { x: 27.5, y: 15.5, r: 3.7, R: 6, h: 58, kaki: [[27, 22], [28, 22], [26, 22]] };
const jarakBukit = (x, y) => Math.pow(Math.pow(Math.abs(x - BUKIT.x), 2.6) + Math.pow(Math.abs(y - BUKIT.y), 2.6), 1 / 2.6);
const tinggi = (x, y) => { const d = jarakBukit(x, y); return d >= BUKIT.R ? 0 : BUKIT.h * lem(BUKIT.R, BUKIT.r, d); };
function binaPeta(daulat) {
  const t = new Uint8Array(N * N), p = new Uint8Array(N * N);   // p: 0 tiada, 1.. jenis pokok
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; t[i] = jenis(x, y); p[i] = pokokDi(x, y, t[i]); if (!daulat) continue;
    const d = jarakBukit(x + .5, y + .5), r = h2(x * 17 + 3, y * 11 + 29), cx = x + .5, cy = y + .5;
    if (d < BUKIT.R + .35) { t[i] = TBUKIT; p[i] = d > BUKIT.r + .7 && !(Math.abs(cx - BUKIT.x) < 1.2 && cy > BUKIT.y) && r < .34 ? (r < .1 ? 8 : r < .2 ? 3 : 1) : 0; continue; }
    if (BUKIT.kaki.some(k => k[0] == x && k[1] == y)) p[i] = 0;
    // dusun kelapa: jalur belakang pantai di kedua-dua tebing
    const L = laut(cx, cy); if ((t[i] == DARAT || t[i] == SUBUR) && !p[i] && L < -1.2 && L > -5 && !(x > 6 && x < 23 && y < 37) && sungai(cx, cy) < -1 && r < .3) p[i] = 8; }
  return { t, p };
}
// 1 pokok hujan, 2 buluh, 3 pisang, 4 bakau, 5 kelapa sawit, 6 halia bara, 7 lalang, 8 kelapa, 9 batu besar
function pokokDi(x, y, t) {
  const r = h2(x * 7 + 3, y * 13 + 5), r2 = h2(x * 5 + 11, y * 3 + 17), cx = x + .5, cy = y + .5;
  if (t === LAUT || t === SUNGAI) { const l = laut(cx, cy); return 0; }
  if (t === BATU) return r < .5 ? 9 : 0;
  if (t === PASIR) return r < .2 ? 8 : r < .24 ? 7 : 0;
  const s = sungai(cx, cy); if (s > -1.1) return r < .16 ? 7 : r < .28 && y > 34 ? 4 : r < .34 ? 2 : 0;
  const f = hutan(cx, cy);
  if (f > .12) return r < .62 ? (r2 < .62 ? 1 : r2 < .78 ? 2 : r2 < .9 ? 5 : 3) : r < .72 ? 6 : 0;
  if (f > -.02) return r < .2 ? (r2 < .4 ? 1 : r2 < .6 ? 3 : r2 < .8 ? 6 : 2) : 0;
  return r < .018 ? (r2 < .5 ? 1 : 3) : r < .03 ? 6 : 0;
}
const dalamRantau = (x, y, m = 90) => { const X = (x - y) * 32, Y = (x + y + 1) * 16; return X > RANTAU.x0 + m && X < RANTAU.x1 - m && Y > RANTAU.y0 + m && Y < RANTAU.y1 - m; };
G.PETA = { N, RANTAU, h2, ns, fb, lem, laut, sungai, sungaiX, pantai, batuan, subur, hutan, jenis, pokokDi, binaPeta, dalamRantau, DARAT, PASIR, LAUT, SUNGAI, BATU, SUBUR, TBUKIT, PULAU, BUKIT, tinggi, jarakBukit };
})(typeof globalThis !== 'undefined' ? globalThis : self);
