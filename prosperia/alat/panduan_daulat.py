# Panduan helaian DAULAT (DLT-001..004): art/guides/<fail>_guide.png dan <fail>.json
#   python3 prosperia/alat/bakar.py --panduan d_ dr_ ; python3 prosperia/alat/panduan_daulat.py     tulis panduan
#   python3 prosperia/alat/panduan_daulat.py --semak [fail ...]                                      periksa lukisan yang sampai
#   python3 prosperia/alat/panduan_daulat.py --jadual                                                cetak jadual untuk REQUESTS.md
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); GD = D + '/../art/guides/'; SD = D + '/../art/sumber/'; B = '/tmp/bake'; W, H = 1536, 1024
# sel: (sprite, tapak x, tapak y, piksel seunit dunia, y pusat, tanda). masuk = petak pintu di tepi kiri depan; laut = garis pantai pada y petak; hujung = hujung dinding
S = lambda n, a, b, u, cy, **k: dict(sprite=n, tapak=[a, b], px_seunit=u, cy=cy, **k)
# D14 dan seterusnya: satu baris = satu orang, lapan sel. 1-3 depan (berdiri, langkah A, langkah B), 4-6 belakang, 7-8 kerja
def baris(w, t, l, k7, k8, ting=(1, 1), lb=(1, 1)): return [dict(sprite=f'wt_{w}_{i}', px_seunit=9.5, tinggi=t * (ting[i - 6] if i > 5 else 1), lebar=l * (lb[i - 6] if i > 5 else 1), badan=t, pose=['berdiri', 'langkahA', 'langkahB', 'belakang', 'belakangA', 'belakangB', k7, k8][i], lari=int(t < 15)) for i in range(8)]
def hw(w, u, L): return [dict(sprite=f'hw_{w}_{i}', px_seunit=u, tinggi=t, lebar=l, pose='haiwan_' + n) for i, (n, t, l) in enumerate(L)]
AYAM = [('berdiri', 5, 5), ('langkah', 5, 5), ('patuk', 3.9, 5.6), ('patuk', 3.5, 5.8), ('belakang', 5, 4.6), ('belakang_langkah', 5, 4.8), ('kibas', 5.6, 7), ('duduk', 3.4, 5)]
KUCING = [('berdiri', 4.4, 7), ('langkah', 4.4, 7.2), ('belakang', 4.6, 6), ('belakang_langkah', 4.6, 6.2), ('duduk', 5.6, 4.4), ('duduk_jilat', 5.5, 4.6), ('tidur', 2.6, 5.6), ('tidur', 2.8, 5.6)]
pr = lambda n, t, l, u=14: dict(sprite='pr_' + n, px_seunit=u, tinggi=t, lebar=l, pose='benda')
HELAI = {
 'D15_jual_a': dict(id='DLT-062', k=8, b=4, orang=1, sel=baris('daud', 17.4, 9, 'ikan_angkat', 'ikan_letak', lb=(1.2, 1.2)) + baris('halimah', 16.2, 8.2, 'timbang', 'ceduk', lb=(1.3, 1.2)) + baris('saad', 18.2, 7.4, 'hulur', 'susun', lb=(1.4, 1.3)) + baris('zainab', 16.8, 7.6, 'kain_buka', 'kain_lipat', lb=(1.9, 1.1))),
 'D15_jual_b': dict(id='DLT-063', k=8, b=4, orang=1, sel=baris('osman', 17, 10.4, 'tuang', 'susun', lb=(1.2, 1.1)) + baris('minah', 15.8, 8, 'dulang_turun', 'dulang_hulur', lb=(1.3, 1.5)) + baris('kassim', 17.8, 9.4, 'kacau', 'tuang', lb=(1.2, 1.1)) + baris('lela', 16.4, 7.2, 'dulang_hulur', 'lap', lb=(1.6, 1.3))),
 'D15_beli_a': dict(id='DLT-064', k=8, b=4, orang=1, sel=baris('rokiah', 16.6, 8.4, 'buai', 'tunjuk', lb=(1, 1.3)) + baris('timah', 16, 8, 'tawar', 'periksa', lb=(1.2, 1.2)) + baris('deris', 19, 7.2, 'tawar', 'peluk', lb=(1.2, 1)) + baris('bakar', 16.6, 11, 'kira', 'ketawa')),
 'D15_beli_b': dict(id='DLT-065', k=8, b=4, orang=1, sel=baris('tokki', 15.6, 8, 'tawar', 'usap', lb=(1.2, 1)) + baris('amat', 14.2, 7.4, 'angkat', 'lambai', lb=(1.2, 1.1)) + baris('karim', 18, 9.2, 'periksa', 'kira', lb=(1.1, 1)) + baris('ahsin', 17, 8.6, 'periksa', 'tawar', lb=(1.1, 1.2))),
 'D15_prop': dict(id='DLT-066', k=6, b=4, orang=1, sel=[pr('ikan_penuh', 4, 9), pr('ikan_sikit', 3.2, 9), pr('rempah', 3.6, 11), pr('dacing', 7, 7), pr('buah', 5, 9), pr('pisang', 6, 7), pr('sayur', 4.4, 9), pr('kaingulung', 5, 11), pr('guni', 6.4, 7), pr('guni_buka', 6, 7), pr('bakulkosong', 4, 6), pr('bungkus', 3, 3.6, 26), pr('dulang', 2.4, 6.4, 20), pr('kuali_0', 6, 8), pr('kuali_1', 7.4, 8), pr('kuali_2', 7.4, 8), pr('meja', 5.6, 13), pr('pangkin', 4.4, 13), pr('pelitagerai_0', 8, 4), pr('pelitagerai_1', 8, 4), pr('bakulikan', 5.6, 6.4), pr('telur', 2.8, 6), pr('kelapa', 4, 8), pr('tikarjual', 2.6, 14)]),
 'D14_anak_a': dict(id='DLT-056', k=8, b=4, orang=1, sel=baris('awang', 12.8, 6.4, 'gasing_baling', 'gasing_lihat', (1.1, .72), (1.25, 1.2)) + baris('melur', 11.2, 5.8, 'seremban_lambung', 'seremban_tangkap', (.82, .68), (1.3, 1.3)) + baris('budin', 13.6, 6.4, 'raga_sepak', 'raga_tunggu', (1, 1), (1.35, 1.5)) + baris('kiah', 12.4, 6, 'tali_atas', 'tali_bawah', (1.28, 1.08), (1.5, 1.5))),
 'D14_anak_b': dict(id='DLT-057', k=8, b=4, orang=1, sel=baris('jebat', 13.9, 7, 'raga_lutut', 'raga_tunggu', (1, 1), (1.3, 1.5)) + baris('intan', 11.8, 6, 'seremban_lambung', 'seremban_tangkap', (.82, .68), (1.3, 1.3)) + baris('umbut', 9.8, 5.6, 'malu', 'ketawa') + baris('cempaka', 13.2, 6, 'tali_atas', 'tali_bawah', (1.28, 1.08), (1.5, 1.5))),
 'D14_isi_a': dict(id='DLT-058', k=8, b=4, orang=1, sel=baris('maksu', 16.8, 8, 'sapu_kiri', 'sapu_kanan', (.97, .97), (1.5, 1.5)) + baris('kakmas', 17.4, 7.4, 'jemur_atas', 'jemur_bawah', (1.14, .72), (1.3, 1.4)) + baris('pakngah', 18, 9.4, 'kapak_atas', 'kapak_bawah', (1.3, .84), (1.15, 1.45)) + baris('makteh', 16.4, 9.6, 'bakul_beri', 'ketawa', (1, 1), (1.1, 1))),
 'D14_isi_b': dict(id='DLT-059', k=8, b=4, orang=1, sel=baris('tokwan', 16.2, 8.4, 'duduk', 'duduk_cakap', (.76, .78), (1.05, 1.2)) + baris('nenek', 15.4, 8, 'anyam_kiri', 'anyam_kanan', (.66, .66), (1.4, 1.4)) + baris('pakda', 17.6, 8.4, 'tukul_atas', 'tukul_bawah', (.86, .7), (1.2, 1.3)) + baris('makyah', 17, 8.8, 'kipas_kiri', 'kipas_kanan', (.7, .7), (1.35, 1.35))),
 'D14_haiwan': dict(id='DLT-060', k=8, b=4, orang=1, sel=hw('ayam', 17, AYAM) + hw('jago', 17, [(n, t * 1.25, l * 1.15) for n, t, l in AYAM]) + hw('anakayam', 32, [(n, t * .5, l * .48) for n, t, l in AYAM]) + hw('kucing', 18, KUCING)),
 'D14_prop': dict(id='DLT-061', k=6, b=4, orang=1, sel=[pr('gasing_0', 3, 3, 26), pr('gasing_1', 3, 3, 26), pr('gasing_2', 3, 3, 26), pr('raga_0', 2.6, 2.6, 30), pr('raga_1', 2.6, 2.6, 30), pr('raga_2', 2.6, 2.6, 30), pr('batu', 1, 4, 30), pr('penyapu', 11, 3), pr('kayu', 7, 13), pr('tunggul', 5, 6), pr('belah', 4.5, 9), pr('bakulkain', 5, 7), pr('dapur_0', 6, 9), pr('dapur_1', 7.5, 9), pr('dapur_2', 7.5, 9), pr('tempayan', 8, 6.5), pr('tikar', 3.5, 13), pr('nyiru', 2.4, 8), pr('bangku', 4.5, 12), pr('reban', 9, 12), pr('lesung', 7, 8), pr('pasu', 7, 5), pr('tangga', 6, 8), pr('bekas', 3, 4, 20)]),
 'D13_rumah': dict(id='DLT-051', k=3, b=2, sel=[S(f'dr_{i}', 2, 2, 3.2, 365, masuk=0) for i in range(6, 12)]),
 'D13_bandar': dict(id='DLT-052', k=3, b=2, sel=[S('d_besi', 2, 2, 3.2, 355), S('d_pustaka', 2, 2, 3.2, 365, masuk=0), S('d_penjara', 2, 2, 3.2, 355), S('d_pintuair', 1, 1, 5, 360), S('d_taman', 3, 3, 2.3, 340), S('d_loji', 3, 3, 2.3, 350, masuk=-.5)]),
 'D13_tokoh': dict(id='DLT-053', k=4, b=2, ikon=1, sel=[dict(sprite=n) for n in 'utus_kelantan kp_besi kp_pustaka kp_penjara kp_taman kp_saingan kp_nujum kp_pandu'.split()]),
 'D13_ikon': dict(id='DLT-054', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'zaman saingan pandu pindah muzik terusan'.split()]),
 'D13_adegan': dict(id='DLT-055', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_z' + n) for n in '1405 1456 1511 1641'.split()]),
 'D12_tamat': dict(id='DLT-046', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_w_' + n) for n in 'makmur rakyat ilmu pengaruh'.split()]),
 'D12_peristiwa': dict(id='DLT-047', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'w_daulat konvoi perang rusuh'.split()]),
 'D12_ikon': dict(id='DLT-048', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'w_makmur w_rakyat w_ilmu w_pengaruh w_daulat konvoi'.split()]),
 'D12_utusan': dict(id='DLT-049', k=4, b=2, ikon=1, sel=[dict(sprite='utus_' + n) for n in 'aceh brunei patani champa pegu demak maluku jepun'.split()]),
 'D12_ghali': dict(id='DLT-050', k=3, b=2, sel=[S('d_ghali_' + a, 4, 1, 2.3, 380) for a in '0 1 7 6 5 gulung'.split()]),
 'D11_tembok': dict(id='DLT-041', k=3, b=2, sel=[S('d_batu_x', 1, 1, 5, 330, hujung='x'), S('d_batu_y', 1, 1, 5, 330, hujung='y'), S('d_batub', 1, 1, 5, 330), S('d_pintub_x', 3, 1, 3.2, 330, hujung='x'), S('d_pintub_y', 1, 3, 3.2, 330, hujung='y'), S('d_kububatu', 3, 3, 2.3, 350, masuk=-.5)]),
 'D11_galeon': dict(id='DLT-042', k=3, b=2, sel=[S('d_galeon_' + a, 4, 1, 2.2, 385) for a in '0 1 7 6 5 gulung'.split()]),
 'D11_tokoh': dict(id='DLT-043', k=4, b=2, ikon=1, sel=[dict(sprite=n) for n in 'utus_uthman utus_sepanyol utus_belanda utus_inggeris pj_diraja kp_perisik kp_ketuarumah kp_warisrumah'.split()]),
 'D11_ikon': dict(id='DLT-044', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'perisik keluarga mahir besi perak kontrak'.split()]),
 'D11_adegan': dict(id='DLT-045', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'uthman barat perisik keluarga'.split()]),
 'D10_bandar': dict(id='DLT-036', k=3, b=2, sel=[S('d_masjid', 3, 3, 2.3, 350, masuk=0), S('d_madrasah', 2, 2, 3.2, 355, masuk=0), S('d_pengadilan', 2, 2, 3.2, 355, masuk=0), S('d_kgjawa', 3, 3, 2.3, 350), S('d_kggujarat', 3, 3, 2.3, 350), S('d_kgcina', 3, 3, 2.3, 350)]),
 'D10_orang': dict(id='DLT-037', k=6, b=4, orang=1, sel=[dict(sprite=f'ps_{n}_{a}_{f}', px_seunit=9.5, tinggi=17.5, lebar=8) for a in (0, 1) for f in (0, 1) for n in 'gendang bunga tari pengawal pelajar saudagar'.split()]),
 'D10_tokoh': dict(id='DLT-038', k=4, b=2, ikon=1, sel=[dict(sprite='kp_' + n) for n in 'kgjawa kggujarat kgcina penjaga guru ibupasar'.split()]),
 'D10_ikon': dict(id='DLT-039', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'kanun ubat layar kira hikayat ramai'.split()]),
 'D10_adegan': dict(id='DLT-040', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'kampung pengadilan madrasah ramai'.split()]),
 'D09_hidup': dict(id='DLT-031', k=3, b=2, sel=[S('d_' + n, 1, 1, 5, 390) for n in 'perigi ampaian jala wakaf pelita rosak'.split()]),
 'D09_orang': dict(id='DLT-032', k=6, b=4, orang=1, sel=[dict(sprite=f'ps_{n}_{a}_{f}', px_seunit=9.5, tinggi=12.5 if n in ('budak', 'dara') else 17.5, lebar=8) for a in (0, 1) for f in (0, 1) for n in 'budak dara kuli payung baldi tabib'.split()]),
 'D09_haiwan': dict(id='DLT-033', k=4, b=2, orang=1, sel=[dict(sprite=f'ps_{n}_{a}_{f}', px_seunit=7, tinggi=t, lebar=l) for n, t, l in (('kerbau', 22, 34), ('gajahkayu', 38, 40)) for a in (0, 1) for f in (0, 1)]),
 'D09_ikon': dict(id='DLT-034', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'hujan ribut banjir kemarau api demam'.split()]),
 'D09_adegan': dict(id='DLT-035', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'banjir api kemarau demam'.split()]),
 'D01_rumah': dict(id='DLT-001', k=3, b=2, sel=[S('dr_0', 2, 2, 3.2, 350, masuk=-.36), S('dr_1', 2, 2, 3.2, 350, masuk=-.3), S('dr_2', 2, 2, 3.2, 350, masuk=-.28), S('dr_3', 2, 2, 3.2, 350, masuk=-.28), S('dr_4', 2, 2, 3.2, 350, masuk=0), S('dr_5', 2, 2, 3.2, 350, masuk=0)]),
 'D01_muara': dict(id='DLT-002', k=2, b=2, sel=[S('d_nelayan', 2, 2, 3.2, 350, masuk=-.3), S('d_pengkalan', 3, 3, 2.8, 296, laut=-.5), S('d_gudang', 3, 3, 3, 330, masuk=0), S('d_pasar', 3, 3, 3, 330, masuk=0)]),
 'D01_istana': dict(id='DLT-003', k=2, b=2, sel=[S('d_istana', 4, 4, 2.3, 346, masuk=0), S('d_balai', 3, 3, 3, 330, masuk=0), S('d_gerbang', 2, 2, 3.2, 350, masuk=0), S('d_serambi', 2, 2, 3.2, 350, masuk=0)]),
 'D01_kota': dict(id='DLT-004', k=3, b=2, sel=[S('d_pagar_x', 1, 1, 5, 330, hujung='x'), S('d_pagar_y', 1, 1, 5, 330, hujung='y'), S('d_bucu', 1, 1, 5, 330), S('d_pintu_x', 3, 1, 3.2, 330, hujung='x'), S('d_pintu_y', 1, 3, 3.2, 330, hujung='y'), S('d_menara', 2, 2, 3.2, 380, masuk=-.2)]),
 'D01_kerja': dict(id='DLT-005', k=2, b=2, sel=[S('d_lesung', 2, 2, 3.2, 360), S('d_bengkel', 2, 2, 3.2, 360), S('d_gerai', 2, 2, 3.2, 350), S('d_surau', 2, 2, 3.2, 355, masuk=0)]),
 'D02_pelabuhan': dict(id='DLT-006', k=3, b=2, sel=[S('d_syahbandar', 2, 2, 3.2, 355, masuk=0), S('d_tumpangan', 2, 2, 3.2, 355, masuk=0), S('d_api', 2, 2, 2.8, 392, masuk=-.1), S('d_limbungan', 3, 3, 2.3, 330, laut=-.5), S('d_lombong', 2, 2, 3.2, 360)]),
 'D02_lancang': dict(id='DLT-007', k=3, b=2, sel=[S('d_lancang_0', 3, 1, 2.6, 395), S('d_lancang_1', 3, 1, 2.6, 395), S('d_lancang_7', 3, 1, 2.6, 395), S('d_lancang_6', 3, 1, 2.6, 395), S('d_lancang_5', 3, 1, 2.6, 395), S('d_lancang_gulung', 3, 1, 2.6, 395)]),
 'D02_ikon': dict(id='DLT-008', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'timah lada kain cengkih sutera tembikar'.split()]),
 'D03_utusan': dict(id='DLT-012', k=4, b=2, ikon=1, sel=[dict(sprite='utus_' + n) for n in 'pasai kedah pahang palembang jawa siam cina gujarat'.split()]),
 'D08_nau': dict(id='DLT-026', k=3, b=2, sel=[S('d_nau_' + a, 4, 1, 2.3, 390) for a in '0 1 7 6 5 gulung'.split()]),
 'D08_utusan': dict(id='DLT-027', k=4, b=2, ikon=1, sel=[dict(sprite=n) for n in 'kp_feringgi kp_jurubahasa kp_nakhoda utus_makassar utus_benggala utus_kalikut utus_kambay utus_guangzhou'.split()]),
 'D08_bandar': dict(id='DLT-028', k=3, b=2, ikon=1, sel=[dict(sprite='kt_' + n) for n in 'cina makassar benggala kalikut kambay feringgi'.split()]),
 'D08_ikon': dict(id='DLT-029', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'wangian permata muslin meriam pangkalan pengaruh'.split()]),
 'D08_adegan': dict(id='DLT-030', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'ribut pelabuhan feringgi gudang'.split()]),
 'D07_adegan': dict(id='DLT-023', k=2, b=2, penuh=1, sel=[dict(sprite='adegan_' + n) for n in 'kepung pecah bantu damai'.split()]),
 'D07_bandar': dict(id='DLT-024', k=2, b=2, ikon=1, sel=[dict(sprite='kt_' + n) for n in 'pasai kedah pahang palembang'.split()]),
 'D07_ikon': dict(id='DLT-025', k=3, b=2, ikon=1, sel=[dict(sprite='ikon_' + n) for n in 'bekal semangat ufti naung rampas ampun'.split()]),
 'D06_kubu': dict(id='DLT-020', k=2, b=2, sel=[S('d_berek', 3, 3, 2.9, 330, masuk=0), S('d_gelanggang', 3, 3, 2.9, 320), S('d_kandang', 3, 3, 2.7, 350), S('d_puing', 1, 1, 5, 330)]),
 'D06_pasukan': dict(id='DLT-021', k=6, b=4, orang=1, sel=[dict(sprite=f'ps_{n}_{a}_{f}', px_seunit=9.5, tinggi=17.5, lebar=8) for a in (0, 1) for f in (0, 1) for n in 'keris lembing panah perompak pemanah hulu'.split()]),
 'D06_berat': dict(id='DLT-022', k=4, b=2, orang=1, sel=[dict(sprite=f'ps_{n}_{a}_{f}', px_seunit=7, tinggi=t, lebar=l) for n, t, l in (('lela', 18, 30), ('gajah', 40, 38)) for a in (0, 1) for f in (0, 1)]),
 'D05_penjajap': dict(id='DLT-017', k=3, b=2, sel=[S('d_penjajap_' + a, 4, 1, 2.5, 395) for a in '0 1 7 6 5 gulung'.split()]),
 'D05_ketua': dict(id='DLT-018', k=4, b=2, ikon=1, sel=[dict(sprite=n) for n in 'kp_karang kp_bakau kp_teluk pj_keris pj_lembing pj_panah pj_lela pj_gajah'.split()]),
 'D05_kesan': dict(id='DLT-019', k=4, b=2, ikon=1, sel=[dict(sprite='ks_' + n) for n in 'percik percik_besar asap_kecil asap_besar api_kecil api_besar serpihan panah'.split()]),
 'D04_pembesar': dict(id='DLT-014', k=4, b=2, ikon=1, sel=[dict(sprite=f'pb_{i}') for i in range(8)]),
 'D04_keluarga': dict(id='DLT-015', k=4, b=2, ikon=1, sel=[dict(sprite='kl_' + n) for n in 'raja raja_tua raja_puteri ratu putera puteri putera_kecil puteri_kecil'.split()]),
 'D04_lanun': dict(id='DLT-016', k=3, b=2, sel=[S('d_lanun_' + a, 3, 1, 2.8, 395) for a in '0 1 7 6 5 gulung'.split()]),
 'D03_jong': dict(id='DLT-013', k=3, b=2, sel=[S('d_jong_0', 4, 1, 2.3, 390), S('d_jong_1', 4, 1, 2.3, 390), S('d_jong_7', 4, 1, 2.3, 390), S('d_jong_6', 4, 1, 2.3, 390), S('d_jong_5', 4, 1, 2.3, 390), S('d_jong_gulung', 4, 1, 2.3, 390)]),
}
def benda(a, had=90): a = np.asarray(a.convert('RGB')).astype(int); return (np.minimum(a[..., 0], a[..., 2]) - a[..., 1]) < had
def kotak(m): y, x = np.where(m); return [int(x.min()), int(y.min()), int(x.max()) + 1, int(y.max()) + 1]
nak = [a for a in sys.argv[1:] if a[0] != '-'] or list(HELAI)
if '--semak' in sys.argv:
    rosak = 0
    for n in nak:
        f = SD + n + '.png'
        if not os.path.exists(f): print(n, 'belum sampai'); continue
        im = Image.open(f); g = json.load(open(GD + n + '.json')); r = []
        if im.size != (W, H): r.append(f'saiz {im.size}')
        elif g.get('penuh'):
            if (np.asarray(im.convert('RGB')).astype(int)[::4, ::4] - [255, 0, 255] == 0).all(2).any(): r.append('ada magenta dalam adegan penuh')
        else:
            m = benda(im); tepi = np.asarray(im.convert('RGB')).astype(int)[::64, :4].reshape(-1, 3)
            if np.abs(tepi - [255, 0, 255]).max() > 14: r.append('latar bukan #FF00FF rata')
            for c in g['sel']:
                x, y, w, h = c['sel']; q = m[y:y + h, x:x + w]
                if q.sum() < 900: r.append(c['sprite'] + ' kosong'); continue
                b = kotak(q); e = c['kotak']
                if g['ikon']:
                    if min(b[0], b[1], w - b[2], h - b[3]) < 16: r.append(f"{c['sprite']} rapat tepi {b}")
                    if max(b[2] - b[0], b[3] - b[1]) < (200 if c['sprite'][:3] == 'ks_' else 300): r.append(f"{c['sprite']} terlalu kecil {b}")
                    continue
                lw = (b[2] - b[0]) / (e[2] - e[0]); had = .06 if g['id'] in ('DLT-004', 'DLT-041') else .18
                if g.get('orang'):
                    if min(b[0], b[1], w - b[2], h - b[3]) < 4: r.append(f"{c['sprite']} rapat tepi {b}")
                    if abs((b[3] - b[1]) / (e[3] - e[1]) - 1) > .3: r.append(f"{c['sprite']} tinggi {(b[3] - b[1]) / (e[3] - e[1]):.2f}x panduan")
                    if abs(b[3] - e[3]) > 12: r.append(f"{c['sprite']} kaki lari {b[3] - e[3]} px")
                    continue
                if min(b[0], b[1], w - b[2], h - b[3]) < 8: r.append(f"{c['sprite']} terpotong atau rapat sangat {b}")
                if abs(lw - 1) > had: r.append(f"{c['sprite']} lebar {lw:.2f}x panduan")
                if abs(b[3] - e[3]) > 24: r.append(f"{c['sprite']} tapak lari {b[3] - e[3]} px")
        rosak += bool(r); print(n, 'LULUS' if not r else 'REVISION_NEEDED: ' + '; '.join(r))
    sys.exit(rosak)
