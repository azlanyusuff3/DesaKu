/* Prosperia: paparan isometrik. Tanah, jalan dan hutan dalam dicache; benda lain disusun ikut kedalaman. */
(function (G) {
'use strict';
const P = G.PETA, D = G.DATA, M = G.SIM, N = P.N, K = G.ATLAS_K, A = G.ATLAS, B = D.BANGUNAN, R = P.RANTAU, TR = 1.5, CW = 750, CH = 850, V = '3';
let cv, c, W = 0, H = 0, dpr = 1, cam = { x: -330, y: 900, z: 1 }, jimat = false; const hal = [], tanah = {}; let gJalan;
const kx = (x, y) => (x - y) * 32, ky = (x, y) => (x + y) * 16;
// DAULAT: tanah di Bukit Diraja lebih tinggi. naikT = tinggi tanah dalam unit dunia, sifar di tempat lain
const naikT = (x, y) => M.daulat ? P.tinggi(x, y) : 0, kyT = (x, y) => ky(x, y) - naikT(x, y), BK = P.BUKIT, BKX = -16, BKY = 430;
let gBukit = null; const AD = G.DAULAT_ART || { peta: {}, siap: [] };
function pasangDaulat(g) { const page = G.ATLAS_N + 3; hal[page] = g; for (const n in AD.peta) A[n] = [page, ...AD.peta[n]]; }
function pasangKapal(g) { const page = G.ATLAS_N + 5; hal[page] = g; for (const n in AD.kapal || {}) A[n] = [page, ...AD.kapal[n]]; }
function pasangPotret(g) { const page = G.ATLAS_N + 4; hal[page] = g; for (const n in AD.potret || {}) A[n] = [page, ...AD.potret[n]]; }
const muatG = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(u)); i.src = u; });
async function mula(canvas, maju) { cv = canvas; c = cv.getContext('2d', { alpha: false }); const L = []; for (let i = 0; i < G.ATLAS_N; i++) L.push(muatG(`gambar/atlas_${i}.webp?v=${V}`).then(g => hal[i] = g)); L.push(muatG('gambar/jalan.webp?v=' + V).then(g => gJalan = g)); if (G.LORONG) L.push(muatG('gambar/laluan.webp?v=1').then(g => G.LORONG.tekstur = g, () => 0)); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) L.push(muatG(`gambar/tanah_${i}_${j}.webp?v=${V}`).then(g => tanah[i + '_' + j] = g)); L.push(muatG('gambar/warga.webp?v=1').then(g => pasangWarga(g))); L.push(muatG('gambar/pokok.webp?v=1').then(pasangRimba)); L.push(muatG("gambar/kediaman.webp?v=1").then(pasangRumah)); L.push(muatG('gambar/daulat.webp?v=17').then(pasangDaulat, () => 0)); L.push(muatG('gambar/kapal.webp?v=9').then(pasangKapal, () => 0)); L.push(muatG('gambar/bukit.webp?v=1').then(g => gBukit = g, () => 0)); let n = 0; for (const p of L) p.then(() => maju(++n / L.length)); await Promise.all(L); siapOrang(); siapLuar(); saiz(); muatG('gambar/potret.webp?v=9').then(g => { pasangPotret(g); G.LUKIS.potretSiap && G.LUKIS.potretSiap(); }, () => 0); }
function saiz() { W = innerWidth; H = innerHeight; dpr = Math.min(G.devicePixelRatio || 1, jimat ? 1.5 : 2); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); kunciKam(); gc = null; }
const zmin = () => Math.max(W / (R.x1 - R.x0 - 40), H / (R.y1 - R.y0 - 40), Math.min(W, H) < 500 ? .42 : .5);
function kunciKam() { cam.z = Math.max(zmin(), Math.min(2.4, cam.z)); const w = W / 2 / cam.z, h = H / 2 / cam.z; cam.x = Math.max(R.x0 + w, Math.min(R.x1 - w, cam.x)); cam.y = Math.max(R.y0 + h, Math.min(R.y1 - h, cam.y)); }
const keDunia = (px, py) => [(px - W / 2) / cam.z + cam.x, (py - H / 2) / cam.z + cam.y], keGrid = (px, py) => { const [X, Y] = keDunia(px, py); return [(X / 32 + Y / 16) / 2, (Y / 16 - X / 32) / 2]; }, keSkrin = (x, y) => [(kx(x, y) - cam.x) * cam.z + W / 2, (ky(x, y) - cam.y) * cam.z + H / 2];
const cap = (g, n, X, Y, s = 1) => { const a = A[n]; if (a) g.drawImage(hal[a[0]], a[1], a[2], a[3], a[4], X + a[5] * s, Y + a[6] * s, a[3] / K * s, a[4] / K * s); };

/* ---------- benda statik ---------- */
const JP = ['', 'hujan', 'buluh', 'pisang', 'bakau', 'sawit', 'halia', 'lalang', 'kelapa'];
let luar = [], statik = [], dalamHutan = [], vjS = -1, vS = 0;
const item = (n, x, y, s = 1, b) => { const a = A[n], X = kx(x, y), Y = kyT(x, y); return { n, X, Y, s, d: x + y, b, l: X + a[5] * s, t: Y + a[6] * s, r: X + (a[5] + a[3] / K) * s, w: Y + (a[6] + a[4] / K) * s }; };
// Variasi visual sahaja. Kekalkan ID pokok untuk save, kos tebang dan hasil kayu.
const jenisRimba = ['mangga','meranti','semarak','getah','betik','ketapang','nipah','kemboja'];
function pasangRimba(g) {
  const page = G.ATLAS_N + 1;
  hal[page] = g;
  jenisRimba.forEach((nama,i) => {
    A[nama] = [page, i%4*240, (i>>2)*256, 240, 256, -120/K, -240/K];
  });
}
// Muara 1400: cuma pokok yang munasabah ada. Getah, betik, kemboja, semarak, sawit dan pokok hujan tak dipakai.
function rupaDaulat(x, y, p, u) {
  if (p == 8) return u < .14 ? 'ketapang' : 'kelapa';
  if (p == 4) return u < .5 ? 'nipah' : 'bakau';
  if (p == 2) return P.sungai(x + .5, y + .5) > -1.1 && u < .5 ? 'nipah' : 'buluh';
  if (p == 5) return u < .5 ? 'kelapa' : 'nipah';
  if (p == 1) return P.hutan(x + .5, y + .5) > .12 ? u < .62 ? 'meranti' : u < .7 ? 'ketapang' : u < .86 ? 'mangga' : 'kelapa' : u < .7 ? 'mangga' : 'ketapang';
  return JP[p];
}
function rupaPokok(x,y,p) {
  const u = P.h2(37*x+91, 29*y-47);
  if (M.daulat) return rupaDaulat(x, y, p, u);
  if (p===8 && u<.32) return 'ketapang';
  if (p===4 && u<.46) return 'nipah';
  if (p===2 && P.sungai(x+.5,y+.5)>-1.1 && u<.5) return 'nipah';
  if (p===3 && u<.48) return 'betik';
  if (p===5 && u<.33) return 'getah';
  if (p===1) {
    if (P.hutan(x+.5,y+.5)>.12)
      return u<.33?'meranti':u<.51?'getah':u<.64?'mangga':u<.70?'semarak':JP[p];
    return u<.3?'mangga':u<.5?'kemboja':u<.72?'semarak':JP[p];
  }
  return JP[p];
}
function pokokItem(x, y, p) { const r = P.h2(x * 3 + 1, y * 7 + 2), q = P.h2(x * 11 + 5, y * 5 + 9); return p == 9 ? item('batu_' + (r * 3 | 0), x + .5, y + .5, .85 + q * .4) : item(rupaPokok(x,y,p), x + .5 + (r - .5) * .4, y + .5 + (q - .5) * .4, .84 + r * .34); }
function siapLuar() { luar = []; for (let y = -30; y < 95; y++) for (let x = -30; x < 95; x++) { if (M.dalam(x, y)) continue; const X = kx(x, y), Y = ky(x, y); if (X < R.x0 - 60 || X > R.x1 + 60 || Y < R.y0 - 40 || Y > R.y1 + 90) continue; const p = P.pokokDi(x, y, P.jenis(x, y)); if (p) luar.push(pokokItem(x, y, p)); } }
// Enam pilihan tambahan bagi setiap tahap. ID bangunan stabil apabila dipindah.
const rekaRumah = [['pondok_0','pondok_1'],['rumah'],['rukedai']].map((asal,lv)=>
  asal.concat(Array.from({length:6},(_,i)=>'kediaman_'+(6*lv+i))));
function pasangRumah(g) {
  const page = G.ATLAS_N + 2;
  hal[page] = g;
  for(let i=0;i<18;i++){
    const lv=Math.floor(i/6), h=[230,269,306][lv], w=[242,282,270][lv];
    A['kediaman_'+i]=[page,300*(i%3)+(300-w)/2,320*Math.floor(i/3)+314-h,w,h,-w/(2*K),-(h-w/5)/K];
  }
}
// Reka rumah DAULAT: atap nipah dahulu, rumah kayu berukir kemudian. Enam lukisan DLT-001 masuk sendiri bila siap.
const rekaDaulat = [['pondok_0', 'pondok_1', 'kediaman_0', 'kediaman_1', 'kediaman_2', 'kediaman_3', 'kediaman_4', 'kediaman_5', ...Array.from({ length: 6 }, (_, i) => 'dr_' + i).filter(n => AD.siap.includes(n))],   // yang baru di hujung: pilihan reka lama pemain kekal
  ['rumah', 'kediaman_10', 'kediaman_8', 'kediaman_7'], ['dr_6', 'dr_7', 'dr_8', 'kediaman_9'], ['dr_9', 'dr_10', 'dr_11', 'kediaman_11']];
// bangunan -> sprite DAULAT. Nama kedua dipakai sementara lukisan DLT belum siap
const SPRD = { pasar: 'd_pasar', nelayan: 'd_nelayan', jeti: 'd_pengkalan', gudang: 'd_gudang', balai: 'd_balai', istana: 'd_istana', kilangpadi: 'd_lesung', kilangpapan: 'd_bengkel', warung: 'd_gerai', surau: 'd_surau', syahbandar: 'd_syahbandar', tumpangan: 'd_tumpangan', api: 'd_api', limbungan: 'd_limbungan', lombong: 'd_lombong', kawal: 'd_menara', perigi: 'd_perigi', masjid: 'd_masjid', madrasah: 'd_madrasah', pengadilan: 'd_pengadilan', kgjawa: 'd_kgjawa', kggujarat: 'd_kggujarat', kgcina: 'd_kgcina', kububatu: 'd_kububatu', besi: 'd_besi', pustaka: 'd_pustaka', penjara: 'd_penjara', taman: 'd_taman', loji: 'd_loji', pintuair: 'd_pintuair', berek: 'd_berek', gelanggang: 'd_gelanggang', kandang: 'd_kandang', pagar: 'd_pagar_x' };
const GANTI = { syahbandar: 'pondok_1', tumpangan: 'rumah', api: 'menara', limbungan: 'gudang', lombong: 'kuari', kawal: 'menara', berek: 'gudang', gelanggang: 'pasar', kandang: 'gudang', balai: 'pasar', istana: 'rumah', pagar: 'halia', perigi: 'halia', masjid: 'pasar', madrasah: 'pondok_1', pengadilan: 'pondok_1', kgjawa: 'pasar', kggujarat: 'pasar', kgcina: 'pasar', kububatu: 'gudang', besi: 'pondok_1', pustaka: 'pondok_1', penjara: 'kuari', taman: 'pasar', loji: 'gudang', pintuair: 'halia', terusan: 'halia' };   // kalau helaian DAULAT gagal dimuat
const sprD = k => M.daulat && SPRD[k] && A[SPRD[k]] ? SPRD[k] : k == 'ketapang' ? 'mangga' : A[k] ? k : GANTI[k] || 'pondok_0';
// rumah yang pemain tak pernah tukar sendiri guna reka zaman ini: atap nipah dan rumbia, tangga kayu. ID reka lama kekal untuk pilihan pemain
const asalZaman = [['dr_0', 'dr_1', 'dr_2', 'dr_3', 'dr_4', 'dr_5', 'kediaman_4', 'kediaman_5', 'pondok_0', 'kediaman_1'], ['dr_7', 'dr_8', 'dr_4', 'dr_5', 'dr_1'], ['dr_6', 'dr_9', 'dr_8', 'dr_7', 'kediaman_10'], ['dr_9', 'dr_10', 'dr_11']];
function reka(b) {
  const pilihan=(M.daulat?rekaDaulat:rekaRumah)[b.lv].filter(n=>A[n]), jumlah=pilihan.length;
  if(M.daulat && !(Number.isInteger(b.reka) && b.reka>=0)){ const Z=asalZaman[b.lv].filter(n=>A[n]); if(Z.length){ const n=Z[Math.min(Z.length-1,P.h2((b.id||0)*5+3,b.lv*17+11)*Z.length|0)]; return {indeks:-1,jumlah,nama:n}; } }
  const indeks=Number.isInteger(b.reka) && b.reka>=0 ? b.reka%jumlah : ((b.id||0)*3+b.lv)%jumlah;
  return {indeks,jumlah,nama:pilihan[indeks]};
}
// umur atap: salinan lukisan dengan rona usang, dibuat sekali bagi setiap rupa
const tuaC = new Map(); function capTua(g, n, X, Y, z, k) { const a = A[n]; if (!a || !k) return cap(g, n, X, Y, z); const q = n + k; let t = tuaC.get(q); if (!t) { t = document.createElement('canvas'); t.width = a[3]; t.height = a[4]; const u = t.getContext('2d'); u.drawImage(hal[a[0]], a[1], a[2], a[3], a[4], 0, 0, a[3], a[4]); u.globalCompositeOperation = 'source-atop'; u.fillStyle = k == 1 ? 'rgba(88,80,64,.3)' : 'rgba(78,46,20,.26)'; u.fillRect(0, 0, a[3], a[4]); tuaC.set(q, t); if (tuaC.size > 40) tuaC.delete(tuaC.keys().next().value); } g.drawImage(t, X + a[5] * z, Y + a[6] * z, a[3] / K * z, a[4] / K * z); }
const spr = b => b.k == 'rumah' ? reka(b).nama : b.k == 'sawah' ? 'sawah_' + (b.jln ? Math.min(3, b.u * 4 | 0) : (b.o.padi || 0) > 4 ? 3 : 0) : sprD(b.k);
function susun() { const S = M.S, pk = M.pokok, sibuk = new Uint8Array(N * N); vjS = M.vj; statik = []; dalamHutan = luar.slice(); const tanda = i => { const x = i % N, y = i / N | 0; for (let b = Math.max(0, y - 4); b <= Math.min(N - 1, y + 4); b++) for (let a = Math.max(0, x - 4); a <= Math.min(N - 1, x + 4); a++) sibuk[b * N + a] = 1; };
  for (const i of S.jl) tanda(i); for (const i of S.pg || []) tanda(i); for (const i of S.tr || []) tanda(i); for (const b of S.b) for (const i of M.petak(b)) tanda(i);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, p = pk[i]; if (p) (sibuk[i] || M.T[i] == P.PASIR && y > 36 ? statik : dalamHutan).push(pokokItem(x, y, p)); }
  for (const b of S.b) { const s = B[b.k].s; if (M.daulat && b.k == 'rumah') { const q = P.h2(b.id, 41), u = P.h2(b.id, 83), t = item(spr(b), b.x + s / 2 + (q - .5) * .2, b.y + s / 2 + (u - .5) * .2, .95 + P.h2(b.id, 19) * .09, b); t.d = b.x + b.y + s; t.tua = b.lv < 2 ? [0, 1, 2, 0][P.h2(b.id, 67) * 4 | 0] : 0; statik.push(t); } else statik.push(item(spr(b), b.x + s / 2, b.y + s / 2, 1, b)); }
  for (const i of S.jl) if (M.T[i] == P.SUNGAI || M.parit[i]) { const x = i % N, y = i / N | 0, m = sambungan(i); const it = item(m & 10 ? 'jam_xd' : 'jam_yd', x + .5, y + .5); it.d += .42; statik.push(it); }
  // pagar: separuh kiri/kanan ikut jiran, tiang simpang di selekoh dan hujung, pintu gerbang di atas jalan
  if (M.daulat && A.d_pagar_x_kiri) { const pg = M.pagar, pintu = i => M.jalan[i] && pg[i] ? M.paksiPintu(i) : ''; for (const i of S.pg || []) { const x = i % N, y = i / N | 0, g = pintu(i), bt = A.d_batu_x_kiri && M.drt && M.drt.batu(i), tb = (n, d) => { const t = item(n, x + .5, y + .5); t.d += d; statik.push(t); }; if (g) { tb((bt ? 'd_pintub_' : 'd_pintu_') + g + '_buka', 0); continue; }
    const E = x < N - 1 && pg[i + 1], W = x && pg[i - 1], Sx = y < N - 1 && pg[i + N], U = y && pg[i - N], ke = W && pintu(i - 1) == 'x', kw = E && pintu(i + 1) == 'x', ks = U && pintu(i - N) == 'y', ku = Sx && pintu(i + N) == 'y', sx = ke || kw, sy = ks || ku;
    if (!sx) { if (W) tb((bt ? 'd_batu_' : 'd_pagar_') + 'x_kiri', -.25); if (E) tb((bt ? 'd_batu_' : 'd_pagar_') + 'x_kanan', .25); } if (!sy) { if (Sx) tb((bt ? 'd_batu_' : 'd_pagar_') + 'y_kiri', .25); if (U) tb((bt ? 'd_batu_' : 'd_pagar_') + 'y_kanan', -.25); }
    const lurus = (E && W && !Sx && !U) || (Sx && U && !E && !W) || (sx && !Sx && !U) || (sy && !E && !W); if (!lurus) tb(bt ? 'd_batub' : 'd_bucu', .02); } }
  if (M.daulat && G.LORONG) G.LORONG.susun(M, D); hiasan(S);
  statik.sort((a, b) => a.d - b.d); dalamHutan.sort((a, b) => a.d - b.d); vS++; gc = null; }
