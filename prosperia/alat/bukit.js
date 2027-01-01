// Lukis Bukit Diraja sebagai medan tinggi: node prosperia/alat/bukit.js > gambar mentah, ditukar oleh bukit.py
require('../peta.js'); const P = PETA, { ns, fb, lem, BUKIT: B, tinggi, jarakBukit } = P, R = 2, BX = (B.x - B.y) * 32, BY = (B.x + B.y) * 16;
const X0 = BX - 400, Y0 = BY - 200 - B.h, W = 800 * R, H = (400 + B.h + 12) * R, o = Buffer.alloc(W * H * 4);
const hx = s => [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)), mx = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const G1 = hx('6f9440'), G2 = hx('93b04e'), G3 = hx('4c7034'), L1 = hx('a8683a'), L2 = hx('83492a'), S1 = hx('d9b981'), S2 = hx('9c7548');
const sun = (() => { const v = [-4.2, 5.6, 9.5], l = Math.hypot(...v); return v.map(q => q / l); })();
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const X = i / R + X0, Y = j / R + Y0; let x, y, h = -1;
  for (let s = B.h; s >= 0; s -= .5) { const g = Y + s; x = (X / 32 + g / 16) / 2; y = (g / 16 - X / 32) / 2; if (tinggi(x, y) >= s - .01) { h = s; break; } }
  const d = jarakBukit(x, y); if (h < 0 || d > B.R) continue;
  const e = .12, f = (a, b) => (tinggi(a, b) + (fb(a * 2.2, b * 2.2) - .5) * 7 * lem(B.r - .5, B.r + .5, d)) / 39.2, dx = (f(x + e, y) - f(x - e, y)) / (2 * e), dy = (f(x, y + e) - f(x, y - e)) / (2 * e), nl = Math.hypot(dx, dy, 1), cah = (-dx * sun[0] - dy * sun[1] + sun[2]) / nl;
  const halus = ns(x * 9, y * 9), titik = ns(x * 23 + 5, y * 23), kasar = fb(x * .8, y * .8), curam = Math.min(1, Math.hypot(dx, dy) * 1.5);
  let c = mx(G1, G2, lem(.35, .65, kasar)); c = mx(c, G3, lem(.55, .8, halus) * .5 + curam * .25);
  c = mx(c, mx(L1, L2, halus), lem(.5, .68, fb(x * 1.7 + 9, y * 1.7)) * curam * .85);                                    // tanah merah terdedah di cerun
  const u = Math.abs(x - B.x), lebar = .62 + (titik - .5) * .12; if (y > B.y + 1.4 && u < lebar + .25) { const a = 1 - lem(lebar, lebar + .25, u); let t = mx(S1, S2, halus * .5); if (d > B.r - .1) { const q = (y * 3.2) % 1; t = mx(t, S2, q < .26 ? .95 : .1); if (q > .8) t = mx(t, hx('f2dcae'), .6); } c = mx(c, t, a); }   // tangga kayu dan tanah
  const pinggir = lem(B.r + .5, B.r - .1, d) * lem(B.r - .9, B.r, d) * .16, k = (.36 + cah * .74) * (.9 + (halus - .5) * .28 + (titik - .5) * .14) + pinggir, q = (j * W + i) * 4; for (let z = 0; z < 3; z++) o[q + z] = Math.max(0, Math.min(255, c[z] * k)); o[q + 3] = 255 * (1 - lem(B.R - .75, B.R - .05, d)); }
process.stdout.write(Buffer.concat([Buffer.from(JSON.stringify([W, H, X0, Y0]).padEnd(64)), o]));
