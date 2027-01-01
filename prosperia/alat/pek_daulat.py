# Pek sprite DAULAT -> gambar/daulat.webp + gambar/daulat.js. Atlas Prosperia (pek.py) tak disentuh.
#   python3 prosperia/alat/pek_daulat.py
# Lukisan D01_*.png dalam art/sumber/ diguna kalau ada; kalau belum, model sementara dari /tmp/bake/out (bakar.py d_ dr_).
import json, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); G = D + '/../gambar'; A = D + '/../art/sumber'; B = '/tmp/bake'; K = 2.5
F = {}; s = open(D + '/pek.py').read(); exec(s[s.index('def potong'):s.index('# 1. model')]); exec(s[s.index('def bintik'):s.index('def pekat')])
# model yang dipakai sementara. Yang lain guna lukisan Prosperia sedia ada sampai helaian DLT sampai
SEMENTARA = ['d_lesung', 'd_bengkel', 'd_gerai', 'd_surau', 'd_syahbandar', 'd_tumpangan', 'd_api', 'd_limbungan', 'd_lombong'] + [f'd_lancang_{i}' for i in range(8)] + ['d_lancang_gulung'] + ['ikon_timah', 'ikon_lada', 'ikon_kain']; siap = []
S = json.load(open(B + '/senarai.json')) if os.path.exists(B + '/senarai.json') else {}
SEMENTARA = [n for n in SEMENTARA if n in S]   # tanpa /tmp/bake, cuma lukisan yang dipek
for n in SEMENTARA:
    px, by = S[n]; im = Image.open(f'{B}/out/{n}.png').convert('RGBA'); p = np.asarray(im).astype(np.float32).copy(); a = p[..., 3]; gelap = (a < 170) & (p[..., :3].max(2) < 70)
    p[..., 3] = np.where(gelap, np.clip((a - 34) * 1.05, 0, 255), a); l = p[..., :3] / 255; l = np.clip(l, 0, 1) ** 1.18 * np.array([1.0, .93, .8]); p[..., :3] = l * 255   # jerami sedikit lebih tua supaya sepadan dengan lukisan
    im = tajam(prakali(Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA'), px // 2, px // 2)); F[n] = potong(im, px / 4, px / 2 * by)
for f in sorted(glob.glob(D + '/../art/guides/D0[0-9]_*.json')):
    g = json.load(open(f)); src = f"{A}/{g['fail']}"
    if not os.path.exists(src): print('belum sampai', g['id']); continue
    im = Image.open(src).convert('RGB'); assert im.size == (1536, 1024), (src, im.size); im = kunci(im)
    for c in g['sel']:
        n = c['sprite']; x, y, w, h = c['sel']; q = im.crop((x, y, x + w, y + h)); bb = q.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()
        if not bb: print('KOSONG', n); continue
        if g['ikon']: q = q.crop(bb); z = min(230 / q.width, 200 / q.height); F[n] = (tajam(prakali(q, round(q.width * z), round(q.height * z)), 30), 0, 0); siap.append(n); continue
        r = K / c['px_seunit']; q = q.crop(bb); e = c['kotak']
        if g['id'] == 'DLT-004' or n.startswith(('d_lancang', 'd_jong')): z = r; ax, ay = (c['pusat'][0] - bb[0]) * r, (c['pusat'][1] - bb[1]) * r   # dinding: kedudukan asal dikekalkan supaya bersambung
        else: z = (e[2] - e[0]) / q.width * r; ax = q.width * z / 2 - ((e[0] + e[2]) / 2 - c['pusat'][0]) * r; ay = q.height * z - (e[3] - c['pusat'][1]) * r
        q = tajam(prakali(q, round(q.width * z), round(q.height * z)), 30); hw = c['petak'] * 32 * K * .84
        F[n] = potong(q, ax, ay) if n in ('d_pengkalan', 'd_limbungan') or n.startswith(('d_lancang', 'd_jong')) or g['id'] == 'DLT-004' else potong(bayang(q, 0, 0, [(ax - hw, ay), (ax, ay + hw / 2), (ax + hw * 1.3, ay - hw * .15), (ax + hw * .5, ay - hw * .62)], .5, 9), ax + 80, ay + 60); siap.append(n)
# kapal: lima arah dilukis, tiga lagi dicerminkan (paksi x dan y bertukar, jadi arah i jadi 2 - i)
from PIL import ImageOps
for kp in ('lancang', 'jong'):
    if f'd_{kp}_0' not in siap: continue
    for a, b in ((0, 2), (7, 3), (6, 4)): im, ox, oy = F[f'd_{kp}_{a}']; F[f'd_{kp}_{b}'] = (ImageOps.mirror(im), -(ox + im.width), oy); siap.append(f'd_{kp}_{b}')
# pagar: belah dua tepat di tengah petak supaya selekoh dan simpang boleh dibina dari separuh kiri + separuh kanan
for a in 'xy':
    n = 'd_pagar_' + a
    if n not in siap: continue
    im, ox, oy = F.pop(n); c = round(-ox); F[n + '_kiri'] = (im.crop((0, 0, c, im.height)), ox, oy); F[n + '_kanan'] = (im.crop((c, 0, im.width, im.height)), ox + c, oy)
    # pintu terbuka: buang daun pintu antara dua tiang. Satah pintu lalu di tengah petak; 1 petak tinggi = 39.2 unit
    n = 'd_pintu_' + a; im, ox, oy = F[n]; e = 1 if a == 'x' else -1; P = lambda t, h: ((e * t * 32) * K - ox, (t * 16 - h * 39.2) * K - oy); m = Image.new('L', (im.width * 4, im.height * 4), 0)
    ImageDraw.Draw(m).polygon([tuple(v * 4 for v in P(t, h)) for t, h in ((-.5, -.17), (.5, -.17), (.5, 1.12), (-.5, 1.12))], fill=255); m = np.asarray(m.resize(im.size, Image.LANCZOS)) / 255; q = np.asarray(im).copy(); q[..., 3] = q[..., 3] * (1 - m); F[n + '_buka'] = (Image.fromarray(q), ox, oy)
L = sorted(F.items(), key=lambda q: -q[1][0].height); W = 2048; x = y = r = 0; M = {}; O = Image.new('RGBA', (W, 4096))
for n, (im, ox, oy) in L:
    if x + im.width > W: x = 0; y += r + 2; r = 0
    O.paste(im, (x, y)); M[n] = [x, y, im.width, im.height, round(ox / K, 1), round(oy / K, 1)]; x += im.width + 2; r = max(r, im.height)
assert y + r <= 4096; O.crop((0, 0, W, y + r + 1)).save(G + '/daulat.webp', quality=87, method=6, alpha_quality=92)
carta = {}   # carta dunia: lukisan penuh, bukan sprite
for v in ('selat', 'lautan'):
    f = f'{A}/D03_carta_{v}.png'
    if os.path.exists(f): im = Image.open(f).convert('RGB'); assert im.size == (1536, 1024), f; im.resize((1080, 720), Image.LANCZOS).save(f'{G}/carta_{v}.webp', quality=84, method=6); carta[v] = f'carta_{v}.webp?v=1'
open(G + '/daulat.js', 'w').write('// Dijana oleh alat/pek_daulat.py. siap = sprite yang dah ada lukisan DLT\nself.DAULAT_ART=' + json.dumps(dict(peta=M, siap=siap, carta=carta), separators=(',', ':')) + ';\n'); print(len(M), 'sprite', len(siap), 'lukisan', os.path.getsize(G + '/daulat.webp') // 1024, 'KB')