// hiasan kampung: diletak sendiri di petak kosong, hilang bila petak itu digunakan. Tiada kesan pada simulasi atau simpanan
let pelita = [], main = [], gajah = [], ampaian = [], blok = new Set();
const KHD = G.KEHIDUPAN ? G.KEHIDUPAN(M, P, D) : null; let hidupOn = true;
function hiasan(S) { pelita = []; main = []; gajah = []; ampaian = []; blok = new Set(); arak = null; if (!M.daulat || !A.d_ampaian) return; const guna = blok, lapang = (x, y) => { const i = y * N + x; return x > 0 && y > 0 && x < N - 1 && y < N - 1 && !guna.has(i) && !M.isi[i] && !M.jalan[i] && !M.pagar[i] && !M.parit[i] && !M.pokok[i] && (M.T[i] == P.DARAT || M.T[i] == P.SUBUR || M.T[i] == P.PASIR); };
  const tepi = (b, r) => { const s = B[b.k].s, L = []; for (let k = -1; k <= s; k++) for (const [x, y] of [[b.x + k, b.y + s], [b.x + s, b.y + k], [b.x - 1, b.y + k], [b.x + k, b.y - 1]]) if (lapang(x, y)) L.push([x, y]); return L.length ? L[Math.floor(r * L.length) % L.length] : null; }, letak = (n, b, r) => { const q = tepi(b, r); if (!q) return; if (n == 'd_ampaian') ampaian.push({ x: q[0] + .5, y: q[1] + .5, id: b.id }); guna.add(q[1] * N + q[0]); statik.push(item(n, q[0] + .5, q[1] + .5)); };
  // halaman ikut kerja penghuni: nelayan, petani, atau isi rumah biasa. Sebahagian halaman dibiar lapang
  const perabot = b => { const u = P.h2(b.id, 131), v = P.h2(b.id, 177), dk = (L, d) => S.b.some(q => L.includes(q.k) && Math.hypot(q.x - b.x, q.y - b.y) < d), T = dk(['nelayan'], 9) ? ['d_jala', 'pr_bakulikan', 'pr_tempayan'] : dk(['sawah', 'kilangpadi'], 9) ? ['pr_lesung', 'pr_kayu', 'pr_reban'] : ['pr_tempayan', 'pr_reban', 'pr_pasu', 'pr_kayu']; if (u < .62) { const n = T[u / .62 * T.length | 0], q = tepi(b, v); if (q && A[n]) { guna.add(q[1] * N + q[0]); statik.push(item(n, q[0] + .3 + v * .4, q[1] + .3 + u * .4, n[0] == 'p' ? 1.45 : 1)); } }
    if (v < .5) { const L = []; for (const [x, y] of [[b.x - 1, b.y - 1], [b.x, b.y - 1], [b.x - 1, b.y], [b.x + 1, b.y - 1], [b.x - 1, b.y + 1], [b.x + 2, b.y - 1]]) if (lapang(x, y)) L.push([x, y]); const q = L[u * 97 % 1 * L.length | 0]; if (q) { guna.add(q[1] * N + q[0]); const n = ['pisang', 'halia', 'lalang', 'pisang', 'buluh'][v * 10 | 0]; statik.push(item(n, q[0] + .5, q[1] + .5, { pisang: .74, halia: .6, lalang: .62, buluh: .7 }[n])); } } };
  let w = 0; for (const b of S.b) { const r = P.h2(b.id, b.x + 7), q = P.h2(b.y, b.id + 3); if (b.k == 'nelayan') letak('d_jala', b, r); else if (b.k == 'warung') letak('d_wakaf', b, r); else if (b.k == 'rumah' && b.p > 1) { if (q < .45) letak('d_ampaian', b, r); else if (q > .5 && main.length < 6 && !KHD) { const lega = (x, y) => lapang(x, y) && [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2]].every(([p, q]) => { const i = (y + q) * N + x + p; return !M.isi[i] && !M.pokok[i]; }); let t = null, bd = 6.5; for (let y = Math.max(1, b.y - 3); y < Math.min(N - 3, b.y + 7); y++) for (let x = Math.max(1, b.x - 3); x < Math.min(N - 3, b.x + 7); x++) { const d = Math.hypot(x - b.x - .5, y - b.y - .5); if (d < bd && lega(x, y) && !main.some(m => Math.hypot(m.x - x, m.y - y) < 5)) { bd = d; t = [x, y]; } } if (t) { guna.add(t[1] * N + t[0]); main.push({ x: t[0] + .5, y: t[1] + .5, r: q * 9 }); } } } }
  for (const b of S.b) if (b.k == 'pembalak' && A.ps_gajahkayu_0_0) { let t = null, bd = 7; for (let y = Math.max(1, b.y - 2); y < Math.min(N - 3, b.y + 7); y++) for (let x = Math.max(1, b.x - 2); x < Math.min(N - 3, b.x + 7); x++) { const d = Math.hypot(x - b.x - .5, y - b.y - .5); if (d < bd && lapang(x, y) && lapang(x + 1, y) && [[0, 1], [1, 1], [1, 2]].every(([p, q]) => { const i = (y + q) * N + x + p; return !M.isi[i] && !M.pokok[i]; })) { bd = d; t = [x, y]; } } if (t) { guna.add(t[1] * N + t[0]); guna.add(t[1] * N + t[0] + 1); gajah.push({ x: t[0], y: t[1] + .5, r: b.id % 7, id: b.id }); } else gajah.push({ x: b.x, y: b.y + 1.95, r: b.id % 7, id: b.id, d: b.x + b.y + 2.02 }); }
  for (const b of S.b) if (b.k == 'rumah' && b.p > 0 && A.pr_lesung) perabot(b);
  tebing(S, lapang, guna);
  for (const i of S.jl) { if (w >= 44) break; const x = i % N, y = i / N | 0; if (P.h2(x, y) > .34 || M.T[i] == P.SUNGAI || M.parit[i]) continue; for (const [a, b] of [[-1, 0], [0, -1], [1, 0], [0, 1]]) if (!M.jalan[(y + b) * N + x + a] && !M.pagar[i] && !pelita.some(p => Math.hypot(p[0] - x, p[1] - y) < 3.5)) { const u = x + .5 + a * .42, v = y + .5 + b * .42; const [ua, va] = aj(u, v); statik.push(item('d_pelita', ua, va)); pelita.push([ua, va]); w++; break; } } }
// tepi air: nipah, lalang, bakau dan anak kelapa dalam rumpun, dengan celah terbuka. Jalan, pintu dan muka pengkalan dibiar lapang
function tebing(S, lapang, guna) { const tutup = new Set(); for (const b of S.b) for (const i of M.pintu(b)) for (const e of [i, i - 1, i + 1, i - N, i + N]) tutup.add(e); const J = S.b.filter(b => ['jeti', 'nelayan', 'limbungan'].includes(b.k)), L = []; for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) { const i = y * N + x; if (!lapang(x, y) || tutup.has(i) || [i - 1, i + 1, i - N, i + N].some(e => M.jalan[e]) || J.some(b => x > b.x - 2 && x < b.x + B[b.k].s + 1 && y > b.y - 2 && y < b.y + B[b.k].s + 1)) continue; const W = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const t = M.T[(y + b) * N + x + a]; return t == P.SUNGAI || t == P.LAUT; }); if (!W.length) continue; const sg = W.some(([a, b]) => M.T[(y + b) * N + x + a] == P.SUNGAI), rumpun = P.ns(x / 2.6 + 9, y / 2.6 + 4), u = P.h2(i, 211), v = P.h2(i, 223); if (sg ? rumpun < .4 || u > .8 : rumpun < .55 || u > .55) continue; let dx = 0, dy = 0; for (const [a, b] of W) { dx += a; dy += b; } L.push([u, i, x + .5 + dx * (.12 + v * .2) + (v - .5) * .3, y + .5 + dy * (.12 + v * .2) + (u - .5) * .3, sg, v]); }
  L.sort((a, b) => a[0] - b[0]); for (const [u, i, x, y, sg, v] of L.slice(0, jimat ? 36 : 80)) { const n = sg ? v < .58 ? 'nipah' : v < .86 ? 'lalang' : 'bakau' : v < .45 ? 'lalang' : v < .8 ? 'kelapa' : 'nipah'; if (!A[n]) continue; guna.add(i); const z = { nipah: .78, lalang: .55, bakau: .6, kelapa: .55 }[n] + u * .28; statik.push(item(n, x, y, z)); if (n == 'nipah' && v < .3) statik.push(item('nipah', x + .42, y - .3, z * .72)); } }
const sambungan = i => { const x = i % N, y = i / N | 0, j = M.jalan; return (y && j[i - N] ? 1 : 0) | (x < N - 1 && j[i + 1] ? 2 : 0) | (y < N - 1 && j[i + N] ? 4 : 0) | (x && j[i - 1] ? 8 : 0); };

/* ---------- lapisan tanah dicache ---------- */
let gc = null, tompok = null; const lapis = document.createElement('canvas'), lc = lapis.getContext('2d', { alpha: false });
function buatTompok() { tompok = document.createElement('canvas'); tompok.width = 256; tompok.height = 128; const g = tompok.getContext('2d'), im = g.createImageData(256, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) { const q = Math.abs(x - 128) / 128 + Math.abs(y - 64) / 64 + (P.fb(x / 14, y / 7) - .5) * .5, a = Math.max(0, Math.min(1, (.98 - q) * 4)), k = (y * 256 + x) * 4, n = .85 + P.ns(x / 3, y / 2) * .3; im.data[k] = 158 * n; im.data[k + 1] = 122 * n; im.data[k + 2] = 76 * n; im.data[k + 3] = a * 165; } g.putImageData(im, 0, 0); }
// terusan: tebing batu, kemudian air. Petak tanpa pintu air kekal parit kering
function lukisTerusan(S) { const air = M.bdr.alir(), g = new Path2D(), b = new Path2D(), k = new Path2D(), pa = new Set(S.b.filter(b => b.k == 'pintuair').map(b => b.y * N + b.x)), ada = i => M.parit[i] || pa.has(i); for (const i of S.tr) { const x = i % N, y = i / N | 0, X = kx(x + .5, y + .5), Y = ky(x + .5, y + .5), T = [g, air.has(i) ? b : k]; for (const p of T) { p.moveTo(X, Y); p.lineTo(X + .1, Y); } for (const [a, c, j] of [[1, 0, i + 1], [-1, 0, i - 1], [0, 1, i + N], [0, -1, i - N]]) if (x + a >= 0 && x + a < N && y + c >= 0 && y + c < N && ada(j)) for (const p of T) { p.moveTo(X, Y); p.lineTo(X + (a - c) * 16.5, Y + (a + c) * 8.25); } }
  lc.lineCap = 'round'; lc.lineJoin = 'round'; for (const [p, w, c, dy] of [[g, 25, 'rgba(40,32,16,.35)', 2], [g, 23, '#7f7560', 0], [g, 20, '#b8ac8d', -1], [g, 14, '#5c5038', 0], [k, 12, '#8a6d47', 1], [b, 13, '#2c7c84', 1], [b, 8, '#47a3a6', 1], [b, 2, 'rgba(214,244,238,.5)', -1]]) { lc.save(); lc.translate(0, dy); lc.strokeStyle = c; lc.lineWidth = w; lc.stroke(p); lc.restore(); } }
