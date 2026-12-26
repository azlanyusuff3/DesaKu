/* DesaKu: Mode Kebun. Tanam, jual, kenal orang kampung.
   Bateri: 60fps hanya bila ada benda bergerak; duduk diam = 10 lukisan sesaat; panel dibuka / app ditutup = berhenti penuh. */
(() => {
'use strict';
const $ = i => document.getElementById(i), N = 26, TW = 88, TH = 44, PW = N * TW, PH = N * TH, SAVE = 'desaku_kebun_v1';
const iso = (x, y) => [(x - y) * TW / 2, (x + y) * TH / 2], kadar = (a, b, t) => Math.max(a, Math.min(b, t)), jrk = (a, b, c, d) => Math.hypot(a - c, b - d);
const RM = n => 'RM' + Math.round(n).toLocaleString('en-MY');
let S, siap = false, lukisArt = {}, spr = {}, ikon = {};

/* ---------- simpanan ---------- */
function baru() {
  const o = {}; for (const k in ORANG) o[k] = { p: 0, bual: 0, hadiah: 0, cerita: 0, topik: 0, dah: [], tarikh: {}, ceritaHari: 0 };
  return { v: 1, hari: 1, m: 360, duit: 60, tng: 40, benih: { bayam: 8 }, hasil: {}, pilih: 'bayam', rumah: 0, batas: Array.from({ length: BATAS.w * BATAS.h }, () => ({ s: 0, j: null, u: 0, w: 0 })), o, hujan: false, esok: false, minta: null, makan: 0, ingat: {}, ingatHari: {}, rekod: {}, x: 4.4, y: 5.2, kenduri: 0, bunyi: true, jumlah: 0, watak: 'lelaki', kutip: null, dimasak: 0, resipi: [], ayam: null, dedak: 0, kesan: null };
}
function simpan() { if (!siap) return; S.x = kau.x; S.y = kau.y; try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function muat() { try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && s.v === 1 && s.batas.length === BATAS.w * BATAS.h) { const b = baru(), t = Object.assign({}, b, s); for (const k in b.o) t.o[k] = Object.assign(b.o[k], s.o[k]); if (!s.resipi && s.dimasak > 0) t.resipi = Object.keys(MASAK).filter(j => MASAK[j].guru && Math.floor(t.o[MASAK[j].guru].p / 5) >= MASAK[j].h); /* yang dah masak kekal pandai */ if (!s.ingatHari) for (const k in t.o) t.o[k].dah = []; /* dialog ditulis semula: semua topik boleh keluar */ return t; } } catch (e) {} return null; }
const tngMax = () => 40 + S.rumah * 15, hati = k => Math.min(5, Math.floor(S.o[k].p / 5));
const pasarHari = () => S.hari % 7 === 0, pasarBuka = () => pasarHari() && S.m >= 1020;
const musim = () => Math.floor((S.hari - 1) / 14) % 2 ? 'Musim hujan' : 'Kemarau';
const harga = (j, ps) => Math.round(item(j).jual * (hati('aina') >= 3 ? 1.1 : 1) * (ps ? 1.5 : 1));
const punya = () => [...Object.keys(TANAM), ...Object.keys(HUTAN), ...Object.keys(IKAN), ...Object.keys(TERNAK), ...Object.keys(MASAK)].filter(j => S.hasil[j] > 0);
const tahu = j => !MASAK[j].guru || S.resipi.includes(j), resipiBaru = k => Object.keys(MASAK).filter(j => MASAK[j].guru === k && MASAK[j].h <= hati(k) && !S.resipi.includes(j) && (!MASAK[j].ayam || S.ayam)).sort((a, b) => MASAK[a].h - MASAK[b].h)[0], ada1 = k => S.kesan === k;
const masak = p => p.j && p.u >= TANAM[p.j].hari;
const posBatas = i => [BATAS.x + i % BATAS.w + .5, BATAS.y + Math.floor(i / BATAS.w) + .5];

/* ---------- laluan: petak separuh, supaya jalan nampak semula jadi ---------- */
const G2 = N * 2, tutup = new Uint8Array(G2 * G2);
for (let y = 0; y < G2; y++) for (let x = 0; x < G2; x++) { const a = (x + .5) / 2, b = (y + .5) / 2; if (a > 25.4 || a < .5 || b < .5 || b > 25.4 || air(a, b) || BENDA.some(q => a > q.x && a < q.x + q.w && b > q.y && b < q.y + q.h)) tutup[y * G2 + x] = 1; }
for (const [t, x, y] of POKOK) if (t !== 'semak') tutup[Math.floor(y * 2) * G2 + Math.floor(x * 2)] = 1;
const kena = (x, y) => { const a = Math.floor(x * 2), b = Math.floor(y * 2); return a < 0 || b < 0 || a >= G2 || b >= G2 || !!tutup[b * G2 + a]; };
function nampak(a, b, c, d) { const l = Math.hypot(c - a, d - b), n = Math.ceil(l / .12); for (let i = 1; i <= n; i++) if (kena(a + (c - a) * i / n, b + (d - b) * i / n)) return false; return true; }
function laluan(x0, y0, x1, y1) {
  if (kena(x1, y1)) { let bk = null, bd = 99; for (let y = 0; y < G2; y++) for (let x = 0; x < G2; x++) if (!tutup[y * G2 + x]) { const d = jrk((x + .5) / 2, (y + .5) / 2, x1, y1); if (d < bd) { bd = d; bk = [(x + .5) / 2, (y + .5) / 2]; } } [x1, y1] = bk; }
  if (nampak(x0, y0, x1, y1)) return [[x1, y1]];
  const s = Math.floor(y0 * 2) * G2 + Math.floor(x0 * 2), e = Math.floor(y1 * 2) * G2 + Math.floor(x1 * 2), dari = new Int32Array(G2 * G2).fill(-1), q = [s]; dari[s] = s;
  for (let i = 0; i < q.length && dari[e] < 0; i++) { const c = q[i], cx = c % G2, cy = (c / G2) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = cx + dx, y = cy + dy, k = y * G2 + x; if (x < 0 || y < 0 || x >= G2 || y >= G2 || tutup[k] || dari[k] >= 0 || (dx && dy && (tutup[cy * G2 + x] || tutup[y * G2 + cx]))) continue; dari[k] = c; q.push(k); } }
  if (dari[e] < 0) return [];
  const t = [[x1, y1]]; for (let c = dari[e]; c !== s; c = dari[c]) t.unshift([(c % G2 + .5) / 2, (((c / G2) | 0) + .5) / 2]);
  const r = []; let px = x0, py = y0, i = 0; while (i < t.length) { let j = t.length - 1; while (j > i && !nampak(px, py, ...t[j])) j--; r.push(t[j]); [px, py] = t[j]; i = j + 1; } return r;
}

/* ---------- watak ---------- */
const kau = { x: 4.4, y: 5.2, jalan: [], fasa: 0, gerak: 0, arah: 1, blk: 0, rupa: 'kau', buat: null };
const JALAN_ART = { kau: () => 'jalan_' + S.watak, abu: () => 'jalan_abu', senah: () => 'jalan_senah', aina: () => 'jalan_aina' };
const TINGGI_ORANG = { jalan_lelaki: 76, jalan_perempuan: 73, jalan_abu: 73, jalan_senah: 67, jalan_aina: 72 };
const org = {}; let giliran = [], joy = null, zarah = [], apung = [];
function tuju(k) { if (pasarHari() && S.m >= 1000 && S.m < 1330) return { abu: [11.2, 11.9], senah: [13.9, 11.8], aina: [14.9, 10.6] }[k]; let r = ORANG[k].jadual[0]; for (const j of ORANG[k].jadual) if (S.m >= j[0]) r = j; return r.slice(1); }
function letakOrang() { for (const k in ORANG) { const [x, y, dlm] = tuju(k); org[k] = { id: k, dalam: !!dlm, gm: null, gt: 4 + Math.random() * 9, x, y, jalan: [], fasa: 0, gerak: 0, arah: 1, blk: 0, rupa: ORANG[k].rupa, t: tuju(k) }; } }
function langkah(w, vx, vy, laju, dt) { // vx,vy arah grid
  const l = Math.hypot(vx, vy); if (l < .001) return false; const nx = w.x + vx / l * laju * dt, ny = w.y + vy / l * laju * dt;
  let ok = false; if (!kena(nx, ny)) { w.x = nx; w.y = ny; ok = true; } else if (!kena(nx, w.y)) { w.x = nx; ok = true; } else if (!kena(w.x, ny)) { w.y = ny; ok = true; }
  const sx = vx - vy, sy = (vx + vy) / 2; if (Math.abs(sx) > .1 * l) w.arah = sx > 0 ? 1 : -1; w.blk = sy < -.12 * l ? 1 : 0; const px = (vx - vy) / l * TW / 2, py = (vx + vy) / l * TH / 2; w.fasa = (w.fasa + dt * laju * Math.hypot(px, py * 1.5) / 78) % 1; return ok;
}
function ikut(w, laju, dt) { if (!w.jalan.length) return false; const [x, y] = w.jalan[0], d = jrk(x, y, w.x, w.y); if (d <= laju * dt + .02) { w.x = x; w.y = y; w.jalan.shift(); return true; } if (!langkah(w, x - w.x, y - w.y, laju, dt)) w.jalan = []; return true; }

/* ---------- kerja kebun ---------- */
function perluBuat(p) { if (masak(p)) return 'tuai'; if (p.j) return p.w ? null : 'siram'; if (!p.s) return 'cangkul'; return S.pilih && S.benih[S.pilih] > 0 ? 'tanam' : 'xbenih'; }
function mulaBuat(i) {
  const p = S.batas[i], k = perluBuat(p); if (!k) return false;
  if (k === 'xbenih') { toast('Pilih benih kat bawah, atau beli kat kedai runcit'); return false; }
  const perlu = { cangkul: 2, siram: 1, tuai: 0, tanam: 0 }[k] * (ada1('siram') ? .5 : 1);
  if (S.tng < perlu) { toast('Dah penat. Makan kat warung atau balik tidur'); giliran = []; return false; }
  const [x, y] = posBatas(i), sx = (x - kau.x) - (y - kau.y); if (Math.abs(sx) > .05) kau.arah = sx > 0 ? 1 : -1; kau.blk = 0;
  kau.buat = { k, i, t: 0, d: { cangkul: .42, siram: .5, tuai: .26, tanam: .22 }[k], siap: 0 }; return true;
}
function jadi(b) {
  const p = S.batas[b.i], [x, y] = posBatas(b.i), [px, py] = iso(x, y);
  if (b.k === 'cangkul') { S.tng -= ada1('siram') ? 1 : 2; p.s = 1; p.w = S.hujan ? 1 : 0; percik(px, py, '#a56f41', 9); bunyi(170, .09, 'square', .035, 90); }
  if (b.k === 'tanam') { const j = S.pilih; S.benih[j]--; p.j = j; p.u = 0; bunyi(520, .07, 'triangle', .06, 640); bar(); }
  if (b.k === 'siram') { S.tng -= ada1('siram') ? .5 : 1; const c = b.i % BATAS.w, l = hati('abu') >= 3 ? [-1, 0, 1] : [0]; for (const d of l) if (c + d >= 0 && c + d < BATAS.w && S.batas[b.i + d].s) S.batas[b.i + d].w = 1; percik(px, py - 14, '#8fd0ee', 10); bunyi(700, .16, 'sine', .05, 380); }
  if (b.k === 'tuai') { const j = p.j; S.hasil[j] = (S.hasil[j] || 0) + 1; if (TANAM[j].ulang) p.u = TANAM[j].hari - TANAM[j].ulang; else { p.j = null; p.u = 0; } apung.push({ x: px, y: py - 34, t: 0, im: j, s: '+1' }); percik(px, py - 10, '#8cc152', 8); bunyi(660, .1, 'triangle', .08, 990); }
  hud();
}
function percik(x, y, c, n) { for (let i = 0; i < n; i++) zarah.push({ x, y, vx: (Math.random() - .5) * 90, vy: -40 - Math.random() * 70, t: 0, c, r: 1.6 + Math.random() * 2 }); }

