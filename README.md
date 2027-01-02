# DAULAT - Empayar Melaka

Game utama di alamat ini ialah **DAULAT - Empayar Melaka** (`prosperia/`): bina muara nelayan sekitar 1400 jadi empayar maritim Melayu. Reka bentuk dalam [DAULAT.md](DAULAT.md), cara kerja dalam [prosperia/README.md](prosperia/README.md).

DAULAT dibina atas enjin Prosperia. `PROSPERIA.md` dah digantikan dan disimpan sebagai sejarah. Mod Prosperia sudah bersara dalam versi 3.0.0. Simpanannya kekal dalam telefon dan tak pernah ditulis.

Dua game lama masih ada dan save lama tak disentuh, cuma tak dipautkan dari game: `kebun/` (DesaKu Kebun) dan `bina.html` (kampung builder asal).

---

# DesaKu 🛖

> Arkib. Kampung builder asal disimpan sebagai arkib dalam `bina.html` + `game.js` + `style.css`, tak dipautkan dari game.

Cozy kampung builder (PWA). Bina jalan, rumah, warung, surau, sekolah… penduduk datang, kampung jadi Pekan → Bandar → Bandaraya.

## Jimat bateri
- Skrin dilukis **hanya bila ada perubahan** (takde gelung 60fps)
- Animasi penduduk 12fps, boleh dimatikan (☰ → Animasi = Mod Jimat)
- Ekonomi dikira ikut cap masa; semua berhenti bila app ditutup
- Duit idle bila app ditutup (50%, max 8 jam)

## Art (pilihan)
Game guna bangunan yang dilukis dengan code. Untuk tukar ke art ChatGPT, letak `.webp` dalam `sprites/` dan tambah nama dalam `sprites/list.json`
(contoh `rumah_0`, `rumah_1`, `rumah_2`, `warung`, `surau`…). Lihat `sprites/PROMPTS.md`.

## Mode Kebun (`/kebun/`)
Game berkebun gaya Stardew: jalan kaki, tanam, siram, jual, pasar malam hari ke-7, 3 orang kampung dengan cerita.
- `data.js` tanaman, ikan, hasil hutan, resipi (MASAK), susun atur peta
- `sembang.js` orang kampung, jadual harian, cerita dan topik sembang (jawapan kau disimpan dalam `S.ingat`)
- `lukis.js` tanah batas dan cara tampal benda dari helaian art; `ikon.js` dijana oleh `alat/potong.py`
- `kebun.js` enjin; `art/` bangunan dari `sprites/` dengan tepi rumput dipudarkan
- Save sendiri: `desaku_kebun_v1` (tak kacau save Mode Bina)
- Art baru: letak PNG latar magenta dalam `kebun/art-asal/`, jalankan `python3 alat/potong.py`, naikkan `?v=` gambar dalam `kebun.js` dan `sw.js`