function lukisTanah() { const m = .22, w = W * (1 + m * 2), h = H * (1 + m * 2), z = cam.z; const pw = Math.round(w * dpr), ph = Math.round(h * dpr); if (lapis.width != pw || lapis.height != ph) { lapis.width = pw; lapis.height = ph; } gc = { x: cam.x, y: cam.y, z, w, h }; const x0 = cam.x - w / 2 / z, y0 = cam.y - h / 2 / z, x1 = x0 + w / z, y1 = y0 + h / z, s = z * dpr;
  lc.setTransform(1, 0, 0, 1, 0, 0); lc.fillStyle = '#3f6a34'; lc.fillRect(0, 0, pw, ph); lc.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); lc.imageSmoothingQuality = 'medium';
  const cw = CW / TR, ch = CH / TR; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const X = R.x0 + i * cw, Y = R.y0 + j * ch; if (X < x1 && X + cw > x0 && Y < y1 && Y + ch > y0) lc.drawImage(tanah[i + '_' + j], X, Y, cw + .5, ch + .5); }
  if (M.daulat && gBukit) { lc.drawImage(gBukit, BKX, BKY, gBukit.width / 2, gBukit.height / 2); }
  const S = M.S; if (!tompok) buatTompok(); for (const b of S.b) if (!['sawah', 'jeti', 'balai', 'istana', 'limbungan'].includes(b.k)) { const q = B[b.k].s * 1.16; lc.drawImage(tompok, kx(b.x + B[b.k].s / 2, b.y + B[b.k].s / 2) - q * 32, ky(b.x + B[b.k].s / 2, b.y + B[b.k].s / 2) - q * 16, q * 64, q * 32); }
  if (M.daulat && S.tr && S.tr.length) lukisTerusan(S);
  if (M.daulat && G.LORONG) { G.LORONG.susun(M, D); G.LORONG.lukis(lc, x0, y0, x1, y1); } else { const ps = S.b.filter(b => b.k == 'pasar' || b.k == 'jeti'); for (const i of S.jl) { const x = i % N, y = i / N | 0, X = kx(x + .5, y + .5), Y = ky(x + .5, y + .5); if (X < x0 - 40 || X > x1 + 40 || Y < y0 - 30 || Y > y1 + 30 || M.T[i] == P.SUNGAI || M.parit[i]) continue; const g = S.tahap > 0 && ps.some(b => Math.hypot(b.x + 1.5 - x, b.y + 1.5 - y) < 10) ? 1 : 0, q = sambungan(i); lc.drawImage(gJalan, (q % 8) * 176, (g * 2 + (q >> 3)) * 96, 176, 96, X - 35.2, Y - 19.2, 70.4, 38.4); } }
  const jm = S.jl.filter(i => M.T[i] == P.SUNGAI || M.parit[i]).sort((a, b) => a % N + (a / N | 0) - b % N - (b / N | 0)); for (const i of jm) cap(lc, sambungan(i) & 10 ? 'jam_x' : 'jam_y', kx(i % N + .5, (i / N | 0) + .5), ky(i % N + .5, (i / N | 0) + .5));
  if (M.daulat && S.pg && S.pg.length) { lc.strokeStyle = 'rgba(28,24,10,.26)'; lc.lineWidth = 9; lc.lineCap = 'round'; lc.lineJoin = 'round'; lc.beginPath(); for (const i of S.pg) { const x = i % N, y = i / N | 0, X = kx(x + .5, y + .5) + 7, Y = ky(x + .5, y + .5) + 2; if (M.jalan[i]) continue; lc.moveTo(X, Y); lc.lineTo(X + .1, Y); if (x < N - 1 && M.pagar[i + 1]) { const q = M.jalan[i + 1] ? .5 : 1; lc.moveTo(X, Y); lc.lineTo(X + 32 * q, Y + 16 * q); } if (y < N - 1 && M.pagar[i + N]) { const q = M.jalan[i + N] ? .5 : 1; lc.moveTo(X, Y); lc.lineTo(X - 32 * q, Y + 16 * q); } } lc.stroke(); }
  for (const t of dalamHutan) if (t.r > x0 && t.l < x1 && t.w > y0 && t.t < y1) cap(lc, t.n, t.X, t.Y, t.s); }

/* ---------- kehidupan: hiasan sahaja, tak disimpan ---------- */
// 5 watak × (asal + 5 persalinan). Bina satu atlas kecil sekali selepas muat.
// Siapa boleh berjalan di Muara 1400
const lama1400 = new Set(['abu', 'lelaki', 'perempuan', 'senah', 'aina', 'petani', 'datuk']);
const asasOrang = ['abu','aina','lelaki','perempuan','senah'];
const warnaBaju = [[23,139,133],[187,57,44],[50,98,182],[226,151,38],[132,74,152]];
const warnaKain = [[46,59,92],[73,111,82],[132,82,48],[61,71,80],[145,61,59]];
function pakaian(data, w, h, jenis, gaya) {
  const atas = warnaBaju[gaya-1], bawah = warnaKain[(gaya+jenis)%5];
  for (let i=0;i<data.length;i+=4) {
    const y = Math.floor(i/4/w)/h, x = Math.abs(((i/4)%w+.5)/w-.5);
    if (data[i+3]<80 || y<.29 || y>.84) continue;
    const r=data[i],g=data[i+1],b=data[i+2];
    // Kekalkan kulit, rambut, tudung dan kasut. Jangan warnakan lengan terdedah.
    if (y<.45 && x<.19 && jenis===1) continue;
    if ((x>.22 || y<.34 || jenis===2 || jenis===1) && y<.56 && r>g+26 && g>b+12 && (jenis!==4 || g>b+24)) continue;
    if (y<.61 && x>.29 && jenis!==4 && jenis!==1) continue;
    if (jenis===2 && y>.53 && r>g+38 && g>b+24) continue;
    const L=(r*3+g*6+b)/10;
    if (L<32) continue;
    const skirt=y>=[.58,.63,.51,.49,.68][jenis];
    const col=skirt?bawah:atas;
    const shade=Math.min(1.6,L/(skirt?[126,174,85,62,145]:[167,167,127,211,178])[jenis]);
    for(let k=0;k<3;k++) data[i+k]=data[i+k]*.16+col[k]*shade*.84;
  }
}
function siapOrang() {
  const frames=[];
  asasOrang.forEach((nama,j)=>{for(let d=0;d<2;d++) for(let f=0;f<4;f++){
    const n='or_'+nama+'_'+d+'_'+f;
    frames.push({n,j,a:A[n]});
  }});
  const sheet=document.createElement('canvas'), page=hal.length;
  const W=Math.max(...frames.map(q=>q.a[3]))+4,H=Math.max(...frames.map(q=>q.a[4]))+4;
  sheet.width=W*10; sheet.height=H*21;
  const ctx=sheet.getContext('2d',{willReadFrequently:true});
  frames.forEach(({n,j,a},i)=>{
    const [p,x,y,w,h,ox,oy]=a;
    ctx.drawImage(hal[p],x,y,w,h,2,H*20+2,w,h);
    const src=ctx.getImageData(2,H*20+2,w,h);
    ctx.clearRect(0,H*20,W,H);
    for(let v=1;v<=5;v++){
      const t=(v-1)*40+i, X=t%10*W+2,Y=Math.floor(t/10)*H+2;
      const img=ctx.createImageData(w,h); img.data.set(src.data);
      pakaian(img.data,w,h,j,v);
      ctx.putImageData(img,X,Y);
      A[n+'_'+v]=[page,X,Y,w,h,ox,oy];
    }
  });
  hal.push(sheet);
}
// Empat langkah bagi setiap arah. Kaki kekal pada paksi yang sama semasa dicerminkan.
const warga = { murid:.79, petani:1, nelayan:1, operator:1.04, datuk:.95, eksekutif:1 };
function pasangWarga(g) {
  const page = G.ATLAS_N;
  hal[page] = g;
  Object.keys(warga).forEach((nama,j)=>{
    for(let d=0;d<2;d++) for(let f=0;f<4;f++)
      A['or_'+nama+'_'+d+'_'+f]=[page,48*f,52*(2*j+d),48,52,-24/K,-49/K];
  });
}
const baruLalu=[];
function pilihOrang(l) {
  const calon=[];
  for(const nama of [...asasOrang,...Object.keys(warga)]) {
    if (M.daulat && (A.wt_maksu_0 || !lama1400.has(nama))) continue;
    const variasi = warga[nama] || M.daulat ? 1 : 6;
    const mula = Math.floor(Math.random()*variasi);
    for(let j=0;j<variasi;j++){
    const v=(mula+j)%variasi;
    const o=nama+(v?'_'+v:'');
    if(orang.some(q=>q.o===o)||baruLalu.includes(o)||M.daulat&&KHD&&!v&&KHD.aktor.some(q=>q.w===nama)) continue;
    let skor=Math.random();
    if(M.daulat&&KHD) skor+=3;
    for(const q of orang) if(q.nama===nama) skor+=2+(q.l[0]===l[0] && q.i<4?10:0);
    if(baruLalu.slice(-2).some(q=>q.split('_')[0]===nama)) skor+=6;
    calon.push({o,nama,v,skor});
    break;
    }
  }
  if(M.daulat&&KHD&&orang.filter(q=>q.wt).length<(M.pop()>60?13:3)) for(const nama in KHD.WATAK){ const q=KHD.WATAK[nama]; if(q.set!='wt'||q.umur=='anak'||q.kerja&&q.kerja!='tamu'||!A['wt_'+nama+'_0']||orang.some(o=>o.nama==nama)||baruLalu.includes(nama)||KHD.aktor.some(a=>a.w==nama)||KHD.simpanW(nama)) continue; calon.push({o:nama,nama,v:0,wt:1,skor:Math.random()}); }
  if(!calon.length) return null;
  const a=calon.sort((a,b)=>a.skor-b.skor)[0];
  baruLalu.push(a.o); if(baruLalu.length>6) baruLalu.shift();
  return {o:a.o,nama:a.nama,gaya:a.v,wt:a.wt,saiz:a.wt?1:warga[a.nama] || [1,.88,1.08,.95,1.03,.82][a.v]};
}
const orang = [], sampan = new Map(), asap = [], teks = [], kilau = []; let masa = 0; const rnd = (a, b) => a + Math.random() * (b - a);
for (let k = 0; k < 260; k++) { const x = P.h2(k, 3) * 90 - 12, y = 38 + P.h2(k, 9) * 50; if (P.laut(x, y) > .7) kilau.push([kx(x, y), ky(x, y), P.h2(k, 5) * 9, 5 + P.h2(k, 7) * 9]); }
const pesisir = []; for (let x = -14; x < 82; x += .5) { let a = 30, b = 60; const f = y => y - P.pantai(x) + (P.fb(x * .5, y * .5) - .5) * .9; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; f(m) > 0 ? b = m : a = m; } pesisir.push([x, a]); }
const pulau = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * Math.PI * 2; let a = .4, b = 5; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; P.laut(P.PULAU.x + Math.cos(t) * m, P.PULAU.y + Math.sin(t) * m) > 0 ? b = m : a = m; } pulau.push([P.PULAU.x + Math.cos(t) * a, P.PULAU.y + Math.sin(t) * a, Math.cos(t), Math.sin(t)]); }
const JK = [[-9, 56], [2, 49.5], [9, 45.6], [14.6, 43.7], [21, 46], [31, 53], [44, 66]];   // laluan kapal: masuk 0..3, keluar 3..6
const cr = (p0, p1, p2, p3, t) => .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
function titikKapal(u) { const i = Math.min(JK.length - 2, Math.floor(u)), t = u - i, q = k => JK[Math.max(0, Math.min(JK.length - 1, k))]; return [cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]; }
// Pedati di skrin berjalan pada laju lembu sebenar. Simulasi menghantar barang pada kadar ekonomi yang sama seperti dahulu,
// jadi yang dilihat ialah sebahagian perjalanan: satu bangunan, satu pedati, habiskan satu perjalanan sebelum yang berikutnya.
const LAJUP = .36; let pdR = [], pdS = null; const pdN = new Set();
function gerakPedati(dt) { const S = M.S, awal = pdS != S; if (awal) { pdS = S; pdR = []; pdN.clear(); }
  const ada = new Set(); for (const k of S.k) { ada.add(k.id); if (pdN.has(k.id)) continue; if (k.f != 'pergi' && k.f != 'muat' || !k.n || k.jl.length < 2) continue; pdN.add(k.id); const L = k.jl, i = awal ? Math.min(L.length - 1, k.i) : 0; if (pdR.length >= (jimat ? 6 : 24) || pdR.some(q => q.b == k.b) || !awal && pdR.some(q => q.jl[Math.round(q.i)] == L[0])) continue; pdR.push({ id: k.id, b: k.b, g: k.g, n: k.n, jl: L.slice(), i, f: awal ? 'pergi' : 'muat', t: 1.6, al: awal ? 1 : 0, vis: 1 }); }
  for (const id of pdN) if (!ada.has(id)) pdN.delete(id);
  const P0 = pdR.map(k => { const q = posKereta(k), a = k.jl[Math.min(k.jl.length - 2, k.i | 0)], b = k.jl[Math.min(k.jl.length - 1, (k.i | 0) + 1)]; return { k, x: q.x, y: q.y, dx: b % N - a % N, dy: (b / N | 0) - (a / N | 0) }; });
  for (const o of P0) { const k = o.k, n = k.jl.length - 1; if (k.tamat) { k.al -= dt * 1.6; continue; } k.al = Math.min(1, k.al + dt * 1.6);
    if (k.f == 'muat' || k.f == 'punggah') { if ((k.t -= dt) > 0) continue; if (k.f == 'muat') k.f = 'pergi'; else { k.f = 'balik'; k.n = 0; k.jl = k.jl.slice().reverse(); k.i = 0; } continue; }
    if (!M.jalan[k.jl[Math.min(n, Math.floor(k.i) + 1)]] || !M.jalan[k.jl[Math.floor(k.i)]]) { k.tamat = 1; continue; }
    k.henti = P0.some(q => q != o && !q.k.tamat && q.dx == o.dx && q.dy == o.dy && Math.abs((q.x - o.x) * o.dy) + Math.abs((q.y - o.y) * o.dx) < .5 && (q.x - o.x) * o.dx + (q.y - o.y) * o.dy > (q.k.id < k.id ? -.01 : .01) && (q.x - o.x) * o.dx + (q.y - o.y) * o.dy < 1.7); if (k.henti) continue;
    k.i = Math.min(n, k.i + LAJUP * dt); if (k.i >= n) { if (k.f == 'pergi') { k.f = 'punggah'; k.t = 3; } else k.tamat = 1; } }
  pdR = pdR.filter(k => k.al > 0 || !k.tamat); }
// Simulasi bergerak setiap 250 ms. Gunakan baki masa untuk lukisan sahaja.
// Offset lorong dikongsi oleh kedua-dua segmen di selekoh dan sifar di hentian.
function posKereta(k) {
  const L = k.jl, akhir = L.length - 1;
  const gerak = k.f === 'pergi' || k.f === 'balik';
  const u = Math.min(akhir, k.i + (gerak && !k.vis ? M.lebih * D.LAJU : 0));
  const i = Math.max(0, Math.min(akhir - 1, Math.floor(u))), f = u - i;
  const a = L[i], b = L[Math.min(i + 1, akhir)];
  const p = L[Math.max(0, i - 1)], q = L[Math.min(akhir, i + 2)];
  const ax = a % N, ay = a / N | 0, bx = b % N, by = b / N | 0;
  const dx = bx - ax, dy = by - ay;
  const mula = i > 0 ? .085 * (1 - f) : 0, hujung = i + 1 < akhir ? .085 * f : 0;
  const x = ax + .5 + dx*f - mula*(by - (p/N|0)) - hujung*((q/N|0) - ay);
  const y = ay + .5 + dy*f + mula*(bx - p%N) + hujung*(q%N - ax);
  const tinggi = (M.T[a] === P.SUNGAI ? 5*(1-f) : 0) + (M.T[b] === P.SUNGAI ? 5*f : 0);
  const [xa, ya] = aj(x, y); return { x: xa, y: ya, tinggi, arah: arah8(Math.atan2(dy, dx)) };
}
// pedati lembu D16: dua arah dilukis, dua dicermin. Barang sebenar diletakkan atas pedati kosong supaya pemain masih nampak apa yang diangkut
const MUATP = { timah: ['ikon_timah', .1, 0], lada: ['pr_timguni_1', .95, 0], beras: ['pr_timguni_2', .85, 0], padi: ['pr_timguni_2', .85, 0], kain: ['pr_timbal_1', .95, 0], papan: ['pr_papan', 1, 0], balak: ['pr_papan', 1.15, 0], ikan: ['pr_ikanlaut', 1.1, 0], tembikar: ['pr_tembikar', 1, 0] }, pdL = new Map(); let pdD = null;
function lukisPedati(din, k, x, y, X, Y, arah) { const o = MUATP[k.g], muat = k.n && o && A[o[0]], jauh = pdL.get(k.id) || { x, y, u: 0 }, d = Math.hypot(x - jauh.x, y - jauh.y); jauh.u += d < 1 ? d : 0; jauh.x = x; jauh.y = y; pdL.set(k.id, jauh); if (pdL.size > 80) pdL.clear();
  const naik = arah == 4 || arah == 6, bl = arah == 2 || arah == 4, s = bl ? -1 : 1, gerak = (k.f == 'pergi' || k.f == 'balik') && !k.henti, f = gerak ? (jauh.u * 10 | 0) % 4 : 0, mo = o && naik ? [-13 * s, -6] : [-13 * s, -11]; din.push({ n: `pr_pedati_${k.n && !muat ? 'penuh' : 'kosong'}_${naik ? 1 : 0}_${f}`, ms: muat ? o : null, mx: mo[0], my: mo[1], X, Y: Y + 2, d: x + y, s: 1, bl, l: X - 40, r: X + 40, t: Y - 40, w: Y + 30, putus: k.f == 'putus', al: k.al });
  if (A.wt_dolah_0 && pdD == k.id) din.push({ al: k.al, n: `wt_dolah_${(naik ? 3 : 0) + (gerak ? [0, 1, 0, 2][(jauh.u * 12 | 0) % 4] : 0)}`, X: X + 9 * s, Y: Y + (naik ? 9 : 14), d: x + y + .35, s: 1, bl, l: X - 20, r: X + 30, t: Y - 30, w: Y + 20, bay: 1 }); }