/* ---------- hasil hutan: tempat baru setiap pagi ---------- */
function tabur() {
  const l = (S.kutip || []).filter(k => k.j === 'telur'), jauh = (x, y, d) => l.every(k => jrk(k.x, k.y, x, y) > d) && POKOK.every(p => jrk(p[1], p[2], x, y) > .55), cuba = (j, n, f) => { for (let t = 0; n > 0 && t < 200; t++) { const [x, y] = f(); if (!kena(x, y) && jauh(x, y, 1.4)) { l.push({ j, x, y }); n--; } } };
  const rd = (a, b) => a + Math.random() * (b - a), hutan = () => [rd(22.5, 25.2), rd(1, 25)], dekat = t => () => { const p = POKOK.filter(q => q[0] === t), q = p[Math.random() * p.length | 0]; return [q[1] + rd(-.2, .9), q[2] + rd(.55, 1)]; };
  cuba('paku', 3, hutan); cuba('cendawan', S.hujan ? 4 : 2, hutan); cuba('rebung', S.hujan ? 2 : 1, dekat('buluh')); cuba('paku', 1, () => [rd(16.6, 17.8), rd(8, 24)]); if (S.hujan) cuba('durian', 2, dekat('durian'));
  S.kutip = l;
}
function kutipHutan(k) { const i = S.kutip.indexOf(k); if (i < 0) return; S.kutip.splice(i, 1); S.hasil[k.j] = (S.hasil[k.j] || 0) + 1; const [x, y] = iso(k.x, k.y); apung.push({ x, y: y - 34, t: 0, im: k.j, s: '+1' }); percik(x, y - 6, '#8cc152', 7); bunyi(600, .1, 'triangle', .08, 900); bar(); }

