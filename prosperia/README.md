# DAULAT - Empayar Melaka

Game bina bandar dan empayar maritim Melayu, latar sekitar 1400. Dibina atas enjin Prosperia dalam folder yang sama. Reka bentuk: [`../DAULAT.md`](../DAULAT.md). Arahan Fasa 1: [`../DAULAT_CLAUDE.md`](../DAULAT_CLAUDE.md). `../PROSPERIA.md` tinggal sebagai sejarah teknikal sahaja.

| Fail | Isi |
| --- | --- |
| `data_daulat.js` | Nombor dan nama DAULAT: bangunan, syarat tahap, utusan, had amaran. `DATA.pakai(mod)` tukar isi jadual ikut kempen |
| `data.js` | Nombor Prosperia lama. Barang dan kadar asas dikongsi |
| `peta.js` | Bentuk tanah. `binaPeta(true)` tambah Bukit Diraja dan dusun kelapa atas peta asal, jadi simpanan lama tak terjejas |
| `sim.js` | Simulasi tanpa DOM. Bahagian DAULAT: `baruDaulat`, `MISI_D`, `syaratTahap`, `tempahBukit`, `jawabUtusan`, `amaranMakan`, `punca`, `masalah` (semakan simpanan) |
| `pelabuhan.js` | Fasa 2: kapal, giliran, harga, duti, kejutan pasaran, lancang. Semua keadaan dalam `S.plb`. Setiap unit muatan berpindah satu demi satu, jadi simpan di tengah punggah selamat |
| `istana.js` | Fasa 4: istana, tujuh pembesar, rasuah, perkahwinan, pewaris dan takhta (`S.ist`). Semua orang rekaan |
| `armada.js` | Fasa 5: lanun, rondaan, penjajap dan pertempuran laut (`S.arm`). Mengubah pelabuhan hanya melalui `pel.luar` |
| `darat.js` | Fasa 6: pasukan, pendaratan musuh, pagar yang boleh pecah (`S.drt`). Medan laluan diterbitkan, tak disimpan |
| `ekspedisi.js` | Fasa 6b: ekspedisi, kepungan, syarat damai dan wilayah (`S.eks`). Pasukan dan kapal keluar dari `S.drt` dan `S.arm` sampai pulang |
| `jauh.js` | Fasa 7: jong, barang mewah, pangkalan dagang, pengaruh dan Feringgi (`S.jauh`). Barang mewah berasingan daripada stor bandar |
| `hidup.js` | Fasa 8: siang dan malam, hujan, ribut, banjir, kemarau, kebakaran, demam, kerosakan dan perigi (`S.hdp`). Hiasan kampung dalam `lukis.js` tak disimpan |
| `rakyat.js` | Fasa 4 sambungan: kampung saudagar, jenayah dan kes, madrasah dan ilmu, keramaian (`S.rky`) |
| `keluarga.js` | Keluarga menua, waris, simpanan, kemahiran dan tukar kerja (`S.klg`) |
| `risik.js` | Perisik kita dan perisik asing (`S.rsk`) |
| `barat.js` | Uthmaniyah, Sepanyol, Belanda, Inggeris dan kontrak lada (`S.brt`) |
| `warisan.js` | Belanja negeri, lima tiang warisan dan penamat kempen (`S.wrs`) |
| `laut.js` | Pintasan di laut, konvoi, perang diisytihar, penaja lanun, rusuhan luar dan hadiah sahabat (`S.lt`) |
| `bandar.js` | Terusan (`S.tr`), tahap rumah, tukang besi, pustaka, penjara dan taman |
| `zaman.js` | Empat peristiwa zaman dan pangkalan pesaing (`S.zmn`) |
| `kehidupan.js` | Babak harian penduduk: halaman, pasar, pengkalan. Hiasan sahaja, tak menulis simulasi atau simpanan |
| `lorong.js` | Rupa denai, jalan tanah, titian dan ambang batu. `anjak(x, y)` menganjak jalan dan semua yang bergerak di atasnya. Simulasi tak disentuh |
| `warkah.js` | Warkah Melaka: menyusun rekod `S.smb.log` jadi khabar, catatan dan warkah semasa dipapar |
| `alat/tekstur.py`, `alat/panduan_ui.py` | Tekstur kayu, lontar dan anyaman; panduan kit antara muka U01 |
| `muzik.js` | Muzik dan bunyi alam dijana dengan Web Audio, tiada fail bunyi |
| `pindah.js` | Kod simpanan untuk pindah telefon: mampat, semak, tapis |
| `panduan.js` | Teks Buku panduan |
| `alam.js`, `carta.js` | Fasa 3: lapan kuasa, hubungan, utusan, tuntutan (`S.alam`), dan carta dunia. `alam.js` mengubah pelabuhan hanya melalui `pel.luar` |
| `sembang.js`, `sembang_daulat.js` | Enjin suara rakyat, dan ayat DAULAT. Topik baru masuk `T` dalam `sembang_daulat.js`. Jangan guna benda yang belum wujud sekitar 1400 |
| `lukis.js` | Kamera dan lukisan. `SPRD` pilih sprite DAULAT, `rupaDaulat` pilih pokok |
| `utama.js`, `index.html`, `gaya.css` | Gelung, sentuhan, panel, bunyi, simpanan |
| `gambar/` | Hasil alat, jangan sunting terus |
| `art/REQUESTS.md` | Status lukisan ChatGPT |