// Dolah kekal dengan pedati yang sama selagi pedati itu bergerak dan kelihatan
function pilihDolah(S) { const L = pdR.filter(k => (k.f == 'pergi' || k.f == 'balik') && !k.tamat), dk = k => { const a = k.jl[Math.min(k.jl.length - 1, k.i | 0)], x = a % N, y = a / N | 0; return Math.hypot(kx(x, y) - cam.x, (ky(x, y) - cam.y) * 1.3); }, a = L.find(k => k.id == pdD); if (jimat) { pdD = null; return; } if (!a || dk(a) > W / cam.z * .7) { let m = W / cam.z * .55; pdD = null; for (const k of L) { const d = dk(k); if (d < m) { m = d; pdD = k.id; } } } }
function posKapal() { const k = M.S.kapal; if (k.f == 'laut') return null; const j = M.cari('jeti'), dx = j ? j.x - 13 : 0, dy = j ? j.y - 39 : 0; const gerakU = Math.min(1, k.u + M.lebih / (k.f == 'masuk' ? 22 : 20)); const u = k.f == 'masuk' ? 3 * (1 - Math.pow(1 - gerakU, 1.7)) : k.f == 'sauh' ? 3 : 3 + 3 * Math.pow(gerakU, 1.6), a = titikKapal(u), b = titikKapal(Math.min(6, u + .03)), g = Math.min(1, Math.max(0, 1 - Math.abs(u - 3) / 3)); return { x: a[0] + dx * g, y: a[1] + dy * g, h: k.f == 'sauh' ? 0 : Math.atan2(b[1] - a[1], b[0] - a[0]), gerak: k.f != 'sauh' }; }
// kapal pelabuhan: laluan dikira dari fasa simulasi, jadi kedudukan sama selepas muat semula
const lengkungT = (L, u) => { const n = L.length - 1, v = Math.max(0, Math.min(n - 1e-6, u * n)), i = Math.floor(v), t = v - i, q = k => L[Math.max(0, Math.min(n, k))]; return [cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]; };
// kelajuan sekata: u ialah pecahan jarak sebenar, bukan pecahan titik laluan
const jadualL = new Map(); function lengkung(L, u) { const key = L.join(); let T = jadualL.get(key); if (!T) { T = [0]; let a = lengkungT(L, 0); for (let i = 1; i <= 48; i++) { const b = lengkungT(L, i / 48); T.push(T[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b; } if (jadualL.size > 60) jadualL.clear(); jadualL.set(key, T); } const s = Math.max(0, Math.min(1, u)) * T[48]; let i = 1; while (i < 48 && T[i] < s) i++; const d = T[i] - T[i - 1]; return lengkungT(L, (i - 1 + (d ? (s - T[i - 1]) / d : 0)) / 48); }
function posLayar(k) { const Q = M.pel.SAUH, lari = f => Math.min(1, k.u + M.lebih / f); let L, u, h = null; if (k.f == 'datang') { L = [[-9, 56], [2, 48.8], [11, 46.9], Q[k.slot]]; u = 1 - Math.pow(1 - lari(20), 1.5); } else if (k.f == 'tunggu') return { x: Q[k.slot][0], y: Q[k.slot][1], h: 0 }; else if (k.f == 'labuh') return { x: k.px[0], y: k.px[1], h: 0 };
  else if (k.f == 'rapat') { const a = Q[k.ps] || Q[0], b = k.px; L = [a, [(a[0] + b[0]) / 2 - .5, (a[1] + b[1]) / 2 + .8], [b[0] - 1.6, b[1] + .25], b]; const v = lari(11); u = v * v * (3 - 2 * v); } else { const b = k.px; L = [b, [b[0] + 4, b[1] + 1.2], [Math.max(b[0] + 9, 33), Math.max(b[1] + 4, 52)], [46, 68]]; u = Math.pow(lari(20), 1.5); }
  const a = lengkung(L, u), b = lengkung(L, Math.min(1, u + .015)), c0 = u > .98 ? lengkung(L, u - .015) : null; h = c0 ? Math.atan2(a[1] - c0[1], a[0] - c0[0]) : Math.atan2(b[1] - a[1], b[0] - a[0]); return { x: a[0], y: a[1], h, gerak: 1 }; }
const layarSemua = () => M.daulat && M.S.plb ? M.S.plb.kp.map(k => ({ k, ...posLayar(k) })) : [];
const posLancang = i => { const t = masa * .03 + i * 2.1, f = a => [30 + Math.cos(a) * 7, 53.5 + Math.sin(a) * 2.6], a = f(t), b = f(t + .03); return { x: a[0], y: a[1], h: Math.atan2(b[1] - a[1], b[0] - a[0]), gerak: 1 }; };
// Armada: setiap kapal mengejar tempatnya pada kelajuan terhad, jadi tiada lompatan bila keadaan simulasi bertukar
const arma = new Map(); let masaA = 0;
function armada() { const s = M.S.arm, N = new Map(), b = s && s.temp, r = s && s.serang, dt = Math.max(0, Math.min(.5, masa - masaA)); masaA = masa; if (!M.daulat || !M.S.plb) { arma.clear(); return []; }
  const pj = A.d_penjajap_0 ? 'penjajap' : 'lancang', n = M.arm && s ? M.arm.ada() : { l: M.S.plb.lancang, p: 0 }; for (let i = 0; i < n.l; i++) N.set('l' + i, { ...posLancang(i), jenis: 'lancang', s: .6 }); for (let i = 0; i < n.p; i++) N.set('p' + i, { ...posLancang(i + 3), jenis: pj, s: .8 }); for (const [j, jn, sk, o] of [['h', 'ghali', .9, 6], ['m', 'galeon', 1, 8]]) if (A['d_' + jn + '_0']) for (let i = 0; i < (n[j] || 0); i++) { const t = masa * .035 + (o + i) * 1.7, f = a => [33 + Math.cos(a) * 9, 56 + Math.sin(a) * 2.4], a = f(t), b2 = f(t + .03); N.set(j + i, { x: a[0], y: a[1], h: Math.atan2(b2[1] - a[1], b2[0] - a[0]), gerak: 1, jenis: jn, s: sk }); } const J = M.S.jauh; if (J) { const tb = (x, y, i) => ({ x: x + Math.cos(masa * .03 + i * 2) * 1.6, y: y + Math.sin(masa * .03 + i * 2) * .7 }); if (A.d_jong_0) for (let i = 0; i < M.jauh.lapang(); i++) N.set('j' + i, { ...tb(42 + i * 3.5, 50 - i * 2.5, i), jenis: 'jong', s: .9 }); if (['tunggu', 'tuntut', 'perang'].includes(J.luar.f) || J.luar.f == 'janji' && J.luar.p != 'tolak') N.set('f0', { ...tb(39, 46.5, 4), jenis: A.d_nau_0 ? 'nau' : 'jong', s: 1 }); if (M.brt && M.S.brt && M.brt.kini()) N.set('f1', { ...tb(43.5, 47.5, 2), jenis: A.d_galeon_0 ? 'galeon' : A.d_nau_0 ? 'nau' : 'jong', s: 1 }); }
  if (r) { const q = M.pel.SAUH[r.slot], g = M.S.arm.geng[r.g].k, pus = (a, j, dx = 2.5, dy = 5.2) => ({ x: q[0] + dx + Math.cos(a) * j, y: q[1] + dy + Math.sin(a) * j * .62 }); for (let i = 0; i < 1 + (g >= 3) + (g >= 6); i++) N.set('x' + i, { ...pus(masa * .16 + i * 2.1, 3.3), jenis: 'lanun', s: 1, musuh: 1, hp: b && !i ? b.lh / b.lm : 0 });
    if (b && b.di == 'muara') { let i = 0; for (const [j, jn, sk] of [['l', 'lancang', .6], ['p', pj, .8], ['h', 'ghali', .9], ['m', 'galeon', 1], ['s', 'lanun', .9]]) for (let k = 0; k < (b.n[j] || 0); k++, i++) N.set((j == 's' ? 's' : j) + k, { ...pus(masa * .16 + 1 + i * 1.9, 3.4, 9, 5.5), jenis: jn, s: sk, hp: i ? 0 : b.hp / b.hm, kita: 1 }); } }
  for (const [id, t] of N) { let o = arma.get(id); if (!o) { o = id[0] == 'x' || id[0] == 'f' || id[0] == 'j' && masa > 3 ? { x: 47 + +id[1] * 2, y: 66 } : { x: t.x, y: t.y }; arma.set(id, o); } o.pergi = 0; Object.assign(o, { jenis: t.jenis, s: t.s, hp: t.hp, kita: t.kita, musuh: t.musuh }); gerakA(o, t.x, t.y, dt, t.musuh || t.kita ? 2.6 : 1.5); }
  for (const [id, o] of arma) if (!N.has(id)) { o.hp = 0; if (!'xsjf'.includes(id[0]) || (o.pergi += dt) > 14) { arma.delete(id); continue; } gerakA(o, 50, 72, dt, 2.6); } return [...arma].map(([id, o]) => ({ id, gerak: 1, ...o })); }
function gerakA(o, x, y, dt, v) { const dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy), l = Math.min(d, v * dt); if (d > .02 && l > 0) { o.x += dx / d * l; o.y += dy / d * l; o.h = Math.atan2(dy, dx); } o.h ??= Math.PI; }
// Pusingan licin: haluan dikejar perlahan, arah bertukar hanya bila betul-betul lepas sempadan, dan dua lukisan dipudarkan antara satu sama lain
const haluan = new Map(); 
function pusing(id, h, gerak) { const t = performance.now(), W2 = Math.PI * 2, beza = (a, b) => ((a - b + Math.PI) % W2 + W2) % W2 - Math.PI; let o = haluan.get(id); const baru = gerak ? '' : 'gulung'; if (!o || t - o.t > 1500) { o = { h, a: arah8(h), l: baru, t, lama: null, u: 1 }; haluan.set(id, o); return o; }
  const dt = Math.min(.1, (t - o.t) / 1000); o.t = t; o.h += beza(h, o.h) * (1 - Math.exp(-dt * 5)); const a = Math.abs(beza(o.h, o.a * Math.PI / 4)) > Math.PI / 8 + .09 ? arah8(o.h) : o.a, l = baru && a == 0 ? 'gulung' : ''; if (o.u < 1) o.u = Math.min(1, o.u + dt / .28); else if (a != o.a || l != o.l) { o.lama = [o.a, o.l]; o.a = a; o.l = l; o.u = 0; } return o; }
const namaL = (jenis, a, l) => A['d_' + jenis + '_0'] ? l && A['d_' + jenis + '_gulung'] ? 'd_' + jenis + '_gulung' : 'd_' + jenis + '_' + a : 'kapal_' + a;
// bayang badan kapal ikut haluan, di atas satah air
function bayangK(X, Y, h, p, l) { c.save(); c.transform(32, 16, -32, 16, X + 5, Y + 2); c.rotate(h); c.fillStyle = 'rgba(8,48,66,.3)'; c.beginPath(); c.ellipse(0, 0, p * .53, l * .62, 0, 0, 7); c.fill(); c.restore(); }
function bayangL(X, Y, s, g) { c.fillStyle = 'rgba(8,48,66,.28)'; c.beginPath(); c.ellipse(X + 8 * s, Y + 1, 56 * s, 20 * s, g ? 0 : .4, 0, 7); c.fill(); }
const arah8 = h => (Math.round(h / (Math.PI / 4)) + 8) % 8;
// semua yang bergerak di atas jalan ikut anjakan garis jalan yang sama
const aj = (x, y) => M.daulat && G.LORONG ? G.LORONG.anjak(x, y) : [x, y];
function posisiOrang(o) {
  const i=Math.floor(o.i), a=o.l[i], b=o.l[i+1] ?? a, f=o.i-i;
  const dx=b%N-a%N, dy=(b/N|0)-(a/N|0);
  const [x,y]=aj(a%N+.5+dx*f+Math.abs(dy)*o.s,(a/N|0)+.5+dy*f+Math.abs(dx)*o.s); return {a,dx,dy,x,y};
}
function jumpa(boleh) {
  const senarai = orang.map(o=>({o,...posisiOrang(o)})).filter(p=>boleh(p.x,p.y));
  for (let i=0;i<senarai.length;i++) for(const b of senarai.slice(i+1)){
    const a=senarai[i], dx=kx(a.x,a.y)-kx(b.x,b.y), dy=ky(a.x,a.y)-ky(b.x,b.y);
    if(Math.abs(dx)<10 || Math.abs(dx)>43 || Math.abs(dy)>14 || a.o.nama===b.o.nama) continue;
    a.o.bual=dx<0?1:-1; b.o.bual=-a.o.bual;
    return [a,b];
  }
}
function hidup(dt, sim) { masa += dt; if (!sim) return; const S = M.S; hidupKampung(dt); if (M.daulat) gerakPedati(dt); const lewat = M.daulat && S.hdp ? 1 - Math.max(M.hdp.malam() * .6, hujanK * .7) : 1, had = Math.ceil(Math.min(jimat ? 6 : 22, Math.ceil(M.pop() / 5)) * lewat);
  if (orang.length < had && Math.random() < .12) { const L = S.b.filter(b => M.pintu(b).length), rm = L.filter(b => b.k == 'rumah'), a = rm[Math.random() * rm.length | 0], b = L[Math.random() * L.length | 0]; if (a && b && a != b) { const l = M.laluan(M.pintu(a), M.pintu(b)); const o = l && l.length > 2 && pilihOrang(l); if (o) orang.push({ ...o, ps: M.daulat && !o.wt ? kerjaOrang(a, b) : '', l, i: 0, v: rnd(.29, .37), s: rnd(.2, .3) * (Math.random() < .5 ? 1 : -1), f: Math.random() * 4 }); } }
  for (let k = orang.length - 1; k >= 0; k--) { const o = orang[k]; if (o.bual && M.jalan[o.l[Math.floor(o.i)]]) continue; o.i += o.v * dt; o.f += dt * 11 * o.v / o.saiz; if (o.i >= o.l.length - 1 || !M.jalan[o.l[Math.floor(o.i)]]) orang.splice(k, 1); }
  for (const b of S.b) { if (b.k == 'nelayan' && b.w > 0 && !b.rehat) { let s = sampan.get(b.id); if (!s || s.bx != b.x || s.by != b.y) { s = tapakSampan(b); sampan.set(b.id, s); } if (s.ok && !(M.daulat && S.hdp && M.hdp.kini('ribut') && s.t % 1 < .02)) s.t += dt / 46; } if (b.jln && b.w && (b.k == 'kilangpadi') && !M.daulat && Math.random() < dt * 2.6) asap.push({ X: kx(b.x + 1, b.y + 1) + 40, Y: ky(b.x + 1, b.y + 1) - 79, t: 0, a: rnd(-.3, .3) }); }
  if (M.daulat && S.hdp && !jimat && asap.length < 26 && hujanK < .3) { const m = M.hdp.malam(); if (m > .02 && m < .98) for (const b of S.b) if (b.k == 'rumah' && b.p && Math.random() < dt * .35) asap.push({ X: kx(b.x + 1, b.y + 1) + 6, Y: kyT(b.x + 1, b.y + 1) - 62, t: 0, a: rnd(-.3, .3) }); }
  for (const id of sampan.keys()) if (!M.dgn(id)) sampan.delete(id); for (let i = asap.length - 1; i >= 0; i--) if ((asap[i].t += dt) > 4) asap.splice(i, 1); }
function tapakSampan(b) { const s = { bx: b.x, by: b.y, t: Math.random(), ok: false }; let m = null, bd = 9; for (let y = b.y - 2; y < b.y + 4; y++) for (let x = b.x - 2; x < b.x + 4; x++) if (M.dalam(x, y) && (M.T[M.idx(x, y)] == P.LAUT || M.T[M.idx(x, y)] == P.SUNGAI)) { const d = Math.hypot(x - b.x - .5, y - b.y - .5); if (d < bd) { bd = d; m = [x + .5, y + .5]; } } if (!m) return s; s.ok = true; s.sungai = P.laut(m[0], m[1]) < -.5; if (s.sungai) { const q = m[1] > 30 ? -6 : 6; s.p = [[P.sungaiX(m[1]), m[1]], [P.sungaiX(m[1] + q / 2), m[1] + q / 2], [P.sungaiX(m[1] + q), m[1] + q]]; } else { const r = P.h2(b.x, b.y); s.p = [[m[0], m[1] + .7], [m[0] + 1.5 + r * 2, m[1] + 3.2], [m[0] + 4 + r * 3, m[1] + 4.6 + r * 2]]; } return s; }
function posSampan(s) { const t = s.t % 1, u = t < .36 ? t / .36 : t < .62 ? 1 : 1 - (t - .62) / .38, e = u * u * (3 - 2 * u), q = v => { const [a, b, d] = s.p; return [(1 - v) * (1 - v) * a[0] + 2 * v * (1 - v) * b[0] + v * v * d[0], (1 - v) * (1 - v) * a[1] + 2 * v * (1 - v) * b[1] + v * v * d[1]]; }, a = q(e), b = q(Math.min(1, e + .02)), h = Math.atan2(b[1] - a[1], b[0] - a[0]) + (t > .62 ? Math.PI : 0); return { x: a[0], y: a[1], h: e > .97 ? Math.atan2(s.p[2][1] - s.p[1][1], s.p[2][0] - s.p[1][0]) : h, isi: t > .55, gerak: t < .36 || t > .62 }; }

// Kesan pertempuran: kolam terhad supaya telefon tak terbeban. Semuanya hiasan, tiada kesan pada simulasi
const kesanL = [], HADK = 22; let masaK = 0;
function kesan(n, X, Y, o = {}) { if (!A['ks_' + n]) return; if (kesanL.length >= (jimat ? 10 : HADK)) kesanL.shift(); kesanL.push({ n: 'ks_' + n, X, Y, t: 0, l: .8, s: 1, vx: 0, vy: 0, r: 0, tb: .25, ...o }); }
const anak = (a, b, o) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = .55; kesan('panah', a[0], a[1] - 16, { vx: dx / l, vy: dy / l, l, s: .8, r: Math.atan2(dy, dx) - .5, tb: 0, lg: 26, ...o }); };
function lukisKesan(S) { const dt = Math.max(0, Math.min(.1, masa - masaK)); masaK = masa; const p = q => Math.random() < dt * q, skr = u => [kx(u.x, u.y), ky(u.x, u.y)], T = S.arm && S.arm.temp;
  if (T && T.di == 'muara' && dt) { const X = kapalA.filter(u => u.musuh), K = kapalA.filter(u => u.kita); if (X.length && K.length) for (const u of [...X, ...K]) { const L = u.musuh ? K : X, v = L[Math.floor(Math.random() * L.length)], a = skr(u), b = skr(v), g = (Math.random() - .5) * 60; if (u.jenis == 'penjajap') { if (p(.55)) { kesan('asap_kecil', a[0] + Math.cos(u.h) * 30, a[1] - 14, { s: .6, l: 1.3, vy: -12, tb: .7 }); kesan('percik_besar', b[0] + g, b[1] + 14, { s: .9, l: .9 }); } } else if (p(.6)) anak(a, [b[0] + g, b[1] - 6]); if (p(.5)) kesan('percik', a[0] + g, a[1] + 10, { s: .7, l: .7 }); } }
  if (T && T.di == 'muara') for (const [k, r] of [['x0', T.lh / T.lm], ['l0', T.hp / T.hm]]) { const u = r < .5 && (kapalA.find(q => q.id == k) || (k == 'l0' && kapalA.find(q => q.kita))); if (u && A.ks_api_kecil) cap(c, 'ks_api_kecil', kx(u.x, u.y) - 4, ky(u.x, u.y) - 8 * u.s, (.75 + Math.sin(masa * 11) * .07) * u.s * (1.4 - r)); }
  const D2 = S.drt && S.drt.serang; if (D2 && dt) { for (const u of D2.L) { const a = skr(u); if (u.a == 3 && p(1.6)) kesan('serpihan', kx(u.pg % N + .5, (u.pg / N | 0) + .5) + (Math.random() - .5) * 14, kyT(u.pg % N + .5, (u.pg / N | 0) + .5) - 14, { s: .45, l: .5, vy: -20 }); } for (const [L, O] of [[D2.L, S.drt.pas], [S.drt.pas, D2.L]]) for (const u of L) if (u.a == 1 && (u.j == 'panah' || u.j == 'pemanah' || u.j == 'lela')) { let m = null, j = 99; for (const v of O) { const e = Math.hypot(v.x - u.x, v.y - u.y); if (e < j && !(v.tg > 0)) { j = e; m = v; } } if (!m) continue; if (u.j == 'lela' ? p(.5) : p(1.1)) { const a = skr(u), b = skr(m); if (u.j == 'lela') { kesan('asap_kecil', a[0], a[1] - 8, { s: .55, l: 1.2, vy: -12, tb: .7 }); kesan('serpihan', b[0], b[1] - 8, { s: .4, l: .5 }); } else anak(a, b, { s: .55 }); } } }
  if (D2 && D2.rp > 0) { const b = M.dgn(D2.tuju); if (b && A.ks_api_kecil) { const s = B[b.k].s, x = kx(b.x + s / 2, b.y + s / 2), y = ky(b.x + s / 2, b.y + s / 2), q = Math.min(1, D2.rp / 8); cap(c, D2.rp >= 8 ? 'ks_api_besar' : 'ks_api_kecil', x + 6, y - 6, (.5 + q * .35) * (1 + Math.sin(masa * 12) * .05)); if (dt && p(.8)) kesan('asap_besar', x, y - 30, { s: .6, l: 2.2, vy: -22, vx: 6, tb: .8 }); } }
  for (let i = kesanL.length - 1; i >= 0; i--) { const k = kesanL[i]; k.t += dt; const u = k.t / k.l; if (u >= 1) { kesanL.splice(i, 1); continue; } const s = k.s * (1 - k.tb + k.tb * Math.min(1, u * 2.2)), X = k.X + k.vx * k.t, Y = k.Y + k.vy * k.t - (k.lg ? Math.sin(u * Math.PI) * k.lg : 0); c.globalAlpha = Math.min(1, (1 - u) * 2.4); if (k.r) { c.save(); c.translate(X, Y); c.rotate(k.r); cap(c, k.n, 0, 0, s); c.restore(); } else cap(c, k.n, X, Y, s); } c.globalAlpha = 1; }
