/* DAULAT: suara rakyat Muara Melaka. Format sama dengan senarai T dalam sembang.js. Orang cakap biasa, tapi tiada benda yang belum wujud sekitar 1400. */
(function (G) {
'use strict';
const M = G.SIM, ada = k => M.S.b.some(b => b.k == k);
const NAMA = { senah: 'Mak Senah', abu: 'Tok Abu', aina: 'Cik Aina', din: 'Din Nelayan', yati: 'Kak Yati', farid: 'Farid', lina: 'Lina' };
const DI = { senah: ['warung', 'pasar'], abu: ['sawah'], aina: ['surau', 'pasar'], din: ['nelayan', 'jeti'], yati: ['pasar'], farid: ['kilangpadi', 'kilangpapan', 'pembalak', 'kuari', 'gudang', 'jeti'], lina: [] };
const T = [
  // ---- masalah sebenar
  { id: 'lapar', p: 9, r: 150, bila: c => c.makan < 3 && c.lapar > 0, m: [
    [['senah', 'Tuanku, tempayan beras dah nampak dasar. Nak tanak apa malam ni?', 2], ['farid', 'Saya dari pagi minum air je', 0], ['yati', 'Anak saya dah tanya dua kali bila nak makan', 0]],
    [['yati', 'Saya pergi ambil bekalan tadi, kosong. Balik bawa bakul je', 0], ['senah', 'Beras takde, ikan pun takde', 2], ['din', 'Nak turun laut pun kena isi perut dulu', 0]],
  ], q: [['Aku hantar orang minta bekalan', [['senah', 'Syukur. Cepat sikit ye Tuanku', 0]], { h: 2, buat: 'bantu' }], ['Sabar, aku tengah usahakan', [['farid', 'Perut ni yang tak reti sabar', 0]], { h: -2 }]] },
  { id: 'nakikan', p: 6, r: 400, bila: c => !ada('nelayan') && c.S.t > 40, m: [
    [['din', 'Saya ni nelayan, tapi bangsal pun takde. Duduk tepi pantai tengok ikan lompat', 0], ['senah', 'Kesian. Ikan pun gelakkan dia', 1]],
  ], q: [['Aku dirikan bangsal', [['din', 'Jadi! Tangkapan pertama saya simpan untuk Tuanku', 0]], { h: 2, janji: 'nelayan' }], ['Nanti dulu, Din', [['din', 'Yelah. Saya jahit jala dulu', 0]], { h: -1 }]] },
  { id: 'nakpasar', p: 7, r: 300, bila: c => !ada('pasar') && c.S.t > 30, m: [[['yati', 'Semua orang simpan makanan kat pengkalan. Nak beli kena jalan jauh', 0], ['senah', 'Kalau ada pasar tepi jalan tu, senang semua orang', 1]]], q: [['Aku buka pasar', [['senah', 'Mak cik tolong susun. Sikit pun takpe', 1]], { h: 2, janji: 'pasar' }], ['Kongsi dulu apa yang ada', [['yati', 'Boleh. Tapi jangan lama sangat', 0]], { h: -1 }]] },
  { id: 'putus', p: 8, r: 120, bila: c => c.putus, m: [
    [['farid', 'Pedati lembu tersangkut. Jalan putus', 0], ['abu', 'Lembu tok dah duduk makan rumput dah tu', 2]],
    [['yati', 'Ada pedati berhenti tengah jalan, tak gerak-gerak', 0], ['farid', 'Jalan depan dia takde. Dia nak pergi mana', 0]],
  ] },
  { id: 'takjalan', p: 6, r: 900, bila: c => c.tanpaJalan && c.tanpaJalan.k != 'balai', m: [[['farid', 'Tuanku, {bgn} tu macam mana nak masuk? Jalan takde', 0], ['lina', 'Aku ingat tu hiasan', 0]]] },
  { id: 'takdekerja', p: 5, r: 300, bila: c => c.ngangur >= 5, m: [
    [['farid', 'Kerja takde ke? Saya dah asah parang tiga kali hari ni', 0], ['yati', 'Parang siapa Farid?', 0], ['farid', 'Parang orang', 0]],
    [['lina', 'Ada kerja tak? Bosan duduk rumah', 0], ['senah', 'Bosan? Mari tolong tumbuk lada', 1]],
  ], q: [['Nanti aku buka tempat kerja baru', [['farid', 'Alhamdulillah. Parang pun dah nipis', 0]], { h: 1 }], ['Tolong Mak Senah dulu', [['senah', 'Haa dengar tu. Lepas subuh tau', 1]], { h: 0 }]] },
  { id: 'kurangorang', p: 5, r: 320, bila: c => c.kurang >= 4, m: [
    [['farid', 'Tak cukup orang. Saya buat kerja tiga orang, makan pinggan seorang', 0], ['din', 'Kau buat kerja tiga orang? Yang tidur tu orang keberapa', 0]],
    [['abu', 'Kerja banyak, orang tak cukup. Tambah rumah, baru keluarga lain nak singgah', 0]],
  ], q: [['Aku tambah rumah', [['abu', 'Bagus. Ramai sikit, meriah', 1]], { h: 1, janji: 'rumah' }], ['Tahan sikit lagi', [['farid', 'Pinggang saya yang kena tahan', 0]], { h: -2 }]] },
  { id: 'bosanikan', p: 3, r: 500, bila: c => c.ikan > 12 && c.beras < 2, m: [[['yati', 'Ikan lagi hari ni. Semalam ikan, kelmarin ikan', 0], ['din', 'Ikan saya segar kak', 0], ['yati', 'Segar pun nak makan dengan apa? Nasi takde', 0], ['lina', 'Hahaha', 0]]] },
  { id: 'bosannasi', p: 3, r: 500, bila: c => c.beras > 12 && c.ikan < 2, m: [[['farid', 'Nasi ada, lauk takde. Makan nasi dengan kenangan', 0], ['senah', 'Garam ada kat dapur tu ha', 0]]] },
  { id: 'duit', p: 4, r: 500, bila: c => c.wang < 300, m: [[['yati', 'Dengar cerita khazanah tinggal sikit je. Betul ke?', 0], ['abu', 'Jual beras lebih tu. Kapal kan singgah', 0]]], q: [['Betul, tengah ketat sikit', [['abu', 'Takpe. Masa mula-mula sampai dulu lagi susah', 1]], { h: 1 }], ['Khabar angin je tu', [['yati', 'Saya tanya je... angin pulak Tuanku', 0]], { h: -1 }]] },
  { id: 'berasjual', p: 5, r: 600, bila: c => c.S.dagang.pesan.beras.m == 'jual' && c.beras < 8 && c.S.untung > 0, m: [[['senah', 'Tuanku, beras banyak naik kapal. Yang tinggal untuk kita berapa?', 2], ['farid', 'Saya yang angkat. Memang banyak naik kapal', 0]]], q: [['Aku tambah simpanan untuk kita', [['senah', 'Macam tu la. Kapal datang balik, perut tak boleh tunggu', 1]], { h: 2 }], ['Kita perlukan hasil jualan', [['abu', 'Faham. Tapi jangan sampai kosong', 2]], { h: -2 }]] },
  // ---- permintaan
  { id: 'nakwarung', p: 4, r: 420, bila: c => !ada('warung') && c.pop >= 28, m: [
    [['din', 'Balik laut takde tempat lepak. Berborak dengan camar je', 0], ['senah', 'Kalau ada gerai, mak cik sanggup masak', 1], ['farid', 'Saya sanggup makan', 0]],
  ], q: [['Boleh, aku dirikan gerai', [['senah', 'Betul ni? Mak cik pegang kata Tuanku', 1]], { h: 3, janji: 'warung' }], ['Tunggu dulu, khazanah ketat', [['senah', 'Hmm. Simpan balik la kuali', 2]], { h: -1 }]] },
  { id: 'naksurau', p: 4, r: 460, bila: c => !ada('surau') && c.pop >= 42, m: [
    [['aina', 'Saudagar yang singgah tanya ada tempat solat tak. Kita pun boleh guna sekali', 0], ['abu', 'Kecil pun takpe. Asal teduh', 1]],
  ], q: [['Setuju, aku bina', [['abu', 'Nanti kita gotong-royong', 1]], { h: 3, janji: 'surau' }], ['Aku fikir dulu', [['abu', 'Yelah. Fikir elok-elok', 0]], { h: 0 }]] },
  { id: 'naikrumah', p: 3, r: 420, bila: c => c.naik, m: [[['yati', 'Atap saya bocor lagi. Tadah pakai periuk', 0], ['senah', 'Muara dah ramai, rumah kita bila lagi?', 0]]], q: [['Aku tengok rumah mana sedia', [['yati', 'Rumah saya dulu tau. Periuk pun dah penuh', 0]], { h: 1 }], ['Bocor sikit je tu', [['yati', 'Mari tidur sini satu malam', 0]], { h: -2 }]] },
  { id: 'nakpokok', p: 2, r: 700, bila: c => c.rm.length >= 8 && Object.values(c.S.tb).filter(Boolean).length < 2, m: [[['lina', 'Tepi jalan tu panas la. Tanam kelapa sebaris, mesti cantik', 0], ['abu', 'Buahnya pun boleh minum', 0]]], q: [['Elok tu, nanti aku tanam', [['lina', 'Aku siram hari-hari', 0]], { h: 1, janji: 'pokok' }], ['Hutan kan banyak pokok', [['lina', 'Lain laa Tuanku', 0]], { h: 0 }]] },
  { id: 'bukit', p: 3, r: 900, bila: c => c.S.tahap >= 1 && !ada('balai'), m: [[['abu', 'Bukit seberang tu nampak seluruh muara. Dari atas, kapal jauh pun kita tahu dulu', 0], ['lina', 'Aku naik semalam. Angin dia lain macam', 0]]] },
  // ---- puas hati
  { id: 'kenyang', p: 2, r: 480, bila: c => c.lapar == 0 && c.beras > 8 && c.ikan > 8, m: [
    [['senah', 'Hari ni mak cik masak gulai ikan. Lebih banyak, siapa nak?', 1], ['farid', 'Saya', 0], ['din', 'Saya', 0], ['farid', 'Saya dulu', 0]],
    [['yati', 'Pasar penuh hari ni. Seronok nak pilih', 0], ['abu', 'Rezeki. Jangan membazir', 1]],
  ] },
  { id: 'sayangketua', p: 2, r: 800, bila: c => c.hati >= 82, m: [
    [['lina', 'Anak saudagar tanya, seronok ke duduk sini', 0], ['yati', 'Kau jawab apa?', 0], ['lina', 'Aku cakap jangan datang, nanti ramai sangat', 0]],
    [['abu', 'Tok dah banyak tempat merantau. Muara ni memang elok', 1], ['senah', 'Jarang dia puji ni. Ingat elok-elok', 1]],
  ] },
  { id: 'marah', p: 5, r: 400, bila: c => c.hati < 38, m: [[['yati', 'Terus terang la Tuanku, orang dah mula cakap nak pindah ke hulu', 0], ['farid', 'Bungkusan saya dah separuh siap', 0], ['senah', 'Jangan macam tu. Kita bincang dulu', 2]]], q: [['Apa yang patut aku betulkan dulu?', [['senah', '{rungut}', 0]], { h: 3 }], ['Siapa nak pindah, pindahlah', [['farid', 'Ouh. Baik', 0], ['yati', 'Kami ingat kata-kata tu', 0]], { h: -6 }]] },
  // ---- peristiwa
  { id: 'e_nelayan', e: 'bina:nelayan', p: 7, r: 300, m: [[['din', 'Cantik bangsal ni. Malam ni juga saya turun', 0], ['yati', 'Bawa balik siakap, jangan bawa balik cerita', 0]]] },
  { id: 'e_pasar', e: 'bina:pasar', p: 7, r: 300, m: [[['yati', 'Dah ada pasar! Saya nak tempat hujung, redup sikit', 0], ['senah', 'Hujung tu mak cik dah letak tikar', 1]]] },
  { id: 'e_sawah', e: 'bina:sawah', p: 7, r: 300, m: [[['abu', 'Tanah seberang tu memang elok. Tok turun tanam esok', 1], ['farid', 'Pukul berapa tok?', 0], ['abu', 'Sebelum ayam bangun', 0], ['farid', 'Ouh. Selamat maju jaya', 0]]] },
  { id: 'e_kilangpadi', e: 'bina:kilangpadi', p: 7, r: 300, m: [[['senah', 'Dah ada lesung besar! Tangan mak cik boleh rehat', 1], ['abu', 'Lesung lama tok nak letak mana', 0], ['lina', 'Tanam bunga', 0]]] },
  { id: 'e_seberang', e: 'seberang', p: 8, r: 300, m: [[['din', 'Pedati pertama dah lepas jambatan. Jambatan tak runtuh pun', 0], ['abu', 'Siapa yang cakap runtuh?', 0], ['din', 'Saya. Dalam hati', 0]]] },
  { id: 'e_tiba', e: 'tiba', p: 6, r: 700, m: [[['lina', 'Ada layar! Kapal masuk muara', 0], ['farid', 'Saya pergi pengkalan dulu. Tolong angkat, dapat upah', 0]], [['din', 'Kapal tu tunggu air pasang tadi. Sekarang dah rapat', 0], ['yati', 'Tanya dia bawa kain tak', 0]]] },
  { id: 'e_warung', e: 'bina:warung', p: 7, r: 300, m: [[['senah', 'Gerai dah siap! Esok pagi nasi dengan ikan bakar', 1], ['farid', 'Hutang dulu boleh?', 0], ['senah', 'Belum buka dah nak hutang', 0]]] },
  { id: 'e_surau', e: 'bina:surau', p: 7, r: 300, m: [[['abu', 'Kecil tapi elok surau kita. Malam ni kenduri sikit', 1], ['senah', 'Mak cik bawa pulut kuning', 1]]] },
  { id: 'e_kilangpapan', e: 'bina:kilangpapan', p: 6, r: 300, m: [[['farid', 'Bau papan baru ni sedap betul', 0], ['lina', 'Kau ni pelik la', 0]]] },
  { id: 'e_pembalak', e: 'bina:pembalak', p: 6, r: 300, m: [[['farid', 'Tempat balak dah siap. Nyamuk pun dah siap', 0], ['abu', 'Tebang satu, tanam dua. Ingat tu', 0]]] },
  { id: 'e_kuari', e: 'bina:kuari', p: 6, r: 300, m: [[['yati', 'Bunyi apa ketuk-ketuk dari hulu tu?', 0], ['farid', 'Kuari kak. Itu saya la tu', 0]]] },
  { id: 'e_gudang', e: 'bina:gudang', p: 6, r: 300, m: [[['yati', 'Besarnya gudang. Boleh buat kenduri kahwin', 0], ['din', 'Siapa nak kahwin?', 0], ['yati', 'Cakap je la', 0]]] },
  { id: 'e_balai', e: 'bina:balai', p: 9, r: 300, m: [[['aina', 'Balai atas bukit dah siap. Dari sawah pun nampak', 1], ['abu', 'Sekarang orang jauh tahu, muara ni ada tuannya', 1]]] },
  { id: 'e_rumah', e: 'bina:rumah', p: 3, r: 260, m: [
    [['yati', 'Ada jiran baru nampaknya', 0], ['senah', 'Nanti mak cik hantar kuih', 1]],
    [['lina', 'Siapa yang baru sampai tu? Bawa kucing comel', 0], ['yati', 'Aku tengok tikar dia je, anyaman halus', 0]],
    [['abu', 'Bertambah lagi rumah. Masa tok sampai dulu, semak je', 0]],
  ] },
  { id: 'e_naik1', e: 'naik:1', p: 6, r: 200, m: [[['yati', 'Cantiknya rumah baru naik tu. Berukir tingkap dia', 0], ['senah', 'Rumah mak cik bila Tuanku? Tanya je', 0]], [['senah', 'Hujan semalam takde setitik pun masuk. Lena mak cik tidur', 1]]] },
  { id: 'e_roboh', e: 'roboh:rumah', p: 7, r: 120, m: [[['yati', 'Eh rumah tu kena roboh? Mereka nak duduk mana?', 0], ['farid', 'Semalam baru saya pinjam tangga dia', 0]]], q: [['Aku ganti dengan yang lebih elok', [['yati', 'Kalau macam tu takpe. Jangan lama sangat', 0]], { h: 0, janji: 'rumah' }], ['Memang perlu', [['yati', 'Hmm.', 0]], { h: -4 }]] },
  { id: 'e_robohlain', e: 'roboh', p: 4, r: 240, m: [[['farid', 'Baru siap dah roboh balik. Tukar fikiran ke?', 0], ['din', 'Tuanku tengah susun la tu', 0]]] },
  { id: 'e_niaga', e: 'niaga', p: 4, r: 420, m: [
    [['din', 'Kapal dah belayar. {untung} keping masuk khazanah kata orang pengkalan', 0], ['yati', 'Boleh la buat kenduri', 0]],
    [['farid', 'Penat angkat guni naik kapal. Dapat {untung} keping', 0], ['senah', 'Mari minum dulu', 0]],
  ] },
  { id: 'e_bantuan', e: 'bantuan', p: 9, r: 60, m: [[['senah', 'Beras dah sampai! Mak cik tanak sekarang', 1], ['farid', 'Saya dah pegang pinggan', 0]]] },
  { id: 'e_tahap', e: 'tahap', p: 10, r: 60, m: [[['aina', 'Dah ramai orang panggil kita Pekan sekarang', 1], ['din', 'Patut la pengkalan makin sesak', 0], ['abu', 'Bukit seberang tu jangan dibiar kosong, Tuanku', 1], ['senah', 'Terima kasih Tuanku. Ikhlas ni', 1]]] },
  { id: 'e_utusan', e: 'utusan', p: 10, r: 60, m: [[['lina', 'Ada orang asing naik bukit! Baju dia halus gila', 0], ['aina', 'Itu utusan. Jangan tenung sangat Lina', 1]]] },
  { id: 'e_jual', e: 'utusan:jual', p: 10, r: 60, m: [[['farid', 'Dua belas guni turun bukit ke pengkalan. Bahu saya ingat setiap satu', 0], ['senah', 'Asal tempayan kita masih berisi', 0]]] },
  { id: 'e_simpan', e: 'utusan:simpan', p: 10, r: 60, m: [[['senah', 'Tuanku dahulukan perut kami. Mak cik tak lupa', 1], ['yati', 'Satu kampung dah cerita pasal tu', 0]]] },
  // ---- pelabuhan
  { id: 'dutitinggi', p: 5, r: 700, bila: c => c.S.plb && c.S.plb.dasar.dutiM + c.S.plb.dasar.dutiK >= 30, m: [[['din', 'Nakhoda tadi tengok papan kadar duti, terus geleng kepala', 0], ['farid', 'Dia kata di Pasai lagi murah', 0]]], q: [['Aku semak semula kadar tu', [['din', 'Elok. Kapal ni macam ikan, pergi tempat senang', 0]], { h: 1 }], ['Kita perlukan hasil tu', [['abu', 'Boleh. Tapi pengkalan kosong pun takde hasil', 2]], { h: -1 }]] },
  { id: 'sesak', p: 5, r: 600, bila: c => c.S.plb && c.S.plb.kp.filter(k => k.f == 'tunggu').length >= 2, m: [[['lina', 'Aku kira ada beberapa kapal menunggu kat luar tu', 0], ['farid', 'Pengkalan tak cukup. Bahu saya pun tak cukup', 0]]] },
  { id: 'rame', p: 2, r: 900, bila: c => c.S.plb && c.S.plb.lawat >= 5, m: [[['yati', 'Hari ni saya dengar empat bahasa kat pasar', 0], ['senah', 'Yang lapar semua cakap bahasa sama', 1]]] },
  { id: 'e_syahbandar', e: 'bina:syahbandar', p: 8, r: 300, m: [[['aina', 'Syahbandar dah ada tempat. Sekarang nakhoda tahu nak jumpa siapa', 1], ['din', 'Dulu dia jumpa saya. Saya tunjuk arah pasar je', 0]]] },
  { id: 'e_tumpangan', e: 'bina:tumpangan', p: 6, r: 300, m: [[['yati', 'Saudagar dah ada tempat tidur. Tak payah tidur atas guni', 0], ['farid', 'Atas guni sedap apa', 0]]] },
  { id: 'e_api', e: 'bina:api', p: 7, r: 300, m: [[['din', 'Malam tadi saya nampak api tu dari tengah laut. Terus tahu arah balik', 1]]] },
  { id: 'e_limbungan', e: 'bina:limbungan', p: 7, r: 300, m: [[['farid', 'Rangka lancang tu macam tulang ikan besar', 0], ['abu', 'Ikan yang bawa kita balik', 1]]] },
  { id: 'e_lombong', e: 'bina:lombong', p: 6, r: 300, m: [[['farid', 'Timah ni berat sebelah badan. Tapi saudagar Gujarat suka', 0]]] },
  { id: 'e_kawal', e: 'bina:kawal', p: 7, r: 300, m: [[['lina', 'Dari menara kawal boleh nampak siapa curi mangga Tok Abu', 0], ['farid', 'Eh', 0]]] },
  { id: 'e_pagar', e: 'pagar', p: 4, r: 900, m: [[['abu', 'Pagar kayu dah naik. Malam rasa lena sikit', 1], ['lina', 'Ayam tok pun tak lari jauh', 0]]] },
  { id: 'e_lancang', e: 'lancang', p: 8, r: 120, m: [[['din', 'Lancang kita dah turun air! Saya nak jadi jurumudi', 0], ['yati', 'Sampan pun kau langgar tiang', 0]]] },
  { id: 'e_rajuk', e: 'rajuk', p: 7, r: 300, m: [[['farid', 'Kapal tu dah belok balik. Lama sangat menunggu', 0], ['din', 'Nakhoda dia muka masam', 0]]] },
  { id: 'e_kemarau', e: 'kejutan:kemarau', p: 8, r: 120, m: [[['senah', 'Orang kapal cerita sawah di Jawa kering. Simpan beras kita elok-elok', 2], ['abu', 'Kalau ada lebih, harga tengah naik', 0]]] },
  { id: 'e_ladakurang', e: 'kejutan:lada', p: 8, r: 120, m: [[['yati', 'Lada dah susah nak dapat. Masakan Mak Senah pun lain rasa', 0], ['senah', 'Jangan buka rahsia dapur', 1]]] },
  { id: 'e_timah', e: 'kejutan:timah', p: 8, r: 120, m: [[['farid', 'Saudagar kata timah melambak sekarang. Penat saya angkat, harga jatuh', 0]]] },
  // ---- cuaca, saudagar, keadilan, ilmu, keluarga, kuasa jauh
  { id: 'e_hujan', e: 'cuaca:hujan', p: 2, r: 1500, m: [[['lina', 'Hujan! Aku ambil daun pisang dulu', 0], ['yati', 'Kain saya kat luar!', 0]], [['din', 'Hujan macam ni ikan naik ke atas', 0], ['farid', 'Saya naik ke rumah', 0]]] },
  { id: 'e_ribut', e: 'cuaca:ribut', p: 8, r: 300, m: [[['din', 'Angin kuat. Malam ni sampan semua ikat dua lapis', 0], ['senah', 'Jangan ada yang turun laut. Mak cik kira satu-satu', 2]]] },
  { id: 'e_banjir', e: 'cuaca:banjir', p: 8, r: 300, m: [[['yati', 'Air dah sampai anak tangga kedua', 0], ['abu', 'Naikkan tempayan beras dulu. Tikar kemudian', 2]]] },
  { id: 'e_kemaraur', e: 'cuaca:kemarau', p: 8, r: 300, m: [[['abu', 'Tanah sawah dah merekah. Tok boleh letak jari dalam', 2], ['farid', 'Saya boleh letak kaki', 0]]] },
  { id: 'e_bakar', e: 'cuaca:api', p: 10, r: 120, m: [[['farid', 'Api! Bawa baldi, cepat!', 0], ['senah', 'Budak-budak ke tepi dulu', 2]]] },
  { id: 'e_merebak', e: 'apiMerebak', p: 10, r: 120, m: [[['yati', 'Api dah lompat ke sebelah!', 0], ['abu', 'Kalau ada perigi dekat, takkan jadi macam ni', 2]]] },
  { id: 'e_demam', e: 'cuaca:demam', p: 8, r: 300, m: [[['aina', 'Ramai yang demam minggu ni. Saya rebus daun untuk mereka', 1], ['farid', 'Pahit tak?', 0], ['aina', 'Memang pahit', 0]]] },
  { id: 'nakperigi', p: 4, r: 600, bila: c => c.S.tahap >= 1 && !ada('perigi') && c.pop >= 30, m: [[['yati', 'Ambil air kena turun ke sungai. Kalau api datang, macam mana?', 0], ['abu', 'Gali perigi dekat rumah. Tok tunjuk tempat yang ada air', 1]]], q: [['Aku gali perigi', [['abu', 'Bagus. Dalam sikit, jangan malas', 1]], { h: 2, janji: 'perigi' }], ['Sungai kan dekat', [['yati', 'Dekat masa turun, jauh masa naik', 0]], { h: -1 }]] },
  { id: 'e_perigi', e: 'bina:perigi', p: 7, r: 300, m: [[['abu', 'Air perigi ni sejuk. Tok minum dua tempurung', 1], ['lina', 'Aku tengok ke dalam, nampak muka sendiri', 0]]] },
  { id: 'e_mohon', e: 'kes:mohon', p: 8, r: 200, m: [[['yati', 'Saudagar tu nak menetap katanya. Bawa keluarga sekali', 0], ['senah', 'Ramai sikit, pasar pun meriah', 1]]] },
  { id: 'e_curi', e: 'kes:curi', p: 8, r: 200, m: [[['farid', 'Peti orang pasar kena pecah malam tadi', 0], ['yati', 'Saya dah mula simpan duit dalam tempayan', 0], ['lina', 'Jangan cakap kuat-kuat kak', 0]]] },
  { id: 'e_dacing', e: 'kes:timbang', p: 7, r: 200, m: [[['senah', 'Patut la lada mak cik ringan je. Dacing dia senget!', 2]]] },
  { id: 'e_gaduh', e: 'kes:gaduh', p: 7, r: 200, m: [[['din', 'Ada orang bertengkar kat pengkalan. Pasal siapa angkat dulu', 0], ['farid', 'Saya boleh angkat semua, asal upah cukup', 0]]] },
  { id: 'jenayah', p: 6, r: 500, bila: c => c.S.rky && c.S.rky.jy > 42, m: [[['yati', 'Malam-malam saya dah takut nak lalu lorong belakang', 0], ['farid', 'Saya teman kak', 0], ['yati', 'Kau pun saya takut', 0]]], q: [['Aku tambah rondaan', [['yati', 'Lega sikit dengar macam tu', 0]], { h: 2 }], ['Kunci pintu elok-elok', [['yati', 'Pintu saya kain je Tuanku', 0]], { h: -2 }]] },
  { id: 'e_masjid', e: 'bina:masjid', p: 9, r: 300, m: [[['abu', 'Masjid kita bertingkat tiga bumbungnya. Tok duduk depan tadi, lama', 1], ['aina', 'Ramai yang datang. Sampai ke tangga', 1]]] },
  { id: 'e_madrasah', e: 'bina:madrasah', p: 8, r: 300, m: [[['aina', 'Sekarang budak-budak ada tempat mengaji dan mengira', 1], ['lina', 'Aku pun nak masuk. Duduk belakang je', 0]]] },
  { id: 'e_adil', e: 'bina:pengadilan', p: 7, r: 300, m: [[['farid', 'Gong kat Balai Temenggung tu boleh ketuk bila-bila ke?', 0], ['abu', 'Bila ada hal. Bukan bila takde kerja', 0]]] },
  { id: 'e_kampungs', e: 'bina:kgjawa', p: 7, r: 300, m: [[['senah', 'Jiran baru dari Jawa ajar mak cik buat tempe', 1], ['farid', 'Saya ajar dia makan', 0]]] },
  { id: 'e_kampungg', e: 'bina:kggujarat', p: 7, r: 300, m: [[['yati', 'Kain dari kedai Gujarat tu halus betul. Saya pegang je, tak berani tanya harga', 0]]] },
  { id: 'e_kampungc', e: 'bina:kgcina', p: 7, r: 300, m: [[['lina', 'Mangkuk kedai Cina tu kalau ketuk, bunyi dia ting', 0], ['senah', 'Jangan ketuk mangkuk orang', 2]]] },
  { id: 'e_ilmu', e: 'ilmu', p: 8, r: 300, m: [[['aina', 'Guru dah habis mengkaji. Satu madrasah raikan dengan bubur', 1], ['farid', 'Saya datang untuk ilmu. Dan bubur', 0]]] },
  { id: 'e_ramai', e: 'ramai', p: 9, r: 300, m: [[['lina', 'Gendang dah bunyi! Aku nak jalan belakang orang bawa bunga', 0], ['din', 'Saya pegang pelita', 0], ['senah', 'Mak cik pegang periuk. Balik nanti semua lapar', 1]]] },
  { id: 'e_waris', e: 'waris', p: 5, r: 900, m: [[['abu', 'Anak dia dah ambil alih rumah. Masa tok kenal, budak tu baru pandai merangkak', 1]], [['senah', 'Rumah tu dah bertukar ketua. Tapi bau dapur dia masih sama', 1]]] },
  { id: 'pakar', p: 2, r: 1400, bila: c => c.S.klg && Object.values(c.S.klg.r).some(r => r.m >= 75), m: [[['farid', 'Dalam banyak-banyak orang, ada yang dah jadi pakar sekarang', 0], ['din', 'Saya la tu', 0], ['farid', 'Saya tak sebut nama pun', 0]]] },
  { id: 'muda', p: 4, r: 800, bila: c => c.S.klg && c.S.klg.muda >= 4, m: [[['yati', 'Ramai pasangan baru tumpang rumah mak ayah. Dah macam ikan dalam bubu', 0]]], q: [['Aku tambah rumah untuk mereka', [['yati', 'Alhamdulillah. Nanti boleh la saya tidur lurus', 0]], { h: 2, janji: 'rumah' }], ['Duduk ramai kan seronok', [['yati', 'Cuba Tuanku tidur sebelah Farid', 0]], { h: -1 }]] },
  { id: 'e_intip', e: 'risikAsing', p: 8, r: 300, m: [[['lina', 'Ada orang tanya aku banyak soalan pasal pengkalan. Pelik', 0], ['abu', 'Orang yang banyak tanya, jangan dijawab banyak', 2]]] },
  { id: 'e_uthman', e: 'barat:uthman', p: 8, r: 300, m: [[['aina', 'Utusan tu bawa tukang meriam dari tempat yang jauh sangat', 1], ['din', 'Jauh mana?', 0], ['aina', 'Jauh sampai dia sendiri penat cerita', 0]]] },
  { id: 'e_sepanyol', e: 'barat:sepanyol', p: 8, r: 300, m: [[['farid', 'Peti diorang berat. Bunyi macam perak', 0], ['yati', 'Jangan goncang peti orang, Farid', 0]]] },
  { id: 'e_belanda', e: 'barat:belanda', p: 8, r: 300, m: [[['yati', 'Yang topi tinggi tu cuma cakap pasal lada. Pagi lada, petang lada', 0], ['senah', 'Lada pun ada hadnya', 2]]] },
  { id: 'e_inggeris', e: 'barat:inggeris', p: 8, r: 300, m: [[['lina', 'Dia jual kain tebal. Panas-panas macam ni', 0], ['din', 'Aku beli buat layar', 0]]] },
  { id: 'e_darat', e: 'mendarat', p: 10, r: 200, m: [[['farid', 'Mereka dah naik ke pantai! Semua masuk dalam pagar', 0], ['senah', 'Kira budak-budak. Kira sekali lagi', 2]]] },
  { id: 'e_jong', e: 'jongPulang', p: 5, r: 900, m: [[['din', 'Jong kita balik! Bau rempah sampai ke darat', 0], ['yati', 'Saya dah berdiri kat pengkalan dari pagi', 0]]] },
  { id: 'e_warisan', e: 'wariskan', p: 10, r: 60, m: [[['abu', 'Tok sampai sini masa semuanya semak. Sekarang tok tak kenal semua muka di pasar. Tok suka', 1], ['senah', 'Periuk mak cik dah tukar tiga kali. Tuanku masih sama', 1], ['lina', 'Nanti orang cerita pasal kita tak?', 0], ['aina', 'Mereka dah mula cerita', 1]]] },
  { id: 'e_perang', e: 'perangMula', p: 10, r: 300, m: [[['abu', 'Perang senang diisytihar. Yang susah, menunggu orang balik', 2], ['senah', 'Mak cik dah mula jemur nasi kering', 2]]] },
  { id: 'e_damai', e: 'perangTamat', p: 10, r: 300, m: [[['yati', 'Betul ke dah damai? Saya dengar loceng lain macam', 0], ['aina', 'Betul. Malam ni kita tidur dengan pintu terbuka', 1]]] },
  { id: 'e_cegat', e: 'cegat', p: 8, r: 600, m: [[['din', 'Sampan laju baru sampai. Kapal kita kena halang kat luar sana', 0], ['abu', 'Laksamana tahu kerja dia. Kita doakan', 2]]] },
  { id: 'e_negeri', e: 'negeriBaru', p: 6, r: 500, m: [[['lina', 'Ada utusan baru lagi! Bahasa dia lain, tapi senyum dia sama', 0], ['senah', 'Kalau dah senyum, mesti dah lapar', 1]]] },
  { id: 'e_penaja', e: 'penaja', p: 8, r: 600, m: [[['farid', 'Patut la lanun tu kapal dia baru je. Ada orang bayar rupanya', 0]]] },
  { id: 'e_besar', e: 'kapalBesar', p: 8, r: 300, m: [[['din', 'Kapal baru kita turun air tadi. Satu muara jadi beralun', 0], ['farid', 'Saya yang tarik tali. Tangan dah macam tali', 0]]] },
  { id: 'e_zaman', e: 'zamanTiba', p: 12, r: 200, m: [[['yati', 'Semua orang berlari ke kuala. Ada berita besar!', 0], ['abu', 'Seumur hidup pakcik, baru sekali nampak macam ni', 2]]] },
  { id: 'e_zamant', e: 'zamanTamat', p: 12, r: 200, m: [[['senah', 'Mak cik kira anak cucu dulu, lepas tu baru mak cik nangis', 1], ['aina', 'Semua ada, mak cik. Semua ada', 1]]] },
  { id: 'e_saing', e: 'saingMula', p: 7, r: 500, m: [[['din', 'Dengar kata ada orang lain buka gudang sebelah gudang kita kat seberang sana', 0], ['farid', 'Takpe. Lada kita lagi wangi', 0]]] },
  { id: 'e_terusan', e: 'terusan', p: 6, r: 900, m: [[['abu', 'Air dah sampai ke sawah. Tak payah pikul lagi', 1], ['lina', 'Anak-anak dah terjun dulu sebelum padi dapat air', 1]]] },
  // ---- sembang kosong
  { id: 's_hujan', p: 1, r: 1500, m: [[['yati', 'Siapa jemur kain kat tepi pasar? Langit gelap tu', 0], ['farid', 'Bukan saya', 0], ['yati', 'Kain ni bau macam Farid', 0], ['farid', 'Saya datang', 0]]] },
  { id: 's_ayam', p: 1, r: 1500, m: [[['abu', 'Siapa nampak ayam tok? Warna perang', 2], ['lina', 'Semua ayam warna perang tok', 0], ['abu', 'Yang ni muka dia garang', 0], ['din', 'Ouh ada, dia kejar saya tadi', 0]]] },
  { id: 's_kucing', p: 1, r: 1500, m: [[['din', 'Kucing siapa tidur dalam sampan saya', 0], ['lina', 'Comel ke?', 0], ['din', 'Comel. Tapi ikan saya kurang dua', 0]]] },
  { id: 's_durian', p: 1, r: 1500, m: [[['farid', 'Bau durian ni dari mana', 0], ['yati', 'Rumah Tok Abu', 0], ['abu', 'Mana ada', 0], ['abu', 'Datang la, tinggal tiga biji', 1]]] },
  { id: 's_raga', p: 1, r: 1500, m: [[['din', 'Petang ni sepak raga. Cukup orang tak', 0], ['farid', 'Saya main', 0], ['lina', 'Aku pun', 0], ['din', 'Farid jangan sepak masuk sungai lagi', 0]]], q: [['Aku turun sekali', [['din', 'Jadi! Tapi kalau kalah, Tuanku belanja', 0]], { h: 3 }], ['Aku sorak dari tepi', [['lina', 'Sorak kuat sikit tau', 0]], { h: 1 }]] },
  { id: 's_resipi', p: 1, r: 1500, m: [[['lina', 'Mak cik, gulai tu nak letak asam berapa?', 0], ['senah', 'Agak-agak la', 1], ['lina', 'Agak-agak tu berapa', 0], ['senah', 'Sampai rasa cukup', 1]]] },
  { id: 's_wau', p: 1, r: 1500, m: [[['abu', 'Wau siapa sangkut atas pokok kelapa tok', 0], ['lina', 'Bukan aku', 0], ['abu', 'Tali dia sampai tangan kau Lina', 1]]] },
  { id: 's_kuih', p: 1, r: 1500, m: [[['senah', 'Mak cik cuba buat kuih baru. Ada yang berani rasa?', 1], ['farid', 'Berani tu maksudnya apa mak cik', 0]]], q: [['Aku berani', [['senah', 'Haa ni baru raja. Datang petang ni', 1]], { h: 3 }], ['Bagi Farid dulu', [['farid', 'Kenapa saya', 0]], { h: 1 }]] },
  { id: 's_nama', p: 1, r: 1800, m: [[['lina', 'Kenapa tempat ni nama Melaka?', 0], ['abu', 'Ada orang kata ambil nama pokok. Ada yang kata lain', 1], ['lina', 'Jadi yang mana betul?', 0], ['abu', 'Tok pun dengar orang cerita', 0]]] },
  { id: 's_mancing', p: 1, r: 1500, bila: () => ada('nelayan'), m: [[['din', 'Semalam dapat kerapu besar ni', 0], ['yati', 'Mana ikannya?', 0], ['din', 'Terlepas', 0], ['yati', 'Dah agak', 0]]] },
  { id: 's_gerai', p: 1, r: 1200, bila: () => ada('warung'), m: [[['farid', 'Mak cik, kira', 0], ['senah', 'Empat keping', 0], ['farid', 'Ingat dulu boleh?', 0], ['senah', 'Kepala mak cik dah penuh hutang kau', 0]]] },
  { id: 's_pengkalan', p: 1, r: 1500, m: [[['lina', 'Aku duduk pengkalan tengok kapal. Tenang', 0], ['farid', 'Aku duduk pengkalan angkat guni. Tak tenang', 0]]] },
];
const SALAM = [['abu', 'Tuanku, sampai juga kita di muara ni. Sungai dalam, angin pun baik', 1], ['senah', 'Yang penting periuk berisi. Lain-lain kita bina sama-sama', 1], ['din', 'Saya dah nampak ikan melompat tadi', 0]];
const TUNAI = { perigi: ['abu', 'Perigi dah siap. Janji raja, air pun jernih', 1], pasar: ['yati', 'Betul Tuanku buka pasar. Saya dah dapat tempat redup', 0], warung: ['senah', 'Tuanku memang pegang janji. Nasi pertama percuma', 1], nelayan: ['din', 'Kata jadi, memang jadi. Terima kasih Tuanku', 0], surau: ['abu', 'Janji ditunaikan. Moga panjang umur', 1], rumah: ['farid', 'Dah tambah rumah. Pinggang saya ucap terima kasih', 0], pokok: ['lina', 'Dah ada pokok! Cantik kan aku cakap', 0] };
const TAGIH = { perigi: ['yati', 'Perigi yang Tuanku cakap tu dah gali ke belum?', 0], pasar: ['yati', 'Tuanku, pasar yang dijanjikan tu macam mana?', 0], warung: ['senah', 'Tuanku, gerai tu macam mana? Kuali mak cik dah berhabuk', 2], nelayan: ['din', 'Bangsal hari tu jadi ke tak Tuanku?', 0], surau: ['abu', 'Surau yang kita cakap hari tu, jangan lupa ye', 2], rumah: ['farid', 'Tuanku kata nak tambah rumah. Saya masih buat kerja tiga orang ni', 0], pokok: ['lina', 'Pokok mana pokok', 0] };
// perbualan dua orang yang berselisih di jalan: [ayat, balasan, syarat]
const JALAN = [['Pasar dah buka ke?', 'Dah. Jom singgah sebelum balik.', () => ada('pasar')], ['Kau nak ke mana lepas ni?', 'Nak tengok sampan dekat pengkalan.'], ['Petang ni duduk tepi sungai?', 'Boleh. Jumpa lepas kerja!'], ['Bekalan makanan tinggal sikit.', 'Harap sampan bantuan cepat sampai.', () => M.makanan() < 5], ['Dah makan?', 'Belum. Jom ke gerai Mak Senah!', () => ada('warung')], ['Kau pernah ke tebing timur?', 'Hari-hari. Sawah kan kat sana.', () => ada('sawah')], ['Kapal dah rapat!', 'Jom tengok apa yang dibawa.', () => M.S.kapal.f == 'sauh'], ['Nampak tak balai atas bukit?', 'Nampak. Malam-malam ada pelita.', () => ada('balai')], ['Lesung tu berat tak?', 'Cuba la. Esok kau tahu bahu kau di mana.', () => ada('kilangpadi')]];
G.SEMBANG_DAULAT = { NAMA, DI, T, SALAM, TUNAI, TAGIH, JALAN, PANGGIL: { abu: 'Tok Abu', senah: 'Mak Senah', aina: 'Cik Aina', lelaki: 'Pemuda', perempuan: 'Gadis', petani: 'Petani', datuk: 'Orang tua', maksu: 'Mak Su', kakmas: 'Kak Mas', pakngah: 'Pak Ngah', makteh: 'Mak Teh', tokwan: 'Tok Wan', nenek: 'Nenek', pakda: 'Pak Da', makyah: 'Mak Yah', rokiah: 'Rokiah', timah: 'Mak Timah', deris: 'Deris', bakar: 'Bakar', tokki: 'Tok Ki', karim: 'Saudagar Karim', ahsin: 'Saudagar Ah Sin' } };
})(typeof globalThis !== 'undefined' ? globalThis : self);
