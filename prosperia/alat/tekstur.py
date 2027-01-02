# Jana jubin tekstur boleh ulang: tanah laluan, papan, kayu gelap, kertas lontar, anyaman -> gambar/laluan.webp, gambar/ui_*.webp
#   python3 prosperia/alat/tekstur.py
import numpy as np, os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)) + '/../gambar/'; R = np.random.default_rng(14)
def hg(w, h, nx, ny, s=0):   # hingar licin berkala
    L = np.random.default_rng(900 + s).random((ny, nx)); y, x = np.mgrid[0:h, 0:w]; x = x / w * nx; y = y / h * ny; i, j = x.astype(int), y.astype(int); f, g = x - i, y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); a = lambda p, q: L[p % ny, q % nx]
    return (a(j, i) * (1 - f) + a(j, i + 1) * f) * (1 - g) + (a(j + 1, i) * (1 - f) + a(j + 1, i + 1) * f) * g
def simpan(a, n, q=88): Image.fromarray(a.clip(0, 255).astype('uint8')).save(D + n, quality=q, method=6)
mix = lambda a, b, t: np.array(a)[None, None] * (1 - t[..., None]) + np.array(b)[None, None] * t[..., None]
# tanah: kiri denai rumput kering, kanan tanah padat
def tanah(c0, c1, s):
    n = .45 * hg(256, 256, 5, 9, s) + .3 * hg(256, 256, 13, 26, s + 1) + .25 * hg(256, 256, 40, 70, s + 2); o = mix(c0, c1, np.clip((n - .25) * 2, 0, 1)); g = hg(256, 256, 110, 150, s + 3); o *= (.9 + .2 * g)[..., None]; o[g > .93] *= 1.16; o[g < .05] *= .84; return o
simpan(np.hstack([tanah([136, 104, 62], [184, 148, 98], 1), tanah([140, 101, 62], [196, 156, 108], 11)]), 'laluan.webp', 84)
# kayu gelap: urat mendatar panjang
def kayu(w, h, c0, c1, s, papan=0):
    y = np.arange(h)[:, None] / h; wv = hg(w, h, 3, 4, s) * .16; u = y + wv; r = np.zeros((h, w))
    for k, (f, b) in enumerate([(9, .35), (23, .3), (61, .2)]): r += b * (.5 + .5 * np.sin(2 * np.pi * (f * u) + 5 * hg(w, h, 2, 6, s + k + 1)))
    r += .22 * hg(w, h, 6, 64, s + 9); o = mix(c0, c1, np.clip(r, 0, 1))
    if papan:
        for p in range(papan):
            a = int(p * h / papan); o[a:a + 1] *= .45; o[(a + 1) % h:(a + 1) % h + 1] *= 1.2; o[a - 1 if a else h - 1] *= .7
    return o
simpan(kayu(384, 96, [44, 28, 18], [84, 55, 34], 30), 'ui_kayu.webp'); simpan(kayu(384, 96, [78, 50, 30], [132, 90, 55], 50), 'ui_papan.webp')
# kertas lontar: gading hangat, gentian halus mendatar, tompok lama yang lembut
n = hg(320, 320, 4, 4, 70); f = hg(320, 320, 9, 150, 71); g = hg(320, 320, 150, 150, 72); o = mix([226, 205, 164], [244, 231, 202], np.clip(.3 + .7 * n, 0, 1)) * (.965 + .05 * f + .03 * g)[..., None]; simpan(o, 'ui_lontar.webp', 86)
# anyaman kelarai: dua hala, satu jubin 48 x 24
w, h, s = 48, 24, 4; y, x = np.mgrid[0:h * s, 0:w * s] / s; p, q = (x + 2 * y) / 12, (x - 2 * y) / 12; atas = (np.floor(p) + np.floor(q)) % 2 == 0; t = np.where(atas, p % 1, q % 1); b = np.where(atas, q % 1, p % 1); l = np.sin(np.pi * np.clip(t, .04, .96)) ** .5 * (.82 + .18 * np.sin(np.pi * b)); o = np.where(atas[..., None], [196, 152, 88], [150, 104, 56]) * l[..., None]; o = o.reshape(h, s, w, s, 3).mean((1, 3)); simpan(o, 'ui_anyam.webp', 90)
# pucuk rebung: jalur segi tiga bertingkat, 32 x 16, lutsinar
w, h, s = 32, 16, 4; y, x = np.mgrid[0:h * s, 0:w * s] / s; d = np.abs((x % 16) - 8) / 8; v = 1 - y / h; a = np.clip((v * -1 + (1 - d) * 1.0) * 12 + .5, 0, 1); dlm = np.clip(((1 - d) * 1.0 - v - .28) * 12, 0, 1); inti = np.clip(((1 - d) * 1.0 - v - .5) * 12, 0, 1); A = np.clip(a - dlm + inti, 0, 1); o = np.dstack([np.full_like(A, 205), np.full_like(A, 152), np.full_like(A, 78), A * 255]).reshape(h, s, w, s, 4).mean((1, 3)); simpan(o, 'ui_rebung.webp', 92)
