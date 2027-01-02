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
function pasangPotret(g) { const page = G.ATLAS_N + 4; hal[page] = g; for (const n in AD.potret || {}) A[n] = [page, ...AD.potret[n]]; }
const muatG = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(u)); i.src = u; });
async function mula(canvas, maju) { cv = canvas; c = cv.getContext('2d', { alpha: false }); const L = []; for (let i = 0; i < G.ATLAS_N; i++) L.push(muatG(`gambar/atlas_${i}.webp?v=${V}`).then(g => hal[i] = g)); L.push(muatG('gambar/jalan.webp?v=' + V).then(g => gJalan = g)); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) L.push(muatG(`gambar/tanah_${i}_${j}.webp?v=${V}`).then(g => tanah[i + '_' + j] = g)); L.push(muatG('gambar/warga.webp?v=1').then(g => pasangWarga(g))); L.push(muatG('gambar/pokok.webp?v=1').then(pasangRimba)); L.push(muatG("gambar/kediaman.webp?v=1").then(pasangRumah)); L.push(muatG('gambar/daulat.webp?v=8').then(pasangDaulat, () => 0)); L.push(muatG('gambar/bukit.webp?v=1').then(g => gBukit = g, () => 0)); let n = 0; for (const p of L) p.then(() => maju(++n / L.length)); await Promise.all(L); siapOrang(); siapLuar(); saiz(); muatG('gambar/potret.webp?v=3').then(g => { pasangPotret(g); G.LUKIS.potretSiap && G.LUKIS.potretSiap(); }, () => 0); }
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
  ['rumah', 'kediaman_10', 'kediaman_8', 'kediaman_7']];
// bangunan -> sprite DAULAT. Nama kedua dipakai sementara lukisan DLT belum siap
const SPRD = { pasar: 'd_pasar', nelayan: 'd_nelayan', jeti: 'd_pengkalan', gudang: 'd_gudang', balai: 'd_balai', istana: 'd_istana', kilangpadi: 'd_lesung', kilangpapan: 'd_bengkel', warung: 'd_gerai', surau: 'd_surau', syahbandar: 'd_syahbandar', tumpangan: 'd_tumpangan', api: 'd_api', limbungan: 'd_limbungan', lombong: 'd_lombong', kawal: 'd_menara', berek: 'd_berek', gelanggang: 'd_gelanggang', kandang: 'd_kandang', pagar: 'd_pagar_x' };
const GANTI = { syahbandar: 'pondok_1', tumpangan: 'rumah', api: 'menara', limbungan: 'gudang', lombong: 'kuari', kawal: 'menara', berek: 'gudang', gelanggang: 'pasar', kandang: 'gudang', balai: 'pasar', istana: 'rumah', pagar: 'halia' };   // kalau helaian DAULAT gagal dimuat
const sprD = k => M.daulat && SPRD[k] && A[SPRD[k]] ? SPRD[k] : k == 'ketapang' ? 'mangga' : A[k] ? k : GANTI[k] || 'pondok_0';
function reka(b) {
  const pilihan=(M.daulat?rekaDaulat:rekaRumah)[b.lv].filter(n=>A[n]), jumlah=pilihan.length;
  const indeks=Number.isInteger(b.reka) && b.reka>=0 ? b.reka%jumlah : ((b.id||0)*3+b.lv)%jumlah;
  return {indeks,jumlah,nama:pilihan[indeks]};
}
const spr = b => b.k == 'rumah' ? reka(b).nama : b.k == 'sawah' ? 'sawah_' + (b.jln ? Math.min(3, b.u * 4 | 0) : (b.o.padi || 0) > 4 ? 3 : 0) : sprD(b.k);
function susun() { const S = M.S, pk = M.pokok, sibuk = new Uint8Array(N * N); vjS = M.vj; statik = []; dalamHutan = luar.slice(); const tanda = i => { const x = i % N, y = i / N | 0; for (let b = Math.max(0, y - 4); b <= Math.min(N - 1, y + 4); b++) for (let a = Math.max(0, x - 4); a <= Math.min(N - 1, x + 4); a++) sibuk[b * N + a] = 1; };
  for (const i of S.jl) tanda(i); for (const i of S.pg || []) tanda(i); for (const b of S.b) for (const i of M.petak(b)) tanda(i);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, p = pk[i]; if (p) (sibuk[i] || M.T[i] == P.PASIR && y > 36 ? statik : dalamHutan).push(pokokItem(x, y, p)); }
  for (const b of S.b) { const s = B[b.k].s; statik.push(item(spr(b), b.x + s / 2, b.y + s / 2, 1, b)); }
  for (const i of S.jl) if (M.T[i] == P.SUNGAI) { const x = i % N, y = i / N | 0, m = sambungan(i); const it = item(m & 10 ? 'jam_xd' : 'jam_yd', x + .5, y + .5); it.d += .42; statik.push(it); }
  // pagar: separuh kiri/kanan ikut jiran, tiang simpang di selekoh dan hujung, pintu gerbang di atas jalan
  if (M.daulat && A.d_pagar_x_kiri) { const pg = M.pagar, pintu = i => M.jalan[i] && pg[i] ? M.paksiPintu(i) : ''; for (const i of S.pg || []) { const x = i % N, y = i / N | 0, g = pintu(i), tb = (n, d) => { const t = item(n, x + .5, y + .5); t.d += d; statik.push(t); }; if (g) { tb('d_pintu_' + g + '_buka', 0); continue; }
    const E = x < N - 1 && pg[i + 1], W = x && pg[i - 1], Sx = y < N - 1 && pg[i + N], U = y && pg[i - N], ke = W && pintu(i - 1) == 'x', kw = E && pintu(i + 1) == 'x', ks = U && pintu(i - N) == 'y', ku = Sx && pintu(i + N) == 'y', sx = ke || kw, sy = ks || ku;
    if (!sx) { if (W) tb('d_pagar_x_kiri', -.25); if (E) tb('d_pagar_x_kanan', .25); } if (!sy) { if (Sx) tb('d_pagar_y_kiri', .25); if (U) tb('d_pagar_y_kanan', -.25); }
    const lurus = (E && W && !Sx && !U) || (Sx && U && !E && !W) || (sx && !Sx && !U) || (sy && !E && !W); if (!lurus) tb('d_bucu', .02); } }
  statik.sort((a, b) => a.d - b.d); dalamHutan.sort((a, b) => a.d - b.d); vS++; gc = null; }
