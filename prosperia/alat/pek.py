# Pek semua sprite game: hasil bakar.py + art sedia ada -> gambar/atlas_<n>.webp dan gambar/atlas.js
#   python3 prosperia/alat/pek.py
# Setiap entri: [helaian, x, y, w, h, ox, oy]; ox,oy = sudut kiri atas relatif kepada PUSAT tapak, dalam unit dunia. K = piksel seunit dunia.
import json, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); G = D + '/../gambar'; A = D + '/../art/sumber'; REPO = D + '/../..'; B = '/tmp/bake'; K = 2.5
F = {}   # nama -> (gambar, ox, oy) dalam piksel K
def potong(im, ax, ay, amb=6):
    a = np.asarray(im.getchannel('A')); y, x = np.where(a > amb); x0, y0, x1, y1 = x.min(), y.min(), x.max() + 1, y.max() + 1
    return im.crop((x0, y0, x1, y1)), x0 - ax, y0 - ay
def prakali(im, w, h):   # kecilkan tanpa lingkaran gelap
    p = np.asarray(im).astype(np.float32); al = p[..., 3:] / 255; q = np.dstack([p[..., :3] * al, p[..., 3:]])
    r = np.dstack([np.asarray(Image.fromarray(q[..., i]).resize((w, h), Image.LANCZOS)) for i in range(4)]); a = np.clip(r[..., 3:], 0, 255)
    return Image.fromarray(np.dstack([np.clip(r[..., :3] * 255 / np.maximum(a, 1), 0, 255), a]).astype('uint8'), 'RGBA')