// Pasukan: lima orang setiap pasukan, kurang bila tenaga jatuh. Kedudukan dikejar licin antara langkah simulasi
const barisan = new Map(), SUSUN = [[0, 0], [-.34, .2], [.3, -.26], [-.2, -.36], [.36, .28]], PINJAM = { diraja: 'eksekutif', keris: 'operator', lembing: 'petani', panah: 'petani', lela: 'operator', gajah: 'operator', perompak: 'nelayan', pemanah: 'nelayan', hulu: 'eksekutif' };
function lukisPasukan(S, din) { const r = S.drt && S.drt.serang; if (!r || r.f == 'layar' && !S.drt.pas.length) { barisan.clear(); return; } const t = performance.now(), L = [...S.drt.pas.map(u => ['k' + u.id, u, M.drt.PASUKAN[u.j].hp, 1]), ...(r.f == 'layar' ? [] : r.L.map((u, i) => ['m' + Math.round(u.tg > 0 ? i : i) + u.j, u, M.drt.MUSUH[u.j].hp, 0]).filter(e => !(e[1].tg > 0)))], ada = new Set();
  for (const [id, u, hm, kita] of L) { ada.add(id); let o = barisan.get(id); if (!o) { o = { x: u.x, y: u.y, t, h: 0, f: 0 }; barisan.set(id, o); } const dt = Math.min(.1, (t - o.t) / 1000); o.t = t; const e = 1 - Math.exp(-dt * 6), dx = (u.x - o.x) * e, dy = (u.y - o.y) * e, g = Math.hypot(dx, dy); o.x += dx; o.y += dy; if (g > dt * .12) { o.h = Math.atan2(dy, dx); o.f += g * 5; } else if (u.a && dt) o.f += dt * 3; const cx = Math.cos(o.h), cy = Math.sin(o.h), dir = cx + cy >= -.01 ? 0 : 1, bl = cx - cy < 0, gj = u.j == 'gajah', n = gj || u.j == 'lela' && A.ps_lela_0_0 ? 1 : Math.max(1, Math.ceil(u.hp / hm * 5)), uj = u.j == 'diraja' ? 'pengawal' : u.j, lukis = A['ps_' + uj + '_0_0'];
    for (let i = 0; i < n; i++) { const x = o.x + SUSUN[i][0], y = o.y + SUSUN[i][1], X = kx(x, y), Y = ky(x, y); din.push({ n: lukis ? `ps_${uj}_${dir}_${(o.f + i * .5 | 0) % 2}` : `or_${PINJAM[u.j]}_${dir}_${(o.f * 2 + i | 0) % 4}`, X, Y, d: x + y, s: gj && !lukis ? 1.5 : 1, bl, l: X - 12, r: X + 12, t: Y - 26, w: Y + 4, bay: 1 }); } const X = kx(o.x, o.y), Y = ky(o.x, o.y); tenaga.push([X, Y - (gj ? 50 : 32), u.hp / hm, kita]); }
  for (const id of barisan.keys()) if (!ada.has(id)) barisan.delete(id); }
let tenaga = [];

