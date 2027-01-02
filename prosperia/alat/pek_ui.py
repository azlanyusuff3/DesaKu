# Kit antara muka U01 -> gambar/kit_*.webp (9-slice, jalur, lontar) dan gambar/subuh.webp
#   python3 prosperia/alat/pek_ui.py
import json, os, sys
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); G = D + '/../gambar/'; A = D + '/../art/'; sys.path.insert(0, D)
def kunci(a):   # latar magenta jadi lutsinar, pinggir dibuang rona merah jambu
    a = a.astype(float); t = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]; al = np.clip((170 - t) / 110, 0, 1); m = (t > 20) & (al < 1); g = a[..., 1]; a[..., 0][m] = np.minimum(a[..., 0], g * 1.5 + 24)[m]; a[..., 2][m] = np.minimum(a[..., 2], g)[m]; return np.dstack([a, al * 255]).clip(0, 255).astype('uint8')
Z = .5   # skala simpanan: 2x ketumpatan pada lebar sempadan 12 hingga 22 px
for n in ('U01_kayu', 'U01_lejar'):
    g = json.load(open(f'{A}guides/{n}.json')); im = np.asarray(Image.open(f'{A}sumber/{n}.png').convert('RGB'))
    for c in g['sel']:
        x, y, w, h = c['sel']; s = im[y:y + h, x:x + w]; nm = c['sprite']
        if c['jenis'] == 'ulang-xy': continue   # jalur lontar terlalu kuat untuk latar teks; ui_lontar.webp kekal
        q = kunci(s); m = q[..., 3] > 90; Y, X = np.where(m); q = q[Y.min():Y.max() + 1, X.min():X.max() + 1] if c['jenis'] != 'ulang-x' else q[Y.min():Y.max() + 1]
        if nm == 'petisyen': k0 = q.shape[1] // 2; Image.fromarray(q[:60, k0 - 36:k0 + 36]).resize((36, 30), Image.LANCZOS).save(G + 'kit_simpul.webp', quality=88, method=6); q[:70, k0 - 40:k0 + 40] = q[:70, k0 + 50:k0 + 130]   # simpulan disimpan berasingan supaya tak meregang
        o = Image.fromarray(q); p = np.asarray(o).astype(float); k = p[..., 3:] / 255; pr = Image.fromarray(np.dstack([p[..., :3] * k, p[..., 3]]).clip(0, 255).astype('uint8')).resize((round(o.width * Z), round(o.height * Z)), Image.LANCZOS); p = np.asarray(pr).astype(float); k = np.maximum(p[..., 3:], 1) / 255; o = Image.fromarray(np.dstack([p[..., :3] / k, p[..., 3]]).clip(0, 255).astype('uint8')); o.save(f'{G}kit_{nm}.webp', quality=86, method=6, alpha_quality=90)
        print(nm, o.size, [round(v * Z) for v in c.get('inset', [])], os.path.getsize(f'{G}kit_{nm}.webp') // 1024, 'KB')
i = json.load(open(A + 'guides/U01_ikon.json')); im = np.asarray(Image.open(A + 'sumber/U01_ikon.png').convert('RGB'))
for c in i['sel']:
    if c['sprite'] in ('meterai_lilin', 'meterai_tembaga'): x, y, w, h = c['sel']; q = Image.fromarray(kunci(im[y:y + h, x:x + w])); q.crop(q.getbbox()).resize((96, 96), Image.LANCZOS).save(f"{G}kit_{c['sprite']}.webp", quality=88, method=6)
Image.open(A + 'sumber/U01_subuh.png').convert('RGB').save(G + 'subuh.webp', quality=80, method=6); print('subuh', os.path.getsize(G + 'subuh.webp') // 1024, 'KB')
