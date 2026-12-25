'use strict';
// Semua isi game yang senang ditambah: tanaman, orang kampung, dialog.
const TANAM = {
  bayam:    { nama: 'Bayam',    benih: 10, jual: 24,  hari: 2 },
  cili:     { nama: 'Cili',     benih: 28, jual: 30,  hari: 4, ulang: 2 },
  jagung:   { nama: 'Jagung',   benih: 35, jual: 98,  hari: 5 },
  tembikai: { nama: 'Tembikai', benih: 50, jual: 145, hari: 6 },
  nanas:    { nama: 'Nanas',    benih: 65, jual: 205, hari: 8 },
};
const ORANG = {
  abu: { nama: 'Pak Abu', suka: 'jagung', rupa: 'abu',
    pagi: [10, 7.5], petang: [6.5, 13.5],
    ganjaran: 'Pak Abu bagi tin siram besar dia. Sekarang sekali siram kena petak sebelah kiri dan kanan juga.',
    cerita: [
      'Oh, kau yang ambil tanah arwah Tok Man? Baguslah. Lama sangat tanah tu tidur. Mula dengan bayam dulu, dua hari dah boleh kutip.',
      'Dulu aku dengan Tok Man bertanam sebelah-sebelah. Tiap petang kami lawan jagung siapa lagi tinggi. Dia selalu menang. Aku tak pernah mengaku.',
      'Nah, ambil tin siram ni. Tok Man yang punya sebenarnya. Aku pinjam tahun 1998. Segan nak pulangkan, sampai dia dah tak ada.',
      'Anak aku ajak pindah bandar. Rumah ada lif katanya. Aku tanya, kat situ jagung tumbuh tingkat berapa? Dia gelak. Aku tak gelak pun.',
      'Aku dah jawab kat anak aku: tak jadi pindah. Tengok kebun kau ni, rasa macam Tok Man ada balik. Esok aku tanam jagung. Kita lawan.'],
    bual: ['Tanah kering, jangan tangguh siram. Pokok tak pandai merajuk, dia terus tak naik.', 'Cili tu sekali tanam, banyak kali kutip. Orang malas pun boleh kaya.', 'Kalau langit gelap pagi-pagi, simpan tenaga kau. Hujan tolong siram.', 'Pinggang aku ni lagi tepat dari ramalan cuaca.'] },
  senah: { nama: 'Mak Cik Senah', suka: 'cili', rupa: 'senah',
    pagi: [15.5, 7.6], petang: [11.5, 8.5],
    ganjaran: 'Mak Cik Senah nak belanja: nasi lemak percuma sekali setiap hari kat warung.',
    cerita: [
      'Budak baru! Kurusnya. Meh singgah warung, nasi lemak mak cik ni boleh bagi tenaga sampai petang.',
      'Sambal mak cik ni orang bandar pun cari. Rahsianya cili kampung. Cili pasar borong tu pedas je, cerita tak ada.',
      'Kau dah macam anak sendiri. Lepas ni sekali sehari makan je, jangan bayar. Kalau kau bayar, mak cik kecik hati.',
      'Arwah suami mak cik yang bina warung ni. Meja hijau tu dia cat sendiri. Tak rata. Sebab tu mak cik tak pernah tukar.',
      'Ada orang nak beli warung ni, nak buat kafe. Mak cik tanya, kopi berapa? Lima belas ringgit. Mak cik suruh dia balik.'],
    bual: ['Makan dulu baru kerja. Terbalik nanti pengsan tepi batas.', 'Pasar malam hari ketujuh tu ramai orang luar datang. Harga pun naik.', 'Aina tu rajin mengajar, tapi makan selalu lupa. Tolong tengok-tengokkan.', 'Pak Abu kalau kata tak lapar, maksudnya bungkus dua.'] },
  aina: { nama: 'Cikgu Aina', suka: 'tembikai', rupa: 'aina',
    pagi: [13.5, 13], petang: [10.5, 11.5],
    ganjaran: 'Cikgu Aina dan murid dia lukis papan tanda untuk kau. Semua hasil sekarang laku 10% lebih mahal.',
    cerita: [
      'Hai! Saya Aina, cikgu baru. Saya pun baru sebulan kat sini. Malam pertama saya tak boleh tidur, katak bising sangat.',
      'Murid saya ada sebelas orang je. Kalau jadi sembilan, sekolah kena tutup. Saya kira diorang tiap pagi, takut kurang.',
      'Budak-budak lukis papan tanda untuk kebun awak! Yang macam ubi tu sebenarnya muka awak. Jangan cakap apa-apa ya.',
      'Saya dapat surat tukar ke bandar. Sekolah besar, dekat rumah mak. Itu yang saya minta dulu. Sekarang saya simpan je dalam laci.',
      'Ada dua keluarga pindah masuk! Diorang nampak kebun awak masa pasar malam. Murid saya tiga belas sekarang. Surat tu saya dah koyak.'],
    bual: ['Murid saya tanya kenapa nanas ada mahkota. Saya jawab sebab dia raja buah. Betul ke?', 'Tembikai sejuk lepas mengajar... itu cita-cita hidup saya.', 'Kalau awak nampak kapur biru merata, itu bukan saya. Itu Adik Mat.', 'Senja kat tepi sungai cantik kan? Kat bandar saya nampak tembok je.'] },
};
const BENDA = [ // x,y = petak atas; semua bangunan 2x2 petak; pintu = tempat berdiri
  { id: 'rumah',   art: 'rumah_0', x: 3,  y: 2,  pintu: [3.6, 4.35], nama: 'Rumah' },
  { id: 'kedai',   art: 'kedai',   x: 9,  y: 2,  pintu: [9.6, 4.35], nama: 'Kedai runcit' },
  { id: 'warung',  art: 'warung',  x: 13, y: 5,  pintu: [13.7, 7.35], nama: 'Warung Mak Cik Senah' },
  { id: 'pasar',   art: 'pasar',   x: 11, y: 9,  pintu: [11.6, 11.35], nama: 'Pasar malam' },
  { id: 'sekolah', art: 'sekolah', x: 14, y: 14, pintu: [14.6, 16.35], nama: 'Sekolah' },
  { id: 'surau',   art: 'surau',   x: 5,  y: 15, pintu: [5.6, 17.35], nama: 'Surau' },
];
const POKOK = [['kelapa',1.4,1.6],['rimbun',6.6,1.3],['kelapa',7.6,2.6],['rimbun',12.6,2.2],['kelapa',15.4,2.6],['rimbun',1.3,4.8],['kelapa',1.2,8.4],['rimbun',1.4,12.2],['kelapa',2.6,14.6],['rimbun',2.4,17.8],['kelapa',9.4,14.8],['rimbun',10.6,17.4],['rimbun',15.4,10.6],['kelapa',15.6,12.6],['kelapa',8.6,18.4],['rimbun',17.0-.6,18.2],['kelapa',4.2,12.6],['rimbun',12.4,.8]];
const BATAS = { x: 3, y: 6, w: 6, h: 4 };
