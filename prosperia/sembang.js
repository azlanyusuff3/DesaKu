/* Prosperia: group chat penduduk. Tiada DOM. Cakap ikut keadaan sebenar bandar; pilihan jawapan kau jadi janji yang diingat.
   Keadaan disimpan dalam S.smb. Satu topik, satu soalan sahaja, lepas tu diorang diam sampai topik lain. */
(function (G) {
'use strict';
const M = G.SIM, D = G.DATA, B = D.BANGUNAN;
const WATAK = {
  senah: { nama: 'Mak Cik Senah', w: '#f2b64b', di: ['warung', 'pasar'] },
  abu: { nama: 'Pak Abu', w: '#a9c977', di: ['sawah'] },
  aina: { nama: 'Cikgu Aina', w: '#f0b8a0', di: ['sekolah'] },
  din: { nama: 'Din Nelayan', w: '#7cc6d6', di: ['nelayan', 'jeti'] },
  yati: { nama: 'Kak Yati', w: '#e59b8b', di: ['pasar'] },
  farid: { nama: 'Farid', w: '#c9b18c', di: ['kilangpapan', 'kilangpadi', 'pembalak', 'kuari', 'gudang'] },
  lina: { nama: 'Lina', w: '#b9b4e0', di: [] },
};
const ada = k => M.S.b.some(b => b.k == k), kira = k => M.S.b.filter(b => b.k == k).length;
function rujuk() { const S = M.S, rm = S.b.filter(b => b.k == 'rumah'), j = M.kerja; return { S, rm, pop: M.pop(), ikan: M.jumlah('ikan'), beras: M.jumlah('beras'), papan: M.jumlah('papan'), makan: M.jumlah('ikan') + M.jumlah('beras'), lapar: rm.filter(b => b.kny < .4).length, ngangur: j.ada - j.guna, kurang: j.minta - j.ada, putus: S.k.some(k => k.f == 'putus'), tanpaJalan: S.b.find(b => b.k != 'rumah' && !M.pintu(b).length), naik: rm.find(b => M.bolehNaik(b)), hati: S.hati ?? 60, wang: S.wang }; }

/* Topik: id, bila (syarat) atau e (peristiwa), p keutamaan, r rehat saat sebelum boleh ulang, m mesej [siapa, ayat, muka], q pilihan [ayat kau, balasan, kesan]
   muka: 0 biasa, 1 gembira, 2 risau. kesan: { h: suka hati, janji: bangunan } */
const T_P = [
  // ---- masalah sebenar
  { id: 'lapar', p: 9, r: 150, bila: c => c.makan < 3 && c.lapar > 0, m: [
    [['senah', 'Ketua, pasar kosong ni. Mak cik nak masak apa?', 2], ['farid', 'Saya dari pagi minum air je', 0], ['yati', 'Anak saya dah tanya dua kali bila nak makan', 0]],
    [['yati', 'Saya pergi pasar tadi, rak kosong. Balik bawa bakul je', 0], ['senah', 'Beras takde, ikan pun takde', 2], ['din', 'Nak keluar laut pun kena isi perut dulu', 0]],
  ], q: [['Aku mintak bot bantuan sekarang', [['senah', 'Alhamdulillah. Cepat sikit ye', 0]], { h: 2, buat: 'bantu' }], ['Sabar, aku tengah usahakan', [['farid', 'Perut ni yang tak reti sabar bos', 0]], { h: -2 }]] },
  { id: 'nakikan', p: 6, r: 400, bila: c => !ada('nelayan') && c.S.t > 60, m: [
    [['din', 'Bos, saya ni nelayan tapi takde bangsal. Duduk tepi pantai tengok ikan lompat', 0], ['senah', 'Kesian. Ikan pun gelakkan dia', 1]],
    [['din', 'Laut depan mata, bangsal takde. Geram betul', 0], ['abu', 'Dulu ayah kau pun merungut benda sama', 1]],
  ], q: [['Ok, aku buat bangsal', [['din', 'Set! Tangkapan pertama saya simpan untuk bos', 0]], { h: 2, janji: 'nelayan' }], ['Sawah dulu, Din', [['din', 'Hmm yelah. Saya jahit jala dulu', 0]], { h: -1 }]] },
  { id: 'putus', p: 8, r: 120, bila: c => c.putus, m: [
    [['farid', 'Bos, kereta lembu tersangkut. Jalan putus', 0], ['abu', 'Lembu pak cik dah duduk makan rumput dah tu', 2]],
    [['yati', 'Ada kereta lembu berhenti tengah jalan, tak gerak-gerak', 0], ['farid', 'Jalan depan dia takde. Dia nak pergi mana', 0]],
  ] },
  { id: 'takjalan', p: 6, r: 900, bila: c => c.tanpaJalan, m: [[['farid', 'Bos, {bgn} tu macam mana nak masuk? Jalan takde', 0], ['lina', 'Aku ingat tu hiasan', 0]]] },
  { id: 'takdekerja', p: 5, r: 300, bila: c => c.ngangur >= 5, m: [
    [['farid', 'Kerja takde ke bos? Saya dah basuh motor tiga kali hari ni', 0], ['yati', 'Kau mana ada motor Farid', 0], ['farid', 'Tu la, sampai basuh motor orang', 0]],
    [['lina', 'Ada kerja kosong tak? Bosan duduk rumah', 0], ['senah', 'Bosan? Mari tolong mak cik kupas bawang', 1]],
  ], q: [['Nanti aku buka tempat kerja baru', [['farid', 'Yes. Asalkan bukan kupas bawang', 0]], { h: 1 }], ['Tolong Mak Cik Senah dulu', [['senah', 'Haa dengar tu. Pukul 7 pagi tau', 1]], { h: 0 }]] },
  { id: 'kurangorang', p: 5, r: 320, bila: c => c.kurang >= 4, m: [
    [['farid', 'Tak cukup orang la bos. Saya buat kerja tiga orang, gaji satu orang', 0], ['din', 'Kau buat kerja tiga orang? Yang tidur tu orang keberapa', 0]],
    [['abu', 'Kerja banyak, orang tak cukup. Tambah rumah, baru orang nak datang', 0]],
  ], q: [['Aku tambah rumah', [['abu', 'Bagus. Ramai sikit, meriah', 1]], { h: 1, janji: 'rumah' }], ['Tahan sikit lagi', [['farid', 'Pinggang saya yang kena tahan', 0]], { h: -2 }]] },
  { id: 'bosanikan', p: 3, r: 500, bila: c => c.ikan > 12 && c.beras < 2, m: [[['yati', 'Ikan lagi hari ni. Semalam ikan, kelmarin ikan', 0], ['din', 'Ikan saya fresh kak', 0], ['yati', 'Fresh pun nak makan dengan apa? Nasi takde', 0], ['lina', 'Hahaha', 0]]] },
  { id: 'bosannasi', p: 3, r: 500, bila: c => c.beras > 12 && c.ikan < 2, m: [[['farid', 'Nasi ada, lauk takde. Makan nasi dengan kenangan', 0], ['senah', 'Kicap ada kat dapur tu ha', 0]]] },
  { id: 'duit', p: 4, r: 500, bila: c => c.wang < 300, m: [[['yati', 'Dengar cerita duit kampung tinggal sikit je. Betul ke?', 0], ['abu', 'Jual beras lebih tu. Kapal kan ada', 0]]], q: [['Betul, tengah ketat sikit', [['abu', 'Takpe. Dulu kita lagi susah', 1]], { h: 1 }], ['Gosip je tu', [['yati', 'Saya tanya je... angin pulak dia', 0]], { h: -1 }]] },
  // ---- permintaan
  { id: 'nakwarung', p: 4, r: 420, bila: c => !ada('warung') && c.pop >= 24, m: [
    [['din', 'Balik laut takde tempat lepak. Kopi pun minum sorang', 0], ['senah', 'Kalau ada warung, mak cik sanggup berniaga', 1], ['farid', 'Saya sanggup makan', 0]],
    [['senah', 'Mak cik ni teringin nak buka warung. Kuali dah beli dah', 1], ['yati', 'Kuali tu dia beli tahun lepas', 0]],
  ], q: [['Boleh, aku buat warung', [['senah', 'Betul ni? Mak cik pegang kata kau', 1]], { h: 3, janji: 'warung' }], ['Tunggu duit cukup dulu', [['senah', 'Hmm. Simpan balik la kuali', 2]], { h: -1 }]] },
  { id: 'naksurau', p: 4, r: 460, bila: c => !ada('surau') && c.pop >= 42, m: [
    [['abu', 'Dah ramai ni, elok ada surau. Senang nak berjemaah', 0], ['aina', 'Budak-budak pun boleh mengaji lepas asar', 1]],
  ], q: [['Setuju, aku bina', [['abu', 'Alhamdulillah. Nanti kita gotong-royong', 1]], { h: 3, janji: 'surau' }], ['Aku fikir dulu', [['abu', 'Yelah. Fikir elok-elok', 0]], { h: 0 }]] },
  { id: 'nakair', p: 4, r: 460, bila: c => c.S.tahap >= 1 && !ada('menara'), m: [[['lina', 'Air telaga keruh lagi hari ni. Rambut aku dah keras', 0], ['yati', 'Baju putih saya jadi warna teh', 0]]], q: [['Aku buat menara air', [['lina', 'Akhirnya!! Sayang ketua', 0]], { h: 3, janji: 'menara' }], ['Tapis dulu guna kain', [['yati', 'Kain tu la yang dah jadi warna teh', 0]], { h: -2 }]] },
  { id: 'naksekolah', p: 4, r: 480, bila: c => c.S.tahap >= 1 && !ada('sekolah'), m: [[['aina', 'Ketua, sekarang saya mengajar bawah pokok. Bila hujan, kelas habis awal', 2], ['farid', 'Budak-budak mesti doa hujan', 0], ['aina', 'Memang pun', 1]]], q: [['Sekolah lepas ni, cikgu', [['aina', 'Terima kasih. Saya beritahu budak-budak ye', 1]], { h: 3, janji: 'sekolah' }], ['Bawah pokok kan redup', [['aina', 'Redup memang redup. Semut pun suka', 2]], { h: -2 }]] },
  { id: 'nakklinik', p: 4, r: 480, bila: c => c.S.tahap >= 1 && !ada('klinik'), m: [[['yati', 'Din terpijak duri landak laut. Nak ke klinik, klinik takde', 0], ['din', 'Sikit je. Boleh jalan lagi', 0], ['yati', 'Dia jalan macam ketam', 0]]], q: [['Ok, klinik masuk senarai', [['din', 'Terima kasih bos. Kaki saya pun ucap terima kasih', 0]], { h: 3, janji: 'klinik' }], ['Din kuat, takde hal', [['din', 'Kuat memang kuat. Pedih tetap pedih', 0]], { h: -1 }]] },
  { id: 'naikrumah', p: 3, r: 420, bila: c => c.naik, m: [[['yati', 'Atap rumah saya bocor lagi. Tadah pakai periuk', 0], ['senah', 'Kampung dah maju, rumah kita bila lagi?', 0]]], q: [['Aku tengok rumah mana sedia', [['yati', 'Rumah saya dulu tau. Periuk pun dah penuh', 0]], { h: 1 }], ['Bocor sikit je tu', [['yati', 'Mari tidur sini satu malam', 0]], { h: -2 }]] },
  { id: 'nakpokok', p: 2, r: 700, bila: c => c.rm.length >= 8 && Object.values(c.S.tb).filter(Boolean).length < 2, m: [[['lina', 'Tepi jalan tu gersang la. Tanam pokok sikit cantik kot', 0], ['abu', 'Pokok hujan elok. Redup', 0]]], q: [['Idea bagus, nanti aku tanam', [['lina', 'Yeay, port ambil gambar', 0]], { h: 1, janji: 'pokok' }], ['Hutan kan banyak pokok', [['lina', 'Lain laa ketua', 0]], { h: 0 }]] },
  // ---- puas hati
  { id: 'kenyang', p: 2, r: 480, bila: c => c.lapar == 0 && c.beras > 6 && c.ikan > 6, m: [
    [['senah', 'Hari ni mak cik masak gulai ikan. Lebih banyak, siapa nak?', 1], ['farid', 'Saya', 0], ['din', 'Saya', 0], ['farid', 'Saya dulu', 0]],
    [['yati', 'Pasar penuh hari ni. Seronok nak pilih', 0], ['abu', 'Rezeki. Jangan membazir', 1]],
  ] },
  { id: 'sayangketua', p: 2, r: 800, bila: c => c.hati >= 82, m: [
    [['lina', 'Kawan aku kat Kota Selat tanya, best ke duduk sini', 0], ['yati', 'Kau jawab apa?', 0], ['lina', 'Aku cakap jangan datang, nanti ramai sangat', 0]],
    [['abu', 'Pak cik dah lama hidup. Kampung ni sekarang memang elok', 1], ['senah', 'Jarang dia puji ni. Simpan mesej ni ketua', 1]],
  ] },
  { id: 'marah', p: 5, r: 400, bila: c => c.hati < 38, m: [[['yati', 'Terus terang la ketua, orang dah mula cakap nak pindah', 0], ['farid', 'Beg saya dah separuh kemas', 0], ['senah', 'Jangan macam tu. Kita bincang dulu', 2]]], q: [['Apa yang patut aku betulkan dulu?', [['senah', '{rungut}', 0]], { h: 3 }], ['Siapa nak pindah, pindahlah', [['farid', 'Ouh. Ok', 0], ['yati', 'Noted', 0]], { h: -6 }]] },
  // ---- peristiwa
  { id: 'e_sawah', e: 'bina:sawah', p: 7, r: 300, m: [[['abu', 'Tanah seberang tu memang elok. Pak cik turun tanam esok', 1], ['farid', 'Pukul berapa pak cik?', 0], ['abu', 'Lepas subuh', 0], ['farid', 'Ouh. Selamat maju jaya', 0]]] },
  { id: 'e_kilangpadi', e: 'bina:kilangpadi', p: 7, r: 300, m: [[['senah', 'Dah ada kilang padi! Tak payah tumbuk sendiri dah', 1], ['abu', 'Lesung pak cik nak letak mana', 0], ['lina', 'Buat pasu bunga', 0]]] },
  { id: 'e_nelayan', e: 'bina:nelayan', p: 7, r: 300, m: [[['din', 'Cantik bangsal ni bos. Malam ni juga saya turun', 0], ['yati', 'Bawa balik siakap, jangan bawa balik cerita', 0]]] },
  { id: 'e_warung', e: 'bina:warung', p: 7, r: 300, m: [[['senah', 'Warung dah siap!! Esok pagi nasi lemak', 1], ['din', 'Teh tarik satu', 0], ['farid', 'Saya punya hutang boleh?', 0], ['senah', 'Belum buka dah nak hutang', 0]]] },
  { id: 'e_surau', e: 'bina:surau', p: 7, r: 300, m: [[['abu', 'Alhamdulillah, cantik surau kita. Malam ni kenduri sikit', 1], ['senah', 'Mak cik bawa pulut kuning', 1]]] },
  { id: 'e_menara', e: 'bina:menara', p: 7, r: 300, m: [[['lina', 'Air jernih weh. Aku mandi dua kali', 0], ['yati', 'Patut la tekanan rendah tadi', 0]]] },
  { id: 'e_sekolah', e: 'bina:sekolah', p: 7, r: 300, m: [[['aina', 'Terima kasih ketua. Budak-budak berebut nak duduk depan', 1], ['farid', 'Hari pertama je tu cikgu', 0], ['aina', 'Saya tahu. Biar saya seronok dulu', 1]]] },
  { id: 'e_klinik', e: 'bina:klinik', p: 7, r: 300, m: [[['yati', 'Klinik dah buka. Din, pergi cepat', 0], ['din', 'Dah baik dah', 0], ['yati', 'Takut jarum la tu', 0]]] },
  { id: 'e_kilangpapan', e: 'bina:kilangpapan', p: 6, r: 300, m: [[['farid', 'Bau papan baru ni sedap gila', 0], ['lina', 'Kau ni pelik la', 0]]] },
  { id: 'e_pembalak', e: 'bina:pembalak', p: 6, r: 300, m: [[['farid', 'Kem balak dah siap. Nyamuk pun dah siap', 0], ['abu', 'Tebang satu, tanam dua. Ingat tu', 0]]] },
  { id: 'e_kuari', e: 'bina:kuari', p: 6, r: 300, m: [[['yati', 'Bunyi apa ketuk-ketuk dari utara tu?', 0], ['farid', 'Kuari kak. Itu saya la tu', 0]]] },
  { id: 'e_gudang', e: 'bina:gudang', p: 6, r: 300, m: [[['yati', 'Besarnya gudang. Boleh buat badminton', 0], ['din', 'Set, malam ni', 0]]] },
  { id: 'e_rumah', e: 'bina:rumah', p: 3, r: 260, m: [
    [['yati', 'Ada jiran baru nampaknya', 0], ['senah', 'Nanti mak cik hantar kuih', 1]],
    [['lina', 'Siapa yang baru pindah tu? Bawa kucing comel gila', 0], ['yati', 'Aku tengok perabot dia je', 0]],
    [['abu', 'Bertambah lagi rumah. Dulu sini semak je', 0]],
  ] },
  { id: 'e_naik1', e: 'naik:1', p: 6, r: 200, m: [[['yati', 'Cantiknya rumah baru naik tu. Berukir tingkap dia', 0], ['senah', 'Rumah mak cik bila ketua? Tanya je', 0]], [['senah', 'Dah takde atap nipah. Tidur malam tak payah tadah air', 1]]] },
  { id: 'e_naik2', e: 'naik:2', p: 7, r: 260, m: [[['lina', 'Weh ada rumah kedai dah. Macam bandar', 0], ['abu', 'Pak cik ingat lagi masa sini ada empat pondok je', 1]]] },
  { id: 'e_roboh', e: 'roboh:rumah', p: 7, r: 120, m: [[['yati', 'Eh rumah tu kena roboh? Diorang nak duduk mana?', 0], ['farid', 'Semalam baru saya pinjam tangga dia', 0]]], q: [['Aku ganti dengan yang lebih elok', [['yati', 'Kalau macam tu takpe. Jangan lama sangat', 0]], { h: 0, janji: 'rumah' }], ['Memang perlu', [['yati', 'Hmm.', 0]], { h: -4 }]] },
  { id: 'e_robohlain', e: 'roboh', p: 4, r: 240, m: [[['farid', 'Baru siap dah roboh balik. Tukar fikiran ke bos?', 0], ['din', 'Orang tengah susun la tu', 0]]] },
  { id: 'e_niaga', e: 'niaga', p: 4, r: 420, m: [
    [['din', 'Kapal dah belayar. Untung RM{untung} kata orang jeti', 0], ['yati', 'Boleh la buat kenduri', 0]],
    [['farid', 'Penat angkat barang naik kapal. RM{untung} masuk', 0], ['senah', 'Mari minum dulu', 0]],
  ] },
  { id: 'e_bantuan', e: 'bantuan', p: 9, r: 60, m: [[['senah', 'Beras dah sampai! Mak cik tanak sekarang', 1], ['farid', 'Saya dah pegang pinggan', 0]]] },
  { id: 'e_tahap', e: 'tahap', p: 10, r: 60, m: [[['aina', 'Tahniah semua, Teluk Bayu dah jadi pekan!', 1], ['din', 'Pekan!! Lepas ni ada pawagam tak', 0], ['abu', 'Pawagam entah, yang penting jalan dah tak berlumpur', 1], ['senah', 'Terima kasih ketua. Ikhlas ni', 1]]] },
  // ---- sembang kosong
  { id: 's_hujan', p: 1, r: 1500, m: [[['yati', 'Siapa jemur kain kat tepi pasar? Langit gelap tu', 0], ['farid', 'Bukan saya', 0], ['yati', 'Seluar ada nama Farid', 0], ['farid', 'Otw', 0]]] },
  { id: 's_ayam', p: 1, r: 1500, m: [[['abu', 'Siapa nampak ayam pak cik? Warna perang', 2], ['lina', 'Semua ayam warna perang pak cik', 0], ['abu', 'Yang ni muka dia garang', 0], ['din', 'Ouh ada, dia kejar saya tadi', 0]]] },
  { id: 's_kucing', p: 1, r: 1500, m: [[['din', 'Kucing siapa tidur dalam sampan saya', 0], ['lina', 'Comel ke?', 0], ['din', 'Comel. Tapi ikan saya kurang dua', 0]]] },
  { id: 's_durian', p: 1, r: 1500, m: [[['farid', 'Bau durian ni dari mana', 0], ['yati', 'Rumah Pak Abu', 0], ['abu', 'Mana ada', 0], ['abu', 'Datang la, tinggal tiga biji', 1]]] },
  { id: 's_bola', p: 1, r: 1500, m: [[['din', 'Petang ni bola. Cukup orang tak', 0], ['farid', 'Saya main', 0], ['lina', 'Aku penjaga gol', 0], ['din', 'Farid jangan pakai selipar macam minggu lepas', 0]]], q: [['Aku join', [['din', 'Set bos. Tapi kalau kalah, belanja teh', 0]], { h: 3 }], ['Aku sorak dari tepi', [['lina', 'Sorak kuat sikit tau', 0]], { h: 1 }]] },
  { id: 's_resipi', p: 1, r: 1500, m: [[['lina', 'Mak cik, asam pedas nak letak asam berapa?', 0], ['senah', 'Agak-agak la', 1], ['lina', 'Agak-agak tu berapa', 0], ['senah', 'Sampai rasa cukup', 1]]] },
  { id: 's_group', p: 1, r: 1500, m: [[['abu', '👍', 0], ['yati', 'Pak Abu like apa?', 0], ['abu', 'Tertekan', 0]]] },
  { id: 's_kuih', p: 1, r: 1500, m: [[['senah', 'Mak cik cuba buat kuih baru. Ada yang berani rasa?', 1], ['farid', 'Berani tu maksudnya apa mak cik', 0]]], q: [['Aku berani', [['senah', 'Haa ni baru ketua. Datang petang ni', 1]], { h: 3 }], ['Bagi Farid dulu', [['farid', 'Kenapa saya', 0]], { h: 1 }]] },
  { id: 's_nama', p: 1, r: 1800, m: [[['aina', 'Budak-budak tanya, kenapa nama tempat ni Teluk Bayu', 0], ['abu', 'Sebab angin dia. Petang-petang duduk jeti, faham la', 1]]] },
  { id: 's_mancing', p: 1, r: 1500, bila: c => ada('nelayan'), m: [[['din', 'Semalam dapat kerapu besar ni ✋🤚', 0], ['yati', 'Mana gambar?', 0], ['din', 'Terlepas', 0], ['yati', 'Dah agak', 0]]] },
  { id: 's_warung', p: 1, r: 1200, bila: c => ada('warung'), m: [[['farid', 'Mak cik, kira', 0], ['senah', 'RM4', 0], ['farid', 'Tulis dulu boleh?', 0], ['senah', 'Buku tu dah penuh nama kau', 0]]] },
  { id: 's_kelas', p: 1, r: 1500, bila: c => ada('sekolah'), m: [[['aina', 'Karangan hari ni tajuk "Cita-cita saya". Lima orang nak jadi ketua', 1], ['lina', 'Bersaing la ketua lepas ni', 0]]] },
  { id: 's_bot', p: 1, r: 1500, m: [[['lina', 'Aku duduk jeti tengok kapal. Tenang gila', 0], ['farid', 'Aku duduk jeti angkat guni. Tak tenang', 0]]] },
];
const SALAM_P = [['aina', 'Assalamualaikum ketua. Saya masukkan ketua dalam group kampung ye', 1], ['senah', 'Ha masuk pun. Senang sikit nak mengadu', 1], ['din', 'Mak cik, baru masuk dah nak mengadu', 0]];
const TUNAI_P = { warung: ['senah', 'Ketua memang pegang janji. Nasi lemak pertama percuma', 1], nelayan: ['din', 'Bos cakap buat, bos buat. Respek', 0], surau: ['abu', 'Janji ditunaikan. Terima kasih nak', 1], menara: ['lina', 'Ketua janji, ketua buat. Terbaik', 0], sekolah: ['aina', 'Ketua ingat rupanya. Terharu saya', 1], klinik: ['yati', 'Betul-betul dia buat klinik. Saya tarik balik gosip saya', 0], rumah: ['farid', 'Dah tambah rumah. Terima kasih bos', 0], pokok: ['lina', 'Dah ada pokok! Cantik kan aku cakap', 0] };
const TAGIH_P = { warung: ['senah', 'Ketua, warung tu macam mana? Kuali mak cik dah berhabuk', 2], nelayan: ['din', 'Bos, bangsal hari tu jadi ke tak?', 0], surau: ['abu', 'Surau yang kita cakap hari tu, jangan lupa ye', 2], menara: ['lina', 'Ketuaaa menara air. Rambut aku', 0], sekolah: ['aina', 'Ketua, maaf tanya lagi. Sekolah tu bila agaknya?', 2], klinik: ['yati', 'Klinik tu janji ke atau cakap-cakap je?', 0], rumah: ['farid', 'Bos kata nak tambah rumah. Saya masih buat kerja tiga orang ni', 0], pokok: ['lina', 'Pokok mana pokok', 0] };
const NAMAJ = { pokok: 'Tanam pokok' };

// DAULAT guna suara sendiri (sembang_daulat.js); Prosperia lama kekal
const X = G.SEMBANG_DAULAT, dl = () => M.daulat && !!X, tp = () => dl() ? X.T : T_P, SALAM = () => dl() ? X.SALAM : SALAM_P, TUNAI = () => dl() ? X.TUNAI : TUNAI_P, TAGIH = () => dl() ? X.TAGIH : TAGIH_P, HADLOG = () => dl() ? 240 : 70;
const WATAK_D = X ? Object.fromEntries(Object.keys(WATAK).map(k => [k, { ...WATAK[k], nama: X.NAMA[k], di: X.DI[k] }])) : WATAK, wtk = () => dl() ? WATAK_D : WATAK;
let mz = Math.random; const pilih = a => a[Math.floor(mz() * a.length)];
const asal = () => ({ log: [], q: [], tanya: null, lalu: {}, janji: [], belum: 0, u: 0, tidur: 6, bonus: 0, ac: [], mula: 0 });
function kini() { const S = M.S; let s = S.smb; if (!s || !Array.isArray(s.log) || !Array.isArray(s.q) || !Array.isArray(s.janji) || !s.lalu) s = S.smb = asal(); s.ac ??= []; return s; }
function isi(x, c, d) { return x.replace('{untung}', Math.round(d && d.untung || 0).toLocaleString('en-US')).replace('{bgn}', c.tanpaJalan ? B[c.tanpaJalan.k].nama.toLowerCase() : 'bangunan').replace('{rungut}', () => { const r = M.suasana().filter(q => !q.ok); return r.length ? r[0].saran : 'Dengar dulu orang cakap apa. Itu pun dah cukup'; }); }
function acara(a) { const s = kini(), S = M.S; let k = a.n; if (a.n == 'bina') { k = 'bina:' + a.k; tunai(B[a.k] && B[a.k].pokok ? 'pokok' : a.k); } else if (a.n == 'naik') k = 'naik:' + a.lv; else if (a.n == 'roboh') k = a.k == 'rumah' ? 'roboh:rumah' : 'roboh'; else if (a.n == 'niaga') { if (!(a.untung > 0)) return; } else if (a.n == 'jawabUtusan') k = 'utusan:' + a.pilih; else if (a.n == 'kejutan') k = 'kejutan:' + a.k; else if (a.n == 'cuacaJadi') k = 'cuaca:' + a.j; else if (a.n == 'kesTiba') k = 'kes:' + a.j; else if (a.n == 'baratTiba') k = 'barat:' + a.k; else if (!['bantuan', 'tahap', 'seberang', 'tiba', 'utusan', 'rajuk', 'lancang', 'pagar', 'ilmu', 'ramai', 'waris', 'risikAsing', 'apiMerebak', 'wariskan', 'mendarat', 'perangMula', 'zamanTiba', 'zamanTamat', 'saingMula', 'terusan', 'perangTamat', 'cegat', 'negeriBaru', 'penaja', 'kapalBesar', 'jongPulang'].includes(a.n)) return; if (tp().some(t => t.e == k) && !s.ac.some(q => q.k == k)) { s.ac.push({ k, untung: a.untung, u: s.u }); if (s.ac.length > 5) s.ac.shift(); } }
function tunai(k) { const s = kini(), i = s.janji.findIndex(j => j.k == k); if (i < 0) return; if (!TUNAI()[k]) return; s.janji.splice(i, 1); s.bonus = Math.min(15, s.bonus + 6); s.q.push([...TUNAI()[k], 5]); s.lalu['e_' + k] = s.u; }
// satu detik masa sebenar bermain (bukan masa simulasi, supaya 5x tak jadi spam). Pulang mesej baru atau null
function detik(dt) { const s = kini(); s.u += dt; s.bonus *= Math.exp(-dt / 420); if (!s.mula) { s.mula = 1; s.q = SALAM().map((m, i) => [...m, i ? 3.2 : 2]); }
  if (s.q.length) { const m = s.q[0]; if ((m[3] -= dt) > 0) return null; s.q.shift(); const g=hantar(m[0], m[1], m[2]);
    if(s.tanya && !s.tanya.asal && g.w!='kau') s.tanya.asal=g;
    return g; }
  if (s.tanya && s.u - s.tanya.u > 240) s.tanya = null; if ((s.tidur -= dt) > 0 && !(s.ac.length && s.tidur < 40)) return null;
  const c = rujuk(), d = t => s.u - (s.lalu[t.id] ?? -1e9) > t.r; s.ac = s.ac.filter(a => s.u - a.u < 90);
  const j = s.janji.find(j => s.u - j.u > 280 && !j.tagih); if (j && !s.ac.length) { j.tagih = 1; s.bonus = Math.max(-15, s.bonus - 3); s.tidur = 40; s.q = [[...TAGIH()[j.k], 1]]; return null; }
  let L = []; for (const a of s.ac) for (const t of tp()) if (t.e == a.k && d(t)) L.push([t, a]); if (!L.length) { s.ac = []; L = tp().filter(t => !t.e && d(t) && (!t.bila || t.bila(c)) && !(t.q && s.tanya) && !(t.q && t.q.some(q => q[2].janji && s.janji.some(j => j.k == q[2].janji)))).map(t => [t]); }
  if (!L.length) { s.tidur = 20; return null; } const p = Math.max(...L.map(q => q[0].p)), [t, a] = pilih(L.filter(q => q[0].p == p)); if (a) s.ac = s.ac.filter(q => q != a);
  // topik biasa kadang-kadang mengalah kepada sembang kosong supaya tak merungut sahaja
  let tt = t; if (!a && p < 7 && p > 1 && mz() < .34) { const K = L.filter(q => q[0].p == 1); if (K.length) tt = pilih(K)[0]; }
  s.lalu[tt.id] = s.u; s.tidur = tt.p >= 7 ? 30 : 34 + mz() * 26; const v = tt.m.length > 1 ? tt.m[(s.lalu['#' + tt.id] = ((s.lalu['#' + tt.id] ?? Math.floor(mz() * tt.m.length)) + 1) % tt.m.length)] : tt.m[0]; s.q = v.map((m, i) => [m[0], isi(m[1], c, a), m[2], i ? 1.6 + Math.min(3, m[1].length / 22) : .5]); if (tt.q) s.tanya = { id: tt.id, u: s.u, n: s.q.length }; return null; }
function hantar(w, x, m) { const s = kini(), g = { w, x, m, t: M.S.t }; s.log.push(g); if (s.log.length > HADLOG()) s.log.splice(0, s.log.length - HADLOG()); if (w != 'kau') s.belum = Math.min(99, s.belum + 1); return g; }
// pilihan jawapan hanya keluar selepas soalan habis dihantar
function pilihan() { const s = kini(); if (!s.tanya || s.q.length) return null; const t = tp().find(t => t.id == s.tanya.id); return t && t.q ? t.q.map(q => q[0]) : null; }
function jawab(i) { const s = kini(), P = pilihan(); if (!P || !P[i]) return null; const q = tp().find(t => t.id == s.tanya.id).q[i], k = q[2], c = rujuk(); s.tanya = null; hantar('kau', q[0], 0); s.bonus = Math.max(-15, Math.min(15, s.bonus + (k.h || 0))); if (k.janji && !s.janji.some(j => j.k == k.janji)) s.janji.push({ k: k.janji, u: s.u }); s.q = q[1].map((m, i) => [m[0], isi(m[1], c), m[2], 1.4 + i * 1.2]); s.tidur = Math.max(s.tidur, 30); return k; }
const menaip = () => { const s = kini(); return s.q.length && s.q[0][0] != 'kau' && s.q[0][3] < 3 ? s.q[0][0] : null; };
// bangunan tempat seseorang "bercakap"
function tempat(w) { const S = M.S; for (const k of wtk()[w].di) { const b = S.b.find(b => b.k == k); if (b) return b; } const R = S.b.filter(b => b.k == 'rumah'); return R.length ? R[Object.keys(WATAK).indexOf(w) % R.length] : null; }
// ayat penghuni sebuah rumah, untuk panel rumah
function kata(b) { const w = Object.keys(WATAK)[b.id % 7], K = M.keperluan(b), g = k => K.some(q => q.k == k && !q.ok); const a = b.kny < .4 ? ['Lapar. Tu je nak cakap', 2] : g('pasar') ? ['Nak ke pasar pun takde jalan', 2] : M.bolehNaik(b) ? ['Kami dah sedia kalau nak baiki rumah ni', 1] : g('beras') ? ['Teringin nak makan nasi', 0] : g('kerja') ? ['Kalau ada kerja kosong, bagitahu ye', 0] : g('ikan') ? ['Dah lama tak rasa ikan segar', 0] : g('air') ? ['Air telaga keruh sikit kebelakangan ni', 2] : g('warung') ? ['Jauh sangat nak pergi minum', 0] : g('surau') ? ['Kalau surau dekat, senang', 0] : [['Selesa duduk sini', 'Jiran pun baik-baik', 'Petang-petang angin sedap', 'Takde nak merungut hari ni'][b.id % 4], 1]; return { w, x: a[0], m: a[1] }; }
G.SEMBANG = { get WATAK() { return wtk(); }, get T() { return tp(); }, get TUNAI() { return TUNAI(); }, get TAGIH() { return TAGIH(); }, get HADLOG() { return HADLOG(); }, NAMAJ, kini, acara, detik, pilihan, jawab, menaip, tempat, kata, set rawak(f) { mz = f; } };
})(typeof globalThis !== 'undefined' ? globalThis : self);