/* ---------- dunia hidup: hujan, banjir, api, malam, budak bermain, nelayan menebar jala ---------- */
let arak = null, siang = false, hujanK = 0, panasK = 0, airK = 0, masaH = 0, cahaya = null, lorek = null, lorekT = null;
const cuaca = () => M.daulat && M.hdp && M.S.hdp ? M.S.hdp.h : null, orangN = (n, pinjam, dir, f) => A[`ps_${n}_0_0`] ? `ps_${n}_${dir}_${(f / 2 | 0) % 2}` : `or_${pinjam}_${dir}_${(f | 0) % 4}`;
function hidupCuaca() { const dt = Math.max(0, Math.min(.1, masa - masaH)); masaH = masa; const h = cuaca(), j = h && h.f == 'jadi' ? h.j : '', a = h && h.f == 'amaran' ? h.j : '', e = (v, k, l) => v + Math.max(-dt / l, Math.min(dt / l, k - v)); hujanK = e(hujanK, j == 'ribut' ? 1 : j == 'hujan' ? .55 : j == 'banjir' ? .45 : a == 'banjir' ? .35 : a == 'ribut' ? .12 : 0, 4); panasK = e(panasK, j == 'kemarau' ? 1 : a == 'kemarau' ? .4 : 0, 5); airK = e(airK, j == 'banjir' ? 1 : 0, 6); if (M.daulat) basahK = hujanK > .3 || airK > .2 ? e(basahK, 1, 14) : e(basahK, 0, panasK > .3 ? 20 : 75); }
// lopak di jalan: bertakung semasa hujan, kering perlahan-lahan selepasnya. Dilukis atas lapisan tanah, jadi jalan tak perlu dibina semula
let basahK = 0; function lukisLopak(x0, x1, y0, y1) { if (basahK < .03 || !G.LORONG) return; const L = G.LORONG.lopak, g = G.LORONG.gLopak(); if (!g) return; c.save(); for (const [x, y, z, k, q] of L) { const X = kx(x, y), Y = kyT(x, y); if (X < x0 - 20 || X > x1 + 20 || Y < y0 - 12 || Y > y1 + 12) continue; const a = Math.max(0, Math.min(1, basahK * 1.5 - q * .5)), t = z * (.7 + .3 * a); if (a <= 0) continue; c.globalAlpha = a; c.drawImage(g, k * 128, 0, 128, 64, X - 20 * t, Y - 10 * t, 40 * t, 20 * t); if (hujanK > .15 && !jimat) for (let n = 0; n < 2; n++) { const u = (masa * 1.5 + q * 7 + n * .5) % 1; c.globalAlpha = a * (1 - u) * .6; c.strokeStyle = '#e6f1ee'; c.lineWidth = .6; c.beginPath(); c.ellipse(X + (q * 13 % 1 - .5 + n * .25) * 9 * t, Y + (q * 29 % 1 - .5) * 3 * t, 1 + u * 4, .5 + u * 2, 0, 0, 6.3); c.stroke(); } } c.restore(); }
// baju ikut keadaan: daun pisang waktu hujan, tabib waktu demam, kuli di laluan pengkalan dan gudang
const WANITA = new Set(['aina', 'senah', 'perempuan']), psOrang = o => !M.daulat ? '' : hujanK > .25 && WANITA.has(o.nama) && A.ps_payung_0_0 ? 'payung' : o.ps && A[`ps_${o.ps}_0_0`] ? o.ps : '';
// kehidupan harian: modul memberi kedudukan dan rupa, di sini cuma baca kamera, cuaca dan kapal
const kapalD = () => { const S = M.S, L = []; if (S.plb) for (const k of S.plb.kp) if (k.jt && k.f == 'labuh') L.push({ id: k.id, jt: k.jt, labuh: 1, arah: k.w == 'punggah' ? 'masuk' : 'keluar' }); const j = S.kapal.f == 'sauh' && M.cari('jeti'); if (j && !(S.plb && M.pel.buka())) { const Q = Object.values(S.dagang.pesan), jual = Q.some(q => q.m == 'jual'), beli = Q.some(q => q.m == 'beli'); L.push({ id: 'satu', jt: j.id, labuh: 1, arah: beli && (!jual || S.kapal.t > 7) ? 'masuk' : jual ? 'keluar' : '' }); } return L; };
const envK = { ada: n => !!A[n] && !(n.startsWith('or_') && A.wt_maksu_0), guna: w => orang.some(o => o.nama == w && !o.gaya && !o.ps || o.ps == w), nampak: (x, y, m) => { const X = kx(x, y), Y = ky(x, y), w = W / 2 / cam.z + m, h = H / 2 / cam.z + m; return X > cam.x - w && X < cam.x + w && Y > cam.y - h && Y < cam.y + h; } };
function hidupKampung(dt) { if (!M.daulat || !KHD || !hidupOn || !A.ps_budak_0_0) return; const S = M.S, h = cuaca(); const X = cam.x / 32, Y = cam.y / 16; envK.blok = blok; envK.ampaian = ampaian; envK.jimat = jimat; envK.pusat = [(X + Y) / 2, (Y - X) / 2]; envK.malam = S.hdp && M.hdp ? M.hdp.malam() : 0; envK.hujan = Math.max(hujanK, h && h.f == 'jadi' && ['hujan', 'ribut', 'banjir'].includes(h.j) ? .5 : 0); envK.banjir = Math.max(airK, h && h.f == 'jadi' && h.j == 'banjir' ? .5 : 0); envK.bahaya = !!(S.drt && S.drt.serang); envK.kapal = kapalD(); KHD.langkah(dt, envK); while (KHD.asapR.length) { const q = KHD.asapR.pop(), [x, y] = aj(q[0], q[1]), o = q[2]; if (!jimat && asap.length < 30) asap.push({ X: kx(x, y) + o, Y: kyT(x, y) - 11, t: 0, a: rnd(-.3, .3) }); } }
function lukisKampung(din) { if (!M.daulat || !KHD || !hidupOn) return; for (const [n, x, y, ox, oy, tg = 0, sk = 1] of KHD.barang()) { if (!A[n]) continue; const [xa, ya] = aj(x, y), X = kx(xa, ya) + ox, Y = kyT(xa, ya) + oy; din.push({ n, X, Y: Y - tg, d: x + y + oy / 16, s: sk, l: X - 20, r: X + 20, t: Y - 24, w: Y + 6 }); } for (const a of KHD.aktor) { if (a.al <= 0) continue; const [xa, ya] = a.dek ? [a.x, a.y] : aj(a.x, a.y), X = kx(xa, ya) + (a.gx || 0), i = M.idx(a.x | 0, a.y | 0), jb = a.dek ? a.tl : M.T[i] == P.SUNGAI ? 5 : 0, Y = (a.dek ? ky : kyT)(xa, ya) - jb, b = a.dek && M.dgn(a.dek); din.push({ n: KHD.rupa(a), X, Y: Y - a.tg + (a.angguk > 0 ? Math.sin(a.angguk * 9) * .7 : 0), d: b && a.y > b.y - .1 ? b.x + b.y + 3.01 + (a.x + a.y) * .0001 : a.x + a.y + a.dd, s: KHD.WATAK[a.w].saiz || 1, bl: KHD.orangR(a) || KHD.WATAK[a.w].set == 'hw' ? a.hx - a.hy < 0 : false, l: X - 16, r: X + 16, t: Y - 30, w: Y + 6, bay: !KHD.orangR(a) && KHD.WATAK[a.w].set == 'hw' ? 0 : 1, al: Math.max(0, Math.min(1, a.al)), yb: a.tg }); } }
function kerjaOrang(a, b) { const h = cuaca(), K = S0 => ['jeti', 'gudang', 'pasar', 'syahbandar'].includes(S0.k), r = Math.random(); return h && h.j == 'demam' && r < .3 && !orang.some(o => o.ps == 'tabib') ? 'tabib' : K(a) && K(b) && r < .6 ? 'kuli' : ['madrasah', 'surau', 'masjid'].includes(b.k) && r < .7 ? 'pelajar' : ['kgjawa', 'kgcina', 'kggujarat', 'tumpangan'].includes(b.k) && r < .7 ? 'saudagar' : ''; }
function lukisBanjir() { if (airK <= 0) return; const L = M.hdp.petakBanjir(); if (lorekT != L) { lorekT = L; lorek = new Path2D(); const ki = [], ka = []; for (let y = 0; y <= N; y++) { const j = Math.min(N - 1, y); let u = -1, v = -1; for (let x = 0; x < N; x++) if (M.T[j * N + x] == P.SUNGAI) { if (u < 0) u = x; v = x + 1; } if (u < 0) { if (ki.length) break; continue; } const t = M.hdp.C.tepi + .1; ki.push([u - t + (P.h2(y, 3) - .5) * .7, y + (P.h2(y, 8) - .5) * .5]); ka.push([v + t + (P.h2(y, 5) - .5) * .7, y + (P.h2(y, 6) - .5) * .5]); } const G0 = [...ki, ...ka.reverse()].map(([x, y]) => [kx(x, y), ky(x, y)]), n = G0.length, tg = i => [(G0[i % n][0] + G0[(i + 1) % n][0]) / 2, (G0[i % n][1] + G0[(i + 1) % n][1]) / 2]; if (n) { lorek.moveTo(...tg(0)); for (let i = 1; i <= n; i++) lorek.quadraticCurveTo(...G0[i % n], ...tg(i)); } } c.fillStyle = `rgba(104,124,92,${(.66 * airK).toFixed(3)})`; c.fill(lorek); c.strokeStyle = `rgba(232,236,214,${(.4 * airK).toFixed(3)})`; c.lineWidth = 2; c.stroke(lorek);
  c.strokeStyle = `rgba(226,240,226,${(.34 * airK).toFixed(3)})`; c.lineWidth = 1.2; c.beginPath(); let k = 0; for (const i of L) if (k++ % 3 == 0) { const x = i % N + .5, y = (i / N | 0) + .5, s = Math.sin(masa * 1.1 + i) * 5, X = kx(x, y) + s, Y = ky(x, y); c.moveTo(X - 9, Y); c.quadraticCurveTo(X, Y - 2.5, X + 9, Y); } c.stroke(); }
function orangHidup(S, din, gelap) { const tolak = (n, x, y, bl, s, t = 0) => din.push({ n, X: kx(x, y), Y: ky(x, y) - t, d: x + y, s, bl, l: kx(x, y) - 10, r: kx(x, y) + 10, t: ky(x, y) - 26, w: ky(x, y) + 4, bay: 1 });
  if (hujanK < .1 && airK <= 0 && gelap < .3) for (let k = 0; k < Math.min(main.length, jimat ? 2 : 6); k++) { const m = main[k], n = m.r % 2 < 1 ? 2 : 3; for (let i = 0; i < n; i++) { const a = masa * 1.25 * (m.r % 1 < .5 ? 1 : -1) + m.r + i * (n == 2 ? 1.1 : .95) + Math.sin(masa * .6 + m.r) * .5, v = m.r % 1 < .5 ? 1 : -1, x = m.x + Math.cos(a) * .36, y = m.y + Math.sin(a) * .36, dx = -Math.sin(a) * v, dy = Math.cos(a) * v, bdk = i % 2 ? 'dara' : 'budak'; tolak(orangN(bdk, i % 2 ? 'aina' : 'abu', dx + dy > 0 ? 0 : 1, masa * 9 + i), x, y, dx - dy < 0, A['ps_' + bdk + '_0_0'] ? 1 : .7, Math.abs(Math.sin(masa * 6 + i * 2)) * 1.6); } }
  // kerbau di sawah dan gajah balak: ulang-alik perlahan, berhenti waktu malam atau ribut
  const ulang = (n, x0, x1, y, r, d, v) => { const L = x1 - x0, diam = gelap > .6 || hujanK > .8, u = ((diam ? r : masa * v / L + r) % 2 + 2) % 2, t = u < 1 ? u : 2 - u, e = Math.max(0, Math.min(1, (t - .08) / .84)), x = x0 + L * e, pergi = u < 1, jalan = !diam && t > .08 && t < .92; din.push({ n: `ps_${n}_${pergi ? 0 : 1}_${jalan ? (masa * 2.4 + r | 0) % 2 : 0}`, X: kx(x, y), Y: ky(x, y), d: d || x + y, s: 1, bl: !pergi, l: kx(x, y) - 24, r: kx(x, y) + 24, t: ky(x, y) - 42, w: ky(x, y) + 5, bay: 1, bsr: 1 }); };
  if (A.ps_kerbau_0_0) for (const b of S.b) if (b.k == 'sawah' && b.w > 0 && !b.rehat) ulang('kerbau', b.x + .5, b.x + 2.5, b.y + 1.5, b.id % 5 * .37, b.x + b.y + 3.02, .22);
  for (const g of gajah) { const b = M.dgn(g.id); if (b && b.w > 0 && !b.rehat) ulang('gajahkayu', g.x + .3, g.x + 1.7, g.y, g.r * .3, g.d || 0, .2); }
  if (S.rky && S.rky.rt > 0) { if (!arak) { const a = M.cari('pasar'), L = S.b.filter(b => b != a && !['istana', 'balai'].includes(b.k) && M.pintu(b).length); let m = null; if (a) for (const b of L.slice(0, 24)) { const l = M.laluan(M.pintu(a), M.pintu(b)); if (l && (!m || l.length > m.length)) m = l; } arak = m || []; } if (arak.length > 4) { const K = [['gendang', 'lelaki'], ['bunga', 'aina'], ['tari', 'perempuan'], ['gendang', 'petani'], ['bunga', 'senah'], ['tari', 'aina'], ['pengawal', 'lelaki'], ['pengawal', 'petani'], ['bunga', 'perempuan'], ['tari', 'senah']], n = jimat ? 6 : 10, P2 = (arak.length - 1) * 2, maju = (60 - S.rky.rt) * .55; for (let i = 0; i < n; i++) { let u = maju - i * .62; if (u < 0) continue; u %= P2; const balik = u > arak.length - 1, q = balik ? P2 - u : u, k = Math.min(arak.length - 2, q | 0), f = q - k, a = arak[k], b = arak[k + 1]; let dx = b % N - a % N, dy = (b / N | 0) - (a / N | 0); const x = a % N + .5 + dx * f, y = (a / N | 0) + .5 + dy * f; if (balik) { dx = -dx; dy = -dy; } const [j, pj] = K[i % 10]; tolak(orangN(j, pj, dx + dy > 0 ? 0 : 1, masa * 7 + i), x, y, dx - dy < 0, 1, j == 'tari' || !A.ps_tari_0_0 ? Math.abs(Math.sin(masa * 5 + i)) * 1.8 : 0); } } }
  // pengawal istana: dua berdiri di kaki tangga, dua lagi berjalan datang dan pergi waktu pertukaran giliran (subuh dan senja)
  if (A.ps_pengawal_0_0 && S.ist) { const K = M.kakiBukit(); if (K.length) { const i = K[0], kx0 = i % N + .5, ky0 = (i / N | 0) + .5, tukar = gelap > .02 && gelap < .98; for (const e of [-1, 1]) tolak('ps_pengawal_0_0', kx0 + e * .62, ky0 - .1, e > 0, 1); if (tukar) { let L = [i], q = i; for (let k = 0; k < 7; k++) { const nx = [q + N, q + 1, q - 1, q - N].find(z => M.jalan[z] && !L.includes(z)); if (nx == null) break; L.push(nx); q = nx; } if (L.length > 2) { const u = gelap < .5 ? gelap * 2 : 2 - gelap * 2, p = Math.min(L.length - 1.001, (1 - u) * (L.length - 1)), k = p | 0, f = p - k, a = L[k], b = L[k + 1]; let dx = a % N - b % N, dy = (a / N | 0) - (b / N | 0); const x = a % N + .5 - dx * f, y = (a / N | 0) + .5 - dy * f; for (let j = 0; j < 2; j++) tolak(`ps_pengawal_${dx + dy > 0 ? 0 : 1}_${(masa * 4 + j | 0) % 2}`, x - dx * j * .5 + dy * .18, y - dy * j * .5 + dx * .18, dx - dy < 0, 1); } } } }
  const h = cuaca(); if (h && h.j == 'api' && h.sd) for (const id of h.L) { const b = M.dgn(id); if (!b) continue; const s = B[b.k].s, px = b.x + s / 2, py = b.y + s + .25, q = S.b.filter(e => e.k == 'perigi').sort((u, v) => Math.hypot(u.x - px, u.y - py) - Math.hypot(v.x - px, v.y - py))[0]; let dx = q ? q.x + .5 - px : 2.4, dy = q ? q.y + 1 - py : .6; const l = Math.hypot(dx, dy) || 1, p = Math.min(3.2, l); dx /= l; dy /= l; for (let i = 0; i < 5; i++) { const u = (masa * .32 + i / 5) % 1, pergi = u < .5, r = (pergi ? u * 2 : 2 - u * 2) * p, e = pergi ? .14 : -.14, ax = pergi ? dx : -dx, ay = pergi ? dy : -dy; tolak(orangN('baldi', i % 2 ? 'lelaki' : 'petani', ax + ay > 0 ? 0 : 1, masa * 9 + i), px + dx * r - dy * e, py + dy * r + dx * e, ax - ay < 0, 1); } } }
