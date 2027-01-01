/* DAULAT - Empayar Melaka: nombor dan nama kempen. data.js kekal untuk Prosperia lama.
   DATA.pakai(mod) menukar isi BANGUNAN, RUMAH, TAHAP dan RAKAN di tempat yang sama, jadi modul lain tak perlu tahu mod mana.
   Semua tarikh, harga dan rakan dagang di sini ialah reka bentuk senario, bukan catatan sejarah. */
(function (G) {
'use strict';
const D = G.DATA, L = D.BANGUNAN, salin = o => JSON.parse(JSON.stringify(o));
const u = (k, o) => ({ ...salin(L[k]), ...o });
const DAULAT = {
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
    kelapa: u('kelapa', {}), ketapang: { nama: 'Pokok Rendang', s: 1, kos: 40, kat: 'hias', pokok: 1, d: 'Teduhkan jalan dan laman.' }, halia: u('halia', { nama: 'Bunga Kantan' }),
  },
  RUMAH: [salin(D.RUMAH[0]), salin(D.RUMAH[1])],
  TAHAP: [
    { nama: 'Perkampungan', d: 'Beberapa keluarga nelayan di muara sungai.' },
    { nama: 'Pekan', syarat: { rumah: 9, makan: 30, tahan: 60, niaga: 2 }, d: 'Bukit Diraja boleh ditempah dan utusan pertama datang.' },
    { nama: 'Negeri', nanti: 1, d: 'Syahbandar, galangan kapal dan cukai pelabuhan.' },
    { nama: 'Kesultanan', nanti: 1, d: 'Istana, pembesar dan perjanjian antara kerajaan.' },
    { nama: 'Empayar', nanti: 1, d: 'Armada, wilayah dan naungan.' },
    { nama: 'Kuasa Dunia', nanti: 1, d: 'Pangkalan dagang di seberang lautan.' },
  ],
  RAKAN: { nama: 'Saudagar Selat', kapal: 'Bayu Selatan', d: 'Saudagar yang singgah ikut angin. Suka beras, bawa papan dan batu.', suka: { beras: 1.15, ikan: 1, padi: .85, balak: .9, papan: .95, batu: .95 }, selang: 70, sauh: 14, muatan: 40, untungJual: 1.35 },
  // utusan pertama: satu kali sahaja setiap kempen
  UTUSAN: { dari: 'Pasai', nama: 'Utusan Pasai', tunggu: 15, beras: 12, harga: 36, restuJual: 2, restuSimpan: 5 },
  AMARAN: { bawah: .12, pulih: .35, lantai: 4, rehat: 120 },   // stok makanan setiap penduduk
};
const ASAL = { tempat: 'Teluk Bayu', gelaran: 'Prosperia', arkib: 'Arkib Teluk Bayu', BANGUNAN: salin(D.BANGUNAN), RUMAH: salin(D.RUMAH), TAHAP: salin(D.TAHAP), RAKAN: { kapal: 'Bayu Selatan', ...salin(D.RAKAN) } };
const SET = { daulat: DAULAT, prosperia: ASAL };
D.set = mod => SET[mod == 'daulat' ? 'daulat' : 'prosperia'];
D.pakai = mod => { mod = mod == 'daulat' ? 'daulat' : 'prosperia'; if (D.mod == mod) return; D.mod = mod; const s = SET[mod]; for (const k of ['BANGUNAN', 'RAKAN']) { for (const q in D[k]) delete D[k][q]; Object.assign(D[k], s[k]); } for (const k of ['RUMAH', 'TAHAP']) { D[k].length = 0; D[k].push(...s[k]); } D.ini = s; };
D.duit = n => D.mod == 'daulat' ? Math.round(n).toLocaleString('en-US') + ' keping' : 'RM' + Math.round(n).toLocaleString('en-US');
D.pakai('prosperia');
})(typeof globalThis !== 'undefined' ? globalThis : self);
