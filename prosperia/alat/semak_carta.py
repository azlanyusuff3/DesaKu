# Semak lukisan carta: garis pantai, kedudukan pelabuhan dan laluan kapal. python3 prosperia/alat/semak_carta.py [folder gambar semakan]
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = os.path.dirname(os.path.abspath(__file__)); W, H = 1536, 1024; gagal = 0
s = open(D + '/panduan_carta.py').read(); exec(s[s.index('D = os'):s.index('W, H')].replace('os.path.dirname(os.path.abspath(__file__))', repr(D)))
for v, (a, t, b, d) in J['p'].items():
    f = f'{D}/../art/sumber/D03_carta_{v}.png'
    if not os.path.exists(f): print(v, 'belum sampai'); continue
    im = Image.open(f).convert('RGB'); assert im.size == (W, H); p = np.asarray(im).astype(int); darat = nd.median_filter((p[..., 0] > p[..., 2] + 12).astype('uint8'), 5) > 0   # pasir, tumbuhan dan dakwat lebih merah daripada laut
    darat = nd.binary_closing(darat, iterations=3); l, n = nd.label(~darat); z = np.bincount(l.ravel()); z[0] = 0; air = (z > 30000)[l]; darat = ~air   # sungai kecil dikira darat
    P = lambda q: ((q[0] - a) / (b - a) * W, (t - q[1]) / (t - d) * H); g = Image.new('1', (W, H)); e = ImageDraw.Draw(g); [e.polygon([P(q) for q in c], fill=1) for c in J['d']]; g = np.asarray(g)
    tepiG = g ^ nd.binary_erosion(g, border_value=1); dG = nd.distance_transform_edt(~(darat ^ nd.binary_erosion(darat, border_value=1))); q = dG[tepiG]; print(f'{v}: garis pantai beza median {np.median(q):.0f} px, 95% dalam {np.percentile(q, 95):.0f} px, paling jauh {q.max():.0f} px')
    keAir = nd.distance_transform_edt(darat); keDarat = nd.distance_transform_edt(air); o = im.copy(); e = ImageDraw.Draw(o)
    for k, q in {**J['k'], 'MELAKA': J['m']}.items():
        x, y = P(q)
        if not (0 <= x < W and 0 <= y < H): continue
        j = max(keAir[int(y), int(x)], keDarat[int(y), int(x)]); print(f'   pelabuhan {k}: {j:.0f} px dari garis pantai'); e.ellipse((x - 7, y - 7, x + 7, y + 7), outline=(200, 30, 20), width=3); gagal += j > (40 if k in ('palembang', 'siam') else 24)
    for k, L in J['l'].items():
        T = [P(q) for q in [J['m']] + L + [J['k'][k]]]; buruk = []
        for (x0, y0), (x1, y1) in zip(T, T[1:]):
            for i in range(int(np.hypot(x1 - x0, y1 - y0)) + 1):
                u = i / max(1, np.hypot(x1 - x0, y1 - y0)); x, y = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
                if 0 <= x < W and 0 <= y < H and darat[int(y), int(x)] and np.hypot(x - T[0][0], y - T[0][1]) > 30 and np.hypot(x - T[-1][0], y - T[-1][1]) > (60 if k == 'palembang' else 34): buruk.append((int(x), int(y)))
        e.line(T, fill=(180, 30, 30), width=3); print(f'   laluan {k}:', 'atas air' if len(buruk) < 3 else f'LANGGAR DARAT {len(buruk)} px, {buruk[0]}..{buruk[-1]}'); gagal += len(buruk) >= 3
    if len(sys.argv) > 1: o.save(f'{sys.argv[1]}/semak_{v}.png')
sys.exit(int(gagal > 0))
