# Ikon app dari sprite game: python3 prosperia/alat/ikon.py
import json, os, re
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); G = D + '/../gambar'; t = open(G + '/atlas.js').read(); A = json.loads(t[t.index('self.ATLAS={') + 11:].strip().rstrip(';'))
sp = lambda n: (lambda a: Image.open(f'{G}/atlas_{a[0]}.webp').convert('RGBA').crop((a[1], a[2], a[1] + a[3], a[2] + a[4])))(A[n])
im = Image.new('RGBA', (1024, 1024)); d = ImageDraw.Draw(im)
for y in range(1024): q = y / 1024; d.line([(0, y), (1024, y)], fill=tuple(int(a + (b - a) * q) for a, b in zip((250, 214, 140), (236, 158, 84))) + (255,))
d.ellipse((560, 150, 860, 450), fill=(255, 240, 200, 255)); d.rectangle((0, 610, 1024, 1024), fill=(38, 138, 158, 255))
for i, (x, y) in enumerate([(120, 700), (330, 690), (60, 800), (250, 860), (420, 940), (130, 940), (930, 680), (700, 985), (960, 960)]): d.arc((x - 60, y - 14, x + 60, y + 14), 20, 160, fill=(150, 220, 220, 255), width=8)
h = sp('rumah'); h = h.resize((int(h.width * 1.5), int(h.height * 1.5)), Image.LANCZOS); im.alpha_composite(h, (45, 300)); k = sp('kapal_0'); k = k.resize((int(k.width * 2.35), int(k.height * 2.35)), Image.LANCZOS); im.alpha_composite(k, (1010 - k.width, 960 - k.height))
for s in (512, 192): im.convert('RGB').resize((s, s), Image.LANCZOS).save(f'{D}/../../ikon-{s}.png', optimize=True)
