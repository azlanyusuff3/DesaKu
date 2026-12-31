/* Prosperia: semua nombor permainan. Ubah imbangan di sini, bukan dalam sim.js. */
(function (G) {
'use strict';
const BARANG = {
  ikan: { nama: 'Ikan', harga: 14, runcit: 9, simpan: 8 },
  padi: { nama: 'Padi', harga: 9, simpan: 0 },
  beras: { nama: 'Beras', harga: 24, runcit: 14, simpan: 6 },
  balak: { nama: 'Balak', harga: 12, simpan: 0 },
  papan: { nama: 'Papan', harga: 22, simpan: 20 },
  batu: { nama: 'Batu', harga: 20, simpan: 10 },
};
// s saiz petak, kerja pekerja, kitar saat, masuk/keluar setiap kitar, gerobak bilangan kereta, simpan muatan stor setiap barang
const BANGUNAN = {
  jalan: { nama: 'Jalan', s: 1, kos: 20, kat: 'jalan', d: 'Seret untuk sambung. Atas sungai jadi jambatan.' },
  rumah: { nama: 'Rumah', s: 2, kos: 350, papan: 5, kat: 'rumah', d: 'Tempat tinggal. Penduduk makan dari pasar yang bersambung jalan.' },
  pasar: { nama: 'Pasar', s: 3, kos: 1800, papan: 15, batu: 6, kerja: 2, stor: 60, gerobak: 2, kat: 'awam', d: 'Stor dan tempat beli makanan. Semua rumah kena bersambung ke sini.' },
  nelayan: { nama: 'Bangsal Nelayan', s: 2, kos: 600, papan: 6, kerja: 3, kitar: 20, keluar: { ikan: 4 }, gerobak: 1, kat: 'hasil', tempat: 'air', d: 'Tangkap ikan. Letak rapat dengan laut atau sungai.' },
  sawah: { nama: 'Sawah Padi', s: 3, kos: 500, papan: 2, kerja: 3, kitar: 36, keluar: { padi: 8 }, gerobak: 1, kat: 'hasil', tempat: 'subur', d: 'Tanam padi atas tanah subur di seberang sungai.' },
  kilangpadi: { nama: 'Kilang Padi', s: 2, kos: 1200, papan: 10, kerja: 3, kitar: 18, masuk: { padi: 4 }, keluar: { beras: 4 }, gerobak: 1, kat: 'hasil', d: 'Tukar padi jadi beras.' },
  pembalak: { nama: 'Kem Balak', s: 2, kos: 700, papan: 4, kerja: 3, kitar: 24, keluar: { balak: 3 }, gerobak: 1, kat: 'hasil', tempat: 'hutan', d: 'Tebang dan tanam semula. Letak dekat hutan.' },
  kilangpapan: { nama: 'Kilang Papan', s: 2, kos: 1400, papan: 8, kerja: 3, kitar: 16, masuk: { balak: 2 }, keluar: { papan: 3 }, gerobak: 1, kat: 'hasil', d: 'Gergaji balak jadi papan untuk membina.' },
  kuari: { nama: 'Kuari Batu', s: 2, kos: 1600, papan: 10, kerja: 4, kitar: 28, keluar: { batu: 3 }, gerobak: 1, kat: 'hasil', tempat: 'batu', d: 'Pecah batu. Letak di kawasan berbatu.' },
  gudang: { nama: 'Gudang', s: 3, kos: 1600, papan: 14, batu: 10, kerja: 2, stor: 150, gerobak: 2, kat: 'awam', perlu: { pop: 40 }, d: 'Stor besar. Hantar barang ke jeti dan kilang.' },
  jeti: { nama: 'Jeti Dagang', s: 3, kos: 2400, papan: 20, kerja: 2, stor: 60, gerobak: 1, had: 1, kat: 'awam', tempat: 'pantai', d: 'Kapal dagang berlabuh di sini.' },
  warung: { nama: 'Warung', s: 2, kos: 800, papan: 6, kerja: 2, kat: 'awam', jejari: 10, d: 'Tempat lepak. Perlu untuk rumah kedai.' },
  surau: { nama: 'Surau', s: 2, kos: 1200, papan: 8, batu: 8, kerja: 1, kat: 'awam', jejari: 12, perlu: { pop: 40 }, d: 'Pusat komuniti untuk rumah sekeliling.' },
  menara: { nama: 'Menara Air', s: 2, kos: 900, papan: 4, batu: 8, kerja: 1, kat: 'awam', jejari: 10, perlu: { tahap: 1 }, d: 'Bekal air bersih. Perlu untuk rumah kedai.' },
  klinik: { nama: 'Klinik', s: 2, kos: 1500, papan: 10, batu: 10, kerja: 2, kat: 'awam', jejari: 12, perlu: { tahap: 1 }, d: 'Penduduk baru pindah masuk dua kali lebih laju.' },
  sekolah: { nama: 'Sekolah', s: 3, kos: 2200, papan: 14, batu: 12, kerja: 3, kat: 'awam', jejari: 14, perlu: { tahap: 1 }, d: 'Rumah sekeliling bayar cukai lebih 25%.' },
  hujan: { nama: 'Pokok Hujan', s: 1, kos: 40, kat: 'hias', pokok: 1, d: 'Teduhkan jalan dan taman.' },
  kelapa: { nama: 'Pokok Kelapa', s: 1, kos: 40, kat: 'hias', pokok: 8, d: 'Cantik tepi pantai.' },
  halia: { nama: 'Halia Bara', s: 1, kos: 25, kat: 'hias', pokok: 6, d: 'Bunga merah untuk lorong.' },
};
const RUMAH = [
  { nama: 'Pondok Nipah', muat: 5, cukai: 1.2 },
  { nama: 'Rumah Kampung', muat: 10, cukai: 1.8, kos: 200, papan: 4, batu: 2 },
  { nama: 'Rumah Kedai', muat: 24, cukai: 3, kos: 600, papan: 8, batu: 8, tahap: 1 },
];
const TAHAP = [
  { nama: 'Kampung Nelayan', d: 'Sampan, pondok nipah dan jalan tanah merah.' },
  { nama: 'Pekan Pasar', pop: 80, jualan: 2000, d: 'Rumah kedai, jalan batu, menara air dan sekolah.' },
  { nama: 'Pelabuhan Industri', pop: 12600, nanti: 1, d: 'Gudang besar, kren kontena, kilang dan flat.' },
  { nama: 'Metropolis Moden', pop: 245800, nanti: 1, d: 'Menara kaca, MRT, marina dan taman tepi air.' },
];
const RAKAN = { nama: 'Kota Selat', d: 'Kota dagang seberang laut. Suka beras, bekalkan papan dan batu.', suka: { beras: 1.15, ikan: 1, padi: .85, balak: .9, papan: .95, batu: .95 }, selang: 70, sauh: 14, muatan: 40, untungJual: 1.35 };
const SEBERANG = { jalan: 120, papan: 1 };   // jambatan setiap petak
G.DATA = { BARANG, BANGUNAN, RUMAH, TAHAP, RAKAN, SEBERANG, LOT: 8, MAKAN: .16 / 60, LAJU: 1.6, LANGKAH: .25 };
})(typeof globalThis !== 'undefined' ? globalThis : self);
