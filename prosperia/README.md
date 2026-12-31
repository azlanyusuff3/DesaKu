# Prosperia

Game bina bandar, pengeluaran dan dagang isometrik. Reka bentuk penuh dalam `../PROSPERIA.md`.

| Fail | Isi |
| --- | --- |
| `data.js` | Semua nombor: barang, bangunan, rumah, tahap, harga |
| `peta.js` | Bentuk Teluk Bayu. Tukar di sini kena jalankan `alat/tanah.py` semula |
| `sim.js` | Simulasi tanpa DOM: jalan, kereta muatan, penduduk, kapal, misi, simpanan |
| `sembang.js` | Group chat penduduk: watak, ayat, soalan, janji. Tambah topik baru dalam senarai `T`. Suka hati dikira oleh `suasana()` dalam `sim.js` |
| `lukis.js` | Kamera dan lukisan. Tanah, jalan dan hutan dalam dicache; yang bergerak disusun ikut kedalaman |
| `utama.js`, `index.html`, `gaya.css` | Gelung, sentuhan, panel, bunyi |
| `gambar/` | Hasil alat, jangan sunting terus |
| `art/REQUESTS.md` | Status lukisan ChatGPT |

Simpanan: `prosperia_v1`, sandaran `prosperia_v1_sandaran`, tetapan `prosperia_tetapan`. `desaku_v1` dan `desaku_kebun_v1` tak pernah disentuh.

Lepas ubah apa-apa: naikkan `VERSI` dan `V` dalam `../sw.js`, dan `?v=` yang sama dalam `index.html` serta `V` dalam `lukis.js`.

## Uji
`node prosperia/uji/sim.test.js`, `node prosperia/uji/sembang.test.js` dan `python3 prosperia/uji/main.py /tmp/gambar`

## Jana gambar
```
mkdir -p /tmp/bake && cd /tmp/bake && npm init -y && npm i three@0.160 esbuild
python3 prosperia/alat/tanah.py     # tanah
python3 prosperia/alat/jalan.py     # jalan
python3 prosperia/alat/bakar.py     # model 3D sementara
python3 prosperia/alat/pek.py       # pek semua jadi atlas
```
Perlu Python (Pillow, numpy, scipy, playwright) dan Google Chrome.