def tajam(im, k=40): r = im.convert('RGB').filter(ImageFilter.UnsharpMask(1.2, k, 2)); r.putalpha(im.getchannel('A')); return r
# 1. model yang dibakar
S = json.load(open(B + '/senarai.json'))
for n, (px, by) in S.items():
    im = Image.open(f'{B}/out/{n}.png').convert('RGBA'); p = np.asarray(im).astype(np.float32).copy(); a = p[..., 3]; gelap = (a < 170) & (p[..., :3].max(2) < 70)
    p[..., 3] = np.where(gelap, np.clip((a - 34) * 1.05, 0, 255), a); im = Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA')
    im = tajam(prakali(im, px // 2, px // 2)); F[n] = potong(im, px / 4, px / 2 * by)
# 2. art berlatar magenta
def bintik(p):   # magenta terpencil di dalam objek ialah cat, bukan latar: ganti dengan warna sekeliling
    from scipy import ndimage as nd
    m = np.minimum(p[..., 0], p[..., 2]) - p[..., 1]; l, n = nd.label(m > 120, np.ones((3, 3))); z = np.bincount(l.ravel()); inti = np.bincount(l.ravel(), (m > 235).ravel(), n + 1)
    latar = (z > 60) & (inti > z * .55); latar[0] = False; bg = nd.binary_dilation(latar[l], iterations=3); bad = (m > 60) & ~bg
    if not bad.any(): return p
    baik = ~bad & ~bg; w = nd.gaussian_filter(baik.astype(np.float32), 2.5) + 1e-4; isi = np.dstack([nd.gaussian_filter(p[..., i] * baik, 2.5) / w for i in range(3)]); kuat = np.clip((m - 60) / 90, 0, 1)[..., None] * bad[..., None]; lum = p.max(2, keepdims=True) / np.maximum(isi.max(2, keepdims=True), 1)
    return p * (1 - kuat) + isi * np.clip(lum, .75, 1.15) * kuat
def kunci(im):
    p = bintik(np.asarray(im.convert('RGB')).astype(np.float32)); m = np.minimum(p[..., 0], p[..., 2]) - p[..., 1]; M = np.array([252, 2, 250.]); t = np.clip((m - 26) / 210, 0, 1); a = 1 - t
    c = (p - M * t[..., None]) / np.maximum(a[..., None], .04); lb = np.maximum(c[..., 1], np.minimum(c[..., 0], c[..., 2]) - 26); s = np.minimum(c[..., 0], c[..., 2]) - lb
    c[..., 0] -= np.clip(s, 0, 255); c[..., 2] -= np.clip(s, 0, 255); return Image.fromarray(np.dstack([c.clip(0, 255), a * 255 * (a > .06)]).astype('uint8'), 'RGBA')
def bayang(im, x, y, poli, kuat, kabur):   # im diletak pada (x,y) atas kanvas berbayang
    W, H = im.width + 160, im.height + 120; s = Image.new('L', (W, H), 0); d = ImageDraw.Draw(s); d.polygon([(a + 80, b + 60) for a, b in poli], fill=int(255 * kuat)) if len(poli) > 2 else d.ellipse([poli[0][0] + 80, poli[0][1] + 60, poli[1][0] + 80, poli[1][1] + 60], fill=int(255 * kuat))
    s = s.filter(ImageFilter.GaussianBlur(kabur)); o = Image.merge('RGBA', [Image.new('L', (W, H), v) for v in (24, 26, 10)] + [s]); o.alpha_composite(im, (80, 60)); return o
def kemas(im):   # buang serpihan sel jiran: simpan hanya gumpalan besar
    from scipy import ndimage as nd
    a = np.asarray(im.getchannel('A')); l, n = nd.label(a > 60, np.ones((3, 3))); z = np.bincount(l.ravel()); z[0] = 0; ok = z > z.max() * .05
    m = nd.binary_dilation(ok[l], iterations=3); im = im.copy(); im.putalpha(Image.fromarray((a * m).astype('uint8'))); return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
def pekat(im):   # art kebun dipekatkan supaya sepadan dengan lukisan pekan
    p = np.asarray(im).astype(np.float32); c = p[..., :3] / 255; l = c.mean(2, keepdims=True); c = np.clip(l + (c - l) * 1.12, 0, 1) ** 1.32 * np.array([.98, .95, .88]); return Image.fromarray(np.dstack([c * 255, p[..., 3]]).clip(0, 255).astype('uint8'), 'RGBA')
def bangunan(n, im, petak, lebar, naik=0):   # lebar = lebar bangunan dalam unit dunia
    im = kemas(im); w = round(lebar * K); h = round(im.height * w / im.width); im = tajam(prakali(im, w, h), 30)
    cx, dy = w / 2, h - lebar * K * .25 + naik * K; hw = lebar * K * .46; o = bayang(im, 0, 0, [(cx - hw, dy), (cx, dy + hw / 2), (cx + hw * 1.3, dy - hw * .15), (cx + hw * .5, dy - hw * .62)], .5, 9)
    F[n] = potong(o, cx + 80, dy + 60 - naik * K)
def pokok(n, im, tinggi, jejari=.34):
    im = kemas(im); h = round(tinggi * K); w = round(im.width * h / im.height); im = tajam(prakali(im, w, h), 30); r = w * jejari; y = h - 5 * K
    F[n] = potong(bayang(im, 0, 0, [(w / 2 - r * .7, y - r * .42), (w / 2 + r * 1.45, y + r * .42)], .46, 7), w / 2 + 80, y + 60)
sel = lambda im, i, k=4, b=2: im.crop((im.width // k * (i % k), im.height // b * (i // k), im.width // k * (i % k + 1), im.height // b * (i // k + 1)))
P = kunci(Image.open(A + '/pekan.png')); T = kunci(Image.open(A + '/rimba.png'))
bangunan('rumah', sel(P, 0), 2, 118); bangunan('rukedai', sel(P, 1), 2, 112); bangunan('gudang', sel(P, 2), 3, 172); bangunan('pasar', sel(P, 3), 3, 176); bangunan('menara', sel(P, 4), 2, 78); bangunan('nelayan', sel(P, 6), 2, 120)
for i, (n, t) in enumerate([('hujan', 74), ('buluh', 70), ('pisang', 60), ('bakau', 58), ('sawit', 62), ('halia', 34), ('lalang', 38)]): pokok(n, sel(T, i), t)
Q = lambda f: Image.open(f'{REPO}/kebun/art/{f}.webp').convert('RGBA')
pokok('kelapa', pekat(Q('kelapa')), 82, .26); bangunan('surau', pekat(Q('surau')), 2, 116); bangunan('warung', pekat(Q('warung')), 2, 114); bangunan('sekolah', pekat(Q('sekolah')), 3, 176)
# 2b. lukisan ChatGPT yang diluluskan: spesifikasi dalam art/guides/<id>.json, gambar dalam art/sumber/. Menindih model sementara.
for f in sorted(glob.glob(D + '/../art/guides/*.json')):
    g = json.load(open(f))
    if g.get('helaian') or g.get('era'): continue
    src = f'{A}/{g["fail"]}'
    if not os.path.exists(src): continue
    im = kunci(Image.open(src)); assert im.size == (g['lebar'], g['tinggi']), f'{src}: saiz {im.size}'; r = K / g['px_seunit']; w, h = round(im.width * r), round(im.height * r); im = tajam(prakali(im, w, h), 30); ax, ay = g['pusat'][0] * r, g['pusat'][1] * r; hw = g['petak'] * 32 * K * .84
    F[g['sprite']] = potong(bayang(im, 0, 0, [(ax - hw, ay), (ax, ay + hw / 2), (ax + hw * 1.3, ay - hw * .15), (ax + hw * .5, ay - hw * .62)], .5, 9), ax + 80, ay + 60); print('dipasang', g['id'])
BARU = {'klinik', 'ikon_penduduk'}   # nama baru dalam helaian yang game dah guna
# 2c. helaian ramai aset: setiap objek diselaraskan ikut kotak panduan (lebar, tengah, tapak), jadi lukisan yang lari sikit masih jatuh betul
for f in sorted(glob.glob(D + '/../art/guides/*.json')):
    g = json.load(open(f)); src = f'{A}/{g["id"]}.png'
    if not g.get('helaian') or g.get('era') or not os.path.exists(src): continue   # helaian DAULAT dipek oleh pek_daulat.py
    im = Image.open(src).convert('RGB'); im = kunci(im if im.size == (1536, 1024) else im.resize((1536, 1024), Image.LANCZOS)); n = 0
    for c in g['sel']:
        nama = c['sprite']
        if nama not in F and nama not in BARU: continue   # belum dipakai dalam game
        x, y, w, h = c['sel']; q = im.crop((x, y, x + w, y + h)); bb = q.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()
        if not bb: print('KOSONG', nama); continue
        q = q.crop(bb)
        if g['ikon']: lama = F.get(nama, (0, 0, 0)); z = min(300 / q.width, 230 / q.height); F[nama] = (tajam(prakali(q, round(q.width * z), round(q.height * z)), 30), lama[1], lama[2]); n += 1; continue
        e = c['kotak']; r = K / c['px_seunit']; z = (e[2] - e[0]) / q.width * r; q = tajam(prakali(q, round(q.width * z), round(q.height * z)), 30); ax = q.width / 2 - ((e[0] + e[2]) / 2 - c['pusat'][0]) * r; ay = q.height - (e[3] - c['pusat'][1]) * r
        if nama[:5] in ('sawah', 'jeti'): F[nama] = potong(q, ax, ay)
        else: hw = c['petak'] * 32 * K * .84; F[nama] = potong(bayang(q, 0, 0, [(ax - hw, ay), (ax, ay + hw / 2), (ax + hw * 1.3, ay - hw * .15), (ax + hw * .5, ay - hw * .62)], .5, 9), ax + 80, ay + 60)
        n += 1
    print('dipasang', g['id'], n)
# 3. penduduk berjalan dari kebun: baris 0 hadap depan, 1 hadap belakang; 5 bingkai
for o in ['abu', 'aina', 'lelaki', 'perempuan', 'senah']:
    im = Q('jalan_' + o)
    for r in range(2):
        for i in range(5):
            c = im.crop((144 * i, 216 * r, 144 * (i + 1), 216 * (r + 1))); s = 19 * K / 216; c = prakali(c, round(144 * s), round(216 * s)); F[f'or_{o}_{r}_{i}'] = potong(c, c.width / 2, c.height - 3)
# 4. pek
L = sorted(F.items(), key=lambda q: -q[1][0].height); W = H = 2048; hal = []; M = {}
def baru(): hal.append(dict(im=Image.new('RGBA', (W, H)), x=0, y=0, r=0))
baru()
for n, (im, ox, oy) in L:
    q = next((h for h in hal if (h['x'] + im.width <= W and h['y'] + im.height <= H) or h['y'] + h['r'] + 2 + im.height <= H), None)
    if not q: baru(); q = hal[-1]
    if q['x'] + im.width > W: q['x'] = 0; q['y'] += q['r'] + 2; q['r'] = 0
    q['im'].paste(im, (q['x'], q['y'])); M[n] = [hal.index(q), q['x'], q['y'], im.width, im.height, round(ox / K, 1), round(oy / K, 1)]; q['x'] += im.width + 2; q['r'] = max(q['r'], im.height)
for f in glob.glob(G + '/atlas_*'): os.remove(f)
for i, h in enumerate(hal): h['im'].crop((0, 0, W, min(H, h['y'] + h['r'] + 1))).save(f'{G}/atlas_{i}.webp', quality=87, method=6, alpha_quality=92)
open(G + '/atlas.js', 'w').write('// Dijana oleh alat/pek.py\nself.ATLAS_K=' + str(K) + ';self.ATLAS_N=' + str(len(hal)) + ';self.ATLAS=' + json.dumps(M, separators=(',', ':')) + ';\n')
print(len(hal), 'helaian', [os.path.getsize(f) // 1024 for f in glob.glob(G + '/atlas_*')], 'KB')
