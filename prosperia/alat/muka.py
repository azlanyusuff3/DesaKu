# Helaian muka group chat -> gambar/muka.webp (3 lajur mimik: biasa, gembira, risau; 7 baris ikut susunan WATAK dalam sembang.js)
import os, sys
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); K = D + '/../../kebun/art/'; Z = 120
src = open(D + '/pek.py').read(); ns = dict(np=__import__('numpy'), Image=Image); exec(src[src.index('def bintik'):src.index('def bayang')], ns)
LATAR = ['#7a4a2c', '#4d6340', '#71506a', '#2f6272', '#74463f', '#5d5140', '#4e4a74']; O = Image.new('RGB', (Z * 3, Z * 7))
def letak(b, k, im, kotak): im = im.crop(kotak).resize((Z, Z), Image.LANCZOS); c = Image.new('RGBA', (Z, Z), LATAR[b]); c.alpha_composite(im); O.paste(c.convert('RGB'), (k * Z, b * Z))
for b, n in ((0, 'senah'), (1, 'abu'), (2, 'aina')):
    for k in range(3): im = Image.open(f'{K}muka_{n}_{k}.webp').convert('RGBA'); w = im.width; letak(b, k, im, (w // 2 - 140, 0, w // 2 + 140, 280))
p = ns['kunci'](Image.open(D + '/../art/sumber/H3_ikon.png')).crop((1290, 780, 1536, 1010))
for k in range(3): letak(3, k, p, (14, 12, 116, 114)); letak(4, k, p, (110, 50, 222, 162))
for b, n in ((5, 'lelaki'), (6, 'perempuan')):
    im = Image.open(f'{K}jalan_{n}.webp').convert('RGBA').crop((0, 0, 144, 216)); x0, y0, x1, y1 = im.crop((0, 0, 144, 74)).getbbox(); cx = (x0 + x1) // 2
    for k in range(3): letak(b, k, im, (cx - 39, y0 - 5, cx + 39, y0 + 73))
O.save(D + '/../gambar/muka.webp', quality=88, method=6); O.save('/tmp/w/mk.png')