function jala(q, p) { const t = p.t % 1; if (t < .37 || t > .61) return; const v = ((t - .37) / .24 * 3) % 1, a = q.h + (p.bx % 2 ? 1.3 : -1.3), lp = Math.min(1, v / .3), X = kx(q.x + Math.cos(a) * .95 * lp, q.y + Math.sin(a) * .95 * lp), Y = ky(q.x + Math.cos(a) * .95 * lp, q.y + Math.sin(a) * .95 * lp) - Math.sin(Math.min(1, v / .32) * Math.PI) * 20 - (v < .3 ? 8 * (1 - lp) : 0), r = 3 + 15 * Math.min(1, v / .34) * (v > .7 ? 1 - (v - .7) / .3 * .8 : 1); c.globalAlpha = v > .85 ? (1 - v) / .15 : 1; c.strokeStyle = 'rgba(246,236,204,.85)'; c.lineWidth = .9; c.beginPath(); c.ellipse(X, Y, r, r * .5, 0, 0, 7); c.moveTo(X + r * .55, Y); c.ellipse(X, Y, r * .55, r * .27, 0, 0, 7); for (let i = 0; i < 6; i++) { const k = i * Math.PI / 6; c.moveTo(X - Math.cos(k) * r, Y - Math.sin(k) * r * .5); c.lineTo(X + Math.cos(k) * r, Y + Math.sin(k) * r * .5); } c.stroke(); c.globalAlpha = 1; }
function lukisApi(S) { const dt = Math.max(0, Math.min(.1, masa - masaPi)); masaPi = masa; if (!S.hdp) return; const h = cuaca(); for (const r of S.hdp.rosak) { const b = M.dgn(r.id); if (!b || !A.d_rosak) continue; const s = B[b.k].s; cap(c, 'd_rosak', kx(b.x + s - .2, b.y + s - .2), kyT(b.x + s - .2, b.y + s - .2), .95); } if (!h || h.j != 'api') return; h.L.forEach((id, i) => { const b = M.dgn(id); if (!b || !A.ks_api_besar) return; const s = B[b.k].s, X = kx(b.x + s / 2, b.y + s / 2), Y = kyT(b.x + s / 2, b.y + s / 2), u = h.sd ? Math.max(.3, Math.min(1, h.t / 12)) : 1, f = 1 + Math.sin(masa * 12 + i) * .06; cap(c, 'ks_api_besar', X - 8, Y - 16, .85 * u * f); cap(c, 'ks_api_kecil', X + 20, Y - 4, .9 * u / f); cap(c, 'ks_api_kecil', X - 28, Y + 2, .7 * u * f); if (Math.random() < dt * 1.3) kesan('asap_besar', X + rnd(-8, 8), Y - 38, { s: .75, l: 2.6, vy: -24, vx: 7, tb: .8 }); }); } let masaPi = 0;
function sinar() { cahaya = document.createElement('canvas'); cahaya.width = cahaya.height = 96; const g = cahaya.getContext('2d'), q = g.createRadialGradient(48, 48, 0, 48, 48, 48); q.addColorStop(0, 'rgba(255,196,104,.95)'); q.addColorStop(.25, 'rgba(255,160,64,.5)'); q.addColorStop(1, 'rgba(255,130,40,0)'); g.fillStyle = q; g.fillRect(0, 0, 96, 96); }
function suasanaL(S, gelap, x0, x1, y0, y1) { const w = x1 - x0, t = y1 - y0; if (panasK > 0) { c.fillStyle = `rgba(236,170,70,${(.13 * panasK).toFixed(3)})`; c.fillRect(x0, y0, w, t); } const mendung = hujanK * .8, k = Math.max(gelap, 0);
  if (k > 0 || mendung > 0) { const m = (a, b) => Math.round(255 - (255 - a) * k * .92 - (255 - b) * mendung * (1 - k * .6)); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgb(${m(92, 176)},${m(108, 192)},${m(166, 206)})`; c.fillRect(x0, y0, w, t); c.globalCompositeOperation = 'source-over'; }
  const h = cuaca(), bakar = h && h.j == 'api' ? h.L.map(M.dgn).filter(Boolean) : []; if (k > .04 || bakar.length) { if (!cahaya) sinar(); c.globalCompositeOperation = 'lighter'; let n = 0; const had = jimat ? 26 : 70, lampu = (X, Y, r, a) => { if (n >= had || X < x0 - r || X > x1 + r || Y < y0 - r || Y > y1 + r) return; n++; c.globalAlpha = a; c.drawImage(cahaya, X - r, Y - r, r * 2, r * 2); }; for (const b of bakar) { const s = B[b.k].s / 2; lampu(kx(b.x + s, b.y + s), kyT(b.x + s, b.y + s) - 18, 92, .55 + Math.sin(masa * 9) * .08); }
    if (k > .04) { for (const [x, y] of pelita) lampu(kx(x, y) + 4, ky(x, y) - 31, 40, k * (.72 + Math.sin(masa * 7 + x * 3) * .07)); for (const b of S.b) { if (b.k == 'rumah' ? b.p < 1 : !['pasar', 'warung', 'surau', 'balai', 'istana', 'syahbandar', 'tumpangan', 'api', 'kawal', 'berek', 'masjid', 'madrasah', 'pengadilan', 'kgjawa', 'kggujarat', 'kgcina', 'kububatu', 'besi', 'pustaka', 'penjara', 'loji'].includes(b.k)) continue; const s = B[b.k].s / 2; lampu(kx(b.x + s, b.y + s), kyT(b.x + s, b.y + s) - (b.k == 'api' ? 84 : b.k == 'kawal' ? 60 : 14), b.k == 'api' ? 70 : 28 + s * 16, k * (b.k == 'rumah' ? .42 : .55)); } for (const p of layarSemua()) lampu(kx(p.x, p.y), ky(p.x, p.y) - 22, 34, k * .5); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; } }
function lukisHujan() { if (hujanK < .03) return; const n = Math.round((jimat ? 46 : 130) * hujanK), ang = .16 + hujanK * .34, s = dpr; c.save(); c.setTransform(s, 0, 0, s, 0, 0); c.strokeStyle = `rgba(214,230,240,${(.2 + hujanK * .22).toFixed(3)})`; c.lineWidth = 1.1; c.beginPath(); for (let i = 0; i < n; i++) { const r = P.h2(i, 17), v = 640 + r * 420, l = 11 + r * 13 * (1 + hujanK), T = H + 60, y = (P.h2(i, 5) * T + masa * v) % T - 30, x = ((P.h2(i, 31) * (W + 200) - masa * v * ang) % (W + 200) + W + 200) % (W + 200) - 100; c.moveTo(x, y); c.lineTo(x - l * ang, y + l); } c.stroke(); c.restore(); }

/* ---------- lukis satu bingkai ---------- */
const berlian = (x, y, s = 1) => { c.beginPath(); c.moveTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + s, y), ky(x + s, y)); c.lineTo(kx(x + s, y + s), ky(x + s, y + s)); c.lineTo(kx(x, y + s), ky(x, y + s)); c.closePath(); };
// sampan: tertambat di pengkalan dan bangsal nelayan, dan ulang-alik di setiap ruas sungai antara jambatan. Hiasan: bukan kapal dagang, tak dikira simulasi
let tbt = null, tbV = -1;
function susunAir(S) { tbV = vS; tbt = { L: [], T: [] }; const petak = (x, y) => (y | 0) * N + (x | 0), air = (x, y) => { const i = petak(x, y); return x > 0 && y > 0 && x < N && y < N && !M.jalan[i] && !M.isi[i] && !M.parit[i] && !(M.pagar[i]) && (M.T[i] == P.LAUT || M.T[i] == P.SUNGAI); }, lega = (x, y) => [[-.5, 0], [.5, 0], [0, .4]].every(([a, b]) => air(x + a, y + b));
  const j = M.cari('jeti'); if (j) for (const [dx, dy, h, isi] of [[3.75, .9, 0, 0], [3.9, 1.95, .2, 1]]) if (lega(j.x + dx, j.y + dy)) tbt.L.push({ x: j.x + dx, y: j.y + dy, h, isi, r: dx * 3, gerak: 0 });
  for (const b of S.b) if (b.k == 'nelayan' && tbt.L.length < 6) { let t = null, bd = 9; for (let y = b.y - 3; y < b.y + 5; y += .5) for (let x = b.x - 3; x < b.x + 5; x += .5) { const d = Math.hypot(x - b.x - 1, y - b.y - 1); if (d < bd && lega(x, y) && tbt.L.every(q => Math.hypot(q.x - x, q.y - y) > 1.6)) { bd = d; t = [x, y]; } } if (t) tbt.L.push({ x: t[0], y: t[1], h: P.h2(b.id, 5) < .5 ? 0 : Math.PI / 2, isi: P.h2(b.id, 9) < .5 ? 1 : 0, r: b.id, gerak: 0 }); }
  let T = []; const tutup = () => { if (T.length > 5) tbt.T.push(T); T = []; }; let px = 0; for (let y = 3; y < 47; y++) { let a = 0, n = 0; for (let x = 1; x < N; x++) if (M.T[y * N + x] == P.SUNGAI) { a += x + .5; n++; } const x = n ? a / n : px; if (!x) continue; px = x; if (!lega(x, y + .5)) { tutup(); continue; } T.push([x, y + .5]); } tutup();
  tbt.T = tbt.T.map(T => T.map((q, i) => { let a = 0, n = 0; for (let k = -2; k <= 2; k++) if (T[i + k]) { a += T[i + k][0]; n++; } return lega(a / n, q[1]) ? [a / n, q[1]] : q; })).sort((a, b) => b[b.length - 1][1] - a[a.length - 1][1]); }
function tambatan(S) { if (tbV != vS) susunAir(S); const o = tbt.L.slice(); if (hujanK >= .6 || airK > .3) return o; const m = S.hdp ? M.hdp.malam() : 0, had = jimat ? 1 : m > .6 ? 1 : 4; tbt.T.slice(0, 3).forEach((T, k) => { const n = T.length - 1; for (let b = 0; b < (k == 0 && n > 8 ? 2 : 1); b++) { if (o.length - tbt.L.length >= had) return; const pj = 2 * n + 4, w = (masa / (7 + k * 1.4) + b * (n + 2) + k * 3.7) % pj, diam = w >= n && w < n + 2 || w >= 2 * n + 2, bl = w >= n + 1 && w < 2 * n + 3, u = w < n ? w : w < n + 2 ? n : w < 2 * n + 2 ? 2 * n + 2 - w : 0, i = Math.min(n - 1, u | 0), f = u - i, A0 = T[i], B0 = T[i + 1], lj = bl ? -.42 : .42; /* lorong kiri dan kanan supaya dua sampan berselisih */ o.push({ x: A0[0] + (B0[0] - A0[0]) * f + lj, y: A0[1] + (B0[1] - A0[1]) * f, h: Math.atan2(B0[1] - A0[1], B0[0] - A0[0]) + (bl ? Math.PI : 0), isi: (b + k + (bl ? 1 : 0)) % 2, r: 2 + k + b * 2, gerak: !diam }); } }); return o; }
let awan = null; function buatAwan() { awan = document.createElement('canvas'); awan.width = 256; awan.height = 128; const g = awan.getContext('2d'); for (const [x, y, r] of [[90, 64, 60], [150, 58, 56], [190, 74, 40], [55, 74, 38], [125, 82, 42]]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(16,32,36,.5)'); q.addColorStop(1, 'rgba(16,32,36,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 128); } }
let kapalA = [], sAkhir = null, luarM = null;
function lukis(ui) {
  const S = M.S, z = cam.z; if (sAkhir != S) { sAkhir = S; orang.length = asap.length = teks.length = 0; sampan.clear(); ui.kotor = true; if (luarM != M.daulat) { luarM = M.daulat; siapLuar(); } }
  if (vjS != M.vj || ui.kotor) { susun(); ui.kotor = false; }
  if (!gc || (!ui.cubit && Math.abs(gc.z / z - 1) > .001) || gc.z / z > 1.5 || gc.z / z < .72 || Math.abs(gc.x - cam.x) * z > gc.w / 2 * z / gc.z - W / 2 || Math.abs(gc.y - cam.y) * z > gc.h / 2 * z / gc.z - H / 2) lukisTanah();
  const s = z * dpr; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'medium'; const q = z / gc.z; const lw = lapis.width * q, lh = lapis.height * q; c.drawImage(lapis, (gc.x - cam.x) * s + cv.width / 2 - lw / 2, (gc.y - cam.y) * s + cv.height / 2 - lh / 2, lw, lh);
  c.setTransform(s, 0, 0, s, cv.width / 2 - cam.x * s, cv.height / 2 - cam.y * s); const x0 = cam.x - W / 2 / z, x1 = cam.x + W / 2 / z, y0 = cam.y - H / 2 / z, y1 = cam.y + H / 2 / z;
  // laut: buih pantai dan kilau
  c.lineCap = c.lineJoin = 'round'; for (let k = 0; k < 2; k++) { const f = (masa * .16 + k * .5) % 1, o = .75 * (1 - f) - .02; c.strokeStyle = `rgba(255,255,248,${(.55 * Math.sin(f * Math.PI)).toFixed(3)})`; c.lineWidth = 2.6 - f; c.beginPath(); pesisir.forEach(([x, y], i) => { const w = o + .12 * Math.sin(x * 1.7 + masa * .8 + k * 2), X = kx(x, y + w), Y = ky(x, y + w); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); c.beginPath(); pulau.forEach(([x, y, a, b], i) => { const X = kx(x + a * o, y + b * o), Y = ky(x + a * o, y + b * o); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); }
  if (!jimat) { c.lineWidth = 1.1; for (const [X, Y, f, l] of kilau) if (X > x0 && X < x1 && Y > y0 && Y < y1) { const a = Math.sin(masa * .9 + f); if (a > .35) { c.strokeStyle = `rgba(235,255,252,${((a - .35) * .7).toFixed(2)})`; c.beginPath(); c.moveTo(X - l, Y); c.quadraticCurveTo(X, Y - 2, X + l, Y); c.stroke(); } } }
  const gelap = M.daulat && M.hdp && S.hdp && !siang ? M.hdp.malam() : 0; if (M.daulat && M.hdp) { hidupCuaca(); if (M.daulat) lukisLopak(x0, x1, y0, y1); lukisBanjir(); }
  if (ui.sebelum) ui.sebelum(c);
  // benda bergerak
  if (M.daulat && S.bukit && !M.cari('balai')) { c.save(); c.translate(0, -BK.h); c.strokeStyle = 'rgba(255,214,110,.9)'; c.lineWidth = 2; c.setLineDash([7, 6]); berlian(BK.x - 2.5, BK.y - 2.5, 5); c.stroke(); c.restore(); }
  const din = []; const buih = (X, Y, h, l) => { const dx = Math.cos(h) - Math.sin(h), dy = (Math.cos(h) + Math.sin(h)) / 2; c.strokeStyle = 'rgba(240,255,252,.4)'; c.lineWidth = 1.6; for (const e of [-1, 1]) { c.beginPath(); c.moveTo(X + dx * l * .4, Y + dy * l * .4); c.quadraticCurveTo(X - dx * l * .4 - dy * e * l * .3, Y - dy * l * .4 + dx * e * l * .12, X - dx * l * 1.2 - dy * e * l * .7, Y - dy * l * 1.2 + dx * e * l * .3); c.stroke(); } };
  if (M.daulat) pilihDolah(S);
  for (const k of M.daulat ? pdR : S.k) {
    const { x, y, tinggi, arah } = posKereta(k), X = kx(x, y), Y = ky(x, y) - tinggi;
    if (M.daulat && A.pr_pedati_kosong_0_0 && !(arah & 1)) { lukisPedati(din, k, x, y, X, Y, arah); continue; }
    const mt = M.daulat && k.n && { timah: ['ikon_timah', .085], lada: ['pr_guni', 1.15], kain: ['pr_kaingulung', 1.15] }[k.g], ms = mt && A[mt[0]] ? mt : null, hd = arah * Math.PI / 4; din.push({ n: 'kereta_' + (k.n && !ms ? { timah: 'batu', lada: 'padi', kain: 'papan' }[k.g] || k.g : 'kosong') + '_' + arah, ms, mx: -(Math.cos(hd) - Math.sin(hd)) * 9.5, my: -(Math.cos(hd) + Math.sin(hd)) * 4.2 - 4.2, X, Y, d: x + y, s: 1,
      l: X - 40, r: X + 40, t: Y - 40, w: Y + 30, putus: k.f == 'putus' });
  }
  for (const o of orang) { const {a,x,y,dx,dy} = posisiOrang(o); const ps = psOrang(o); din.push({ n: o.wt ? `wt_${o.nama}_${(dx + dy > 0 ? 0 : 3) + (o.bual ? 0 : [0, 1, 0, 2][(o.f | 0) % 4])}` : ps ? `ps_${ps}_${dx + dy > 0 ? 0 : 1}_${(o.f / 2 | 0) % 2}` : `or_${o.nama}_${dx + dy > 0 ? 0 : 1}_${(o.f | 0) % 4}${o.gaya ? "_"+o.gaya : ""}`, X: kx(x, y), Y: ky(x, y) - (M.T[a] == P.SUNGAI ? 5 : 0), d: x + y, s: ps ? 1 : o.saiz, bl: o.bual ? o.bual < 0 : dx - dy < 0, l: kx(x, y) - 10, r: kx(x, y) + 10, t: ky(x, y) - 24, w: ky(x, y) + 4, bay: 1 }); }
  for (const p of sampan.values()) if (p.ok) { const q = posSampan(p), X = kx(q.x, q.y), Y = ky(q.x, q.y) + Math.sin(masa * 1.6 + p.bx) * .8; if (q.gerak) buih(X, Y, q.h, 13); else if (M.daulat) jala(q, p); din.push({ n: `sampan_${q.isi ? 1 : 0}_${arah8(q.h)}`, X, Y, d: q.x + q.y, s: 1, l: X - 30, r: X + 30, t: Y - 30, w: Y + 20 }); }
  if (M.daulat) for (const q of tambatan(S)) { const X = kx(q.x, q.y), Y = ky(q.x, q.y) + Math.sin(masa * 1.3 + q.r) * .8; if (q.gerak) buih(X, Y, q.h, 12); din.push({ n: `sampan_${q.isi}_${arah8(q.h)}`, X, Y, d: q.x + q.y, s: .92, l: X - 30, r: X + 30, t: Y - 30, w: Y + 20 }); }
  if (M.daulat) { orangHidup(S, din, gelap); lukisKampung(din); }
  const kp = posKapal(); if (kp) { const X = kx(kp.x, kp.y), Y = ky(kp.x, kp.y) + Math.sin(masa * 1.1) * 1.2; if (kp.gerak) buih(X, Y, kp.h, 44); M.daulat ? bayangK(X, Y, kp.h, 2.9, .84) : bayangL(X, Y, 1, kp.gerak); const o = M.daulat ? pusing('satu', kp.h, kp.gerak) : null; din.push({ n: o ? namaL('lancang', o.a, o.l) : 'kapal_' + arah8(kp.h), n0: o && o.u < 1 ? namaL('lancang', ...o.lama) : '', u: o ? o.u : 1, X, Y, d: kp.x + kp.y, s: 1, l: X - 90, r: X + 90, t: Y - 110, w: Y + 40 }); }
  const lay = (p, s, hal, id, jenis = 'lancang') => { const X = kx(p.x, p.y), Y = ky(p.x, p.y) + Math.sin(masa * 1.1 + p.x) * 1.2; if (X < x0 - 100 || X > x1 + 100 || Y < y0 - 60 || Y > y1 + 130) return; if (p.gerak) buih(X, Y, p.h, 44 * s); jenis == 'jong' || jenis == 'nau' || jenis == 'galeon' || jenis == 'ghali' ? bayangK(X, Y, p.h, 3.8 * (s || 1), 1.24 * (s || 1)) : M.daulat ? bayangK(X, Y, p.h, 2.9 * s, .84 * s) : bayangL(X, Y, s, p.gerak); const o = pusing(id, p.h, p.gerak); din.push({ n: namaL(jenis, o.a, o.l), n0: o.u < 1 ? namaL(jenis, ...o.lama) : '', u: o.u, X, Y, d: p.x + p.y, s, l: X - 90, r: X + 90, t: Y - 120, w: Y + 40, tg: hal }); };
  if (M.daulat && S.plb) { for (const p of layarSemua()) lay(p, A.d_jong_0 && M.pel.PORT[p.k.p].besar ? 1 : M.pel.PORT[p.k.p].besar ? 1.12 : .9, p.k.f == 'tunggu' && p.k.tg > 60 || M.arm && M.arm.tahan(p.k), p.k.id, M.pel.PORT[p.k.p].besar && A.d_jong_0 ? 'jong' : 'lancang'); if (S.drt) { tenaga = []; lukisPasukan(S, din); const r = S.drt.serang; if (r && r.a && r.f != 'undur') { const u = r.f == 'layar' ? Math.min(1, 1 - r.t / 30) : 1, e = 1 - (1 - u) * (1 - u), sx = r.src % N + .5, sy = (r.src / N | 0) + .5, j = 1.7 + (1 - e) * 15; for (let i = 0; i < Math.min(3, Math.ceil(r.n / 2)); i++) lay({ x: sx + r.a[0] * j + r.a[1] * (i - .5) * 1.9, y: sy + r.a[1] * j + r.a[0] * (i - .5) * 1.9, h: Math.atan2(-r.a[1], -r.a[0]), gerak: u < 1 }, .9, 0, 'dr' + i, ['belanda', 'inggeris', 'sepanyol'].includes(r.g) && A.d_galeon_0 ? 'galeon' : ['feringgi', 'belanda', 'inggeris', 'sepanyol'].includes(r.g) && A.d_nau_0 ? 'nau' : 'lanun'); } for (const i of S.drt.ptk) if (!M.pagar[i] && !M.isi[i] && A.d_puing) { const x = i % N + .5, y = (i / N | 0) + .5, X = kx(x, y), Y = kyT(x, y); din.push({ n: 'd_puing', X, Y, d: x + y - .4, s: 1, l: X - 40, r: X + 40, t: Y - 40, w: Y + 20 }); } }
    kapalA = armada(); for (const p of kapalA) lay(p, p.s, 0, 'a' + p.id, p.jenis); }
  din.sort((a, b) => a.d - b.d); let j = 0; const satu = t => { if (t.r < x0 || t.l > x1 || t.w < y0 || t.t > y1) return; if (t.b) { const n = spr(t.b); if (t.b.id == ui.pilih) { const s = B[t.b.k].s; c.fillStyle = 'rgba(255,205,90,.34)'; c.strokeStyle = '#ffd36b'; c.lineWidth = 2; c.save(); c.translate(0, -naikT(t.b.x + s / 2, t.b.y + s / 2)); berlian(t.b.x, t.b.y, s); c.fill(); c.stroke(); c.restore(); } if (t.b.id == ui.sorok) return; capTua(c, n, t.X, t.Y, t.s || 1, t.tua); return; } if (t.al < 1) { if (t.al <= 0) return; c.globalAlpha = t.al; } if (t.bay) { c.fillStyle = 'rgba(30,30,10,.3)'; c.beginPath(); c.ellipse(t.X + 1.5, t.Y + (t.yb || 0) - (t.bsr ? 2 : 0), t.bsr ? 15 : 4.5, t.bsr ? 5 : 2, 0, 0, 7); c.fill(); } if (t.n0) { c.globalAlpha = Math.min(1, 2 - t.u * 2); cap(c, t.n0, t.X, t.Y, t.s); c.globalAlpha = Math.min(1, t.u * 2); cap(c, t.n, t.X, t.Y, t.s); c.globalAlpha = 1; } else if (t.bl) { c.save(); c.translate(t.X, t.Y); c.scale(-1, 1); cap(c, t.n, 0, 0, t.s); c.restore(); } else cap(c, t.n, t.X, t.Y, t.s); if (t.ms) cap(c, t.ms[0], t.X + t.mx - (t.ms[0][0] == 'i' ? 2 : 0), t.Y + t.my - (t.ms[0][0] == 'i' ? 5 : 0), t.ms[1]); if (t.al < 1) c.globalAlpha = 1; };
  for (const t of statik) { while (j < din.length && din[j].d < t.d) satu(din[j++]); satu(t); } while (j < din.length) satu(din[j++]);
  for (const a of asap) { const t = a.t / 4; c.fillStyle = `rgba(236,230,218,${(.4 * (1 - t)).toFixed(3)})`; c.beginPath(); c.arc(a.X + t * 26 + Math.sin(a.t * 2 + a.a * 9) * 2, a.Y - t * 46, 3 + t * 9, 0, 7); c.fill(); }
  if (!jimat) { if (!awan) buatAwan(); for (let k = 0; k < 3; k++) { const X = (masa * 9 + k * 1250) % 3900 - 1950, Y = 300 + k * 520; c.globalAlpha = .34; c.drawImage(awan, X - 320, Y - 160, 640, 320); } c.globalAlpha = 1; camar(); }
  if (M.daulat) for (const p of kapalA) if (p.hp) { const X = kx(p.x, p.y), Y = ky(p.x, p.y) - 92 * p.s, w = 27 * Math.max(.8, 1 / z); c.fillStyle = 'rgba(28,18,12,.85)'; c.fillRect(X - w - 2, Y - 2, w * 2 + 4, 9); c.fillStyle = p.kita ? '#7cc06a' : '#d5482f'; c.fillRect(X - w, Y, w * 2 * p.hp, 5); }
  if (M.daulat && S.drt) for (const [X, Y, h, k] of tenaga) { const w = 13 * Math.max(.9, .8 / z); c.fillStyle = 'rgba(28,18,12,.85)'; c.fillRect(X - w - 1.5, Y - 1.5, w * 2 + 3, 6); c.fillStyle = k ? '#7cc06a' : '#d5482f'; c.fillRect(X - w, Y, w * 2 * h, 3); }
  if (M.daulat) { lukisApi(S); lukisKesan(S); if (M.hdp) { suasanaL(S, gelap, x0 - 2, x1 + 2, y0 - 2, y1 + 2); lukisHujan(); } }
  // tanda atas bangunan
  const tk = Math.max(.75, Math.min(1.5, 1 / z)); if (!ui.letak) for (const t of statik) if (t.b && t.r > x0 && t.l < x1 && t.w > y0 && t.t < y1) { const st = ui.status(t.b); if (st == 'merah' || st == 'emas') { const Y = t.t - 6 + Math.sin(masa * 3 + t.d) * 2; tandaan(t.X, Y, tk, st); } } for (const t of din) if (t.tg && !ui.letak) tandaan(t.X, t.Y - 104, tk, 'merah'); for (const t of din) if (t.putus) tandaan(t.X, t.Y - 36, tk, 'merah');
  if (ui.selepas) ui.selepas(c, { cap, berlian, kx, ky });
  c.textAlign = 'center'; for (let i = teks.length - 1; i >= 0; i--) { const t = teks[i], u = (performance.now() - t.t) / 1700; if (u >= 1) { teks.splice(i, 1); continue; } c.globalAlpha = Math.min(1, (1 - u) * 2); c.font = `700 ${15 * tk}px 'Alegreya Sans', sans-serif`; c.lineWidth = 3.5 * tk; c.strokeStyle = 'rgba(30,22,12,.85)'; const Y = t.Y - 50 - u * 34; c.strokeText(t.s, t.X, Y); c.fillStyle = t.w || '#ffe08a'; c.fillText(t.s, t.X, Y); c.globalAlpha = 1; } }
function tandaan(X, Y, k, j) { c.fillStyle = 'rgba(20,14,6,.35)'; c.beginPath(); c.arc(X + 1, Y + 1.5, 10.5 * k, 0, 7); c.fill(); c.fillStyle = j == 'emas' ? '#c8923a' : '#9c3320'; c.strokeStyle = '#f6e3b8'; c.lineWidth = 1.8 * k; c.beginPath(); c.arc(X, Y, 10 * k, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.lineWidth = 2.6 * k; if (j == 'emas') { c.moveTo(X - 4.4 * k, Y); c.lineTo(X, Y - 4.6 * k); c.lineTo(X + 4.4 * k, Y); c.moveTo(X, Y - 4 * k); c.lineTo(X, Y + 5 * k); } else { c.moveTo(X, Y - 5 * k); c.lineTo(X, Y + 1 * k); c.moveTo(X, Y + 5 * k); c.lineTo(X, Y + 5.1 * k); } c.stroke(); }
function camar() { c.lineWidth = 1.7; for (let k = 0; k < 5; k++) { const a = masa * .11 + k * 1.31, X = -620 + Math.cos(a) * (260 + k * 46), Y = 940 + Math.sin(a) * 120 + k * 12, s = 5.5, f = Math.sin(masa * 7 + k * 2) * (Math.sin(masa * .7 + k) > -.2 ? 3 : .6); c.fillStyle = 'rgba(8,36,46,.16)'; c.beginPath(); c.ellipse(X + 26, Y + 78, 4, 1.6, 0, 0, 7); c.fill(); c.strokeStyle = '#fbf8ee'; c.beginPath(); c.moveTo(X - s, Y - f); c.quadraticCurveTo(X - s * .4, Y - 2 - f * .4, X, Y); c.quadraticCurveTo(X + s * .4, Y - 2 - f * .4, X + s, Y - f); c.stroke(); } }
// bangunan di bawah jari, termasuk badan yang tinggi
function pilihDi(px, py) { const [X, Y] = keDunia(px, py), kp = posKapal(); if (M.daulat) for (const p of kapalA) { const a = X - kx(p.x, p.y), b = Y - ky(p.x, p.y); if (Math.abs(a) < 42 && b < 14 && b > -70) return { armada: 1 }; } for (const p of layarSemua()) { const a = X - kx(p.x, p.y), b = Y - ky(p.x, p.y); if (Math.abs(a) < 46 && b < 14 && b > -80) return { kapal: p.k.id }; } if (kp) { const a = X - kx(kp.x, kp.y), b = Y - ky(kp.x, kp.y); if (Math.abs(a) < 46 && b < 14 && b > -80) return { kapal: 1 }; } if (M.daulat) for (const b of M.S.b) if (b.k == 'balai' || b.k == 'istana') { const s = B[b.k].s, a = A[spr(b)], dx = X - kx(b.x + s / 2, b.y + s / 2), dy = Y - ky(b.x + s / 2, b.y + s / 2) + BK.h; if (Math.abs(dx) < s * 30 && dy > a[6] + 8 && dy < s * 16 - Math.abs(dx) / 2) return { b }; }
  for (let h = 96; h >= 0; h -= 6) { const x = Math.floor((X / 32 + (Y + h) / 16) / 2), y = Math.floor(((Y + h) / 16 - X / 32) / 2); if (!M.dalam(x, y)) continue; const id = M.isi[M.idx(x, y)]; if (!id) continue; const b = M.dgn(id); if (b.k == 'balai' || b.k == 'istana') continue; const s = B[b.k].s, a = A[spr(b)], t = -a[6] - s * 8; if (h <= Math.max(0, t)) return { b }; } return null; }
const posOrangX = id => { const k = (M.daulat ? pdR : M.S.k).find(k => k.id == id); return k ? posKereta(k) : null; };
G.LUKIS = { get pedati() { return pdR; }, get orang() { return orang; }, hidupUji: n => { for (let i = 0; i < n * 10; i++) hidupKampung(.1); }, get basah() { return basahK; }, set basah(v) { basahK = v; }, get sampan() { return M.daulat ? tambatan(M.S) : []; }, kesan: (n, x, y, o) => kesan(n, kx(x, y), kyT(x, y), o), get kesanL() { return kesanL; }, get armada() { return kapalA; }, pusing, namaL, posLayar, layarSemua, jumpa, reka, kyT, naikT, sprD, posPedati: posOrangX, mula, saiz, lukis, hidup, cam, kunciKam, keDunia, keGrid, keSkrin, pilihDi, posKapal, spr, kx, ky, cap, get siang() { return siang; }, set siang(v) { siang = v; }, KHD, set hidupOn(v) { hidupOn = v; if (!v && KHD) KHD.set(); }, get hiasan() { return { ampaian, blok, gajah, orang, arak, pelita, main, hujanK, airK, sampan: [...sampan.values()].filter(s => s.ok).map(s => ({ ...posSampan(s), t: s.t % 1, s })) }; }, set jimat(v) { jimat = v; saiz(); }, get jimat() { return jimat; }, terapung: (x, y, s, w) => teks.push({ X: kx(x, y), Y: kyT(x, y), s, w, t: performance.now() }), adaTeks: () => teks.length > 0, hal, get statik() { return statik; } };
})(self);
