# Buat panduan kosong untuk ChatGPT dari model sementara dan spesifikasi art/guides/<id>.json
#   python3 prosperia/alat/panduan.py pondok_0            tulis <id>_guide.png
#   python3 prosperia/alat/panduan.py pondok_0 --semak    periksa art/sumber/<fail> sebelum dipasang
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); GD = D + '/../art/guides/'; n = sys.argv[1]; g = json.load(open(GD + n + '.json')); W, H, u = g['lebar'], g['tinggi'], g['px_seunit']; cx, cy = g['pusat']; hw = g['petak'] * 32 * u
berlian = [(cx, cy - hw / 2), (cx + hw, cy), (cx, cy + hw / 2), (cx - hw, cy)]
if '--semak' in sys.argv:
    im = Image.open(f'{D}/../art/sumber/{g["fail"]}').convert('RGB'); a = np.asarray(im).astype(int); m = (np.minimum(a[..., 0], a[..., 2]) - a[..., 1]) < 90; r = []
    if im.size != (W, H): r.append(f'saiz {im.size}, patut {(W, H)}')
    y, x = np.where(m); b = (x.min(), y.min(), x.max(), y.max()); t = g['tepi']
    if b[0] < t or b[1] < t or b[2] > W - t or b[3] > H - t: r.append(f'objek {b} terlalu rapat tepi')
    if b[3] > cy + hw / 2 + 4: r.append(f'objek melepasi bucu depan y={cy + hw / 2:.0f}: {b[3]}')
    if b[3] < cy + hw / 2 - 90: r.append(f'objek terapung, titik paling bawah {b[3]}')
    if abs((b[0] + b[2]) / 2 - cx) > 40: r.append(f'objek tak di tengah: {(b[0] + b[2]) / 2:.0f}')
    luar = [int((m & (np.abs(np.arange(W)[None] - cx) / hw + np.maximum(0, np.arange(H)[:, None] - cy) / (hw / 2) > 1.04)).sum())]
    if luar[0] > 400: r.append(f'{luar[0]} piksel terkeluar di bawah tapak')
    print('\n'.join(['REVISION_NEEDED'] + r) if r else f'LULUS bbox={b}'); sys.exit(bool(r))
B = json.load(open('/tmp/bake/senarai.json'))[g['sprite']]; q = Image.open(f'/tmp/bake/out/{g["sprite"]}.png').convert('RGBA'); s = u / 5; q = q.resize((round(q.width * s), round(q.height * s)), Image.LANCZOS); ox, oy = round(cx - B[0] / 2 * s), round(cy - B[0] * B[1] * s)
def letak(kelabu):
    o = Image.new('RGBA', (W, H), (255, 0, 255, 255)); p = np.asarray(q).astype(float).copy(); a = p[..., 3]; p[..., 3] = np.where((a < 170) & (p[..., :3].max(2) < 70), 0, a)
    if kelabu: l = p[..., :3].mean(2, keepdims=True) * .55 + 90; p[..., :3] = l
    z = Image.new('RGBA', (W, H)); z.paste(Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA'), (ox, oy)); o.alpha_composite(z); return o
if '--contoh' in sys.argv: letak(False).convert('RGB').save(f'{D}/../art/sumber/{g["fail"]}'); sys.exit()
o = Image.new('RGBA', (W, H), (255, 0, 255, 255)); d = ImageDraw.Draw(o); d.polygon(berlian, fill=(205, 205, 205, 255)); k = letak(True); m = np.asarray(k); m = ~((m[..., 0] == 255) & (m[..., 1] == 0) & (m[..., 2] == 255)); o.paste(k, (0, 0), Image.fromarray((m * 255).astype('uint8'))); d = ImageDraw.Draw(o)
d.line(berlian + berlian[:1], fill=(30, 30, 30, 255), width=3); d.line([(cx - 14, cy), (cx + 14, cy)], fill=(0, 90, 255, 255), width=3); d.line([(cx, cy - 14), (cx, cy + 14)], fill=(0, 90, 255, 255), width=3); o.convert('RGB').save(GD + n + '_guide.png'); print('panduan', berlian)
