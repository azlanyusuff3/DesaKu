# Ikon app dari lukisan D02_lambang.png: python3 prosperia/alat/lambang.py
import os
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../../'; im = Image.open(D + '/../art/sumber/D02_lambang.png').convert('RGB')
assert im.size == (1024, 1024)
im = im.filter(ImageFilter.GaussianBlur(.7))   # lembutkan bintik palet sebelum dikecilkan
def simpan(a, n, s): a.resize((s, s), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 45, 2)).save(f'{R}{n}.png', optimize=True)
for s in (512, 192, 180): simpan(im, f'ikon-{s}', s)
simpan(im.crop((110, 40, 950, 880)), 'ikon-32', 32)
# maskable: Android potong jadi bulatan, jadi seluruh layar mesti dalam 80% tengah. Tepi dicerminkan, bukan kosong
p = 110; simpan(Image.fromarray(np.pad(np.asarray(im), ((p, p), (p, p), (0, 0)), mode='reflect')), 'ikon-mask-512', 512)
print({f: os.path.getsize(R + f) // 1024 for f in os.listdir(R) if f.startswith('ikon-')})
