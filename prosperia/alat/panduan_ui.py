# Panduan kit antara muka Melaka (U01): art/guides/U01_*_guide.png dan .json
#   python3 prosperia/alat/panduan_ui.py            tulis panduan
#   python3 prosperia/alat/panduan_ui.py --semak    periksa lukisan yang sampai dalam art/sumber/
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); GD = D + '/../art/guides/'; SD = D + '/../art/sumber/'; W, H = 1536, 1024; MG = (255, 0, 255)
# s9: kotak luar (w, h) dan inset 9-slice (kiri, atas, kanan, bawah). ulang: jalur berulang kiri ke kanan. penuh: isi seluruh sel, tiada warna kunci
s9 = lambda n, w, h, *i, **k: dict(nama=n, jenis='9-slice', w=w, h=h, inset=list(i), **k)
jl = lambda n, h: dict(nama=n, jenis='ulang-x', w=384, h=h)
ik = lambda n, s=196: dict(nama=n, jenis='ikon', w=s, h=s)
HELAI = {
 'U01_kayu': dict(id='DLT-074', k=4, b=4, sel=[s9('rel_biasa', 352, 128, 44, 32, 44, 28), s9('rel_ukir', 352, 128, 44, 36, 44, 28), s9('rel_diraja', 352, 128, 44, 36, 44, 28), s9('kotak_kayu', 200, 200, 44, 44, 44, 44),
   s9('kepala_biasa', 352, 120, 44, 28, 44, 36), s9('kepala_ukir', 352, 120, 44, 28, 44, 36), s9('kepala_diraja', 352, 120, 44, 28, 44, 36), s9('bingkai', 352, 216, 48, 48, 48, 48, lubang=1),
   s9('btn_kayu', 336, 112, 32, 28, 32, 28), s9('btn_kayu_tekan', 336, 112, 32, 28, 32, 28), s9('btn_saga', 336, 112, 32, 28, 32, 28), s9('btn_saga_tekan', 336, 112, 32, 28, 32, 28),
   jl('jalur_anyam', 48), jl('jalur_rotan', 32), jl('jalur_rebung', 64), jl('jalur_awan', 64)]),
 'U01_lejar': dict(id='DLT-075', k=3, b=2, sel=[dict(nama='lontar', jenis='ulang-xy', w=512, h=512, penuh=1), s9('lejar', 460, 460, 72, 56, 48, 56), s9('warkah_lipat', 460, 300, 48, 48, 48, 48), s9('petisyen', 460, 300, 48, 56, 48, 40), s9('warkah_diraja', 460, 460, 72, 88, 72, 72), s9('khabar', 420, 160, 48, 36, 48, 36)]),
 'U01_ikon': dict(id='DLT-076', k=6, b=4, sel=[ik('ui_warkah'), ik('ui_warkah_baru'), ik('ui_bina'), ik('ui_dagang'), ik('ui_istana'), ik('ui_tentera'), ik('ui_dunia'), ik('ui_khazanah'), ik('ui_rakyat'), ik('ui_makanan'), ik('ui_stabil'), ik('ui_masa'), ik('ui_tetapan'), ik('ui_pergi'), ik('ui_segera'), ik('ui_aduan'), ik('ui_catatan'), ik('ui_cuaca'), ik('ui_jalan'), ik('ui_roboh'), ik('meterai_lilin', 160), ik('meterai_tembaga', 160), ik('dakwat', 120), ik('ikatan', 170)]),
 'U01_subuh': dict(id='DLT-077', k=1, b=1, sel=[dict(nama='subuh', jenis='adegan', w=1536, h=1024, penuh=1)]),
}
benda = lambda a: np.minimum(a[..., 0].astype(int), a[..., 2]) - a[..., 1] < 90
if '--semak' in sys.argv:
    for n, g in HELAI.items():
        p = SD + n + '.png'
        if not os.path.exists(p): print(n, 'belum sampai'); continue
        im = Image.open(p).convert('RGB'); R = [] if im.size == (W, H) else [f'saiz {im.size}']; a = np.asarray(im) if not R else None; w, h = W // g['k'], H // g['b']
        for i, c in enumerate(g['sel'] if not R else []):
            s = a[i // g['k'] * h:(i // g['k'] + 1) * h, i % g['k'] * w:(i % g['k'] + 1) * w]; m = benda(s)
            if c.get('penuh'):
                if (~m).mean() > .002: R.append(c['nama'] + ': ada magenta')
                if c['jenis'] == 'ulang-xy' and max(np.abs(s[:, 0].astype(int) - s[:, -1]).mean(), np.abs(s[0].astype(int) - s[-1]).mean()) > 14: R.append(c['nama'] + ': tepi tak bersambung')
                continue
            y, x = np.where(m)
            if not len(x): R.append(c['nama'] + ': kosong'); continue
            bw, bh = x.max() - x.min() + 1, y.max() - y.min() + 1
            if c['jenis'] == 'ulang-x':
                if bw < w - 1: R.append(c['nama'] + ': tak sampai tepi sel')
                elif np.abs(s[:, 0].astype(int) - s[:, -1]).mean() > 18: R.append(c['nama'] + ': hujung tak bersambung')
            elif abs(bw - c['w']) > c['w'] * .07 or abs(bh - c['h']) > c['h'] * .07: R.append(f"{c['nama']}: {bw}x{bh}, sepatutnya {c['w']}x{c['h']}")
        print(n, 'LULUS' if not R else R)
    sys.exit()
for n, g in HELAI.items():
    o = Image.new('RGB', (W, H), MG); d = ImageDraw.Draw(o); w, h = W // g['k'], H // g['b']; S = []
    for i, c in enumerate(g['sel']):
        X, Y = i % g['k'] * w, i // g['k'] * h; cw, ch = c['w'], c['h']; x, y = X + (w - cw) // 2, Y + (h - ch) // 2; e = dict(sprite=c['nama'], sel=[X, Y, w, h], kotak=[x - X, y - Y, x - X + cw, y - Y + ch], jenis=c['jenis'])
        if c['jenis'] == 'adegan':   # kawasan selamat: potret di tengah, lanskap penuh, tajuk atas, papan butang bawah
            d.rectangle((0, 0, W, H), fill=(150, 130, 125)); d.rectangle((0, 420, W, 640), fill=(120, 126, 120)); d.rectangle((0, 640, W, H), fill=(96, 116, 130)); d.rectangle((532, 0, 1004, H), outline=(0, 90, 255), width=5); d.rectangle((560, 90, 976, 300), outline=(214, 60, 40), width=5); d.rectangle((540, 700, 996, 1010), outline=(20, 170, 60), width=5); e.update(selamat_potret=[532, 0, 1004, H], tajuk=[560, 90, 976, 300], papan=[540, 700, 996, 1010])
        else:
            d.rectangle((x, y, x + cw - 1, y + ch - 1), fill=(196, 196, 196), outline=(96, 96, 96), width=3) if c['jenis'] != 'ikon' else d.ellipse((x, y, x + cw - 1, y + ch - 1), fill=(196, 196, 196), outline=(96, 96, 96), width=3)
            if c.get('inset'):
                l, t, r, b = c['inset']; e['inset'] = c['inset']; e['teks'] = [x - X + l, y - Y + t, x - X + cw - r, y - Y + ch - b]
                if c.get('lubang'): d.rectangle((x + l, y + t, x + cw - r, y + ch - b), fill=MG); e['lubang'] = 1
                for q in ((x + l, y, x + l, y + ch), (x + cw - r, y, x + cw - r, y + ch), (x, y + t, x + cw, y + t), (x, y + ch - b, x + cw, y + ch - b)): d.line(q, fill=(0, 90, 255), width=3)
            if c['jenis'].startswith('ulang'): d.line((x + 2, y, x + 2, y + ch), fill=(20, 170, 60), width=4); d.line((x + cw - 3, y, x + cw - 3, y + ch), fill=(20, 170, 60), width=4)
        S.append(e)
    o.save(GD + n + '_guide.png'); json.dump(dict(id=g['id'], fail=n + '.png', saiz=[W, H], ui=1, kunci=None if all(c.get('penuh') for c in g['sel']) else '#FF00FF', sel=S), open(GD + n + '.json', 'w'), ensure_ascii=False, indent=1); print(n, len(S))