const sambungan = i => { const x = i % N, y = i / N | 0, j = M.jalan; return (y && j[i - N] ? 1 : 0) | (x < N - 1 && j[i + 1] ? 2 : 0) | (y < N - 1 && j[i + N] ? 4 : 0) | (x && j[i - 1] ? 8 : 0); };

/* ---------- lapisan tanah dicache ---------- */
let gc = null, tompok = null; const lapis = document.createElement('canvas'), lc = lapis.getContext('2d', { alpha: false });
function buatTompok() { tompok = document.createElement('canvas'); tompok.width = 256; tompok.height = 128; const g = tompok.getContext('2d'), im = g.createImageData(256, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 256; x++) { const q = Math.abs(x - 128) / 128 + Math.abs(y - 64) / 64 + (P.fb(x / 14, y / 7) - .5) * .5, a = Math.max(0, Math.min(1, (.98 - q) * 4)), k = (y * 256 + x) * 4, n = .85 + P.ns(x / 3, y / 2) * .3; im.data[k] = 158 * n; im.data[k + 1] = 122 * n; im.data[k + 2] = 76 * n; im.data[k + 3] = a * 165; } g.putImageData(im, 0, 0); }
function lukisTanah() { const m = .22, w = W * (1 + m * 2), h = H * (1 + m * 2), z = cam.z; const pw = Math.round(w * dpr), ph = Math.round(h * dpr); if (lapis.width != pw || lapis.height != ph) { lapis.width = pw; lapis.height = ph; } gc = { x: cam.x, y: cam.y, z, w, h }; const x0 = cam.x - w / 2 / z, y0 = cam.y - h / 2 / z, x1 = x0 + w / z, y1 = y0 + h / z, s = z * dpr;
  lc.setTransform(1, 0, 0, 1, 0, 0); lc.fillStyle = '#3f6a34'; lc.fillRect(0, 0, pw, ph); lc.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); lc.imageSmoothingQuality = 'medium';
  const cw = CW / TR, ch = CH / TR; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const X = R.x0 + i * cw, Y = R.y0 + j * ch; if (X < x1 && X + cw > x0 && Y < y1 && Y + ch > y0) lc.drawImage(tanah[i + '_' + j], X, Y, cw + .5, ch + .5); }
  if (M.daulat && gBukit) { lc.drawImage(gBukit, BKX, BKY, gBukit.width / 2, gBukit.height / 2); }
  const S = M.S; if (!tompok) buatTompok(); for (const b of S.b) if (!['sawah', 'jeti', 'balai', 'istana', 'limbungan'].includes(b.k)) { const q = B[b.k].s * 1.16; lc.drawImage(tompok, kx(b.x + B[b.k].s / 2, b.y + B[b.k].s / 2) - q * 32, ky(b.x + B[b.k].s / 2, b.y + B[b.k].s / 2) - q * 16, q * 64, q * 32); }
  const ps = S.b.filter(b => b.k == 'pasar' || b.k == 'jeti'); for (const i of S.jl) { const x = i % N, y = i / N | 0, X = kx(x + .5, y + .5), Y = ky(x + .5, y + .5); if (X < x0 - 40 || X > x1 + 40 || Y < y0 - 30 || Y > y1 + 30 || M.T[i] == P.SUNGAI) continue; const g = S.tahap > 0 && ps.some(b => Math.hypot(b.x + 1.5 - x, b.y + 1.5 - y) < 10) ? 1 : 0, q = sambungan(i); lc.drawImage(gJalan, (q % 8) * 176, (g * 2 + (q >> 3)) * 96, 176, 96, X - 35.2, Y - 19.2, 70.4, 38.4); }
  const jm = S.jl.filter(i => M.T[i] == P.SUNGAI).sort((a, b) => a % N + (a / N | 0) - b % N - (b / N | 0)); for (const i of jm) cap(lc, sambungan(i) & 10 ? 'jam_x' : 'jam_y', kx(i % N + .5, (i / N | 0) + .5), ky(i % N + .5, (i / N | 0) + .5));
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
    if (M.daulat && !lama1400.has(nama)) continue;
    const variasi = warga[nama] ? 1 : 6;
    const mula = Math.floor(Math.random()*variasi);
    for(let j=0;j<variasi;j++){
    const v=(mula+j)%variasi;
    const o=nama+(v?'_'+v:'');
    if(orang.some(q=>q.o===o)||baruLalu.includes(o)) continue;
    let skor=Math.random();
    for(const q of orang) if(q.nama===nama) skor+=2+(q.l[0]===l[0] && q.i<4?10:0);
    if(baruLalu.slice(-2).some(q=>q.split('_')[0]===nama)) skor+=6;
    calon.push({o,nama,v,skor});
    break;
    }
  }
  if(!calon.length) return null;
  const a=calon.sort((a,b)=>a.skor-b.skor)[0];
  baruLalu.push(a.o); if(baruLalu.length>6) baruLalu.shift();
  return {o:a.o,nama:a.nama,gaya:a.v,saiz:warga[a.nama] || [1,.88,1.08,.95,1.03,.82][a.v]};
}
const orang = [], sampan = new Map(), asap = [], teks = [], kilau = []; let masa = 0; const rnd = (a, b) => a + Math.random() * (b - a);
for (let k = 0; k < 260; k++) { const x = P.h2(k, 3) * 90 - 12, y = 38 + P.h2(k, 9) * 50; if (P.laut(x, y) > .7) kilau.push([kx(x, y), ky(x, y), P.h2(k, 5) * 9, 5 + P.h2(k, 7) * 9]); }
const pesisir = []; for (let x = -14; x < 82; x += .5) { let a = 30, b = 60; const f = y => y - P.pantai(x) + (P.fb(x * .5, y * .5) - .5) * .9; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; f(m) > 0 ? b = m : a = m; } pesisir.push([x, a]); }
const pulau = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * Math.PI * 2; let a = .4, b = 5; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; P.laut(P.PULAU.x + Math.cos(t) * m, P.PULAU.y + Math.sin(t) * m) > 0 ? b = m : a = m; } pulau.push([P.PULAU.x + Math.cos(t) * a, P.PULAU.y + Math.sin(t) * a, Math.cos(t), Math.sin(t)]); }
const JK = [[-9, 56], [2, 49.5], [9, 45.6], [14.6, 43.7], [21, 46], [31, 53], [44, 66]];   // laluan kapal: masuk 0..3, keluar 3..6
const cr = (p0, p1, p2, p3, t) => .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
function titikKapal(u) { const i = Math.min(JK.length - 2, Math.floor(u)), t = u - i, q = k => JK[Math.max(0, Math.min(JK.length - 1, k))]; return [cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]; }
// Simulasi bergerak setiap 250 ms. Gunakan baki masa untuk lukisan sahaja.
// Offset lorong dikongsi oleh kedua-dua segmen di selekoh dan sifar di hentian.
function posKereta(k) {
  const L = k.jl, akhir = L.length - 1;
  const gerak = k.f === 'pergi' || k.f === 'balik';
  const u = Math.min(akhir, k.i + (gerak ? M.lebih * D.LAJU : 0));
  const i = Math.max(0, Math.min(akhir - 1, Math.floor(u))), f = u - i;
  const a = L[i], b = L[Math.min(i + 1, akhir)];
  const p = L[Math.max(0, i - 1)], q = L[Math.min(akhir, i + 2)];
  const ax = a % N, ay = a / N | 0, bx = b % N, by = b / N | 0;
  const dx = bx - ax, dy = by - ay;
  const mula = i > 0 ? .085 * (1 - f) : 0, hujung = i + 1 < akhir ? .085 * f : 0;
  const x = ax + .5 + dx*f - mula*(by - (p/N|0)) - hujung*((q/N|0) - ay);
  const y = ay + .5 + dy*f + mula*(bx - p%N) + hujung*(q%N - ax);
  const tinggi = (M.T[a] === P.SUNGAI ? 5*(1-f) : 0) + (M.T[b] === P.SUNGAI ? 5*f : 0);
  return { x, y, tinggi, arah: arah8(Math.atan2(dy, dx)) };
}
function posKapal() { const k = M.S.kapal; if (k.f == 'laut') return null; const j = M.cari('jeti'), dx = j ? j.x - 13 : 0, dy = j ? j.y - 39 : 0; const gerakU = Math.min(1, k.u + M.lebih / (k.f == 'masuk' ? 22 : 20)); const u = k.f == 'masuk' ? 3 * (1 - Math.pow(1 - gerakU, 1.7)) : k.f == 'sauh' ? 3 : 3 + 3 * Math.pow(gerakU, 1.6), a = titikKapal(u), b = titikKapal(Math.min(6, u + .03)), g = Math.min(1, Math.max(0, 1 - Math.abs(u - 3) / 3)); return { x: a[0] + dx * g, y: a[1] + dy * g, h: k.f == 'sauh' ? 0 : Math.atan2(b[1] - a[1], b[0] - a[0]), gerak: k.f != 'sauh' }; }
// kapal pelabuhan: laluan dikira dari fasa simulasi, jadi kedudukan sama selepas muat semula
const lengkungT = (L, u) => { const n = L.length - 1, v = Math.max(0, Math.min(n - 1e-6, u * n)), i = Math.floor(v), t = v - i, q = k => L[Math.max(0, Math.min(n, k))]; return [cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]; };
// kelajuan sekata: u ialah pecahan jarak sebenar, bukan pecahan titik laluan
const jadualL = new Map(); function lengkung(L, u) { const key = L.join(); let T = jadualL.get(key); if (!T) { T = [0]; let a = lengkungT(L, 0); for (let i = 1; i <= 48; i++) { const b = lengkungT(L, i / 48); T.push(T[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b; } if (jadualL.size > 60) jadualL.clear(); jadualL.set(key, T); } const s = Math.max(0, Math.min(1, u)) * T[48]; let i = 1; while (i < 48 && T[i] < s) i++; const d = T[i] - T[i - 1]; return lengkungT(L, (i - 1 + (d ? (s - T[i - 1]) / d : 0)) / 48); }
function posLayar(k) { const Q = M.pel.SAUH, lari = f => Math.min(1, k.u + M.lebih / f); let L, u, h = null; if (k.f == 'datang') { L = [[-9, 56], [2, 48.8], [11, 46.9], Q[k.slot]]; u = 1 - Math.pow(1 - lari(20), 1.5); } else if (k.f == 'tunggu') return { x: Q[k.slot][0], y: Q[k.slot][1], h: 0 }; else if (k.f == 'labuh') return { x: k.px[0], y: k.px[1], h: 0 };
  else if (k.f == 'rapat') { const a = Q[k.ps] || Q[0], b = k.px; L = [a, [(a[0] + b[0]) / 2 - .5, (a[1] + b[1]) / 2 + .8], [b[0] - 1.6, b[1] + .25], b]; const v = lari(11); u = v * v * (3 - 2 * v); } else { const b = k.px; L = [b, [b[0] + 4, b[1] + 1.2], [Math.max(b[0] + 9, 33), Math.max(b[1] + 4, 52)], [46, 68]]; u = Math.pow(lari(20), 1.5); }
  const a = lengkung(L, u), b = lengkung(L, Math.min(1, u + .015)), c0 = u > .98 ? lengkung(L, u - .015) : null; h = c0 ? Math.atan2(a[1] - c0[1], a[0] - c0[0]) : Math.atan2(b[1] - a[1], b[0] - a[0]); return { x: a[0], y: a[1], h, gerak: 1 }; }
const layarSemua = () => M.daulat && M.S.plb ? M.S.plb.kp.map(k => ({ k, ...posLayar(k) })) : [];
const posLancang = i => { const t = masa * .05 + i * 2.1, f = a => [30 + Math.cos(a) * 7, 53.5 + Math.sin(a) * 2.6], a = f(t), b = f(t + .03); return { x: a[0], y: a[1], h: Math.atan2(b[1] - a[1], b[0] - a[0]), gerak: 1 }; };
// Armada: setiap kapal mengejar tempatnya pada kelajuan terhad, jadi tiada lompatan bila keadaan simulasi bertukar
const arma = new Map(); let masaA = 0;
function armada() { const s = M.S.arm, N = new Map(), b = s && s.temp, r = s && s.serang, dt = Math.max(0, Math.min(.5, masa - masaA)); masaA = masa; if (!M.daulat || !M.S.plb) { arma.clear(); return []; }
  const pj = A.d_penjajap_0 ? 'penjajap' : 'lancang', n = M.arm && s ? M.arm.ada() : { l: M.S.plb.lancang, p: 0 }; for (let i = 0; i < n.l; i++) N.set('l' + i, { ...posLancang(i), jenis: 'lancang', s: .6 }); for (let i = 0; i < n.p; i++) N.set('p' + i, { ...posLancang(i + 3), jenis: pj, s: .8 }); const J = M.S.jauh; if (J) { const tb = (x, y, i) => ({ x: x + Math.cos(masa * .03 + i * 2) * 1.6, y: y + Math.sin(masa * .03 + i * 2) * .7 }); if (A.d_jong_0) for (let i = 0; i < M.jauh.lapang(); i++) N.set('j' + i, { ...tb(42 + i * 3.5, 50 - i * 2.5, i), jenis: 'jong', s: .9 }); if (['tunggu', 'tuntut', 'perang'].includes(J.luar.f) || J.luar.f == 'janji' && J.luar.p != 'tolak') N.set('f0', { ...tb(39, 46.5, 4), jenis: A.d_nau_0 ? 'nau' : 'jong', s: 1 }); }
  if (r) { const q = M.pel.SAUH[r.slot], g = M.S.arm.geng[r.g].k, pus = (a, j, dx = 2.5, dy = 5.2) => ({ x: q[0] + dx + Math.cos(a) * j, y: q[1] + dy + Math.sin(a) * j * .62 }); for (let i = 0; i < 1 + (g >= 3) + (g >= 6); i++) N.set('x' + i, { ...pus(masa * .16 + i * 2.1, 3.3), jenis: 'lanun', s: 1, musuh: 1, hp: b && !i ? b.lh / b.lm : 0 });
    if (b && b.di == 'muara') { let i = 0; for (const [j, jn, sk] of [['l', 'lancang', .6], ['p', pj, .8], ['s', 'lanun', .9]]) for (let k = 0; k < b.n[j]; k++, i++) N.set((j == 's' ? 's' : j) + k, { ...pus(masa * .16 + 1 + i * 1.9, 3.4, 9, 5.5), jenis: jn, s: sk, hp: i ? 0 : b.hp / b.hm, kita: 1 }); } }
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
function posisiOrang(o) {
  const i=Math.floor(o.i), a=o.l[i], b=o.l[i+1] ?? a, f=o.i-i;
  const dx=b%N-a%N, dy=(b/N|0)-(a/N|0);
  return {a,dx,dy,x:a%N+.5+dx*f+Math.abs(dy)*o.s,y:(a/N|0)+.5+dy*f+Math.abs(dx)*o.s};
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
function hidup(dt, sim) { masa += dt; if (!sim) return; const S = M.S; const had = Math.min(jimat ? 6 : 22, Math.ceil(M.pop() / 5));
  if (orang.length < had && Math.random() < .12) { const L = S.b.filter(b => M.pintu(b).length), rm = L.filter(b => b.k == 'rumah'), a = rm[Math.random() * rm.length | 0], b = L[Math.random() * L.length | 0]; if (a && b && a != b) { const l = M.laluan(M.pintu(a), M.pintu(b)); const o = l && l.length > 2 && pilihOrang(l); if (o) orang.push({ ...o, l, i: 0, v: rnd(.45, .62), s: rnd(.2, .3) * (Math.random() < .5 ? 1 : -1), f: Math.random() * 4 }); } }
  for (let k = orang.length - 1; k >= 0; k--) { const o = orang[k]; if (o.bual && M.jalan[o.l[Math.floor(o.i)]]) continue; o.i += o.v * dt; o.f += dt * 11 * o.v / o.saiz; if (o.i >= o.l.length - 1 || !M.jalan[o.l[Math.floor(o.i)]]) orang.splice(k, 1); }
  for (const b of S.b) { if (b.k == 'nelayan' && b.w > 0 && !b.rehat) { let s = sampan.get(b.id); if (!s || s.bx != b.x || s.by != b.y) { s = tapakSampan(b); sampan.set(b.id, s); } if (s.ok) s.t += dt / 26; } if (b.jln && b.w && (b.k == 'kilangpadi') && !M.daulat && Math.random() < dt * 2.6) asap.push({ X: kx(b.x + 1, b.y + 1) + 40, Y: ky(b.x + 1, b.y + 1) - 79, t: 0, a: rnd(-.3, .3) }); }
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
const barisan = new Map(), SUSUN = [[0, 0], [-.34, .2], [.3, -.26], [-.2, -.36], [.36, .28]], PINJAM = { keris: 'operator', lembing: 'petani', panah: 'petani', lela: 'operator', gajah: 'operator', perompak: 'nelayan', pemanah: 'nelayan', hulu: 'eksekutif' };
function lukisPasukan(S, din) { const r = S.drt && S.drt.serang; if (!r || r.f == 'layar' && !S.drt.pas.length) { barisan.clear(); return; } const t = performance.now(), L = [...S.drt.pas.map(u => ['k' + u.id, u, M.drt.PASUKAN[u.j].hp, 1]), ...(r.f == 'layar' ? [] : r.L.map((u, i) => ['m' + Math.round(u.tg > 0 ? i : i) + u.j, u, M.drt.MUSUH[u.j].hp, 0]).filter(e => !(e[1].tg > 0)))], ada = new Set();
  for (const [id, u, hm, kita] of L) { ada.add(id); let o = barisan.get(id); if (!o) { o = { x: u.x, y: u.y, t, h: 0, f: 0 }; barisan.set(id, o); } const dt = Math.min(.1, (t - o.t) / 1000); o.t = t; const e = 1 - Math.exp(-dt * 6), dx = (u.x - o.x) * e, dy = (u.y - o.y) * e, g = Math.hypot(dx, dy); o.x += dx; o.y += dy; if (g > dt * .12) { o.h = Math.atan2(dy, dx); o.f += g * 5; } else if (u.a && dt) o.f += dt * 3; const cx = Math.cos(o.h), cy = Math.sin(o.h), dir = cx + cy >= -.01 ? 0 : 1, bl = cx - cy < 0, gj = u.j == 'gajah', n = gj || u.j == 'lela' && A.ps_lela_0_0 ? 1 : Math.max(1, Math.ceil(u.hp / hm * 5)), lukis = A['ps_' + u.j + '_0_0'];
    for (let i = 0; i < n; i++) { const x = o.x + SUSUN[i][0], y = o.y + SUSUN[i][1], X = kx(x, y), Y = ky(x, y); din.push({ n: lukis ? `ps_${u.j}_${dir}_${(o.f + i * .5 | 0) % 2}` : `or_${PINJAM[u.j]}_${dir}_${(o.f * 2 + i | 0) % 4}`, X, Y, d: x + y, s: gj && !lukis ? 1.5 : 1, bl, l: X - 12, r: X + 12, t: Y - 26, w: Y + 4, bay: 1 }); } const X = kx(o.x, o.y), Y = ky(o.x, o.y); tenaga.push([X, Y - (gj ? 50 : 32), u.hp / hm, kita]); }
  for (const id of barisan.keys()) if (!ada.has(id)) barisan.delete(id); }
let tenaga = [];

/* ---------- lukis satu bingkai ---------- */
const berlian = (x, y, s = 1) => { c.beginPath(); c.moveTo(kx(x, y), ky(x, y)); c.lineTo(kx(x + s, y), ky(x + s, y)); c.lineTo(kx(x + s, y + s), ky(x + s, y + s)); c.lineTo(kx(x, y + s), ky(x, y + s)); c.closePath(); };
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
  if (ui.sebelum) ui.sebelum(c);
  // benda bergerak
  if (M.daulat && S.bukit && !M.cari('balai')) { c.save(); c.translate(0, -BK.h); c.strokeStyle = 'rgba(255,214,110,.9)'; c.lineWidth = 2; c.setLineDash([7, 6]); berlian(BK.x - 2.5, BK.y - 2.5, 5); c.stroke(); c.restore(); }
  const din = []; const buih = (X, Y, h, l) => { const dx = Math.cos(h) - Math.sin(h), dy = (Math.cos(h) + Math.sin(h)) / 2; c.strokeStyle = 'rgba(240,255,252,.4)'; c.lineWidth = 1.6; for (const e of [-1, 1]) { c.beginPath(); c.moveTo(X + dx * l * .4, Y + dy * l * .4); c.quadraticCurveTo(X - dx * l * .4 - dy * e * l * .3, Y - dy * l * .4 + dx * e * l * .12, X - dx * l * 1.2 - dy * e * l * .7, Y - dy * l * 1.2 + dx * e * l * .3); c.stroke(); } };
  for (const k of S.k) {
    const { x, y, tinggi, arah } = posKereta(k), X = kx(x, y), Y = ky(x, y) - tinggi;
    din.push({ n: 'kereta_' + (k.n ? { timah: 'batu', lada: 'padi', kain: 'papan' }[k.g] || k.g : 'kosong') + '_' + arah, X, Y, d: x + y, s: 1,
      l: X - 40, r: X + 40, t: Y - 40, w: Y + 30, putus: k.f == 'putus' });
  }
  for (const o of orang) { const {a,x,y,dx,dy} = posisiOrang(o); din.push({ n: `or_${o.nama}_${dx + dy > 0 ? 0 : 1}_${(o.f | 0) % 4}${o.gaya ? "_"+o.gaya : ""}`, X: kx(x, y), Y: ky(x, y) - (M.T[a] == P.SUNGAI ? 5 : 0), d: x + y, s: o.saiz, bl: o.bual ? o.bual < 0 : dx - dy < 0, l: kx(x, y) - 10, r: kx(x, y) + 10, t: ky(x, y) - 24, w: ky(x, y) + 4, bay: 1 }); }
  for (const p of sampan.values()) if (p.ok) { const q = posSampan(p), X = kx(q.x, q.y), Y = ky(q.x, q.y) + Math.sin(masa * 1.6 + p.bx) * .8; if (q.gerak) buih(X, Y, q.h, 13); din.push({ n: `sampan_${q.isi ? 1 : 0}_${arah8(q.h)}`, X, Y, d: q.x + q.y, s: 1, l: X - 30, r: X + 30, t: Y - 30, w: Y + 20 }); }
  const kp = posKapal(); if (kp) { const X = kx(kp.x, kp.y), Y = ky(kp.x, kp.y) + Math.sin(masa * 1.1) * 1.2; if (kp.gerak) buih(X, Y, kp.h, 44); M.daulat ? bayangK(X, Y, kp.h, 2.9, .84) : bayangL(X, Y, 1, kp.gerak); const o = M.daulat ? pusing('satu', kp.h, kp.gerak) : null; din.push({ n: o ? namaL('lancang', o.a, o.l) : 'kapal_' + arah8(kp.h), n0: o && o.u < 1 ? namaL('lancang', ...o.lama) : '', u: o ? o.u : 1, X, Y, d: kp.x + kp.y, s: 1, l: X - 90, r: X + 90, t: Y - 110, w: Y + 40 }); }
  const lay = (p, s, hal, id, jenis = 'lancang') => { const X = kx(p.x, p.y), Y = ky(p.x, p.y) + Math.sin(masa * 1.1 + p.x) * 1.2; if (X < x0 - 100 || X > x1 + 100 || Y < y0 - 60 || Y > y1 + 130) return; if (p.gerak) buih(X, Y, p.h, 44 * s); jenis == 'jong' || jenis == 'nau' ? bayangK(X, Y, p.h, 3.8 * (s || 1), 1.24 * (s || 1)) : M.daulat ? bayangK(X, Y, p.h, 2.9 * s, .84 * s) : bayangL(X, Y, s, p.gerak); const o = pusing(id, p.h, p.gerak); din.push({ n: namaL(jenis, o.a, o.l), n0: o.u < 1 ? namaL(jenis, ...o.lama) : '', u: o.u, X, Y, d: p.x + p.y, s, l: X - 90, r: X + 90, t: Y - 120, w: Y + 40, tg: hal }); };
  if (M.daulat && S.plb) { for (const p of layarSemua()) lay(p, A.d_jong_0 && M.pel.PORT[p.k.p].besar ? 1 : M.pel.PORT[p.k.p].besar ? 1.12 : .9, p.k.f == 'tunggu' && p.k.tg > 60 || M.arm && M.arm.tahan(p.k), p.k.id, M.pel.PORT[p.k.p].besar && A.d_jong_0 ? 'jong' : 'lancang'); if (S.drt) { tenaga = []; lukisPasukan(S, din); const r = S.drt.serang; if (r && r.a && r.f != 'undur') { const u = r.f == 'layar' ? Math.min(1, 1 - r.t / 30) : 1, e = 1 - (1 - u) * (1 - u), sx = r.src % N + .5, sy = (r.src / N | 0) + .5, j = 1.7 + (1 - e) * 15; for (let i = 0; i < Math.min(3, Math.ceil(r.n / 2)); i++) lay({ x: sx + r.a[0] * j + r.a[1] * (i - .5) * 1.9, y: sy + r.a[1] * j + r.a[0] * (i - .5) * 1.9, h: Math.atan2(-r.a[1], -r.a[0]), gerak: u < 1 }, .9, 0, 'dr' + i, r.g == 'feringgi' && A.d_nau_0 ? 'nau' : 'lanun'); } for (const i of S.drt.ptk) if (!M.pagar[i] && !M.isi[i] && A.d_puing) { const x = i % N + .5, y = (i / N | 0) + .5, X = kx(x, y), Y = kyT(x, y); din.push({ n: 'd_puing', X, Y, d: x + y - .4, s: 1, l: X - 40, r: X + 40, t: Y - 40, w: Y + 20 }); } }
    kapalA = armada(); for (const p of kapalA) lay(p, p.s, 0, 'a' + p.id, p.jenis); }
  din.sort((a, b) => a.d - b.d); let j = 0; const satu = t => { if (t.r < x0 || t.l > x1 || t.w < y0 || t.t > y1) return; if (t.b) { const n = spr(t.b); if (t.b.id == ui.pilih) { const s = B[t.b.k].s; c.fillStyle = 'rgba(255,205,90,.34)'; c.strokeStyle = '#ffd36b'; c.lineWidth = 2; c.save(); c.translate(0, -naikT(t.b.x + s / 2, t.b.y + s / 2)); berlian(t.b.x, t.b.y, s); c.fill(); c.stroke(); c.restore(); } if (t.b.id == ui.sorok) return; cap(c, n, t.X, t.Y); return; } if (t.bay) { c.fillStyle = 'rgba(30,30,10,.3)'; c.beginPath(); c.ellipse(t.X + 1.5, t.Y, 4.5, 2, 0, 0, 7); c.fill(); } if (t.n0) { c.globalAlpha = Math.min(1, 2 - t.u * 2); cap(c, t.n0, t.X, t.Y, t.s); c.globalAlpha = Math.min(1, t.u * 2); cap(c, t.n, t.X, t.Y, t.s); c.globalAlpha = 1; } else if (t.bl) { c.save(); c.translate(t.X, t.Y); c.scale(-1, 1); cap(c, t.n, 0, 0, t.s); c.restore(); } else cap(c, t.n, t.X, t.Y, t.s); };
  for (const t of statik) { while (j < din.length && din[j].d < t.d) satu(din[j++]); satu(t); } while (j < din.length) satu(din[j++]);
  for (const a of asap) { const t = a.t / 4; c.fillStyle = `rgba(236,230,218,${(.4 * (1 - t)).toFixed(3)})`; c.beginPath(); c.arc(a.X + t * 26 + Math.sin(a.t * 2 + a.a * 9) * 2, a.Y - t * 46, 3 + t * 9, 0, 7); c.fill(); }
  if (!jimat) { if (!awan) buatAwan(); for (let k = 0; k < 3; k++) { const X = (masa * 9 + k * 1250) % 3900 - 1950, Y = 300 + k * 520; c.globalAlpha = .34; c.drawImage(awan, X - 320, Y - 160, 640, 320); } c.globalAlpha = 1; camar(); }
  if (M.daulat) for (const p of kapalA) if (p.hp) { const X = kx(p.x, p.y), Y = ky(p.x, p.y) - 92 * p.s, w = 27 * Math.max(.8, 1 / z); c.fillStyle = 'rgba(28,18,12,.85)'; c.fillRect(X - w - 2, Y - 2, w * 2 + 4, 9); c.fillStyle = p.kita ? '#7cc06a' : '#d5482f'; c.fillRect(X - w, Y, w * 2 * p.hp, 5); }
  if (M.daulat && S.drt) for (const [X, Y, h, k] of tenaga) { const w = 13 * Math.max(.9, .8 / z); c.fillStyle = 'rgba(28,18,12,.85)'; c.fillRect(X - w - 1.5, Y - 1.5, w * 2 + 3, 6); c.fillStyle = k ? '#7cc06a' : '#d5482f'; c.fillRect(X - w, Y, w * 2 * h, 3); }
  if (M.daulat) lukisKesan(S);
  // tanda atas bangunan
  const tk = Math.max(.75, Math.min(1.5, 1 / z)); if (!ui.letak) for (const t of statik) if (t.b && t.r > x0 && t.l < x1 && t.w > y0 && t.t < y1) { const st = ui.status(t.b); if (st == 'merah' || st == 'emas') { const Y = t.t - 6 + Math.sin(masa * 3 + t.d) * 2; tandaan(t.X, Y, tk, st); } } for (const t of din) if (t.tg && !ui.letak) tandaan(t.X, t.Y - 104, tk, 'merah'); for (const t of din) if (t.putus) tandaan(t.X, t.Y - 36, tk, 'merah');
  if (ui.selepas) ui.selepas(c, { cap, berlian, kx, ky });
  c.textAlign = 'center'; for (let i = teks.length - 1; i >= 0; i--) { const t = teks[i], u = (performance.now() - t.t) / 1700; if (u >= 1) { teks.splice(i, 1); continue; } c.globalAlpha = Math.min(1, (1 - u) * 2); c.font = `700 ${15 * tk}px Figtree, sans-serif`; c.lineWidth = 3.5 * tk; c.strokeStyle = 'rgba(30,22,12,.85)'; const Y = t.Y - 50 - u * 34; c.strokeText(t.s, t.X, Y); c.fillStyle = t.w || '#ffe08a'; c.fillText(t.s, t.X, Y); c.globalAlpha = 1; } }
function tandaan(X, Y, k, j) { c.fillStyle = 'rgba(20,14,6,.35)'; c.beginPath(); c.arc(X + 1, Y + 1.5, 10.5 * k, 0, 7); c.fill(); c.fillStyle = j == 'emas' ? '#e9ae34' : '#c8402c'; c.strokeStyle = '#fff3d6'; c.lineWidth = 1.8 * k; c.beginPath(); c.arc(X, Y, 10 * k, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.lineWidth = 2.6 * k; if (j == 'emas') { c.moveTo(X - 4.4 * k, Y); c.lineTo(X, Y - 4.6 * k); c.lineTo(X + 4.4 * k, Y); c.moveTo(X, Y - 4 * k); c.lineTo(X, Y + 5 * k); } else { c.moveTo(X, Y - 5 * k); c.lineTo(X, Y + 1 * k); c.moveTo(X, Y + 5 * k); c.lineTo(X, Y + 5.1 * k); } c.stroke(); }
function camar() { c.lineWidth = 1.7; for (let k = 0; k < 5; k++) { const a = masa * .11 + k * 1.31, X = -620 + Math.cos(a) * (260 + k * 46), Y = 940 + Math.sin(a) * 120 + k * 12, s = 5.5, f = Math.sin(masa * 7 + k * 2) * (Math.sin(masa * .7 + k) > -.2 ? 3 : .6); c.fillStyle = 'rgba(8,36,46,.16)'; c.beginPath(); c.ellipse(X + 26, Y + 78, 4, 1.6, 0, 0, 7); c.fill(); c.strokeStyle = '#fbf8ee'; c.beginPath(); c.moveTo(X - s, Y - f); c.quadraticCurveTo(X - s * .4, Y - 2 - f * .4, X, Y); c.quadraticCurveTo(X + s * .4, Y - 2 - f * .4, X + s, Y - f); c.stroke(); } }
// bangunan di bawah jari, termasuk badan yang tinggi
function pilihDi(px, py) { const [X, Y] = keDunia(px, py), kp = posKapal(); if (M.daulat) for (const p of kapalA) { const a = X - kx(p.x, p.y), b = Y - ky(p.x, p.y); if (Math.abs(a) < 42 && b < 14 && b > -70) return { armada: 1 }; } for (const p of layarSemua()) { const a = X - kx(p.x, p.y), b = Y - ky(p.x, p.y); if (Math.abs(a) < 46 && b < 14 && b > -80) return { kapal: p.k.id }; } if (kp) { const a = X - kx(kp.x, kp.y), b = Y - ky(kp.x, kp.y); if (Math.abs(a) < 46 && b < 14 && b > -80) return { kapal: 1 }; } if (M.daulat) for (const b of M.S.b) if (b.k == 'balai' || b.k == 'istana') { const s = B[b.k].s, a = A[spr(b)], dx = X - kx(b.x + s / 2, b.y + s / 2), dy = Y - ky(b.x + s / 2, b.y + s / 2) + BK.h; if (Math.abs(dx) < s * 30 && dy > a[6] + 8 && dy < s * 16 - Math.abs(dx) / 2) return { b }; }
  for (let h = 96; h >= 0; h -= 6) { const x = Math.floor((X / 32 + (Y + h) / 16) / 2), y = Math.floor(((Y + h) / 16 - X / 32) / 2); if (!M.dalam(x, y)) continue; const id = M.isi[M.idx(x, y)]; if (!id) continue; const b = M.dgn(id); if (b.k == 'balai' || b.k == 'istana') continue; const s = B[b.k].s, a = A[spr(b)], t = -a[6] - s * 8; if (h <= Math.max(0, t)) return { b }; } return null; }
const posOrangX = id => { const k = M.S.k.find(k => k.id == id); return k ? posKereta(k) : null; };
G.LUKIS = { kesan: (n, x, y, o) => kesan(n, kx(x, y), kyT(x, y), o), get kesanL() { return kesanL; }, get armada() { return kapalA; }, pusing, namaL, posLayar, layarSemua, jumpa, reka, kyT, naikT, sprD, posPedati: posOrangX, mula, saiz, lukis, hidup, cam, kunciKam, keDunia, keGrid, keSkrin, pilihDi, posKapal, spr, kx, ky, cap, set jimat(v) { jimat = v; saiz(); }, get jimat() { return jimat; }, terapung: (x, y, s, w) => teks.push({ X: kx(x, y), Y: kyT(x, y), s, w, t: performance.now() }), adaTeks: () => teks.length > 0, hal, get statik() { return statik; } };
})(self);
