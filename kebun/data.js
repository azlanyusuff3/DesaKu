'use strict';
// Semua isi game yang senang ditambah: tanaman, ikan, peta.  Orang & sembang ada dalam sembang.js
const TANAM = {
  bayam:    { nama: 'Bayam',    benih: 10, jual: 24,  hari: 2 },
  cili:     { nama: 'Cili',     benih: 28, jual: 30,  hari: 4, ulang: 2 },
  jagung:   { nama: 'Jagung',   benih: 35, jual: 98,  hari: 5 },
  tembikai: { nama: 'Tembikai', benih: 50, jual: 145, hari: 6 },
  nanas:    { nama: 'Nanas',    benih: 65, jual: 205, hari: 8 },
};
// berat = peluang keluar; w = minit masa sekarang, hj = hujan, sp = 'jeti' / 'hutan'
const IKAN = {
  puyu:    { nama: 'Puyu',        jual: 16,  sukar: 1, cm: [9, 18],   tip: 'Bila-bila masa, kat jeti',            berat: (w, hj, sp) => sp === 'jeti' ? 5 : 2 },
  keli:    { nama: 'Keli',        jual: 28,  sukar: 2, cm: [22, 48],  tip: 'Petang sampai malam',                 berat: w => w > 960 ? 5 : 1.4 },
  haruan:  { nama: 'Haruan',      jual: 42,  sukar: 3, cm: [28, 62],  tip: 'Sebelum tengah hari',                 berat: w => w < 720 ? 3.4 : .5 },
  patin:   { nama: 'Patin',       jual: 58,  sukar: 3, cm: [35, 80],  tip: 'Masa hujan',                          berat: (w, hj) => hj ? 4.5 : .3 },
  udang:   { nama: 'Udang galah', jual: 76,  sukar: 4, cm: [18, 34],  tip: 'Tebing hutan, lepas senja',           berat: (w, hj, sp) => sp === 'hutan' && w > 1080 ? 5 : 0 },
  kelah:   { nama: 'Kelah',       jual: 190, sukar: 5, cm: [40, 85],  tip: 'Tebing hutan, awal pagi. Susah jumpa', berat: (w, hj, sp) => sp === 'hutan' && w < 660 ? 1.5 : 0 },
  selipar: { nama: 'Selipar jepun', jual: 1, sukar: 1, cm: [26, 27],  tip: 'Sebelah kiri je',                     berat: () => .5 },
};
// hasil hutan: tempat berubah tiap pagi, percuma dikutip
const HUTAN = {
  paku:     { nama: 'Pucuk paku', jual: 14 },
  cendawan: { nama: 'Cendawan',   jual: 20 },
  rebung:   { nama: 'Rebung',     jual: 26 },
  durian:   { nama: 'Durian',     jual: 90 },
};
// guru + h = siapa ajar, bila berapa hati. kesan: laju (jalan), pancing (palang besar), siram (separuh tenaga) sampai habis hari
const MASAK = {
  bayamair: { nama: 'Bayam masak air',    perlu: { bayam: 2 },                       jual: 68,  tenaga: 16 },
  kerabu:   { nama: 'Kerabu paku',        perlu: { paku: 2, cili: 1 },               jual: 84,  tenaga: 18, kesan: 'laju',    guru: 'senah', h: 1 },
  sup:      { nama: 'Sup cendawan',       perlu: { cendawan: 2, bayam: 1 },          jual: 92,  tenaga: 24, guru: 'senah', h: 2 },
  jagungbakar: { nama: 'Jagung bakar',    perlu: { jagung: 1 },                      jual: 135, tenaga: 20, kesan: 'siram',   guru: 'abu',   h: 2 },
  rojak:    { nama: 'Rojak buah',         perlu: { nanas: 1, tembikai: 1, cili: 1 }, jual: 500, tenaga: 34, kesan: 'laju',    guru: 'aina',  h: 2 },
  keli:     { nama: 'Keli berlada',       perlu: { keli: 1, cili: 2 },               jual: 128, tenaga: 30, kesan: 'pancing', guru: 'senah', h: 3 },
  rebunglemak: { nama: 'Rebung masak lemak', perlu: { rebung: 2, cili: 1 },          jual: 120, tenaga: 28, kesan: 'siram',   guru: 'senah', h: 4 },
  udanglemak: { nama: 'Udang masak lemak', perlu: { udang: 1, rebung: 1, cili: 1 },  jual: 190, tenaga: 40, kesan: 'pancing', guru: 'senah', h: 5 },
  serawa:   { nama: 'Serawa durian',      perlu: { durian: 1, jagung: 1 },           jual: 270, tenaga: 40, kesan: 'laju',    guru: 'abu',   h: 4 },
  dadar:    { nama: 'Telur dadar',        perlu: { telur: 2, bayam: 1 },            jual: 76,  tenaga: 22, kesan: 'siram',   guru: 'senah', h: 1, ayam: 1 },
  bahulu:   { nama: 'Kuih bahulu',        perlu: { telur: 3 },                       jual: 74,  tenaga: 26, kesan: 'laju',    guru: 'senah', h: 3, ayam: 1 },
};
// kunci masakan diberi 'm_' supaya tak bertembung dengan nama ikan atau sayur
for (const k of Object.keys(MASAK)) { MASAK['m_' + k] = MASAK[k]; delete MASAK[k]; }
const KESAN = { laju: 'jalan lebih laju', pancing: 'ikan lebih senang ditarik', siram: 'siram dan cangkul guna separuh tenaga' };
const TERNAK = { telur: { nama: 'Telur ayam', jual: 12 } };
const item = j => TANAM[j] || IKAN[j] || HUTAN[j] || TERNAK[j] || MASAK[j];
const REBAN = { harga: 180, ayam: 80, dedak: 8, had: 5, nama: ['Jambul', 'Comot', 'Suri', 'Bulat', 'Kunyit'], halaman: [5.7, 3.35, 9, 4.25] }; // halaman: x0, y0, x1, y1 tempat ayam merayau
// x,y = petak atas, s = saiz tapak (petak). Pintu = tempat kau berdiri.
const BENDA = [ // w = petak ke kanan bawah, h = petak ke kiri bawah; muka bangunan menghadap kiri bawah
  { id: 'rumah',   art: 'rumah_0',     x: 3,    y: 2,    w: 2,   h: 2,   nama: 'Rumah' },
  { id: 'reban',   art: 'reban',       x: 6.3,  y: 1.5,  w: 1.7, h: 1.4, nama: 'Reban ayam' },
  { id: 'kedai',   art: 'kedai',       x: 9.5,  y: 1.9,  w: 2.2, h: 2,   nama: 'Kedai runcit' },
  { id: 'warung',  art: 'warung',      x: 14,   y: 5,    w: 2.2, h: 2.4, nama: 'Warung Mak Cik Senah' },
  { id: 'pasar',   art: 'pasar',       x: 11.5, y: 8.8,  w: 2.8, h: 2.5, nama: 'Pasar malam' },
  { id: 'surau',   art: 'surau',       x: 4,    y: 17.8, w: 2.6, h: 2.5, nama: 'Surau' },
  { id: 'sekolah', art: 'sekolah',     x: 12.1, y: 20.7, w: 5.2, h: 1.7, nama: 'Sekolah' },
  { id: 'rAbu',    art: 'rumah_abu',   x: 4,    y: 12,   w: 2,   h: 2,   nama: 'Rumah Pak Abu', org: 'abu' },
  { id: 'rSenah',  art: 'rumah_senah', x: 14.5, y: 1.5,  w: 2,   h: 2,   nama: 'Rumah Mak Cik Senah', org: 'senah' },
  { id: 'rAina',   art: 'rumah_aina',  x: 8.5,  y: 20.5, w: 2,   h: 2,   nama: 'Rumah Cikgu Aina', org: 'aina' },
];
for (const b of BENDA) b.pintu = [b.x + b.w * (b.id === 'sekolah' ? .38 : .32), b.y + b.h + .35];
// lebar lukisan bangunan dan tinggi pokok, dalam piksel dunia
const LEBAR = { rumah_0: 150, rumah_1: 152, rumah_2: 166, rumah_abu: 152, rumah_senah: 154, rumah_aina: 154, kedai: 170, warung: 170, pasar: 218, surau: 192, sekolah: 330, reban: 116, tapak: 52 };
const TINGGI = { kelapa: 112, rimbun: 106, pisang: 84, durian: 122, buluh: 100, semak: 36 };
const BATAS = { x: 3, y: 6, w: 6, h: 4 };
const JALAN = [
  [[3.6, 4.75], [10.3, 4.75], [10.7, 5.6], [10.7, 16.6], [10.9, 17]],
  [[10.7, 7.9], [14.8, 7.9]], [[15.1, 7.9], [17.3, 6], [17.2, 4.1], [15.1, 4.1]], [[10.7, 11.8], [12.5, 11.8]],
  [[10.7, 13], [18.3, 13]], [[4.7, 14.7], [10.7, 14.9]],
  [[10.9, 17], [18.3, 17]], [[21.7, 17], [23.4, 17], [23.2, 19.2], [22.7, 20.2]], [[23.4, 17], [23.7, 14.4]],
  [[10.9, 17], [8, 18.4], [7.7, 20.6], [5, 20.8]], [[10.9, 17], [11.5, 19.4], [11.5, 22.95], [14.7, 22.95]], [[9.2, 22.95], [11.5, 22.95]],
];
// tebing sungai: beralun sikit
const alun = y => .28 * Math.sin(y * .9) + .12 * Math.sin(y * 2.3), TEBING = [18.4, 21.6];
const JETI = { y: 13, x0: 17.9, x1: 20.2 }, JAMBATAN = { y: 17, x0: 17.9, x1: 22.1 };
const atasPapan = (x, y) => (Math.abs(y - JETI.y) < .5 && x > 17.5 && x < JETI.x1) || (Math.abs(y - JAMBATAN.y) < .5 && x > 17.5 && x < 22.5);
const air = (x, y) => x > TEBING[0] + alun(y) && x < TEBING[1] + alun(y) && !atasPapan(x, y);
const MANCING = { jeti: { x: 19.95, y: 13, bx: 20.95, by: 12.75, arah: 1 }, hutan: { x: 22.4, y: 20.3, bx: 20.7, by: 20.6, arah: -1 } };
const POKOK = [['kelapa',1.4,1.6],['rimbun',6.2,.7],['pisang',8.9,1],['rimbun',12.9,1.2],['kelapa',17.5,2.4],['durian',1.3,4.8],['pisang',1.2,8.4],['rimbun',1.5,11.8],['kelapa',2.4,15.4],['rimbun',1.8,18.6],['kelapa',2.8,22.6],['pisang',7.2,12.4],['kelapa',8.8,16.4],['rimbun',13.6,14.8],['kelapa',16.4,15.2],['kelapa',17.2,10.8],['durian',17,18.6],['semak',16.6,24.6],['rimbun',6.4,23.8],['pisang',7.9,25.1],['semak',14.2,24.8],
  ['semak',2.6,4],['semak',12.5,3.1],['semak',13.4,6.6],['semak',3.4,20.2],['semak',7.1,19.2],['semak',11.1,21.3],['semak',3.4,14],['semak',16.9,3.4],['semak',14.6,12.2],['semak',9.6,13.7],
  ['durian',24.8,1.6],['buluh',23.4,3.2],['kelapa',25,4.8],['rimbun',23.2,6],['buluh',24.7,7.6],['buluh',23.1,8.8],['rimbun',25.1,10.4],['durian',23,11.6],['rimbun',24.9,13.2],['buluh',25.2,16],['kelapa',24.7,18.2],['rimbun',25.1,20.2],['buluh',23.9,21.9],['pisang',25.2,23],['rimbun',23.2,24.2]];