/* ---------- ayam ---------- */
const tapis = t => String(t).replace(/[<>&"'`]/g, '').trim().slice(0, 12), sayangA = a => Math.min(5, Math.floor(a.s / 4));
let ayamL = [];
const rawakH = () => { const [a, b, c, d] = REBAN.halaman; for (let i = 0; i < 20; i++) { const x = a + Math.random() * (c - a), y = b + Math.random() * (d - b); if (!kena(x, y)) return [x, y]; } return [7, 3.8]; };
const ayamTidur = () => S.m > 1150 || S.m < 375;
function letakAyam() { ayamL = (S.ayam || []).map((a, i) => { const [x, y] = rawakH(); return { i, x, y, tx: x, ty: y, t: Math.random() * 3, p: 0, f: 0, arah: Math.random() < .5 ? 1 : -1, dlm: ayamTidur() }; }); }
function stepAyam(dt) { // berjalan sekejap-sekejap; pulang true bila ada yang bergerak dalam skrin
  let gerak = false; const tdr = ayamTidur(), pintu = [6.75, 3.1];
  for (const c of ayamL) {
    if (tdr && !c.dlm) { c.tx = pintu[0]; c.ty = pintu[1]; if (jrk(c.x, c.y, c.tx, c.ty) < .1) { c.dlm = true; continue; } } else if (!tdr && c.dlm) { c.dlm = false; [c.x, c.y] = pintu; [c.tx, c.ty] = rawakH(); }
    if (c.dlm) continue; const d = jrk(c.x, c.y, c.tx, c.ty);
    if (d > .06) { const v = Math.min(d, dt * (tdr ? 1.3 : .8)), dx = (c.tx - c.x) / d, dy = (c.ty - c.y) / d; c.x += dx * v; c.y += dy * v; const sx = dx - dy; if (Math.abs(sx) > .15) c.arah = sx > 0 ? 1 : -1; c.f += dt * 7; c.p = 1 + (Math.floor(c.f) & 1); const [x, y] = iso(c.x, c.y); if (Math.abs(x - cam.x) < W / z / 2 + 30 && Math.abs(y - cam.y) < H / z / 2 + 40) gerak = true; }
    else if ((c.t -= dt) < 0) { const manja = S.ayam[c.i] && sayangA(S.ayam[c.i]) >= 3 && jrk(c.x, c.y, kau.x, kau.y) < 3 && jrk(c.x, c.y, kau.x, kau.y) > .9, r = Math.random(), [a, b, e, f] = REBAN.halaman;
      if (manja) { c.tx = kadar(a, e, kau.x + (c.x - kau.x) * .25); c.ty = kadar(b, f, kau.y + (c.y - kau.y) * .25); if (kena(c.tx, c.ty)) { c.tx = c.x; c.ty = c.y; } c.t = 1.5; c.p = 0; } else if (r < .42) { [c.tx, c.ty] = rawakH(); c.t = 1 + Math.random() * 2; } else if (r < .8) { c.p = c.p === 3 ? 0 : 3; c.t = .35 + Math.random() * .5; } else { c.p = r > .92 ? 4 : 0; c.t = 2 + Math.random() * 3; } }
    else if (c.p === 1 || c.p === 2) c.p = 0;
  }
  return gerak;
}
function pagiAyam() { // telur ikut makan semalam; ayam manja kadang-kadang bagi dua
  if (!S.ayam) return ''; let n = 0, lapar = 0; for (const a of S.ayam) { if (a.m) n += 1 + (Math.random() < sayangA(a) * .12 ? 1 : 0); else { lapar++; a.s = Math.max(0, a.s - 1); } a.m = 0; a.u = 0; }
  for (let i = 0; i < n; i++) { const [x, y] = rawakH(); S.kutip.push({ j: 'telur', x, y }); } letakAyam();
  return n ? n + ' biji telur kat halaman pagi ni.' : lapar ? 'Ayam kau tak makan semalam, jadi tak ada telur.' : '';
}
function reban() {
  if (!S.ayam) return panel(`<h2>Tapak reban</h2><p>Dulu Tok Man bela ayam kat sini. Bina balik reban, terus dapat <b>2 ekor ayam</b>.</p><p>Duit kau: <b>${RM(S.duit)}</b></p><button class="btn" data-a="bina" ${S.duit < REBAN.harga ? 'disabled' : ''}>Bina reban, ${RM(REBAN.harga)}</button>${TUTUP}`, { bina: () => { S.duit -= REBAN.harga; S.dedak += 2; S.ayam = []; ayamBaru(); ayamBaru(); bunyi(440, .5, 'triangle', .1, 880); reban(); toast('Dedak untuk 2 hari pertama percuma'); } });
  const dh = S.ayam.every(a => a.m);
  panel(`<h2>Reban ayam</h2><p>${dh ? 'Semua dah kenyang. Esok pagi ada telur.' : 'Ayam belum makan hari ni.'}</p>${S.ayam.map((a, i) => `<div class="baris"><img src="${ikonAyam(a.w)}" alt=""><div><b>${a.n}</b>${hatiA(a)}</div><button class="kcl" data-a="buka" data-v="${i}">Tengok</button></div>`).join('')}${dh ? '' : `<button class="btn" data-a="dedak" ${S.dedak < 1 ? 'disabled' : ''}>Bagi dedak (ada ${S.dedak})</button><button class="btn tiga" data-a="jagung" ${(S.hasil.jagung || 0) < 1 ? 'disabled' : ''}>Bagi 1 jagung, ayam lagi suka</button>${S.dedak < 1 ? '<p class="nota">Dedak ada jual kat kedai runcit, ' + RM(REBAN.dedak) + '.</p>' : ''}`}${S.ayam.length < REBAN.had ? `<button class="btn dua" data-a="beli" ${S.duit < REBAN.ayam ? 'disabled' : ''}>Tambah seekor ayam, ${RM(REBAN.ayam)}</button>` : ''}${TUTUP}`, {
    dedak: () => { S.dedak--; makanAyam(1); }, jagung: () => { S.hasil.jagung--; makanAyam(2); }, buka: i => ayam(+i, true), beli: () => { S.duit -= REBAN.ayam; ayamBaru(); bunyi(700, .15, 'triangle', .08, 1000); reban(); } });
}
function makanAyam(n) { for (const a of S.ayam) { a.m = 1; a.s += n; } bunyi(520, .2, 'triangle', .08, 780); reban(); }
function ayamBaru() { const n = REBAN.nama.find(x => !S.ayam.some(a => a.n === x)) || 'Ayam'; S.ayam.push({ n, w: [1, 0, 3, 2, 1][S.ayam.length], s: 0, u: 0, m: 0 }); letakAyam(); }
const hatiA = a => '<span class="hati">' + '♥'.repeat(sayangA(a)) + '♡'.repeat(5 - sayangA(a)) + '</span>';
const ikonA = {}; const ikonAyam = w => ikonA[w] = ikonA[w] || kanvas(52, 52, 5, lukisAyam(w, 0)).toDataURL();
function ayam(i, dr) {
  const a = S.ayam[i]; if (!a) return;
  panel(`<div class="dapat"><img src="${ikonAyam(a.w)}" alt=""><h2>${a.n}</h2>${hatiA(a)}<p>${a.u ? 'Dia pejam mata, suka kena usap.' : a.m ? 'Dah kenyang. Dia tengok kau je.' : 'Dia patuk kasut kau. Lapar agaknya.'}</p></div><button class="btn" data-a="usap" ${a.u ? 'disabled' : ''}>${a.u ? 'Dah usap hari ni' : 'Usap'}</button><label class="nm">Nama<input id="nama" maxlength="12" value="${a.n}" autocomplete="off"></label>${dr ? '<button class="btn dua" data-a="balik">Balik</button>' : TUTUP}`, { usap: () => { a.u = 1; a.s += 2; bunyi(880, .18, 'sine', .07, 1240); ayam(i, dr); }, balik: () => reban() });
  $('nama').onchange = e => { const t = tapis(e.target.value); if (t) a.n = t; e.target.value = a.n; simpan(); document.querySelector('.dapat h2').textContent = a.n; };
}

/* ---------- hari baru ---------- */
function tidur(pengsan) {
  pancing = null; tahan = false; sem = null;  tutupPanel(); $('tirai').classList.remove('pergi'); $('tirai').innerHTML = '<p>' + (pengsan ? 'Kau tertidur tepi batas. Ada orang hantar balik…' : 'Selamat malam…') + '</p>'; berhenti();
  setTimeout(() => {
    for (const p of S.batas) { if (p.j && p.w) p.u++; p.w = 0; }
    S.hari++; S.m = 360; S.tng = pengsan ? Math.round(tngMax() * .6) : tngMax(); S.hujan = S.esok; S.esok = Math.random() < (musim() === 'Kemarau' ? .22 : .5); S.makan = 0; S.kesan = null; tabur(); const nAyam = pagiAyam();
    if (S.hujan) for (const p of S.batas) if (p.s) p.w = 1;
    for (const k in S.o) { S.o[k].bual = 0; S.o[k].hadiah = 0; S.o[k].topik = 0; }
    if (S.minta && S.hari > S.minta.had) S.minta = null;
    if (!S.minta && S.hari > 2 && Math.random() < .6) { const ks = Object.keys(ORANG), k = ks[Math.random() * 3 | 0], js = [...Object.keys(TANAM).filter(j => TANAM[j].benih <= 30 + S.jumlah / 12), 'puyu', 'keli', 'paku', 'cendawan', ...Object.keys(MASAK).filter(tahu)], j = js[Math.random() * js.length | 0], n = MASAK[j] ? 1 : 2 + (Math.random() * 3 | 0); S.minta = { k, j, n, had: S.hari + (item(j).hari || 2) + 3, bayar: Math.round(item(j).jual * n * 1.6) }; }
    kau.x = 4.4; kau.y = 5.2; kau.jalan = []; kau.buat = null; giliran = []; letakOrang(); fokus(); simpan(); hud(); bar(); lukis();
    const nota = [S.hujan ? 'Hujan hari ni. Kebun siram sendiri, dan mungkin ada durian jatuh.' : S.esok ? 'Awan gelap. Esok macam nak hujan.' : 'Cuaca elok.'];
    if (nAyam) nota.push(nAyam); if (pasarHari()) nota.push('Malam ni pasar malam, mula pukul 5 petang.'); const ada = S.batas.filter(masak).length; if (ada) nota.push(ada + ' petak dah boleh kutip.'); if (S.minta) nota.push(ORANG[S.minta.k].nama + ' cari ' + S.minta.n + ' ' + item(S.minta.j).nama.toLowerCase() + '.');
    $('tirai').innerHTML = '<h1>Hari ' + S.hari + '</h1><p>' + nota.join('<br>') + '</p>'; bunyi(523, .3, 'sine', .07, 784);
    setTimeout(() => { $('tirai').classList.add('pergi'); jalan(); if (!S.kenduri && Object.keys(ORANG).every(k => hati(k) >= 5)) kenduri(); }, 1900);
  }, 900);
}

/* ---------- lukis ---------- */
const cv = $('cv'), g = cv.getContext('2d', { alpha: false }); let W, H, D, z, tanah = null, gs = 1; const cam = { x: 0, y: 0 };
function saiz() {
  W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
  z = Math.max(1.05, Math.min(1.7, Math.min(W, H) / 520), W / PW, H / PH); if (!siap) return; bina(); fokus(); lukis();
}
function binaOrang(r) { const n = JALAN_ART[r](), i = lukisArt[n], w = i.width / 5, h = i.height / 2, T = TINGGI_ORANG[n]; for (let b = 0; b < 2; b++) for (let f = 0; f < 5; f++) spr['J' + r + b + f] = kanvas(T * w / h, T, z * D, q => { q.imageSmoothingQuality = 'high'; q.drawImage(i, f * w, b * h, w, h, 0, 0, T * w / h, T); }); }
function bina() {
  const s = z * D; spr = {}; const cs = Math.min(s * .86, 3);
  for (const r in JALAN_ART) binaOrang(r);
  for (const j in TANAM) for (let t = 0; t < 4; t++) spr[j + t] = kanvas(64, 72, cs * 1.15, pokokTanam(lukisArt, j, t));
  for (const j in SEMENTARA) spr['i_' + j] = kanvas(64, 72, cs, SEMENTARA[j]); for (let w = 0; w < BULU.length; w++) for (let p = 0; p < 6; p++) spr['ayam' + w + p] = kanvas(52, 52, cs, lukisAyam(w, p));
  for (const j in SUMBER) spr['i_' + j] = kanvas(64, 72, cs, bendaKecil(lukisArt, j)); spr.kering = kanvas(96, 52, s, tanahBatas(0)); spr.basah = kanvas(96, 52, s, tanahBatas(1)); spr.cangkul = kanvas(44, 44, cs * 1.2, q => tampalKotak(q, lukisArt, 'hutan_alat', 4, 3, 0, 38, 44)); spr.siram = kanvas(44, 44, cs * 1.2, q => tampalKotak(q, lukisArt, 'hutan_alat', 5, 0, 3, 44, 38));
  spr.cahaya = kanvas(200, 200, 1, q => { const c = q.createRadialGradient(100, 100, 5, 100, 100, 100); c.addColorStop(0, 'rgba(255,190,95,.62)'); c.addColorStop(1, 'rgba(255,190,95,0)'); q.fillStyle = c; q.fillRect(0, 0, 200, 200); });
  gs = Math.min(s, Math.sqrt(11e6 / (PW * PH))); let n = 11; const r = () => (n = n * 16807 % 2147483647) / 2147483647;
  tanah = kanvas(PW, PH, gs, q => {
    q.translate(PW / 2, 0); q.fillStyle = '#a4b565'; q.fillRect(-PW / 2, 0, PW, PH); const L = lukisArt;
    for (let i = 0; i < 340; i++) { const w = 200 + r() * 120; q.globalAlpha = .75; q.drawImage(L.tanah, -PW / 2 - 100 + r() * PW, -60 + r() * PH, w, w / 2); } q.globalAlpha = 1;
    // sungai
    const tb = (d, isi2) => { q.beginPath(); for (let y = -6; y <= 32; y += .5) { const p = iso(TEBING[0] + d + alun(y), y); y === -6 ? q.moveTo(...p) : q.lineTo(...p); } if (!isi2) q.stroke(); for (let y = 32; y >= -6; y -= .5) { const p = iso(TEBING[1] - d + alun(y), y); y === 32 && !isi2 ? (q.beginPath(), q.moveTo(...p)) : q.lineTo(...p); } if (isi2) { q.closePath(); q.fillStyle = isi2; q.fill(); } else q.stroke(); };
    // lantai hutan lebih gelap
    q.beginPath(); for (let y = -6; y <= 32; y += .5) q.lineTo(...iso(TEBING[1] + .5 + alun(y), y)); q.lineTo(...iso(60, 32)); q.lineTo(...iso(60, -6)); q.closePath(); q.fillStyle = '#5f7d3a55'; q.fill();
    tb(-.4, '#8b9a4e'); tb(-.28, '#e2c48c'); tb(-.02, '#6fb9dc'); q.save(); q.clip(); for (let i = 0; i < 210; i++) { const [px, py] = iso(17 + r() * 6, -4 + r() * 42); q.drawImage(L.air, px - 130, py - 65, 260, 130); } q.restore(); q.strokeStyle = '#ffffffb0'; q.lineWidth = 3; tb(.04); q.strokeStyle = '#ffffff50'; q.lineWidth = 2; tb(.26);
    // denai tanah
    for (const [c, w] of [['#93a452', 42], ['#c29a63', 35], ['#dcb981', 28], ['#e6c996', 14]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); for (const d of JALAN) d.forEach(([x, y], i) => { const p = iso(x, y); if (!i) return q.moveTo(...p); const e = d[i + 1]; if (e) { const m = iso((x * 3 + e[0]) / 4, (y * 3 + e[1]) / 4), k = d[i - 1], f = iso((x * 3 + k[0]) / 4, (y * 3 + k[1]) / 4); q.lineTo(...f); q.quadraticCurveTo(...p, ...m); } else q.lineTo(...p); }); q.stroke(); }
    for (const d of JALAN) for (let i = 1; i < d.length; i++) for (let k = 0; k < 9; k++) { const t = r(), p = iso(d[i - 1][0] + (d[i][0] - d[i - 1][0]) * t, d[i - 1][1] + (d[i][1] - d[i - 1][1]) * t); q.beginPath(); q.ellipse(p[0] + (r() - .5) * 20, p[1] + (r() - .5) * 14, 2.4, 1.5, 0, 0, 7); q.fillStyle = '#b98f5b'; q.fill(); }
    // jeti dan jambatan: papan satu-satu
    const papan = (o, rel) => { const l = .42, bk = (x, y, d) => { const p = iso(x, y); return [p[0], p[1] + d]; };
      for (let x = o.x0 + .5; x < o.x1 + .1; x += .8) for (const e of [-l, l]) { const p = iso(x, o.y + e); if (air(x, o.y + e * 1.3)) { q.beginPath(); q.roundRect(p[0] - 3.2, p[1], 6.4, 19, 2); isi(q, '#8a5a34', 1.2); } }
      q.beginPath(); for (const [x, y] of [[o.x0, o.y - l], [o.x1, o.y - l], [o.x1, o.y + l], [o.x0, o.y + l]]) q.lineTo(...bk(x, y, 5)); q.closePath(); isi(q, '#7b4e2b', 1.2);
      for (let x = o.x0; x < o.x1 - .02; x += .2) { q.beginPath(); q.moveTo(...iso(x, o.y - l)); q.lineTo(...iso(x + .19, o.y - l)); q.lineTo(...iso(x + .19, o.y + l)); q.lineTo(...iso(x, o.y + l)); q.closePath(); isi(q, ['#d3a067', '#c8935a', '#dcae78'][Math.round(x * 5) % 3], 1); }
      if (rel) for (const e of [-l]) { const a = iso(o.x0 + .3, o.y + e), b = iso(o.x1 - .3, o.y + e); q.strokeStyle = GARIS; q.lineWidth = 5; q.beginPath(); q.moveTo(a[0], a[1] - 19); q.lineTo(b[0], b[1] - 19); q.stroke(); q.strokeStyle = '#d3a067'; q.lineWidth = 2.8; q.stroke(); for (let i = 0; i < 6; i++) { const x = a[0] + (b[0] - a[0]) * i / 5, y = a[1] + (b[1] - a[1]) * i / 5; q.beginPath(); q.roundRect(x - 3, y - 24, 6, 25, 2.5); isi(q, '#c08a50', 1.2); } } };
    papan(JETI); papan(JAMBATAN, 1);
    // kebun: tanah lapang dan pagar belakang
    const B = BATAS, bx = B.x - .3, by = B.y - .3, ex = B.x + B.w + .3, ey = B.y + B.h + .3; q.beginPath(); for (const p of [[bx, by], [ex, by], [ex, ey], [bx, ey]]) q.lineTo(...iso(...p)); q.closePath(); q.lineWidth = 16; q.strokeStyle = q.fillStyle = '#b5a363'; q.stroke(); q.fill();
    const pagar = (a, b, c, d, m) => { for (const h of [9, 17]) { const p = iso(a, b), e = iso(c, d); q.strokeStyle = GARIS; q.lineWidth = 5; q.beginPath(); q.moveTo(p[0], p[1] - h); q.lineTo(e[0], e[1] - h); q.stroke(); q.strokeStyle = '#d3a067'; q.lineWidth = 2.8; q.stroke(); } for (let i = 0; i <= m; i++) { const p = iso(a + (c - a) * i / m, b + (d - b) * i / m); q.beginPath(); q.roundRect(p[0] - 3.4, p[1] - 23, 6.8, 25, 2.5); isi(q, '#c08a50', 1.3); } };
    pagar(bx, by, ex, by, 6); pagar(bx, by, bx, ey, 4);
    // rumpun bunga dan pokok di luar peta
    for (let i = 0; i < 95; i++) { const gx = r() * 17.6, gy = r() * 26; if (gx > 2 && gx < 10 && gy > 5 && gy < 11) continue; const [x, y] = iso(gx, gy), c = ['#fff7ea', '#ffd0d8', '#ffe596'][i % 3]; for (let k = 0; k < 3; k++) { const a = x + (r() - .5) * 18, b = y + (r() - .5) * 9; for (let u = 0; u < 5; u++) { q.beginPath(); q.arc(a + Math.cos(u * 1.257) * 1.9, b + Math.sin(u * 1.257) * 1.6, 1.4, 0, 7); q.fillStyle = c; q.fill(); } q.beginPath(); q.arc(a, b, 1.2, 0, 7); q.fillStyle = '#e9a52c'; q.fill(); } }
    const lu = []; for (let i = 0; i < 520; i++) { const x = -PW / 2 + r() * PW, y = r() * (PH + 60), gx = x / TW + y / TH, gy = y / TH - x / TW; if ((gx < -.3 || gy < -.3 || gy > N + .3 || gx > N + .3) && (gx < TEBING[0] - .8 || gx > TEBING[1] + .9)) lu.push([x, y, r()]); }
    lu.sort((a, b) => a[1] - b[1]); for (const [x, y, k] of lu) { bayang(q, x, y - 1, 26, 9); pokok(q, k < .24 ? 'kelapa' : k < .62 ? 'rimbun' : k < .76 ? 'buluh' : k < .9 ? 'durian' : 'pisang', x, y, .92 + (k * 37 % 1) * .2); }
    // bayang tanah supaya bangunan dan pokok nampak berpijak
    for (const b of BENDA) { for (const [t, c] of [[.12, '#8d9d4e66'], [-.12, '#74844266'], [-.34, '#5f6d3a77']]) { q.beginPath(); for (const p of [[b.x - t, b.y - t], [b.x + b.w + t, b.y - t], [b.x + b.w + t, b.y + b.h + t], [b.x - t, b.y + b.h + t]]) q.lineTo(...iso(...p)); q.closePath(); q.fillStyle = q.strokeStyle = c; q.lineWidth = 26; q.lineJoin = 'round'; q.fill(); q.stroke(); } }
    for (const [t, gx, gy] of POKOK) bayang(q, ...iso(gx, gy), t === 'semak' ? 27 : 25, t === 'semak' ? 9 : 10);
  });
}
function pokok(q, a, x, y, s = 1) { const i = lukisArt[a], h = TINGGI[a] * s, w = h * i.width / i.height, k = { kelapa: .42, rimbun: .5, durian: .52 }[a] || .5; q.drawImage(i, x - w * k, y - h + 5, w, h); }
function bayang(q, x, y, a, b) { q.beginPath(); q.ellipse(x + 3, y, a * 1.25, b * 1.25, 0, 0, 7); q.fillStyle = '#5f6d3a30'; q.fill(); q.beginPath(); q.ellipse(x + 2, y, a * .85, b * .85, 0, 0, 7); q.fillStyle = '#4e5b3040'; q.fill(); }
const artB = b => b.id === 'rumah' ? 'rumah_' + S.rumah : b.id === 'reban' && !S.ayam ? 'tapak' : b.art;
function kotak(b) { const n = artB(b), i = lukisArt[n], w = LEBAR[n], h = w * i.height / i.width; return [iso(b.x + b.w / 2, b.y + b.h / 2)[0] - w / 2, iso(b.x + b.w, b.y + b.h)[1] + 3 - h, w, h]; }
// susunan depan-belakang: banding dengan tapak bangunan, bukan titik tengah (sekolah panjang)
function dalamnya(x, y) { let k = x + y; for (const b of BENDA) { if (x < b.x - 2 || x > b.x + b.w + 2 || y < b.y - 2 || y > b.y + b.h + 2) continue; const c = b.x + b.y + (b.w + b.h) / 2, dpn = y >= b.y + b.h - .1 || x >= b.x + b.w - .1; if (dpn && k <= c) k = c + .01 + (x + y) * 1e-4; else if (!dpn && k >= c) k = c - .01; } return k; }
function sasarCam() { const [x, y] = iso(kau.x, kau.y), hw = W / 2 / z, hh = H / 2 / z; return [kadar(-PW / 2 + hw, PW / 2 - hw, x), kadar(hh, PH - hh, y - 20)]; }
function fokus() { [cam.x, cam.y] = sasarCam(); }
function tampal(s, x, y, ax, ay, k = 1, f = 1) { if (f < 0) { g.save(); g.translate(x, y); g.scale(-1, 1); g.drawImage(s, -ax * k, -ay * k, s.w * k, s.h * k); g.restore(); } else g.drawImage(s, x - ax * k, y - ay * k, s.w * k, s.h * k); }
function lukisOrang(w) { // 4 langkah + berdiri; badan turun naik dan condong sikit di antara langkah supaya licin
  const [x, y] = iso(w.x, w.y), f = w.fasa * 4 % 4, blk = w.gerak || w === kau ? w.blk : 0, c = spr['J' + w.rupa + blk + (w.gerak ? Math.floor(f) : 4)], naik = w.gerak ? (1 - Math.cos((f + .5) * Math.PI)) * .9 : 0;
  g.beginPath(); g.ellipse(x, y + 1, w.rupa === 'senah' ? 14 : 12, 4.4, 0, 0, 7); g.fillStyle = '#3a2a1433'; g.fill();
  g.save(); g.translate(x, y + 2 - naik); g.scale(w.arah, w.gerak ? 1 : 1 + Math.sin(masa * 2.4 + w.x) * .004); if (w.gerak) g.rotate(.025 + Math.sin(f * Math.PI / 2) * .018); g.drawImage(c, -c.w / 2, -c.h + 2.6, c.w, c.h); g.restore();
  if (w === kau && kau.buat && (kau.buat.k === 'cangkul' || kau.buat.k === 'siram')) { const b = kau.buat, t = b.t / b.d; g.save(); g.translate(x + 15 * w.arah, y - 24); g.scale(w.arah, 1); if (b.k === 'cangkul') { g.rotate(t < .5 ? -1.1 * t * 2 : -1.1 + 2.1 * (t - .5) * 2); g.drawImage(spr.cangkul, -9, -35, 42, 42); } else { g.rotate(Math.sin(t * Math.PI) * .6); g.drawImage(spr.siram, -10, -20, 38, 38); } g.restore(); }
  if (w === kau && pancing) lukisPancing(x, y);
  if (w.gm && jrk(w.x, w.y, kau.x, kau.y) < 5) gelembung(w.gm, x, y - 80);
  if (w !== kau && !w.gm && S.minta && S.minta.k === w.id) { const u = y - 84 + Math.sin(masa * 3) * 2; g.beginPath(); g.ellipse(x, u, 15, 13, 0, 0, 7); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = GARIS; g.lineWidth = 1.4; g.stroke(); tampal(spr['i_' + S.minta.j], x, u + 9, 32, 60, .36); }
}
function gelembung(t, x, y) { g.font = '800 13px Nunito,system-ui,sans-serif'; g.textAlign = 'center'; const w = g.measureText(t).width + 18; g.beginPath(); g.roundRect(x - w / 2, y - 22, w, 23, 11); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = GARIS; g.lineWidth = 1.3; g.stroke(); g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x, y + 6); g.lineTo(x + 5, y); g.fill(); g.stroke(); g.fillStyle = '#fffaf0'; g.fillRect(x - 4.4, y - 2, 8.8, 3); g.fillStyle = '#4a3528'; g.fillText(t, x, y - 6); g.textAlign = 'start'; }
/* ---------- memancing ---------- */
let pancing = null, tahan = false;
function mulaPancing(sp) {
  if (S.tng < 2) { toast('Dah penat. Makan kat warung atau balik tidur'); return; }
  const m = MANCING[sp]; if (jrk(kau.x, kau.y, m.x, m.y) > .6) return; S.tng -= 2; kau.arah = m.arah; kau.blk = 0; giliran = []; pancing = { sp, f: 'tunggu', t: 0, had: 1.8 + Math.random() * 3.8 }; tahan = false; bunyi(420, .18, 'sine', .05, 180); hud(); bar(); if (!Object.keys(S.rekod).length) toast('Tunggu pelampung tenggelam, lepas tu ketik cepat');
}
function habisPancing() { pancing = null; tahan = false; bar(); }
function kailKena() {
  const l = Object.keys(IKAN), b = l.map(j => IKAN[j].berat(S.m, S.hujan, pancing.sp)); let n = Math.random() * b.reduce((x, y) => x + y, 0), i = 0; while ((n -= b[i]) > 0 && i < l.length - 1) i++;
  Object.assign(pancing, { f: 'tarik', t: 0, j: l[i], y: .5, vy: 0, i: .5, tj: .5, tt: 0, p: .35 }); bunyi(300, .15, 'triangle', .08, 600); toast('Tahan jari untuk naik, lepas untuk turun');
}
function stepPancing(dt) {
  const P = pancing; P.t += dt;
  if (P.f === 'tunggu' && P.t > P.had) { P.f = 'makan'; P.t = 0; bunyi(900, .12, 'square', .05, 500); }
  else if (P.f === 'makan' && P.t > 1.2) { P.f = 'tunggu'; P.t = 0; P.had = 1.5 + Math.random() * 3.5; toast('Terlepas. Tunggu dia datang balik'); }
  else if (P.f === 'tarik') { const s = IKAN[P.j].sukar, z2 = zon(P); P.vy += (tahan ? -2.5 : 2.1) * dt; P.vy *= 1 - dt * 1.2; P.y += P.vy * dt; if (P.y < z2 / 2) { P.y = z2 / 2; P.vy = 0; } if (P.y > 1 - z2 / 2) { P.y = 1 - z2 / 2; P.vy *= -.3; }
    if ((P.tt -= dt) < 0) { P.tt = 1.5 - s * .17 + Math.random() * .8; P.tj = kadar(.08, .92, P.i + (Math.random() - .5) * (.45 + s * .16)); } P.i += kadar(-1, 1, (P.tj - P.i) * 5) * dt * (.26 + s * .085);
    P.p += (Math.abs(P.i - P.y) < z2 / 2 ? .36 : -.2) * dt; if (P.p >= 1) return dapatIkan(P.j); if (P.p <= 0) { toast('Alamak, terlepas!'); bunyi(300, .3, 'sine', .06, 110); habisPancing(); return true; } }
  return P.f !== 'tunggu' || P.t < .6;
}
const zon = P => (ada1('pancing') ? .1 : 0) + .4 - IKAN[P.j].sukar * .03;
function dapatIkan(j) {
  const I = IKAN[j], cm = Math.round(I.cm[0] + (I.cm[1] - I.cm[0]) * Math.pow(Math.random(), 1.5)), sp = pancing.sp, br = !S.rekod[j], rk = !br && cm > S.rekod[j]; S.rekod[j] = Math.max(S.rekod[j] || 0, cm); S.hasil[j] = (S.hasil[j] || 0) + 1; habisPancing(); bunyi(523, .4, 'triangle', .1, 1046); hud();
  panel(`<div class="dapat"><img src="${ikon[j]}" alt=""><h2>${I.nama}, ${cm} cm</h2><p>${j === 'selipar' ? 'Sebelah kiri. Mesti ada orang kat kampung ni tengah cari.' : br ? 'Pertama kali kau dapat! Dah masuk buku ikan.' : rk ? 'Rekod baru kau!' : 'Laku ' + RM(harga(j)) + '.'}</p></div><button class="btn" data-a="lagi">Pancing lagi (2 tenaga)</button>${TUTUP}`, { lagi: () => { tutupPanel(); simpan(); jalan(); mulaPancing(sp); } }); return false;
}
function lukisPancing(x, y) {
  const P = pancing, m = MANCING[P.sp], a = m.arah, [bx, by] = iso(m.bx, m.by), tr = P.f === 'tarik', tx = x + a * (tr ? 24 : 34), ty = y - (tr ? 66 : 58) + (tr ? Math.sin(masa * 22) * 1.5 : 0), tl = P.f === 'makan' ? 5 + Math.sin(masa * 26) * 2 : Math.sin(masa * 2.6) * 1.2;
  g.strokeStyle = GARIS; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x + a * 9, y - 24); g.quadraticCurveTo(x + a * 18, y - 50, tx, ty); g.stroke(); g.strokeStyle = '#d3a067'; g.lineWidth = 1.6; g.stroke();
  g.strokeStyle = '#ffffffcc'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo((tx + bx) / 2, tr ? (ty + by) / 2 : by - 4, bx, by + tl); g.stroke();
  g.strokeStyle = '#ffffff90'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(bx, by + 3, 8 + (masa * 6) % 7, 3 + ((masa * 6) % 7) * .4, 0, 0, 7); g.stroke(); if (!tr) { bujur(g, bx, by + tl, 4, 4.6, '#e2432f', 1.2); g.fillStyle = '#fff'; g.fillRect(bx - 3, by + tl - 1, 6, 1.6); }
  if (P.f === 'makan') { g.font = '900 34px Nunito,system-ui,sans-serif'; g.textAlign = 'center'; g.lineWidth = 6; g.strokeStyle = '#fffaf0'; g.fillStyle = '#e2432f'; g.strokeText('!', x, y - 80); g.fillText('!', x, y - 80); g.textAlign = 'start'; }
}
function lukisTarik() { // palang tarik ikan, dalam ukuran skrin
  const P = pancing, h = Math.min(250, H * .44), w = 44, x = MANCING[P.sp].arah > 0 ? W / 2 - 100 - w : W / 2 + 100, y = H / 2 - h / 2 - 10, z2 = zon(P), kn = Math.abs(P.i - P.y) < z2 / 2; g.setTransform(D, 0, 0, D, 0, 0);
  g.beginPath(); g.roundRect(x - 7, y - 7, w + 27, h + 14, 16); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = GARIS; g.lineWidth = 2; g.stroke(); g.beginPath(); g.roundRect(x, y, w, h, 11); g.fillStyle = '#7fc0de'; g.fill();
  g.beginPath(); g.roundRect(x + 3, y + (P.y - z2 / 2) * h + 2, w - 6, z2 * h - 4, 9); g.fillStyle = kn ? '#9bd45f' : '#cfe3a4'; g.fill(); g.strokeStyle = '#55822a'; g.stroke(); g.drawImage(spr['i_' + P.j], x - 4, y + P.i * h - 34, 52, 58);
  g.beginPath(); g.roundRect(x + w + 5, y, 9, h, 4.5); g.fillStyle = '#ead9bf'; g.fill(); g.beginPath(); g.roundRect(x + w + 5, y + h * (1 - P.p), 9, h * P.p, 4.5); g.fillStyle = P.p > .6 ? '#6fae3c' : P.p > .25 ? '#e9ab2c' : '#e2432f'; g.fill();
}
let masa = 0;
function lukis() {
  if (!siap) return; const s = z * D, vx = cam.x - W / 2 / z, vy = cam.y - H / 2 / z, vw = W / z, vh = H / z;
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tanah, (vx + PW / 2) * gs, vy * gs, vw * gs, vh * gs, 0, 0, cv.width, cv.height);
  g.setTransform(s, 0, 0, s, -vx * s, -vy * s);
  const dlm = (x, y, r) => x > vx - r && x < vx + vw + r && y > vy - r && y < vy + vh + r * 1.6;
  S.batas.forEach((p, i) => { const [a, b] = posBatas(i), [x, y] = iso(a, b); if (!dlm(x, y, 60)) return; if (p.s) tampal(p.w ? spr.basah : spr.kering, x, y, 48, 26, .93); else { g.beginPath(); g.ellipse(x, y, 25, 11, 0, 0, 7); g.fillStyle = '#c0b06f'; g.fill(); } if (giliran.includes(i)) { g.beginPath(); g.ellipse(x, y, 30, 14, 0, 0, 7); g.strokeStyle = '#fffaf0'; g.lineWidth = 2.4; g.stroke(); } });
  const a = [];
  const [kx, ky] = iso(kau.x, kau.y), kd = dalamnya(kau.x, kau.y);
  for (const b of BENDA) { const [x, y, w, h] = kotak(b); if (x > vx + vw || x + w < vx || y > vy + vh || y + h < vy) continue; const c = b.x + b.y + (b.w + b.h) / 2; a.push([c, () => { if (kd < c && kx > x + 14 && kx < x + w - 14 && ky > y + h * .25) g.globalAlpha = .6; g.drawImage(lukisArt[artB(b)], x, y, w, h); g.globalAlpha = 1; }]); }
  for (const [t, gx, gy] of POKOK) { const [x, y] = iso(gx, gy); if (!dlm(x, y - 40, 90)) continue; a.push([dalamnya(gx, gy), () => { if (t !== 'semak' && ky < y && ky > y - 90 && Math.abs(kx - x) < 38) g.globalAlpha = .55; pokok(g, t, x, y); g.globalAlpha = 1; }]); }
  S.batas.forEach((p, i) => { if (!p.j) return; const [c, b] = posBatas(i), [x, y] = iso(c, b); if (!dlm(x, y, 60)) return; const T = TANAM[p.j].hari, t = p.u >= T ? 3 : p.u === 0 ? 0 : p.u < T / 2 ? 1 : 2; a.push([c + b, () => { const m = t === 3 ? Math.sin(masa * 2 + i) * .02 : 0; if (m) { g.save(); g.translate(x, y + 2); g.scale(1 - m, 1 + m); tampal(spr[p.j + t], 0, 0, 32, 60, 1); g.restore(); } else tampal(spr[p.j + t], x, y + 2, 32, 60, 1); }]); });
  for (const c of ayamL) { if (c.dlm) continue; const [x, y] = iso(c.x, c.y); if (dlm(x, y, 40)) a.push([dalamnya(c.x, c.y), () => tampal(spr['ayam' + S.ayam[c.i].w + c.p], x, y, 25, 47, .72, c.arah)]); }
  for (const k of S.kutip) { const [x, y] = iso(k.x, k.y); if (!dlm(x, y, 40)) continue; a.push([dalamnya(k.x, k.y), () => { g.beginPath(); g.ellipse(x, y, 13, 5, 0, 0, 7); g.fillStyle = '#3a2a1430'; g.fill(); tampal(spr['i_' + k.j], x, y + 3, 32, 61, k.j === 'telur' ? .4 : k.j === 'durian' ? .52 : .58); const c = (masa * .7 + k.x) % 2; if (c < .5) { const u = Math.sin(c * Math.PI * 2) * 4; g.fillStyle = '#fffbe0'; g.beginPath(); g.moveTo(x + 11, y - 27 - u); g.lineTo(x + 11 + u * .3, y - 27); g.lineTo(x + 11, y - 27 + u); g.lineTo(x + 11 - u * .3, y - 27); g.fill(); g.beginPath(); g.moveTo(x + 11 - u, y - 27); g.lineTo(x + 11, y - 27 + u * .3); g.lineTo(x + 11 + u, y - 27); g.lineTo(x + 11, y - 27 - u * .3); g.fill(); } }]); }
  for (const k in org) if (!org[k].dalam) a.push([dalamnya(org[k].x, org[k].y), () => lukisOrang(org[k])]); a.push([kd + .002, () => lukisOrang(kau)]);
  a.sort((x, y) => x[0] - y[0]); for (const q of a) q[1]();
  for (const p of zarah) { g.globalAlpha = 1 - p.t / .5; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); } g.globalAlpha = 1;
  // senja dan malam
  const m = S.m, oren = kadar(0, .2, (m - 1020) / 90 * .2) * (m > 1140 ? kadar(0, 1, 1 - (m - 1140) / 60) : 1), biru = Math.max(kadar(0, .5, (m - 1110) / 150 * .5), S.hujan ? .16 : 0);
  if (oren > .005) { g.fillStyle = `rgba(255,130,50,${oren})`; g.fillRect(vx, vy, vw, vh); } if (biru > .005) { g.fillStyle = `rgba(28,36,92,${biru})`; g.fillRect(vx, vy, vw, vh); }
  if (m > 1110) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = kadar(0, 1, (m - 1110) / 90); for (const b of BENDA) { if (b.id === 'sekolah' || b.id === 'reban' || (b.org && S.m > 1330) || (b.id === 'pasar' && !pasarHari())) continue; const [x, y] = iso(b.x + b.w / 2, b.y + b.h * .8), r = (b.w + b.h) * 50; if (dlm(x, y, 130)) g.drawImage(spr.cahaya, x - r / 2, y - 25 - r / 2, r, r); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if (S.hujan) { g.strokeStyle = '#dcefffaa'; g.lineWidth = 1.3; g.beginPath(); for (let i = 0; i < 60; i++) { const x = vx + ((i * 97.3 + masa * -60) % vw + vw) % vw, y = vy + (i * 53.7 + masa * 620 + i * i) % vh; g.moveTo(x, y); g.lineTo(x - 3, y + 15); } g.stroke(); }
  for (const p of apung) { g.globalAlpha = kadar(0, 1, 2.4 - p.t * 2.4); const y = p.y - p.t * 34; if (p.im) tampal(spr['i_' + p.im], p.x - 8, y, 32, 40, .5); g.font = '900 16px Nunito,system-ui,sans-serif'; g.lineWidth = 3.4; g.strokeStyle = '#fffaf0'; g.fillStyle = '#4a3528'; g.strokeText(p.s, p.x + 8, y); g.fillText(p.s, p.x + 8, y); g.globalAlpha = 1; }
  if (sasaran && kau.jalan.length) { const [x, y] = iso(...sasaran); g.beginPath(); g.ellipse(x, y, 11, 5.5, 0, 0, 7); g.strokeStyle = '#fffaf0'; g.lineWidth = 2.6; g.stroke(); }
  if (pancing && pancing.f === 'tarik') lukisTarik();
  if (joy && joy.on) { g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = .4; bujur(g, joy.x, joy.y, 44, 44, '#4a3528', 0); g.globalAlpha = .9; bujur(g, joy.x + joy.dx * 32, joy.y + joy.dy * 32, 19, 19, '#fffaf0', 0); g.globalAlpha = 1; }
}

