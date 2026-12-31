# Jana helaian jalan (tanah merah, batu) dan tampalan tanah -> gambar/jalan.webp. 16 sambungan: bit 1 -y, 2 +x, 4 +y, 8 -x
import numpy as np, os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); W, H = 176, 96; K = 2.5   # sel = petak 160x80 + 8 px tepi
rng = np.random.default_rng(5)
def lat(n): return rng.random((n, n))
def ns(L, u, v):   # hingar berkala setiap petak supaya sambungan licin
    n = len(L); x, y = u * n, v * n; i, j = np.floor(x).astype(int), np.floor(y).astype(int); f, g = x - i, y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g)
    return (L[j % n, i % n] * (1 - f) + L[j % n, (i + 1) % n] * f) * (1 - g) + (L[(j + 1) % n, i % n] * (1 - f) + L[(j + 1) % n, (i + 1) % n] * f) * g
L = [lat(4), lat(9), lat(22), lat(48), lat(13)]; lem = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); ss = 3
Y, X = np.mgrid[0:H * ss, 0:W * ss] / ss; X = (X - W / 2) / K; Y = (Y - H / 2) / K; U = (X / 32 + Y / 16) / 2 + .5; V = (Y / 16 - X / 32) / 2 + .5
dalam = lem(.035, .012, np.maximum(np.abs(U - .5), np.abs(V - .5)) - .5)
def sel(mask, gaya):
    d = np.hypot(U - .5, V - .5); ax = np.zeros_like(U); terbaik = np.full_like(U, 9.)
    for b, (dx, dy) in {1: (0, -1), 2: (1, 0), 4: (0, 1), 8: (-1, 0)}.items():
        if mask & b:
            t = np.clip((U - .5) * dx + (V - .5) * dy, 0, .7); e = np.hypot(U - .5 - t * dx, V - .5 - t * dy); d = np.minimum(d, e)
    n1, n2, n3, n4 = ns(L[0], U, V), ns(L[1], U, V), ns(L[2], U, V), ns(L[3], U, V); lebar = .335 if gaya == 0 else .36
    e = d + (n2 - .5) * .1 * (gaya == 0) + (n3 - .5) * (.07 if gaya == 0 else .02); a = lem(lebar, lebar - .07, e)
    if gaya == 0:
        c = np.array([176, 131, 84.])[None, None] * (.82 + .3 * n2 + .12 * n3)[..., None]; alur = np.exp(-((d - .15) / .045) ** 2); c = c * (1 - .2 * alur[..., None] * (.5 + n2[..., None])); tg = lem(.09, .0, d) * lem(.45, .75, n2); c = c * (1 - .5 * tg[..., None]) + np.array([126, 142, 66.]) * .5 * tg[..., None]
        c = np.where((n4 > .86)[..., None], c * 1.22, c); c = c * (1 - .28 * lem(lebar - .1, lebar - .01, e))[..., None]
    else:
        p, q = U * 9, V * 9; q = q + .5 * (np.floor(p) % 2); fx, fy = np.abs(p % 1 - .5), np.abs(q % 1 - .5); id_ = np.sin(np.floor(p) * 12.9 % 9 * 78 + np.floor(q % 9) * 37.7) * 43758 % 1; nat = lem(.5, .4, np.maximum(fx, fy))
        c = np.array([178, 166, 144.])[None, None] * (.8 + .3 * id_ + .12 * (n4 - .5))[..., None]; c = c * (.62 + .38 * nat)[..., None]; bh = lem(lebar - .085, lebar - .06, e); c = c * (1 - bh[..., None]) + np.array([206, 196, 172.]) * (.86 + .2 * n3)[..., None] * bh[..., None]; c = c * (1 - .35 * lem(lebar - .035, lebar, e))[..., None]
    A = a * dalam; im = np.dstack([c * A[..., None], A * 255]).reshape(H, ss, W, ss, 4).mean((1, 3)); al = im[..., 3:]; return np.dstack([im[..., :3] * 255 / np.maximum(al, 1), al]).clip(0, 255).astype('uint8')
O = np.zeros((H * 4, W * 8, 4), 'uint8')
for g in range(2):
    for m in range(16): O[(g * 2 + m // 8) * H:(g * 2 + m // 8 + 1) * H, (m % 8) * W:(m % 8 + 1) * W] = sel(m, g)
Image.fromarray(O).save(D + '/../gambar/jalan.webp', quality=90, method=6, alpha_quality=95)
