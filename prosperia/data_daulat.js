/* DAULAT - Empayar Melaka: nombor dan nama kempen. data.js kekal untuk Prosperia lama.
   DATA.pakai(mod) menukar isi BANGUNAN, RUMAH, TAHAP dan RAKAN di tempat yang sama, jadi modul lain tak perlu tahu mod mana.
   Semua tarikh, harga dan rakan dagang di sini ialah reka bentuk senario, bukan catatan sejarah. */
(function (G) {
'use strict';
const D = G.DATA, L = D.BANGUNAN, salin = o => JSON.parse(JSON.stringify(o));
const u = (k, o) => ({ ...salin(L[k]), ...o });
const DAULAT = {
  // barang pelabuhan (port: 1) cuma muncul dalam Dagang selepas Rumah Syahbandar dibuka
  BARANG: { ...salin(D.BARANG), timah: { nama: 'Timah', harga: 30, simpan: 10, port: 1 }, lada: { nama: 'Lada', harga: 28, simpan: 20, port: 1 }, kain: { nama: 'Kain', harga: 40, simpan: 20, port: 1 } },
  tempat: 'Muara Melaka', gelaran: 'DAULAT', arkib: 'Warkah Rakyat', tahunMula: 1400, setahun: 360,
  BANGUNAN: {
    jalan: u('jalan', { d: 'Seret untuk sambung. Atas sungai jadi jambatan kayu.' }),
    rumah: u('rumah', { d: 'Keluarga baru menetap di sini. Mereka makan dari pasar yang bersambung jalan.' }),
    pasar: u('pasar', { nama: 'Pasar Muara', d: 'Stor dan tempat beli makanan. Semua rumah kena bersambung ke sini.' }),
    nelayan: u('nelayan', { d: 'Tangkap ikan. Letak rapat dengan laut atau sungai.' }),
    sawah: u('sawah', { d: 'Tanam padi atas tanah subur di tebing timur.' }),
    kilangpadi: u('kilangpadi', { nama: 'Lesung Padi', kos: 900, papan: 8, d: 'Tumbuk padi jadi beras.' }),
    pembalak: u('pembalak', { nama: 'Tempat Balak' }),
    kilangpapan: u('kilangpapan', { nama: 'Bengkel Papan', d: 'Belah balak jadi papan untuk membina.' }),
    kuari: u('kuari', { nama: 'Kuari Batu', d: 'Pecah batu untuk tapak bangunan. Letak di kawasan berbatu.' }),
    gudang: u('gudang', { nama: 'Gudang Kayu', d: 'Stor besar. Hantar barang ke pengkalan dan bengkel.' }),
    jeti: u('jeti', { nama: 'Pengkalan Dagang', d: 'Kapal saudagar berlabuh di sini.' }),
    warung: u('warung', { nama: 'Gerai Makan', d: 'Tempat orang berkumpul dan dengar berita.' }),
    surau: u('surau', { nama: 'Surau Kayu' }),
    balai: { nama: 'Balai Penghadapan', s: 3, kos: 1800, papan: 20, batu: 8, had: 1, kat: 'istana', tempat: 'bukit', perlu: { tahap: 1, bukit: 1 }, d: 'Balai kayu untuk menerima utusan. Cuma atas Bukit Diraja.' },
    syahbandar: { nama: 'Rumah Syahbandar', s: 2, kos: 1600, papan: 16, batu: 8, kerja: 4, had: 1, kat: 'awam', perlu: { tahap: 1, utusan: 1 }, d: 'Buka pelabuhan kepada kapal dari banyak negeri, dan tetapkan duti serta yuran.' },
    tumpangan: { nama: 'Rumah Tumpangan', s: 2, kos: 900, papan: 10, kerja: 3, kat: 'awam', perlu: { port: 1 }, d: 'Saudagar singgah lebih lama dan berniaga lebih banyak.' },
    api: { nama: 'Menara Api', s: 2, kos: 1100, papan: 8, batu: 10, kerja: 1, had: 1, kat: 'awam', tempat: 'air', perlu: { port: 1 }, d: 'Kapal nampak muara dari jauh. Kurangkan bahaya selat.' },
    limbungan: { nama: 'Limbungan', s: 3, kos: 1900, papan: 20, batu: 4, kerja: 5, had: 1, kat: 'awam', tempat: 'pantai', perlu: { port: 1 }, d: 'Bina lancang untuk mengiringi kapal dagang.' },
    lombong: { nama: 'Lombong Timah', s: 2, kos: 1500, papan: 10, kerja: 4, kitar: 34, keluar: { timah: 3 }, gerobak: 1, kat: 'hasil', tempat: 'batu', perlu: { port: 1 }, d: 'Gali timah di kawasan berbatu. Dicari saudagar Gujarat dan Jawa.' },
    berek: { nama: 'Berek Hulubalang', s: 3, kos: 1200, papan: 24, batu: 6, had: 1, kat: 'kubu', perlu: { tahap: 2 }, d: 'Latih dan rawat pasukan. Di sini mereka berkumpul bila loceng berbunyi.' },
    gelanggang: { nama: 'Gelanggang Silat', s: 3, kos: 900, papan: 8, batu: 6, had: 1, kat: 'kubu', perlu: { tahap: 2 }, d: 'Semua pasukan 15% lebih kuat.' },
    kandang: { nama: 'Kandang Gajah', s: 3, kos: 1800, papan: 30, had: 1, kat: 'kubu', perlu: { tahap: 3 }, d: 'Membolehkan satu pasukan gajah perang.' },
    perigi: { nama: 'Perigi', s: 1, kos: 160, papan: 3, batu: 4, kat: 'awam', jejari: 8, perlu: { tahap: 1 }, d: 'Api dalam 8 petak dipadamkan terus. Rumah yang dekat kurang kena demam.' },
    kawal: { nama: 'Menara Kawal', s: 2, kos: 700, papan: 10, kerja: 1, kat: 'kubu', perlu: { tahap: 1 }, d: 'Jaga kuala. Dalam 17 petak dari pengkalan, ia kurangkan bahaya selat.' },
    kububatu: { nama: 'Kubu Batu', s: 3, kos: 4200, papan: 20, batu: 60, kerja: 3, had: 2, kat: 'kubu', perlu: { tahap: 4 }, d: 'Meriam di atas kubu menembak musuh dalam 9 petak.' },
    pagar: { nama: 'Pagar Kayu', s: 1, kos: 20, papan: 1, kat: 'kubu', perlu: { tahap: 1 }, d: 'Seret untuk bina. Atas jalan jadi pintu gerbang.' },
    istana: { nama: 'Istana Kayu', s: 4, kos: 4500, papan: 45, batu: 20, had: 1, kat: 'istana', tempat: 'bukit', perlu: { tahap: 2, balai: 1 }, d: 'Tempat baginda, keluarga dan pembesar.' },
    masjid: { nama: 'Masjid Kayu', s: 3, kos: 2600, papan: 30, batu: 16, kerja: 3, had: 1, kat: 'awam', jejari: 14, perlu: { tahap: 2 }, d: 'Masjid beratap tumpang untuk seluruh bandar. Kestabilan naik ikut rumah yang dekat.' },
    madrasah: { nama: 'Madrasah', s: 2, kos: 1400, papan: 16, batu: 6, kerja: 3, had: 2, kat: 'awam', perlu: { tahap: 2 }, d: 'Guru dan pelajar mengkaji ilmu baru untuk negeri.' },
    pengadilan: { nama: 'Balai Temenggung', s: 2, kos: 1300, papan: 14, batu: 6, kerja: 3, had: 1, kat: 'awam', perlu: { tahap: 2 }, d: 'Tempat aduan dan rondaan malam. Jenayah berkurang.' },
    kgjawa: { nama: 'Kampung Jawa', s: 3, kos: 1200, papan: 18, had: 1, kat: 'awam', perlu: { kaum: 'jawa' }, d: 'Rumah joglo dan bengkel saudagar Jawa.' },
    kggujarat: { nama: 'Kampung Gujarat', s: 3, kos: 1200, papan: 12, batu: 10, had: 1, kat: 'awam', perlu: { kaum: 'gujarat' }, d: 'Rumah gudang dan kedai kain saudagar Gujarat.' },
    kgcina: { nama: 'Kampung Cina', s: 3, kos: 1200, papan: 12, batu: 10, had: 1, kat: 'awam', perlu: { kaum: 'cina' }, d: 'Rumah kedai dan gudang tembikar saudagar Cina.' },
    besi: { nama: 'Tukang Besi', s: 2, kos: 1300, papan: 12, batu: 8, kerja: 3, had: 1, kat: 'awam', perlu: { tahap: 2 }, d: 'Alat yang baik. Semua tempat kerja 6% lebih laju dan pasukan 10% lebih kuat.' },
    pustaka: { nama: 'Pustaka', s: 2, kos: 2000, papan: 20, batu: 10, kerja: 2, had: 1, kat: 'awam', perlu: { tahap: 3 }, d: 'Kitab dan hikayat disalin di sini. Kajian ilmu 35% lebih cepat.' },
    penjara: { nama: 'Penjara', s: 2, kos: 1000, papan: 8, batu: 22, kerja: 2, had: 1, kat: 'awam', perlu: { tahap: 3 }, d: 'Penjenayah ditahan selepas dibicarakan. Jenayah berkurang.' },
    taman: { nama: 'Taman Istana', s: 3, kos: 2200, papan: 10, batu: 24, had: 1, kat: 'awam', perlu: { tahap: 3 }, d: 'Kolam dan bunga untuk semua orang. Kestabilan hingga +3 kalau rumah dekat.' },
    loji: { nama: 'Loji Saudagar', s: 3, kos: 2400, papan: 20, batu: 16, kerja: 3, had: 1, kat: 'awam', perlu: { tahap: 4 }, d: 'Gudang untuk saudagar asing. Lebih banyak kapal, dan pesaing boleh diajak berkongsi.' },
    pintuair: { nama: 'Pintu Air', s: 1, kos: 450, papan: 8, batu: 8, had: 3, kat: 'hasil', tempat: 'sungai', perlu: { tahap: 2 }, d: 'Letak di tepi sungai, kemudian sambung terusan ke sawah.' },
    terusan: { nama: 'Terusan', s: 1, kos: 60, batu: 1, kat: 'hasil', perlu: { tahap: 2 }, d: 'Seret dari Pintu Air. Sawah yang dekat 25% lebih laju dan tahan kemarau. Api juga mudah dipadam.' },
    kelapa: u('kelapa', {}), ketapang: { nama: 'Pokok Rendang', s: 1, kos: 40, kat: 'hias', pokok: 1, d: 'Teduhkan jalan dan laman.' }, halia: u('halia', { nama: 'Bunga Kantan' }),
  },
  RUMAH: [salin(D.RUMAH[0]), salin(D.RUMAH[1]), { nama: 'Rumah Berada', muat: 14, cukai: 2.3, kos: 700, papan: 14, batu: 8, tahap: 2 }, { nama: 'Rumah Pembesar', muat: 18, cukai: 3, kos: 1800, papan: 26, batu: 18, tahap: 3 }],
  TAHAP: [
    { nama: 'Perkampungan', d: 'Beberapa keluarga nelayan di muara sungai.' },
    { nama: 'Pekan', syarat: { rumah: 9, makan: 30, tahan: 60, niaga: 2 }, d: 'Bukit Diraja boleh ditempah dan utusan pertama datang.' },
    { nama: 'Negeri', syarat: { syahbandar: 1, rumah: 14, lawat: 8, hasil: 1200, hati: 60 }, d: 'Pelabuhan yang dikenali seluruh selat.' },
    { nama: 'Kesultanan', syarat: { istana: 1, jawat: 5, waris: 1, ikat: 2, hati: 65 }, d: 'Istana, pembesar dan perjanjian antara kerajaan.' },
    { nama: 'Empayar', syarat: { wil: 2, menang: 3, pas: 4, hati: 70 }, d: 'Armada, wilayah dan naungan.' },
    { nama: 'Kuasa Dunia', syarat: { pang: 3, pengaruh: 90, hati: 75 }, d: 'Pangkalan dagang di seberang lautan.' },
  ],
  RAKAN: { nama: 'Saudagar Selat', kapal: 'Bayu Selatan', d: 'Saudagar yang singgah ikut angin. Suka beras, bawa papan dan batu.', suka: { beras: 1.15, ikan: 1, padi: .85, balak: .9, papan: .95, batu: .95, timah: .8, lada: .8, kain: .8 }, selang: 70, sauh: 14, muatan: 40, untungJual: 1.35 },
  // utusan pertama: satu kali sahaja setiap kempen
  UTUSAN: { dari: 'Pasai', nama: 'Utusan Pasai', tunggu: 15, beras: 12, harga: 36, restuJual: 2, restuSimpan: 5 },
  AMARAN: { bawah: .12, pulih: .35, lantai: 4, rehat: 120 },   // stok makanan setiap penduduk
};
const ASAL = { BARANG: salin(D.BARANG), tempat: 'Teluk Bayu', gelaran: 'Prosperia', arkib: 'Arkib Teluk Bayu', BANGUNAN: salin(D.BANGUNAN), RUMAH: salin(D.RUMAH), TAHAP: salin(D.TAHAP), RAKAN: { kapal: 'Bayu Selatan', ...salin(D.RAKAN) } };
const SET = { daulat: DAULAT, prosperia: ASAL };
D.set = mod => SET[mod == 'daulat' ? 'daulat' : 'prosperia'];
D.pakai = mod => { mod = mod == 'daulat' ? 'daulat' : 'prosperia'; if (D.mod == mod) return; D.mod = mod; const s = SET[mod]; for (const k of ['BARANG', 'BANGUNAN', 'RAKAN']) { for (const q in D[k]) delete D[k][q]; Object.assign(D[k], s[k]); } for (const k of ['RUMAH', 'TAHAP']) { D[k].length = 0; D[k].push(...s[k]); } D.ini = s; };
D.duit = n => D.mod == 'daulat' ? Math.round(n).toLocaleString('en-US') + ' keping' : 'RM' + Math.round(n).toLocaleString('en-US');
D.pakai('prosperia');
})(typeof globalThis !== 'undefined' ? globalThis : self);