/* ---------- gelung ---------- */
let hidup = false, rid = 0, tid = 0, akhir = 0, sasaran = null, nanti = null, hudT = 0;
const laju = () => ada1('laju') ? 4 : 3.1;
function step(dt) {
  masa += dt; let sibuk = false; S.m += dt * 3; if (S.m >= 1440) { S.m = 1439; tidur(true); return false; }
  if (pancing) { kau.gerak = 0; if (stepPancing(dt)) sibuk = true; if (!hidup) return false; }
  else if (kau.buat) { const b = kau.buat; b.t += dt; sibuk = true; if (!b.siap && b.t >= b.d * .7) { b.siap = 1; jadi(b); } if (b.t >= b.d) { kau.buat = null; const p = S.batas[b.i]; if (giliran[0] === b.i && !(p.j && !p.w || (p.s && !p.j && b.k === 'cangkul' && S.benih[S.pilih] > 0))) giliran.shift(); } }
  else if (joy && joy.on) { const vx = joy.dx + joy.dy * 2, vy = joy.dy * 2 - joy.dx, k = Math.min(1, Math.hypot(joy.dx, joy.dy)); kau.gerak = langkah(kau, vx, vy, laju() * Math.max(.45, k), dt) ? 1 : 0; sibuk = true; }
  else if (kau.jalan.length) { kau.gerak = 1; ikut(kau, laju(), dt); sibuk = true; if (!kau.jalan.length) { kau.gerak = 0; if (nanti) { const f = nanti; nanti = null; f(); } } }
  else { kau.gerak = 0; if (giliran.length) { const i = giliran[0], [x, y] = posBatas(i); sibuk = true; if (jrk(x, y, kau.x, kau.y) < .98) { if (!mulaBuat(i)) giliran.shift(); } else { const l = Math.hypot(kau.x - x, kau.y - y); kau.jalan = laluan(kau.x, kau.y, x + (kau.x - x) / l * .72, y + (kau.y - y) / l * .72); sasaran = null; if (!kau.jalan.length) giliran.shift(); } } }
  for (const k in org) { const o = org[k], t = tuju(k); if (t[0] !== o.t[0] || t[1] !== o.t[1]) { o.t = t; o.dalam = false; o.jalan = laluan(o.x, o.y, t[0], t[1]); } else if (t[2] && !o.jalan.length) o.dalam = true; if (!o.dalam && (o.gt -= dt) < 0) { if (o.gm) { o.gm = null; o.gt = 9 + Math.random() * 14; } else { const l = ORANG[k].gumam; o.gm = l[Math.random() * l.length | 0]; o.gt = 3.2; } } const j = ikut(o, 1.5, dt); o.gerak = j ? 1 : 0; if (j) { const [x, y] = iso(o.x, o.y); if (Math.abs(x - cam.x) < W / z / 2 + 40 && Math.abs(y - cam.y) < H / z / 2 + 70) sibuk = true; } else if (jrk(o.x, o.y, kau.x, kau.y) < 2) { o.blk = 0; const sx = (kau.x - o.x) - (kau.y - o.y); if (Math.abs(sx) > .2) o.arah = sx > 0 ? 1 : -1; } }
  for (let i = zarah.length; i--;) { const p = zarah[i]; p.t += dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.t > .5) zarah.splice(i, 1); }
  for (let i = apung.length; i--;) if ((apung[i].t += dt) > 1) apung.splice(i, 1);
  const [cx, cy] = sasarCam(), f = 1 - Math.exp(-dt * 7); cam.x += (cx - cam.x) * f; cam.y += (cy - cam.y) * f; if (Math.hypot(cx - cam.x, cy - cam.y) > .4) sibuk = true;
  if ((hudT += dt) > .5) { hudT = 0; hudJam(); }
  const ag = stepAyam(dt); return sibuk || zarah.length > 0 || apung.length > 0 ? 1 : ag ? 2 : 0;
}
function gelung(t) { rid = 0; if (!hidup) return; const d = t - akhir; if (akhir && d < 12) { rid = requestAnimationFrame(gelung); return; } akhir = t; const s = step(Math.min(.12, Math.max(0, d / 1000))); if (!hidup) return; lukis(); if (s === 1) rid = requestAnimationFrame(gelung); else tid = setTimeout(() => { tid = 0; rid = requestAnimationFrame(gelung); }, s === 2 ? 20 : S.hujan ? 30 : 90); }
function jalan() { if (hidup || !siap) return; hidup = true; akhir = performance.now(); rid = requestAnimationFrame(gelung); }
function berhenti() { hidup = false; tahan = false; cancelAnimationFrame(rid); clearTimeout(tid); rid = tid = 0; joy = null; }
function bangun() { if (hidup && tid) { clearTimeout(tid); tid = 0; akhir = performance.now(); rid = requestAnimationFrame(gelung); } }