## Simpanan
- DAULAT: `daulat_v1`, sandaran `daulat_v1_sandaran` (disegarkan setiap 3 minit), rosak disimpan dalam `daulat_v1_rosak`. Sampul `v:1, skema:1`.
- Mod Prosperia bersara dalam 3.0.0. `daulat_warisan_v1`, `prosperia_v1`, `prosperia_v1_sandaran`, `prosperia_tetapan`, `desaku_v1` dan `desaku_kebun_v1` hanya dibaca, tak pernah ditulis.
- `daulat_aktif` yang menunjuk ke mod lama ditukar sendiri kepada `daulat`, `daulat_tetapan` simpan tetapan.

## Keluaran
Naikkan `VERSI` dalam `../sw.js` dan `versiMain` dalam `utama.js` (mesti sama), serta `?v=` fail yang berubah dalam `index.html` **dan** `../sw.js`. Gambar daulat dan bukit: `?v=` dalam `lukis.js` dan `../sw.js`. Awalan `prosperia-` pada `VERSI` mesti kekal supaya app versi lama boleh kemas kini.

## Uji
```
node prosperia/uji/sim.test.js
node prosperia/uji/sembang.test.js
node prosperia/uji/daulat.test.js
node prosperia/uji/pelabuhan.test.js
node prosperia/uji/alam.test.js
node prosperia/uji/istana.test.js
node prosperia/uji/armada.test.js
node prosperia/uji/darat.test.js
node prosperia/uji/ekspedisi.test.js
node prosperia/uji/jauh.test.js
python3 prosperia/uji/main.py /tmp/daulat
```
`main.py` ialah emulasi Chrome saiz iPhone dengan sentuhan, bukan ujian iPhone fizikal atau Safari. Ia perlukan sejarah git penuh (commit `ed17ecf`).

## Jana gambar
```
mkdir -p /tmp/bake && cd /tmp/bake && npm init -y && npm i three@0.160 esbuild
python3 prosperia/alat/bakar.py d_ dr_                  # model sementara DAULAT
python3 prosperia/alat/pek_daulat.py                    # gambar/daulat.webp, guna lukisan D0x_* kalau ada, termasuk carta D03
python3 prosperia/alat/lambang.py                       # ikon app dari D02_lambang.png
python3 prosperia/alat/panduan_daulat.py --semak        # periksa lukisan ChatGPT
python3 prosperia/alat/panduan_carta.py                 # panduan carta bila carta.js berubah
python3 prosperia/alat/bukit.py                         # Bukit Diraja, jalankan bila BUKIT dalam peta.js berubah
python3 prosperia/alat/bakar.py --panduan d_ dr_ && python3 prosperia/alat/panduan_daulat.py   # panduan baru
```
Atlas Prosperia asal: `tanah.py`, `jalan.py`, `bakar.py`, `pek.py`. Perlu Python (Pillow, numpy, scipy, playwright) dan Google Chrome.