if '--jadual' in sys.argv:
    for n in nak:
        g = json.load(open(GD + n + '.json'))
        if g['ikon'] or g.get('orang') or g.get('penuh'): continue
        print(f"\n{g['id']} {n}\n\n| Cell | Sprite | Cell bounds x0,y0,x1,y1 | Footprint | px per unit | Anchor | Footprint corners: left, back, right, front | Object bounds | Marks |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
        for i, c in enumerate(g['sel']):
            x, y, w, h = c['sel']; t = c['tapak']; A = lambda p: f"({round(p[0] + x)}, {round(p[1] + y)})"; k = c['kotak']; tanda = '; '.join(filter(None, ['entrance ' + A(c['pintu']) if 'pintu' in c else '', 'shoreline ' + A(c['pantai'][0]) + ' to ' + A(c['pantai'][1]) + ', sea on the front-left side' if 'pantai' in c else '', 'wall ends ' + A(c['hujung'][0]) + ' and ' + A(c['hujung'][1]) if 'hujung' in c else '']))
            print(f"| {i + 1} | `{c['sprite']}` | {x}, {y}, {x + w}, {y + h} | {t[0]} x {t[1]} | {c['px_seunit']} | {A(c['pusat'])} | {', '.join(A(p) for p in c['berlian'])} | {k[0] + x}, {k[1] + y}, {k[2] + x}, {k[3] + y} | {tanda or 'none'} |")
    sys.exit()
baked = json.load(open(B + '/senarai.json'))
for n in nak:
    g = HELAI[n]; k, b = g['k'], g['b']; w, h = W // k, H // b; o = Image.new('RGB', (W, H), (255, 0, 255)); sel = []
    for i, c in enumerate(g['sel']):
        nm = c['sprite']
        if g.get('ikon'): X, Y = i % k * w, i // k * h; ImageDraw.Draw(o).rounded_rectangle((X + 56, Y + 56, X + w - 56, Y + h - 56), 40, fill=(205, 205, 205)); sel.append(dict(sprite=nm, sel=[X, Y, w, h], kotak=[56, 56, w - 56, h - 56])); continue
        if g.get('penuh'):   # adegan penuh: langit, garis ufuk, kawasan selamat (potongan 3:2 hingga lebih rendah)
            X, Y = i % k * w, i // k * h; e = ImageDraw.Draw(o); e.rectangle((X, Y, X + w, Y + h), fill=(176, 206, 214)); e.rectangle((X, Y + int(h * .36), X + w, Y + h), fill=(150, 170, 140)); J = {'z1405': [(.0, .24, .62, .62, 'armada kapal harta, jauh dan besar'), (.3, .55, .95, .9, 'jeti, pembesar Melaka menyambut utusan')], 'z1456': [(.0, .3, .5, .66, 'perahu perang Melaka pulang'), (.3, .5, .95, .9, 'tebing malam, pokok berlampu, orang ramai')], 'z1511': [(.0, .26, .6, .6, 'armada asing di kaki langit'), (.55, .36, 1, .9, 'jambatan, kubu dan pengawal Melaka')], 'z1641': [(.0, .2, .5, .7, 'kubu batu tua'), (.45, .5, .95, .9, 'pemimpin Melaka dan utusan berunding')], 'w_makmur': [(.0, .55, 1, 1, 'jeti penuh barang'), (.1, .18, .9, .55, 'jong, lancang, kapal asing')], 'w_rakyat': [(.05, .18, .95, .5, 'kampung, pokok'), (.15, .45, .85, .88, 'kenduri tiga generasi')], 'w_ilmu': [(.08, .14, .92, .5, 'masjid dan madrasah'), (.2, .48, .8, .88, 'guru dan pelajar di laman')], 'w_pengaruh': [(.1, .14, .9, .55, 'balai diraja'), (.1, .5, .9, .88, 'utusan dari banyak negeri')], 'w_daulat': [(.0, .3, .6, .8, 'tembok batu, kubu'), (.62, .25, 1, .6, 'armada Melaka')], 'konvoi': [(.08, .25, .45, .65, 'jong dagang'), (.55, .2, .92, .6, 'perahu lanun, ghali Melaka')], 'perang': [(.1, .14, .9, .5, 'balai, malam'), (.25, .42, .75, .88, 'raja, laksamana, peta')], 'rusuh': [(.05, .18, .95, .55, 'pekan asing'), (.15, .5, .85, .88, 'orang ramai, ketua berucap')], 'uthman': [(.05, .2, .5, .66, 'kapal dayung dan layar'), (.56, .42, .94, .88, 'utusan, tukang meriam, peti')], 'barat': [(.04, .16, .46, .68, 'galeon'), (.52, .2, .9, .6, 'galeon kedua, jauh'), (0, .74, 1, 1, 'jeti kayu dan peti')], 'perisik': [(.06, .18, .5, .6, 'lorong rumah, pelita'), (.55, .3, .84, .9, 'orang berselubung, surat')], 'keluarga': [(.05, .16, .95, .5, 'serambi rumah panggung'), (.1, .45, .4, .88, 'datuk dan nenek'), (.44, .45, .9, .88, 'ibu bapa dan anak-anak')], 'kampung': [(.05, .2, .4, .6, 'rumah kedai'), (.6, .18, .95, .58, 'gudang batu'), (.3, .55, .72, .88, 'ketua dan pegawai mengukur tanah')], 'pengadilan': [(.1, .15, .9, .5, 'balai terbuka'), (.38, .36, .62, .72, 'Temenggung duduk'), (.1, .5, .34, .88, 'pengadu'), (.66, .5, .9, .88, 'pengadu')], 'madrasah': [(.08, .14, .92, .48, 'serambi, rak kitab'), (.55, .36, .78, .78, 'guru'), (.12, .52, .5, .88, 'pelajar')], 'ramai': [(.02, .18, .98, .46, 'rumah dan pelita'), (.18, .44, .82, .86, 'perarakan gendang dan bunga')], 'banjir': [(.05, .2, .45, .6, 'rumah bertiang'), (.5, .55, .85, .8, 'rakit dan keluarga'), (0, .62, .48, 1, 'air keruh')], 'api': [(.5, .18, .92, .62, 'rumah terbakar'), (.05, .5, .5, .85, 'barisan baldi'), (.02, .28, .22, .5, 'perigi')], 'kemarau': [(.0, .5, 1, 1, 'sawah merekah'), (.55, .28, .9, .6, 'petani menggali parit'), (.1, .22, .35, .42, 'pokok kelapa layu')], 'demam': [(.1, .2, .9, .5, 'serambi rumah'), (.12, .42, .5, .85, 'pesakit berbaring'), (.55, .36, .85, .85, 'tabib dan ubat')], 'kepung': [(.2, .22, .95, .58, 'kubu utuh'), (0, .74, 1, 1, 'tebing, khemah kita')], 'pecah': [(.05, .2, .38, .6, 'kubu'), (.62, .2, .95, .6, 'kubu'), (.38, .4, .62, .66, 'bahagian runtuh')], 'bantu': [(.05, .2, .5, .52, 'kota sahabat'), (.58, .5, .97, .84, 'khemah pengepung')], 'ribut': [(.25, .28, .75, .8, 'jong kita condong, ombak')], 'pelabuhan': [(0, .22, .55, .6, 'gudang dan jeti'), (.55, .4, .97, .8, 'jong berlabuh')], 'feringgi': [(.5, .18, .96, .66, 'nau berlabuh'), (.04, .5, .5, .86, 'pengkalan dan hadiah')], 'gudang': [(.04, .2, .96, .84, 'rak barang mewah, lantai di tengah kosong')], 'damai': [(.04, .1, .96, .5, 'serambi balai'), (.3, .56, .7, .86, 'tikar dan dulang')]}[nm[7:]]
            for a, b_, c2, d, t in J: e.rectangle((X + a * w, Y + b_ * h, X + c2 * w, Y + d * h), fill=(120, 112, 96), outline=(60, 50, 40), width=3); e.text((X + a * w + 12, Y + b_ * h + 10), t, fill=(255, 255, 255))
            e.rectangle((X + 6, Y + h * .1, X + w - 6, Y + h * .9), outline=(0, 90, 255), width=3); sel.append(dict(sprite=nm, sel=[X, Y, w, h], kotak=[0, 0, w, h])); continue
        if c.get('pose'):   # patung bersendi: garis kelabu gelap = kaki/tangan dekat, cerah = jauh, merah = alat, bulat hijau = titik sentuh
            X, Y = i % k * w, i // k * h; cx, cy = w // 2, h - 34; u = c['px_seunit']; q = Image.new('RGB', (w, h), (255, 0, 255)); e = ImageDraw.Draw(q); ps = c['pose']; t, l = c['tinggi'] * u, c['lebar'] * u; G1, G2, G3 = (196,) * 3, (140,) * 3, (96,) * 3; MR, HJ = (214, 60, 40), (20, 170, 60)
            if ps == 'benda' or ps.startswith('haiwan'):
                e.ellipse((cx - l / 2, cy - t, cx + l / 2, cy), fill=G1, outline=G3, width=3) if ps != 'benda' else e.rounded_rectangle((cx - l / 2, cy - t, cx + l / 2, cy), 12, fill=G1, outline=G3, width=3)
                if ps != 'benda': pz = ps[7:]; bk = 'belakang' in pz; hx, hy = (cx + l * .36, cy - t * (.9 if 'patuk' not in pz else .2)) if 'tidur' not in pz else (cx + l * .2, cy - t * .5); r = t * .17; e.ellipse((hx - r, hy - r + t * .08, hx + r, hy + r + t * .08), fill=G2 if not bk else G3, outline=G3, width=3); e.line([hx + r, hy + t * .08, hx + r + 10, hy + t * .08 + (8 if 'patuk' in pz else 2) * (-1 if bk else 1)], fill=MR, width=5)
            else:
                T = c['badan'] * u; f = T / 166; P = lambda x, y: (cx + x * T, cy - y * T); bk = ps.startswith('belakang'); dd = any(ps.startswith(v) for v in ('duduk', 'anyam', 'kipas', 'seremban')); lut = ps.startswith('tukul') or ps in ('gasing_lihat', 'jemur_bawah'); tb = lambda a, b, m, L: e.line([P(*a), P(*b)], fill=m, width=max(3, round(L * f)), joint='curve')
                pg = .24 if dd else .36 if lut else .47; cd = {'kapak_bawah': .12, 'jemur_bawah': .14, 'sapu_kiri': .04, 'sapu_kanan': .05}.get(ps, .03 if 'langkah' in ps or ps in ('belakangA', 'belakangB') else 0); bh = (cd, pg + .34); kp = (cd * 1.35, pg + .45); ang = .035 if ps == 'tali_bawah' else 0
                if dd: K = [((-.02, pg), (.2, .1), (.06, .015)), ((.0, pg), (-.16, .09), (.02, .0))]
                elif lut: K = [((-.03, pg), (.14, .2), (.12, .0)), ((.03, pg), (-.06, .06), (-.2, .01))]
                elif ps == 'raga_sepak': K = [((.03, pg), (.17, .36), (.2, .2)), ((-.02, pg), (-.03, .24), (-.03, 0))]
                elif ps == 'raga_lutut': K = [((.03, pg), (.18, .46), (.13, .26)), ((-.02, pg), (-.03, .24), (-.03, 0))]
                else:
                    lk = 1.25 if c.get('lari') else 1; A = {'langkahA': (.13, .0, -.12, .05), 'langkahB': (-.12, .05, .13, .0), 'belakangA': (.12, .05, -.12, .0), 'belakangB': (-.12, .0, .12, .05)}.get(ps, (.05, 0, -.05, .01)); K = [((.02, pg), (A[0] * .7 * lk + .03, .25), (A[0] * lk, A[1] + ang)), ((-.02, pg), (A[2] * .6 * lk + .03, .25), (A[2] * lk, A[3] + ang))]
                for (a, b, c2), m in zip(K[::-1], (G1, G2)): tb(a, b, m, 17); tb(b, c2, m, 14); e.ellipse((P(*c2)[0] - 9 * f, P(*c2)[1] - 7 * f, P(*c2)[0] + 13 * f, P(*c2)[1]), fill=m)
                tb((0, pg), bh, G1, 44); bw = {'berdiri': ((-.15, .52), (.15, .52)), 'langkahA': ((.15, .56), (-.14, .54)), 'langkahB': ((-.14, .54), (.15, .56)), 'belakang': ((-.15, .52), (.15, .52)), 'belakangA': ((-.14, .55), (.14, .55)), 'belakangB': ((.14, .55), (-.14, .55))}
                TG = {'ikan_angkat': ((.28, .74), (.08, .56)), 'ikan_letak': ((.32, .44), (.22, .46)), 'timbang': ((.28, .84), (.14, .56)), 'ceduk': ((.28, .42), (.1, .52)), 'hulur': ((.36, .62), (-.12, .5)), 'susun': ((.32, .42), (.24, .44)), 'kain_buka': ((.4, .74), (-.36, .74)), 'kain_lipat': ((.16, .56), (-.04, .56)), 'tuang': ((.3, .66), (.16, .7)), 'dulang_turun': ((.24, .86), (.02, .86)), 'dulang_hulur': ((.34, .6), (.16, .58)), 'kacau': ((.28, .5), (.06, .5)), 'lap': ((.32, .46), (-.1, .52)), 'tawar': ((.28, .68), (-.12, .5)), 'periksa': ((.26, .5), (.18, .54)), 'peluk': ((.1, .62), (-.07, .62)), 'kira': ((.18, .56), (.1, .53)), 'usap': ((.08, .8), (-.12, .5)), 'buai': ((.14, .6), (.02, .5)), 'tunjuk': ((.38, .76), (.06, .52)), 'angkat': ((.28, .36), (.2, .32)), 'lambai': ((.2, 1.06), (-.13, .5)), 'gasing_baling': ((.3, 1.0), (-.16, .62)), 'gasing_lihat': ((.2, .25), (-.1, .3)), 'seremban_lambung': ((.24, .68), (.18, .1)), 'seremban_tangkap': ((.24, .3), (.18, .1)), 'raga_sepak': ((.24, .74), (-.28, .72)), 'raga_lutut': ((.22, .78), (-.27, .7)), 'raga_tunggu': ((.3, .7), (-.3, .68)), 'tali_atas': ((.27, .66), (-.27, .66)), 'tali_bawah': ((.27, .52), (-.27, .52)), 'malu': ((-.08, .5), (-.1, .48)), 'ketawa': ((.07, .84), (-.1, .55)), 'sapu_kiri': ((.02, .5), (.12, .66)), 'sapu_kanan': ((.2, .48), (.13, .66)), 'jemur_atas': ((.2, 1.06), (-.02, 1.06)), 'jemur_bawah': ((.28, .16), (.18, .14)), 'kapak_atas': ((.06, 1.06), (-.02, 1.02)), 'kapak_bawah': ((.3, .34), (.24, .38)), 'bakul_beri': ((.24, .6), (.14, .56)), 'duduk': ((.14, .36), (-.1, .32)), 'duduk_cakap': ((.28, .62), (-.1, .32)), 'anyam_kiri': ((.1, .16), (.24, .14)), 'anyam_kanan': ((.2, .2), (.28, .12)), 'tukul_atas': ((.2, .86), (.24, .3)), 'tukul_bawah': ((.3, .32), (.24, .28)), 'kipas_kiri': ((.16, .3), (.02, .24)), 'kipas_kanan': ((.32, .28), (.02, .24))}
                H2 = TG.get(ps) or bw[ps]; bhu = (bh[0], bh[1] + .01)
                for hd, m in zip(H2[::-1], (G1, G3)): sk = ((bhu[0] + hd[0]) / 2 + (.05 if hd[0] > 0 else -.05), (bhu[1] + hd[1]) / 2 - .03); tb(bhu, sk, m, 12); tb(sk, hd, m, 10); v = P(*hd); e.ellipse((v[0] - 6, v[1] - 6, v[0] + 6, v[1] + 6), fill=HJ)
                r = .085 * (1.25 if T < 145 else 1); v = P(*kp); hr = r * T; v = (v[0], v[1] - (.02 * T)); e.ellipse((v[0] - hr, v[1] - hr * 1.1, v[0] + hr, v[1] + hr * 1.1), fill=G3 if bk else G1, outline=G3, width=3); bk or e.line([v[0] + hr * .3, v[1], v[0] + hr * 1.25, v[1] + 4], fill=G3, width=5)
                ALAT = {'ikan_angkat': [(.28, .74), (.3, .56)], 'ikan_letak': [(.22, .44), (.42, .42)], 'timbang': [(.28, .84), (.28, .76), (.16, .74), (.4, .74), (.4, .6)], 'ceduk': [(.28, .42), (.36, .36)], 'hulur': [(.35, .64), (.41, .64)], 'kain_buka': [(-.36, .74), (.4, .74), (.4, .34), (-.36, .34), (-.36, .74)], 'kain_lipat': [(-.06, .56), (.18, .56), (.18, .44), (-.06, .44), (-.06, .56)], 'tuang': [(.16, .7), (.32, .68), (.38, .58)], 'dulang_turun': [(-.06, .9), (.32, .9)], 'dulang_hulur': [(.1, .62), (.46, .62)], 'kacau': [(.28, .5), (.36, .32)], 'lap': [(.28, .44), (.4, .44)], 'angkat': [(.14, .36), (.34, .36), (.34, .22), (.14, .22), (.14, .36)], 'gasing_baling': [(.3, 1.0), (.36, 1.04)], 'tali_atas': [(-.27, .66), (-.36, 1.0), (-.15, 1.24), (.15, 1.24), (.36, 1.0), (.27, .66)], 'tali_bawah': [(-.27, .52), (-.33, .2), (-.12, .004), (.12, .004), (.33, .2), (.27, .52)], 'sapu_kiri': [(.12, .66), (.02, .5), (-.24, .02)], 'sapu_kanan': [(.13, .66), (.2, .48), (.32, .02)], 'jemur_atas': [(-.02, 1.06), (.2, 1.06), (.2, .74), (-.02, .74), (-.02, 1.06)], 'jemur_bawah': [(.18, .14), (.3, .02)], 'kapak_atas': [(.06, 1.06), (-.14, 1.24)], 'kapak_bawah': [(.24, .38), (.42, .2)], 'bakul_beri': [(.12, .5), (.3, .5), (.28, .62), (.13, .62), (.12, .5)], 'anyam_kiri': [(.02, .05), (.32, .08)], 'anyam_kanan': [(.02, .05), (.32, .08)], 'tukul_atas': [(.2, .86), (.1, .96)], 'tukul_bawah': [(.3, .32), (.38, .22)], 'kipas_kiri': [(.16, .3), (.08, .2)], 'kipas_kanan': [(.32, .28), (.42, .24)]}.get(ps)
                if ALAT: e.line([P(*v) for v in ALAT], fill=MR, width=5, joint='curve')
                S0 = {'raga_sepak': (.27, .26), 'raga_lutut': (.24, .56), 'gasing_lihat': (.3, .05)}.get(ps)
                if S0: v = P(*S0); e.ellipse((v[0] - 11, v[1] - 11, v[0] + 11, v[1] + 11), outline=MR, width=4)
            m = benda(q); K0 = kotak(m); assert K0[0] >= 6 and K0[1] >= 6 and K0[2] <= w - 6 and K0[3] <= h - 20, (nm, K0)
            o.paste(q, (X, Y)); e = ImageDraw.Draw(o)
            for v in ((-9, 0, 9, 0), (0, -9, 0, 9)): e.line([X + cx + v[0], Y + cy + v[1], X + cx + v[2], Y + cy + v[3]], fill=(0, 90, 255), width=3)
            sel.append(dict(sprite=nm, sel=[X, Y, w, h], kotak=K0, pusat=[cx, cy], px_seunit=u, petak=1, pose=ps)); continue
        if g.get('orang'):   # patung mudah: kotak badan, tapak kaki di sauh
            X, Y = i % k * w, i // k * h; u = c['px_seunit']; t, l = c['tinggi'] * u, c['lebar'] * u; cx, cy = w // 2, round(h - (34 if h < 300 else 120)); e = ImageDraw.Draw(o); belakang = nm.split('_')[2] == '1'; langkah = nm[-1] == '1'; G1, G2 = (205,) * 3, (150,) * 3
            if 'kerbau' in nm: e.rounded_rectangle((X + cx - l / 2, Y + cy - t * .8, X + cx + l / 2, Y + cy), 24, fill=G1); hx = X + cx + l * (.34 if not belakang else .3); hy = Y + cy - t * (.78 if not belakang else .9); e.ellipse((hx - 3.4 * u, hy - 3.4 * u + 20, hx + 3.4 * u, hy + 3.4 * u + 20), fill=G2)
            elif 'gajah' in nm or 'lela' in nm: e.rounded_rectangle((X + cx - l / 2, Y + cy - t * (.68 if 'gajah' in nm else .55), X + cx + l / 2, Y + cy), 24, fill=G1); hx = X + cx - (0 if 'gajah' in nm else l * .3); e.ellipse((hx - 5 * u / 2, Y + cy - t, hx + 5 * u / 2, Y + cy - t + 5 * u), fill=G2)
            else: e.ellipse((X + cx - t * .15, Y + cy - t, X + cx + t * .15, Y + cy - t * .7), fill=G2); e.rounded_rectangle((X + cx - t * .17, Y + cy - t * .7, X + cx + t * .17, Y + cy - t * .3), 8, fill=G1); [e.line((X + cx + s * t * .08, Y + cy - t * .32, X + cx + s * t * (.16 if langkah else .07), Y + cy - (t * .05 if langkah and s > 0 else 0)), fill=G2, width=round(t * .1)) for s in (-1, 1)]
            ax, ay = (1, .5) if not belakang else (1, -.5); e.line((X + cx, Y + cy - t * .5, X + cx + ax * 44, Y + cy - t * .5 + ay * 44), fill=(0, 200, 60), width=5)
            for v in ((-9, 0, 9, 0), (0, -9, 0, 9)): e.line([X + cx + v[0], Y + cy + v[1], X + cx + v[2], Y + cy + v[3]], fill=(0, 90, 255), width=3)
            sel.append(dict(sprite=nm, sel=[X, Y, w, h], kotak=[round(cx - l / 2), round(cy - t), round(cx + l / 2), cy], pusat=[cx, cy], px_seunit=u, petak=1)); continue
        u = c['px_seunit']; cx, cy = w // 2, c['cy']; X, Y = i % k * w, i // k * h; a, d2 = c['tapak']; P = lambda x, y: (cx + (x - y) * 32 * u, cy + (x + y) * 16 * u)
        cell = Image.new('RGBA', (w, h), (255, 0, 255, 0)); e = ImageDraw.Draw(cell); bl = [P(-a / 2, d2 / 2), P(-a / 2, -d2 / 2), P(a / 2, -d2 / 2), P(a / 2, d2 / 2)]
        px, by = baked[nm][:2]; q = Image.open(f'{B}/pand/{nm}.png').convert('RGBA'); z = u / 5; q = q.resize((round(q.width * z), round(q.height * z)), Image.LANCZOS); p = np.asarray(q).astype(float).copy(); al = p[..., 3]
        p[..., 3] = np.where((al < 190) & (p[..., :3].max(2) < 80), 0, al); p[..., 3] = np.where(p[..., 3] > 120, 255, 0); p[..., :3] = p[..., :3].mean(2, keepdims=True) * .6 + 78; isi = Image.new('RGBA', (w, h)); isi.paste(Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA'), (round(cx - px / 2 * z), round(cy - px * by * z)))
        from scipy import ndimage as nd
        m = np.asarray(isi.getchannel('A')) > 0; l, j = nd.label(m, np.ones((3, 3))); s = np.bincount(l.ravel()); s[0] = 0; m = (s > 30)[l]; r = np.asarray(isi).copy(); r[..., 3] = m * 255; isi = Image.fromarray(r)
        K0 = kotak(m); assert K0[0] > 20 and K0[1] > 20 and K0[2] < w - 20 and K0[3] < h - 20, (nm, K0, w, h)
        kpl = nm.startswith(('d_lancang', 'd_jong', 'd_lanun', 'd_penjajap', 'd_nau', 'd_galeon', 'd_ghali'))
        if not kpl: e.polygon(bl, outline=(255, 255, 255, 255), width=3)
        cell.alpha_composite(isi); e = ImageDraw.Draw(cell); kpl or e.line([bl[0], bl[3], bl[2]], fill=(255, 255, 255, 255), width=2)
        info = dict(sprite=nm, sel=[X, Y, w, h], kotak=K0, pusat=[cx, cy], tapak=[a, d2], petak=max(a, d2), px_seunit=u, berlian=[[round(v, 1) for v in t] for t in bl])
        if 'masuk' in c: p0, p1, pc = P(c['masuk'] - .2, d2 / 2), P(c['masuk'] + .2, d2 / 2), P(c['masuk'], d2 / 2); e.line([p0, p1], fill=(0, 200, 60, 255), width=8); info['pintu'] = [round(pc[0]), round(pc[1])]
        if 'laut' in c: p0, p1 = P(-a / 2, c['laut']), P(a / 2, c['laut']); e.line([p0, p1], fill=(0, 220, 255, 255), width=5); info['pantai'] = [[round(v) for v in p0], [round(v) for v in p1]]
        if 'hujung' in c: pp = (P(-a / 2, 0), P(a / 2, 0)) if c['hujung'] == 'x' else (P(0, -d2 / 2), P(0, d2 / 2)); [e.ellipse((v[0] - 6, v[1] - 6, v[0] + 6, v[1] + 6), fill=(255, 60, 30, 255)) for v in pp]; info['hujung'] = [[round(v) for v in q] for q in pp]
        for v in ((-14, 0, 14, 0), (0, -14, 0, 14)): e.line([cx + v[0], cy + v[1], cx + v[2], cy + v[3]], fill=(0, 90, 255, 255), width=4)
        o.paste(cell, (X, Y), cell); sel.append(info)
    o.save(GD + n + '_guide.png', optimize=True); json.dump(dict(id=g['id'], fail=n + '.png', era='daulat', helaian=1, ikon=g.get('ikon', 0), **({'orang': 1} if g.get('orang') else {}), **({'penuh': 1} if g.get('penuh') else {}), sel=sel), open(GD + n + '.json', 'w')); print(n, len(sel))