/* ---------- sentuhan ---------- */
cv.addEventListener('pointerdown', e => { if (joy || !hidup) return; hidupBunyi(); if (pancing) { if (pancing.f === 'makan') kailKena(); else if (pancing.f === 'tunggu' && pancing.t > .7) toast('Belum makan lagi, sabar'); tahan = true; bangun(); return; } joy = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, on: false }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
cv.addEventListener('pointermove', e => { if (!joy || joy.id !== e.pointerId) return; let x = (e.clientX - joy.x) / 38, y = (e.clientY - joy.y) / 38, l = Math.hypot(x, y); if (!joy.on && l > .34) { joy.on = true; kau.jalan = []; giliran = []; nanti = null; bangun(); } if (l > 1) { x /= l; y /= l; } joy.dx = x; joy.dy = y; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { tahan = false; });
cv.addEventListener('pointercancel', () => { joy = null; });
cv.addEventListener('pointerup', e => { if (!joy || joy.id !== e.pointerId) return; const t = !joy.on; joy = null; if (t && hidup) ketik(e.clientX, e.clientY); bangun(); });
function pergi(x, y, f) { giliran = []; nanti = null; sasaran = [x, y]; if (jrk(x, y, kau.x, kau.y) < .3) { f && f(); return; } kau.jalan = laluan(kau.x, kau.y, x, y); nanti = f || null; if (!kau.jalan.length && f) { nanti = null; f(); } }
function ketik(sx, sy) {
  const wx = (sx - W / 2) / z + cam.x, wy = (sy - H / 2) / z + cam.y;
  for (const k in org) { if (org[k].dalam) continue; const [x, y] = iso(org[k].x, org[k].y); if (Math.abs(wx - x) < 24 && wy > y - 74 && wy < y + 10) { const o = org[k], d = jrk(o.x, o.y, kau.x, kau.y), f = () => { if (jrk(o.x, o.y, kau.x, kau.y) < 2.2) cakap(k); }; if (d < 1.5) f(); else pergi(o.x + (kau.x - o.x) / d * .9, o.y + (kau.y - o.y) / d * .9, f); return; } }
  let ay = null, da = 22; for (const c of ayamL) if (!c.dlm) { const [x, y] = iso(c.x, c.y), d = Math.hypot(wx - x, wy - y + 14); if (d < da) { da = d; ay = c; } }
  let dkt = null, dd = ay ? Math.min(26, da) : 26; for (const k of S.kutip) { const [x, y] = iso(k.x, k.y), d = Math.hypot(wx - x, (wy - y + 14) * .9); if (d < dd) { dd = d; dkt = k; } }
  if (dkt) { const d = jrk(dkt.x, dkt.y, kau.x, kau.y) || 1; pergi(dkt.x + (kau.x - dkt.x) / d * .35, dkt.y + (kau.y - dkt.y) / d * .35, () => kutipHutan(dkt)); return; }
  if (ay) { ay.tx = ay.x; ay.ty = ay.y; ay.t = 3; const d = jrk(ay.x, ay.y, kau.x, kau.y) || 1; pergi(ay.x + (kau.x - ay.x) / d * .6, ay.y + (kau.y - ay.y) / d * .6, () => { if (!ay.dlm) ayam(ay.i); }); return; }
  const gx = wx / TW + wy / TH, gy = wy / TH - wx / TW, c = Math.floor(gx - BATAS.x), r = Math.floor(gy - BATAS.y);
  if (c >= 0 && r >= 0 && c < BATAS.w && r < BATAS.h) { const i = r * BATAS.w + c, p = S.batas[i]; if (!giliran.includes(i)) { if (!perluBuat(p)) { const b = TANAM[p.j].hari - p.u; toast(TANAM[p.j].nama + ': dah siram, ' + b + ' hari lagi'); return; } if (!giliran.length && !kau.buat) { kau.jalan = []; nanti = null; } giliran.push(i); } return; }
  for (const b of [...BENDA].reverse()) { const [x, y, w, h] = kotak(b); if (wx > x + w * .06 && wx < x + w * .94 && wy > y + h * .08 && wy < y + h * .94) { pergi(...b.pintu, () => masuk(b.id)); return; } }
  if (air(gx, gy)) { const m = kau.x > 20.5 ? 'hutan' : jrk(gx, gy, 22, 20.3) < 3.2 && gy > 17.6 ? 'hutan' : 'jeti', q = MANCING[m]; pergi(q.x, q.y, () => mulaPancing(m)); return; } pergi(kadar(.6, 25.2, gx), kadar(.6, 25.2, gy));
}
/* ---------- HUD ---------- */
let bb = {}; const tls = (i, v) => { if (bb[i] !== v) { bb[i] = v; $(i).textContent = v; } };
function hudJam() { const m = Math.floor(S.m / 10) * 10, j = Math.floor(m / 60); tls('jam', (j % 12 || 12) + '.' + String(m % 60).padStart(2, '0') + (j < 12 ? ' pagi' : j < 14 ? ' tengah hari' : j < 19 ? ' petang' : ' malam')); }
function hud() { tls('hari', 'Hari ' + S.hari); tls('duit', RM(S.duit)); tls('tngT', 'Tenaga ' + Math.floor(S.tng) + '/' + tngMax()); $('tng').style.transform = `scaleX(${kadar(0, 1, S.tng / tngMax())})`; document.querySelector('.tenaga').classList.toggle('lesu', S.tng < 10); hudJam(); }
function bar() { const b = $('bar'); if (pancing) { b.innerHTML = '<button data-j="stop" class="stop">Berhenti memancing</button>'; return; } b.innerHTML = Object.keys(TANAM).filter(j => S.benih[j] > 0 || j === S.pilih).map(j => `<button data-j="${j}" class="${S.pilih === j ? 'on' : ''} ${S.benih[j] > 0 ? '' : 'kosong'}" aria-label="Benih ${TANAM[j].nama}"><img src="${ikon[j]}" alt=""><em>${S.benih[j] || 0}</em>${TANAM[j].nama}</button>`).join('') + `<button data-j="beg" aria-label="Beg"><img src="${ikon.beg}" alt=""><em>${Object.values(S.hasil).reduce((a, n) => a + n, 0) || ''}</em>Beg</button>`; }
$('bar').onclick = e => { const b = e.target.closest('button'); if (!b || !hidup) return; if (b.dataset.j === 'stop') return habisPancing(); if (b.dataset.j === 'beg') return beg(); S.pilih = b.dataset.j; bar(); toast('Benih ' + TANAM[S.pilih].nama.toLowerCase() + ' dipilih. Ketik petak tanah'); };
let tt = 0; function toast(s) { $('toast').textContent = s; $('toast').classList.add('ada'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('ada'), 2600); }

/* ---------- panel ---------- */
let aksi = {}; function panel(h, a = {}) { berhenti(); aksi = a; $('kad').innerHTML = h; $('panel').hidden = false; lukis(); } function tutupPanel() { $('panel').hidden = true; }
$('panel').onclick = e => { const b = e.target.closest('[data-a]'); if (b && aksi[b.dataset.a]) return aksi[b.dataset.a](b.dataset.v); if ((e.target.id === 'panel' && !(sem && sem.pilih)) || e.target.closest('[data-tutup]')) { if (sem) { const o = org[sem.k], l = PAMIT[sem.k]; o.gm = l[Math.random() * l.length | 0]; o.gt = 2.6; sem = null; } tutupPanel(); hud(); bar(); simpan(); jalan(); } };
const TUTUP = '<button class="btn dua" data-tutup>Tutup</button>', hatiT = k => '<span class="hati" aria-label="' + hati(k) + ' daripada 5 hati">' + '♥'.repeat(hati(k)) + '♡'.repeat(5 - hati(k)) + '</span>';
function masuk(id) {
  if (id === 'reban') return reban(); if (id === 'rumah') return rumah(); if (id === 'kedai') return kedai(); if (id === 'warung') return warung();
  if (id === 'pasar') { if (pasarBuka()) return jual(true); const l = (7 - S.hari % 7) % 7; toast(l ? 'Pasar malam ' + l + ' hari lagi. Harga 50% lebih mahal' : 'Pasar malam buka pukul 5 petang ni'); return; }
  const bd = BENDA.find(b => b.id === id); if (bd.org) { const o = org[bd.org]; toast(o.dalam ? bd.nama + ' dah gelap. Esok je lah' : bd.nama + '. Tak ada orang kat dalam'); return; }
  toast(id === 'surau' ? 'Tenang je kat sini. Angin sungai sampai ke serambi' : 'Dengar budak-budak membaca kuat-kuat');
}
function kedai() {
  const t = Object.keys(TANAM).map(j => { const T = TANAM[j]; return `<div class="baris"><img src="${ikon[j]}" alt=""><div><b>${T.nama} <small>(ada ${S.benih[j] || 0})</small></b>${T.hari} hari, laku ${RM(harga(j))}${T.ulang ? ', kutip lagi tiap ' + T.ulang + ' hari' : ''}</div><button class="kcl" data-a="beli" data-v="${j}" ${S.duit < T.benih ? 'disabled' : ''}>${RM(T.benih)}</button></div>`; }).join('');
  panel(`<h2 class="dgn"><img src="${ikon.benih}" alt="">Kedai runcit</h2><p>Duit kau: <b>${RM(S.duit)}</b></p>${t}${S.ayam ? `<div class="baris"><img src="${ikon.dedak}" alt=""><div><b>Dedak ayam <small>(ada ${S.dedak})</small></b>Cukup semua ayam untuk sehari</div><button class="kcl" data-a="dedak" ${S.duit < REBAN.dedak ? 'disabled' : ''}>${RM(REBAN.dedak)}</button></div>` : ''}<button class="btn" data-a="jual">Jual hasil</button>${TUTUP}`, { beli: j => { S.duit -= TANAM[j].benih; S.benih[j] = (S.benih[j] || 0) + 1; S.pilih = j; bunyi(620, .08, 'triangle', .07, 820); const y = $('kad').scrollTop; kedai(); $('kad').scrollTop = y; }, dedak: () => { S.duit -= REBAN.dedak; S.dedak++; bunyi(620, .08, 'triangle', .07, 820); const y = $('kad').scrollTop; kedai(); $('kad').scrollTop = y; }, jual: () => jual(false) });
}
function jual(ps) {
  const ada = punya(), jum = ada.reduce((a, j) => a + S.hasil[j] * harga(j, ps), 0), buat = l => { let n = 0; for (const j of l) { n += S.hasil[j] * harga(j, ps); S.hasil[j] = 0; } S.duit += n; S.jumlah += n; bunyi(880, .16, 'sine', .09, 1320); jual(ps); };
  panel(`<h2>${ps ? 'Pasar malam' : 'Jual hasil'}</h2><p>${ps ? 'Ramai orang malam ni. Semua laku 50% lebih mahal.' : pasarHari() ? 'Malam ni ada pasar malam. Harga kat sana lagi tinggi.' : 'Harga biasa. Pasar malam bayar lebih, tiap hari ketujuh.'} Duit kau: <b>${RM(S.duit)}</b></p>${ada.map(j => `<div class="baris"><img src="${ikon[j]}" alt=""><div><b>${item(j).nama} × ${S.hasil[j]}</b>${RM(harga(j, ps))} seunit</div><button class="kcl" data-a="satu" data-v="${j}">${RM(S.hasil[j] * harga(j, ps))}</button></div>`).join('') || '<p>Beg kau kosong. Kutip hasil dulu.</p>'}${ada.length ? `<button class="btn" data-a="semua">Jual semua, ${RM(jum)}</button>` : ''}${TUTUP}`, { satu: j => buat([j]), semua: () => buat(ada) });
}
function warung() {
  const free = hati('senah') >= 3 && !S.makan, penuh = S.tng >= tngMax();
  panel(`<h2>Warung Mak Cik Senah</h2><p>Tenaga ${Math.floor(S.tng)}/${tngMax()}. Duit kau: <b>${RM(S.duit)}</b></p><div class="baris"><div><b>Nasi lemak</b>Tambah 20 tenaga</div><button class="kcl" data-a="mkn" data-v="${free ? 0 : 12},20,1" ${penuh || (!free && S.duit < 12) ? 'disabled' : ''}>${free ? 'Percuma' : 'RM12'}</button></div><div class="baris"><div><b>Teh tarik</b>Tambah 6 tenaga</div><button class="kcl" data-a="mkn" data-v="4,6,0" ${penuh || S.duit < 4 ? 'disabled' : ''}>RM4</button></div>${TUTUP}`, { mkn: v => { const [d, t, n] = v.split(',').map(Number); S.duit -= d; S.tng = Math.min(tngMax(), S.tng + t); if (n) S.makan = 1; bunyi(500, .12, 'triangle', .07, 750); warung(); } });
}
function rumah() {
  const kos = [900, 3200][S.rumah], nm = ['rumah batu', 'banglo'][S.rumah];
  panel(`<h2>Rumah</h2><p>${S.esok ? 'Radio kata esok hujan.' : 'Radio kata esok cerah.'} ${musim()}, hari ${S.hari}.</p><button class="btn tiga" data-a="masak">Masak</button><button class="btn" data-a="tidur">Tidur sampai pagi</button>${nm ? `<button class="btn tiga" data-a="naik" ${S.duit < kos ? 'disabled' : ''}>Bina ${nm}, ${RM(kos)} (+15 tenaga)</button>` : ''}${TUTUP}`, { masak: () => dapur(), tidur: () => tidur(false), naik: () => { S.duit -= kos; S.rumah++; S.tng += 15; hud(); simpan(); bunyi(440, .5, 'triangle', .1, 880); rumah(); toast('Rumah kau dah jadi ' + nm + '!'); } });
}
let sem = null;
const teks = t => typeof t === 'function' ? t(S) : t;
function dapur(baru) {
  const cukup = m => Object.entries(m.perlu).every(([j, n]) => (S.hasil[j] || 0) >= n), l = Object.keys(MASAK).sort((a, b) => (tahu(b) - tahu(a)) || (tahu(a) ? cukup(MASAK[b]) - cukup(MASAK[a]) : MASAK[a].h - MASAK[b].h));
  panel(`<h2>Dapur</h2><p>${baru ? '<b>' + MASAK[baru].nama + ' dah siap!</b> Ada dalam beg.' : 'Masak guna apa yang ada dalam beg.'}</p>${l.map(j => { const m = MASAK[j]; if (!tahu(j)) return `<div class="baris"><img src="${ikon[j]}" alt="" style="filter:brightness(0);opacity:.3"><div><b>Resipi rahsia</b>${hati(m.guru) >= m.h ? 'Tegur ' + ORANG[m.guru].nama + ', dia nak ajar' : ORANG[m.guru].nama + ' ajar bila ' + m.h + ' hati'}</div></div>`; return `<div class="baris"><img src="${ikon[j]}" alt=""><div><b>${m.nama}${S.hasil[j] ? ' (ada ' + S.hasil[j] + ')' : ''}</b>${Object.entries(m.perlu).map(([b, n]) => `<span class="${(S.hasil[b] || 0) >= n ? 'ok' : 'krg'}">${item(b).nama} ${S.hasil[b] || 0}/${n}</span>`).join(' ')}</div><button class="kcl" data-a="buat" data-v="${j}" ${cukup(m) ? '' : 'disabled'}>Masak</button></div>`; }).join('')}<button class="btn dua" data-a="balik">Balik</button>`, {
    buat: j => { for (const b in MASAK[j].perlu) S.hasil[b] -= MASAK[j].perlu[b]; S.hasil[j] = (S.hasil[j] || 0) + 1; S.dimasak++; S.m = Math.min(1430, S.m + 15); bunyi(440, .35, 'triangle', .09, 880); simpan(); dapur(j); }, balik: () => rumah() });
}
function cakap(k) { // satu tegur = satu topik
  const o = S.o[k], O = ORANG[k], h = hati(k); org[k].jalan.length && (org[k].t = [-1, -1]); org[k].jalan = [];
  const M = S.minta && S.minta.k === k ? S.minta : null; sem = { k, log: [], pilih: null, habis: false };
  if (M && ((S.hasil[M.j] || 0) >= M.n || M.kata !== S.hari)) { M.kata = S.hari; pesanan(M); }   // pesanan didahulukan, sekali sehari
  else if (o.topik < 2 && o.ajarHari !== S.hari && resipiBaru(k)) { const j = resipiBaru(k); o.ajarHari = S.hari; o.topik++; kata(AJAR[j].t); sem.pilih = AJAR[j].pilih.map(p => [p[0], p[1], 1]); sem.resipi = j; }
  else if (o.topik < 2 && o.cerita < 5 && o.ceritaHari !== S.hari && [0, 1, 3, 4, 5][o.cerita] <= h) { const c = O.cerita[o.cerita++]; o.ceritaHari = S.hari; o.topik++; kata(c.t); sem.pilih = c.pilih; }
  else { const t = o.topik < 2 && topikBaru(); if (t) { o.topik++; o.tarikh[t.id] = S.hari; kata(teks(t.t)); sem.pilih = t.pilih; } else kata(SIBUK[k](S)); }
  if (!o.bual) { o.bual = 1; tambah(1); } sembang();
}
const DIRI = { abu: 'Pak cik', senah: 'Mak cik', aina: 'Saya' };
function pesanan(M) { kata((S.hasil[M.j] || 0) >= M.n ? '^Eh, kau dah dapat ' + M.n + ' ' + item(M.j).nama.toLowerCase() + ' yang ' + DIRI[sem.k].toLowerCase() + ' cari tu ke?' : DIRI[sem.k] + ' tengah cari <b>' + M.n + ' ' + item(M.j).nama.toLowerCase() + '</b>. Kalau kau ada sebelum hari ' + M.had + ', ' + DIRI[sem.k].toLowerCase() + ' beli ' + RM(M.bayar) + '.'); if (sem.k === 'aina') sem.log[sem.log.length - 1][1] = sem.log[sem.log.length - 1][1].replace(/\bkau\b/g, 'awak').replace(/Kalau kau/g, 'Kalau awak'); }
function kata(t, aku) { if (!aku) { const c = t[0]; sem.riak = c === '^' ? 1 : c === '~' ? 2 : 0; if (sem.riak) t = t.slice(1); } sem.log.push([aku ? 1 : 0, t]); }
const muka = (k, r = 0) => 'art/muka_' + k + '_' + r + '.webp?v=2';
function tambah(n) { const k = sem.k, a = hati(k); S.o[k].p += n; const b = hati(k); if (b > a) { sem.log.push([2, 'Hati bertambah!' + (a < 3 && b >= 3 ? ' ' + ORANG[k].ganjaran : '')]); bunyi(660, .3, 'sine', .08, 1320); } }
function topikBaru() { // belum pernah dulu; topik yang kau dah jawab soalan peribadi tak diulang langsung, lain-lain boleh ulang lepas 12 hari
  const o = S.o[sem.k]; for (const i of o.dah) if (!o.tarikh[i]) o.tarikh[i] = S.hari; o.dah = [];
  const b = ORANG[sem.k].topik.filter(t => (!t.bila || t.bila(S, hati(sem.k))) && (!o.tarikh[t.id] || (S.hari - o.tarikh[t.id] > 12 && !JSON.stringify(t.pilih).includes('=') && !/2$/.test(t.id))));
  const kh = b.filter(t => t.bila), l = kh.length && Math.random() < .7 ? kh : b; return l[Math.random() * l.length | 0];
}
function sembang() {
  const k = sem.k, o = S.o[k], O = ORANG[k], M = S.minta && S.minta.k === k ? S.minta : null, ada = punya(), cukup = M && (S.hasil[M.j] || 0) >= M.n;
  const log = sem.log.map(([w, t]) => `<div class="${['dia', 'aku', 'nota'][w]}">${t}</div>`).join('');
  const bwh = sem.pilih ? sem.pilih.map((p, i) => `<button class="jawab" data-a="pilih" data-v="${i}">${p[0]}</button>`).join('')
    : sem.beri ? '<div class="beri">' + ada.map(j => `<button data-a="hadiah" data-v="${j}"><img src="${ikon[j]}" alt="">${item(j).nama}</button>`).join('') + '</div><button class="btn dua" data-a="batal">Tak jadi</button>'
    : (cukup ? `<button class="btn tiga" data-a="hantar">Bagi ${M.n} ${item(M.j).nama.toLowerCase()}, dapat ${RM(M.bayar)}</button>` : '') + '<button class="btn" data-tutup>Jumpa lagi</button>' + (ada.length && !o.hadiah ? '<button class="btn dua" data-a="beri">Bagi hadiah</button>' : '');
  panel(`<div class="wajah ${k}"><img src="${muka(k, sem.riak)}" alt="${O.nama} ${['tenang', 'gembira', 'risau'][sem.riak]}" class="${sem.riak !== sem.dulu ? 'tukar' : ''}"><div><h2>${O.nama}</h2>${hatiT(k)}</div></div><div class="sembang">${log}</div>${bwh}`, {
    pilih: i => { const p = sem.pilih[i]; sem.pilih = p[4] || null; kata(p[0], 1); kata(teks(p[1])); if (sem.resipi) { S.resipi.push(sem.resipi); sem.log.push([2, 'Resipi baru: ' + MASAK[sem.resipi].nama]); sem.resipi = null; } if (p[3]) { const [a, b] = p[3].split('='); S.ingat[a] = b; S.ingatHari[a] = S.hari; } if (p[2] && !sem.mata) { sem.mata = 1; tambah(o.topik <= 1 ? 1 : 0); } bunyi(520, .07, 'sine', .05, 640); sembang(); },
    beri: () => { sem.beri = 1; sembang(); }, batal: () => { sem.beri = 0; sembang(); },
    hadiah: j => { S.hasil[j]--; o.hadiah = 1; sem.beri = 0; kata('Ni ada ' + item(j).nama.toLowerCase() + ' untuk ' + { abu: 'pak cik', senah: 'mak cik', aina: 'awak' }[k], 1); kata(O.kasih[j] || { abu: '^Untuk pak cik? Terima kasih, nak.', senah: '^Susah-susah je kau ni. Terima kasih ya.', aina: '^Untuk saya? Terima kasih, awak!' }[k]); if (k === 'senah' && j === 'cili') S.ingat.cilisampai = '1'; tambah(O.suka.includes(j) ? 4 : j === 'selipar' || MASAK[j] ? 2 : 1); bunyi(780, .2, 'sine', .08, 1170); sembang(); },
    hantar: () => { S.hasil[M.j] -= M.n; S.duit += M.bayar; S.jumlah += M.bayar; S.minta = null; kata('Ada, ni dia', 1); kata({ abu: '^Cukup semua. Ni duitnya. Terima kasih ya, nak.', senah: '^Alhamdulillah, cukup! Nah duitnya. Terima kasih ya.', aina: '^Wah, cukup semua! Ni duitnya. Terima kasih awak.' }[k]); tambah(4); bunyi(660, .3, 'triangle', .1, 1320); hud(); sembang(); } });
  sem.dulu = sem.riak; const l = document.querySelector('.sembang'); l.scrollTop = l.scrollHeight;
}
function beg() { const a = punya(); panel(`<h2>Beg</h2>${a.map(j => `<div class="baris"><img src="${ikon[j]}" alt=""><div><b>${item(j).nama} × ${S.hasil[j]}</b>${MASAK[j] ? '+' + MASAK[j].tenaga + ' tenaga' + (MASAK[j].kesan ? ', ' + KESAN[MASAK[j].kesan] : '') : 'Laku ' + RM(harga(j)) + ' seunit'}</div>${MASAK[j] ? `<button class="kcl" data-a="makan" data-v="${j}">Makan</button>` : ''}</div>`).join('') || '<p>Belum ada hasil. Tanam, siram tiap hari, lepas tu kutip.</p>'}${S.minta ? `<p>Pesanan: <b>${ORANG[S.minta.k].nama}</b> nak ${S.minta.n} ${item(S.minta.j).nama.toLowerCase()} sebelum hari ${S.minta.had}.</p>` : ''}${S.kesan ? '<p>Hari ni: <b>' + KESAN[S.kesan] + '</b>.</p>' : ''}${TUTUP}`, { makan: j => { const m = MASAK[j]; if (S.tng >= tngMax() && (!m.kesan || S.kesan === m.kesan)) { toast('Dah kenyang. Simpan dulu'); return; } S.hasil[j]--; S.tng = Math.min(tngMax(), S.tng + m.tenaga); if (m.kesan) S.kesan = m.kesan; bunyi(500, .15, 'triangle', .08, 760); hud(); simpan(); beg(); toast(m.nama + ' sedap!' + (m.kesan ? ' Hari ni ' + KESAN[m.kesan] : '')); } }); }
function menu() { panel(`<h2>DesaKu</h2><p>Ketik petak untuk cangkul, tanam, siram dan kutip. Boleh ketik banyak petak sekali gus. Heret jari kalau nak jalan sendiri. Ketik sungai untuk memancing, ketik orang untuk sembang. Hasil hutan ada seberang jambatan, dan kau boleh masak kat rumah.</p>${Object.keys(ORANG).map(k => `<div class="baris"><img src="${ikon[ORANG[k].rupa]}" alt=""><div><b>${ORANG[k].nama}</b>Suka ${ORANG[k].suka.map(j => item(j).nama.toLowerCase()).join(', ')}</div>${hatiT(k)}</div>`).join('')}<h2 style="margin-top:14px">Buku ikan</h2>${Object.keys(IKAN).map(j => `<div class="baris"><img src="${ikon[j]}" alt="" style="${S.rekod[j] ? '' : 'filter:brightness(0);opacity:.35'}"><div><b>${S.rekod[j] ? IKAN[j].nama : 'Belum jumpa'}</b>${IKAN[j].tip}${S.rekod[j] ? '. Rekod ' + S.rekod[j] + ' cm' : ''}</div></div>`).join('')}<button class="btn dua" data-a="watak">Tukar watak</button><button class="btn dua" data-a="bunyi">${S.bunyi ? 'Matikan' : 'Hidupkan'} bunyi</button><button class="btn dua" data-a="reset">Mula semula</button>${TUTUP}`, { watak: () => pilihWatak(), bunyi: () => { S.bunyi = !S.bunyi; menu(); }, reset: () => panel('<h2>Mula semula?</h2><p>Kebun, duit dan semua hati akan hilang.</p><button class="btn tiga" data-a="ya">Ya, mula semula</button>' + TUTUP, { ya: () => { const wt = S.watak; S = baru(); S.watak = wt; ayamL = []; tabur(); kau.x = S.x; kau.y = S.y; giliran = []; kau.jalan = []; kau.buat = null; letakOrang(); fokus(); hud(); bar(); simpan(); tutupPanel(); jalan(); } }) }); }
function gambarWatak(n) { const i = lukisArt['jalan_' + n], w = i.width / 5, h = i.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(i, 4 * w, 0, w, h, 0, 0, w, h); return c.toDataURL(); }
function pilihWatak(siapF) { panel('<h2>Pilih watak kau</h2><p>Boleh tukar bila-bila masa dalam menu.</p><div class="watak">' + [['lelaki', 'Lelaki'], ['perempuan', 'Perempuan']].map(([n, t]) => `<button data-a="ambil" data-v="${n}" class="${S.watak === n ? 'on' : ''}"><img src="${gambarWatak(n)}" alt="">${t}</button>`).join('') + '</div>', { ambil: n => { S.watak = n; binaOrang('kau'); tutupPanel(); simpan(); jalan(); siapF && siapF(); } }); }
$('menu').onclick = () => { if (hidup) menu(); };
function kenduri() { S.kenduri = 1; simpan(); panel(`<div class="dial">${['abu', 'senah', 'aina'].map(k => `<img src="${muka(k, 1)}" alt="">`).join('')}</div><h2>Kenduri kampung</h2><p>Pagi ni ada periuk besar depan rumah kau. Mak Cik Senah kacau gulai, Pak Abu bawa jagung sebakul, Cikgu Aina datang dengan tiga belas orang murid.</p><p>“Tanah ni dah bangun balik,” kata Pak Abu. Kau sampai kat sini dengan lapan biji benih bayam. Sekarang kau orang kampung.</p>${TUTUP}`); }

/* ---------- bunyi ---------- */
let ac = null; function hidupBunyi() { try { ac = ac || new (window.AudioContext || webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) {} }
function bunyi(f, d, tp, v, ke) { if (!ac || !S.bunyi) return; try { const t = ac.currentTime, o = ac.createOscillator(), a = ac.createGain(); o.type = tp; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(ke, t + d); a.gain.setValueAtTime(v, t); a.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d); } catch (e) {} }

/* ---------- mula ---------- */
document.addEventListener('visibilitychange', () => { if (document.hidden) { simpan(); if (hidup) { berhenti(); sambung = true; } ac && ac.suspend(); } else if (sambung) { sambung = false; jalan(); } }); let sambung = false;
addEventListener('pagehide', simpan); let ts = 0; addEventListener('resize', () => { clearTimeout(ts); ts = setTimeout(saiz, 150); });
S = muat() || baru(); const lama = S.hari > 1 || S.m > 361;
Promise.all(['tanah', 'air', 'rumah_0', 'rumah_1', 'rumah_2', 'kedai', 'warung', 'pasar', 'sekolah', 'surau', 'rumah_abu', 'rumah_senah', 'rumah_aina', 'kelapa', 'rimbun', 'pisang', 'durian', 'buluh', 'semak', ...Object.keys(TINGGI_ORANG), ...Object.keys(URUT), ...Object.keys(ORANG).flatMap(k => [0, 1, 2].map(r => 'muka_' + k + '_' + r))].map(n => new Promise((r, x) => { const i = new Image(); i.onload = () => { lukisArt[n] = i; r(); }; i.onerror = x; i.src = 'art/' + n + (n.startsWith('jalan_') ? '.webp?v=4' : '.webp?v=2'); }))).then(() => {
  for (const j in SEMENTARA) ikon[j] = kanvas(64, 72, 3, SEMENTARA[j]).toDataURL(); lukisArt.reban = lukisReban(); lukisArt.tapak = lukisTapak();
  for (const j in SUMBER) ikon[j] = ikonUrl(lukisArt, j); for (const k in ORANG) ikon[k] = muka(k);
  siap = true; kau.x = S.x; kau.y = S.y; if (kena(kau.x, kau.y)) { kau.x = 4.4; kau.y = 5.2; } if (!S.kutip) tabur(); letakAyam(); letakOrang(); saiz(); hud(); bar(); lukis(); const b = $('mula'); b.disabled = false; b.textContent = lama ? 'Sambung hari ' + S.hari : 'Mula berkebun';
  b.onclick = () => { hidupBunyi(); $('tirai').classList.add('pergi'); const tip = () => setTimeout(() => toast('Ketik petak dalam pagar untuk cangkul, tanam dan siram'), 700); if (lama) jalan(); else pilihWatak(tip); };
}).catch(() => { $('mula').textContent = 'Gambar tak lepas. Cuba lagi'; $('mula').disabled = false; $('mula').onclick = () => location.reload(); });
window.__kebun = { reban, ayam, ayamL: () => ayamL, letakAyam, stepAyam, resipiBaru, tabur, dapur, beg, kutipHutan, pilihWatak, spr: () => spr, pancing: () => pancing, mulaPancing, kailKena, tahan: v => { tahan = v; }, sem: () => sem, tuju, letakOrang, kena, topikBaru, S: () => S, kau, org, step, tidur, ketik, iso, cam, z: () => z, henti: berhenti, jalan, lukis, laluan, cakap, giliran: () => giliran, posBatas, hidup: () => hidup };
})();
