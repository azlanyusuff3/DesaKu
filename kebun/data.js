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
const item = j => TANAM[j] || IKAN[j];
// x,y = petak atas, s = saiz tapak (petak). Pintu = tempat kau berdiri.
const BENDA = [
  { id: 'rumah',   art: 'rumah_0', x: 3,    y: 2,    s: 2,   nama: 'Rumah' },
  { id: 'kedai',   art: 'kedai',   x: 9.5,  y: 1.5,  s: 2.4, nama: 'Kedai runcit' },
  { id: 'warung',  art: 'warung',  x: 14,   y: 5,    s: 2.4, nama: 'Warung Mak Cik Senah' },
  { id: 'pasar',   art: 'pasar',   x: 11.5, y: 8.5,  s: 2.8, nama: 'Pasar malam' },
  { id: 'surau',   art: 'surau',   x: 4,    y: 17.5, s: 2.8, nama: 'Surau' },
  { id: 'sekolah', art: 'sekolah', x: 12.5, y: 19,   s: 3.5, nama: 'Sekolah' },
  { id: 'rAbu',    art: 'rumah_0', x: 4,    y: 12,   s: 2,   nama: 'Rumah Pak Abu', org: 'abu' },
  { id: 'rSenah',  art: 'rumah_1', x: 14.5, y: 1.5,  s: 2,   nama: 'Rumah Mak Cik Senah', org: 'senah' },
  { id: 'rAina',   art: 'rumah_1', x: 8.5,  y: 20.5, s: 2,   nama: 'Rumah Cikgu Aina', org: 'aina' },
];
for (const b of BENDA) b.pintu = [b.x + b.s * .32, b.y + b.s + .35];
const BATAS = { x: 3, y: 6, w: 6, h: 4 };
const JALAN = [
  [[3.6, 4.75], [10.3, 4.75], [10.7, 5.6], [10.7, 16.6], [10.9, 17]],
  [[10.7, 7.9], [14.8, 7.9]], [[15.1, 7.9], [17.3, 6], [17.2, 4.1], [15.1, 4.1]], [[10.7, 11.8], [12.5, 11.8]],
  [[10.7, 13], [18.3, 13]], [[4.7, 14.7], [10.7, 14.9]],
  [[10.9, 17], [18.3, 17]], [[21.7, 17], [23.4, 17], [23.2, 19.2], [22.7, 20.2]], [[23.4, 17], [23.7, 14.4]],
  [[10.9, 17], [8, 18.4], [7.7, 20.6], [5, 20.8]], [[10.9, 17], [11.5, 19.4], [11.5, 22.95], [13.7, 22.95]], [[9.2, 22.95], [11.5, 22.95]],
];
// tebing sungai: beralun sikit
const alun = y => .28 * Math.sin(y * .9) + .12 * Math.sin(y * 2.3), TEBING = [18.4, 21.6];
const JETI = { y: 13, x0: 17.9, x1: 20.2 }, JAMBATAN = { y: 17, x0: 17.9, x1: 22.1 };
const atasPapan = (x, y) => (Math.abs(y - JETI.y) < .5 && x > 17.5 && x < JETI.x1) || (Math.abs(y - JAMBATAN.y) < .5 && x > 17.5 && x < 22.5);
const air = (x, y) => x > TEBING[0] + alun(y) && x < TEBING[1] + alun(y) && !atasPapan(x, y);
const MANCING = { jeti: { x: 19.95, y: 13, bx: 20.95, by: 12.75, arah: 1 }, hutan: { x: 22.4, y: 20.3, bx: 20.7, by: 20.6, arah: -1 } };
const POKOK = [['kelapa',1.4,1.6],['rimbun',6.7,1.3],['kelapa',7.9,2.5],['rimbun',12.9,1.2],['kelapa',17.5,2.4],['rimbun',1.3,4.8],['kelapa',1.2,8.4],['rimbun',1.5,11.8],['kelapa',2.4,15.4],['rimbun',1.8,18.6],['kelapa',2.8,22.6],['rimbun',7.4,12.4],['kelapa',8.8,16.4],['rimbun',13.6,14.8],['kelapa',16.4,15.2],['kelapa',17.2,10.8],['rimbun',17,19.6],['kelapa',17.2,23.4],['rimbun',6.4,23.8],['kelapa',10.6,24.6],['rimbun',16.4,25],
  ['rimbun',24.8,1.6],['rimbun',23.4,3.2],['kelapa',25,4.8],['rimbun',23.2,6],['rimbun',24.7,7.6],['kelapa',23.1,8.8],['rimbun',25.1,10.4],['rimbun',23,11.6],['rimbun',24.9,13.2],['rimbun',25.2,16],['kelapa',24.7,18.2],['rimbun',25.1,20.2],['rimbun',23.9,21.9],['kelapa',25.2,23],['rimbun',23.2,24.2]];
