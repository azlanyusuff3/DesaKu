// Lukis tanah Teluk Bayu piksel demi piksel ikut peta.js (dijalankan dalam Chrome oleh tanah.py)
window.lukis = R => {
  const P = PETA, { ns, fb, lem, h2 } = P, K = P.RANTAU, W = (K.x1 - K.x0) * R, H = (K.y1 - K.y0) * R;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }), im = g.createImageData(W, H), D = im.data;
  const mx = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hx = s => [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4), 16)];
  const G1 = hx('6f9440'), G2 = hx('8fae4c'), G3 = hx('54793a'), G4 = hx('b0b560'), S1 = hx('e8d3a0'), S2 = hx('cfb27c'), S3 = hx('b3925f'),
    W1 = hx('8ed8c8'), W2 = hx('45b3b8'), W3 = hx('1f8099'), W4 = hx('17607f'), R1 = hx('6fb3a0'), R2 = hx('3d8c8c'), R3 = hx('2b6d78'), M1 = hx('8a6d45'), B1 = hx('8f8a7c'), F1 = hx('7c9a35'), F2 = hx('8d7a45'), DK = hx('39592c');
  const grid = 6;  // medan perlahan dikira setiap 6 piksel lalu diinterpolasi
  const gw = Math.ceil(W / grid) + 2, gh = Math.ceil(H / grid) + 2, FL = new Float32Array(gw * gh), FS = FL.slice(), FB = FL.slice(), FU = FL.slice(), FH = FL.slice();
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const X = (i * grid) / R + K.x0, Y = (j * grid) / R + K.y0, x = (X / 32 + Y / 16) / 2, y = (Y / 16 - X / 32) / 2, k = j * gw + i;
    FL[k] = P.laut(x, y); FS[k] = P.sungai(x, y); FB[k] = P.batuan(x, y); FU[k] = P.subur(x, y); FH[k] = P.hutan(x, y); }
  const bi = (F, px, py) => { const a = px / grid, b = py / grid, i = a | 0, j = b | 0, f = a - i, q = b - j, k = j * gw + i; return (F[k] * (1 - f) + F[k + 1] * f) * (1 - q) + (F[k + gw] * (1 - f) + F[k + gw + 1] * f) * q; };
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const X = px / R + K.x0, Y = py / R + K.y0, x = (X / 32 + Y / 16) / 2, y = (Y / 16 - X / 32) / 2;
    const halus = ns(x * 9, y * 9), titik = ns(x * 23 + 5, y * 23), bintik = h2(px, py);
    const kasar = fb(x * .35, y * .35), sd = fb(x * 1.4 + 30, y * 1.4), bump = (ns(x * 5.2, y * 5.2) - ns(x * 5.2 + .35, y * 5.2 - .35));
    const l = bi(FL, px, py) + (halus - .5) * .16, s = bi(FS, px, py) + (halus - .5) * .12, b = bi(FB, px, py), u = bi(FU, px, py), h = bi(FH, px, py);
    // rumput
    let C = mx(G1, G2, lem(.36, .66, kasar)); C = mx(C, G4, lem(.56, .74, sd) * .45); C = mx(C, G3, lem(.5, .3, sd) * .45); C = mx(C, DK, lem(-.06, .3, h) * .62);
    C = mx(C, F1, lem(.2, .8, u) * .5); if (u > .3) C = mx(C, F2, lem(.55, .7, ns(x * 2.2, y * 2.2)) * .28 * lem(.3, .8, u));
    let e = 1 + bump * .34 + (titik - .5) * .2 + (bintik - .5) * .07;
    // batu
    if (b > -.8) { const t = lem(-.7, .35, b + (halus - .5) * .9); C = mx(C, mx(B1, M1, lem(.4, .7, sd) * .55), t); e += t * bump * .5; }
    // pasir
    const ps = lem(-1.55, -1.05, l + (sd - .5) * .5); if (ps > 0) { let q = mx(S1, S2, lem(.3, .75, sd) * .6 + (titik - .5) * .25); q = mx(q, S3, lem(-.42, -.08, l) * .75); C = mx(C, q, ps); e = e * (1 - ps) + ps * (1 + bump * .13 + (bintik - .5) * .08); }
    // tebing sungai
    const tb = lem(-.62, -.12, s) * (1 - ps); if (tb > 0) { C = mx(C, mx(M1, S2, halus * .7), tb * .9); e = e * (1 - tb * .5) + tb * .5; }
    // air
    const as = lem(-.07, .04, s) * lem(3.5, -.2, l), al = as > 0 || s > -.07 ? Math.max(lem(-.07, .04, l) * lem(.04, -.07, s), lem(-3.2, 1.6, l + (sd - .5))) : lem(-.07, .04, l);
    if (as > 0) { let q = mx(R1, R2, lem(0, .55, s)); q = mx(q, R3, lem(.5, 1.7, s + (sd - .5) * .8)); q = mx(q, W2, lem(38, 42, y) * .5); const rp = ns(x * 7, y * 1.6 + 9); C = mx(C, q, as); e = e * (1 - as) + as * (1 + (rp - .5) * .17 - lem(.22, .0, s) * .14); }
    if (al > 0) { let q = mx(W1, W2, lem(.0, 1.6, l + (sd - .5) * .7)); q = mx(q, W3, lem(1.1, 5.2, l + (kasar - .5) * 2.2)); q = mx(q, W4, lem(5, 13, l + (kasar - .5) * 4)); const t = ns(x * 2.6 + y * 1.1, y * 4.6 - x * 1.1), t2 = ns(x * 6, y * 9 - x * 2);
      C = mx(C, q, al); e = e * (1 - al) + al * (1 + (t - .5) * .14 + (t2 - .5) * .1 + lem(.72, .95, t2) * .1); }
    const k = (py * W + px) * 4; D[k] = C[0] * e; D[k + 1] = C[1] * e; D[k + 2] = C[2] * e * (2 - e > 1.2 ? 1 : 1); D[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  // helai rumput, bunga, kerikil
  let sd = 7; const r = () => { sd = Math.imul(sd ^ (sd >>> 15), 2246822519) + 0x6d2b79f5 | 0; return ((sd ^ (sd >>> 13)) >>> 0) / 4294967296; };
  g.lineCap = 'round';
  for (let n = 0; n < 150000; n++) { const px = r() * W, py = r() * H, l = bi(FL, px, py), s = bi(FS, px, py), b = bi(FB, px, py), h = bi(FH, px, py);
    if (l > -1.9 || s > -.9) continue; const a = r();
    if (b > 0) { if (a < .12) { const q = 1 + r() * 2.4 * R; g.fillStyle = 'rgba(60,52,40,.5)'; g.beginPath(); g.ellipse(px + q * .25, py + q * .2, q, q * .6, 0, 0, 7); g.fill(); g.fillStyle = r() < .5 ? '#aaa595' : '#938d7d'; g.beginPath(); g.ellipse(px, py, q * .9, q * .52, 0, 0, 7); g.fill(); } continue; }
    const kel = ns(px * .012, py * .02); if (kel < .45 && a < .75) continue;
    const t = (2 + r() * 3.2) * R; g.lineWidth = .7 * R; 
    for (let k = -1; k < 2; k++) { g.strokeStyle = h > .1 ? `rgba(${60 + r() * 40 | 0},${95 + r() * 40 | 0},45,.7)` : `rgba(${105 + r() * 70 | 0},${140 + r() * 50 | 0},${55 + r() * 25 | 0},.75)`; g.beginPath(); g.moveTo(px + k * R * .7, py); g.quadraticCurveTo(px + k * R, py - t * .6, px + k * t * .42, py - t * (k ? .8 : 1)); g.stroke(); }
    if (a > .992) { const w = ['#fff4d6', '#f6d04d', '#f2a0a0'][r() * 3 | 0]; for (let k = 0; k < 5; k++) { g.fillStyle = w; g.beginPath(); g.arc(px + (r() - .5) * 13 * R, py + (r() - .5) * 7 * R, .95 * R, 0, 7); g.fill(); } }
  }
  for (let n = 0; n < 22000; n++) { const px = r() * W, py = r() * H, l = bi(FL, px, py), s = bi(FS, px, py); if ((l > -1.15 && l < -.15) || (s > -.55 && s < -.1 && l < -.3)) { const q = (.5 + r() * 1.1) * R; g.fillStyle = 'rgba(90,65,35,.35)'; g.beginPath(); g.ellipse(px + 1, py + 1, q, q * .55, 0, 0, 7); g.fill(); g.fillStyle = ['#f4e8c8', '#c8b088', '#a89878'][r() * 3 | 0]; g.beginPath(); g.ellipse(px, py, q, q * .55, 0, 0, 7); g.fill(); } }
  window.kv = c; return [W, H];
};
window.ambil = (x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(kv, -x, -y); return c.toDataURL('image/png').split(',')[1]; };
