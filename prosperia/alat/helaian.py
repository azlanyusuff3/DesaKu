# Helaian ramai aset sekali gus. Definisi di HELAI, hasil: art/guides/<id>_guide.png dan <id>.json (kotak setiap sel, dibaca pek.py)
#   python3 prosperia/alat/bakar.py --panduan ; python3 prosperia/alat/helaian.py          tulis panduan
#   python3 prosperia/alat/helaian.py --semak                                              periksa helaian yang dah sampai
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); GD = D + '/../art/guides/'; SD = D + '/../art/sumber/'; B = '/tmp/bake'
# blok masa depan: (x0,y0,x1,y1,z0,z1) dalam petak dari pusat; z = tinggi petak
K = lambda *b: list(b)
HELAI = {
 'H1_kampung': dict(k=4, b=2, u=2.7, cy=400, s=2, sel=['pondok_1', 'kilangpadi', 'kilangpapan', 'pembalak', 'kuari', ('warung', K((-.6, -.7, .6, .3, 0, .75), (-.7, -.8, .7, .4, .75, 1.1), (-.7, .4, .7, .8, .6, .66))), ('surau', K((-.7, -.7, .6, .5, 0, .9), (-.35, -.4, .3, .25, .9, 1.6), (.35, -.75, .7, -.4, 0, 2.0))), ('klinik', K((-.75, -.7, .7, .4, 0, .8), (-.8, -.75, .75, .45, .8, 1.15), (-.3, .4, .3, .75, 0, .6)))]),
 'H2_besar': dict(k=3, b=2, u=2.4, cy=345, s=3, sel=['jeti', ('sekolah', K((-1.3, -.9, 1.3, .1, 0, 1.4), (-1.35, -.95, 1.35, .15, 1.4, 1.8), (-.35, .1, .35, .6, 0, .7))), 'sawah_0', 'sawah_1', 'sawah_2', 'sawah_3']),
 'H3_ikon': dict(k=6, b=4, u=0, cy=0, s=0, ikon=1, sel='ikan padi beras balak papan batu duit bina peta dagang kapas kain pakaian getah tayar bijih keluli minyak bahanapi elektronik kereta sayur roti penduduk'.split()),
 'H4_industri': dict(k=3, b=2, u=2.4, cy=372, s=3, nanti=1, sel=[('kilangkain', K((-1.2, -1.2, 1.1, .8, 0, 1.1), (-1.2, -1.2, 1.1, .8, 1.1, 1.5), (.75, -1.1, 1.05, -.8, 1.5, 2.6))), ('kilangkeluli', K((-1.2, -1.1, .4, .9, 0, 1.6), (.5, -1.1, 1.15, -.4, 0, 2.5), (.5, 0, 1.2, .9, 0, .9))), ('kilanggetah', K((-1.2, -1.1, .5, 1.0, 0, 1.2), (.6, -1.1, 1.2, -.5, 0, 1.6), (.6, -.2, 1.2, .4, 0, 1.6))), ('kilangelektronik', K((-1.25, -1.15, 1.2, .9, 0, 1.4), (-.9, .9, 0, 1.2, 0, .8))), ('limbungkontena', K((-1.2, -1.1, .9, -.6, 0, 1.0), (-1.2, -.3, .9, .2, 0, .66), (-1.2, .5, .3, 1.0, 0, .33), (1.0, -1.2, 1.2, 1.1, 0, 2.3))), ('hospital', K((-1.2, -1.1, 1.1, .1, 0, 2.2), (-1.2, .1, -.2, 1.0, 0, 1.4)))]),
 'H5_menara': dict(k=4, b=1, u=2.7, cy=914, s=2, nanti=1, sel=[('flat', K((-.75, -.75, .75, .75, 0, 3.9))), ('kondo', K((-.85, -.85, .85, .85, 0, .6), (-.6, -.6, .6, .6, .6, 5.6))), ('pejabat', K((-.85, -.85, .85, .85, 0, .8), (-.65, -.65, .65, .65, .8, 6.6))), ('menarakaca', K((-.85, -.85, .85, .85, 0, .7), (-.7, -.7, .7, .7, .7, 5.2), (-.5, -.5, .5, .5, 5.2, 7.1), (-.05, -.05, .05, .05, 7.1, 8.1)))]),
 'H6_metropolis': dict(k=3, b=2, u=2.4, cy=372, s=3, nanti=1, sel=[('mall', K((-1.25, -1.2, 1.2, 1.0, 0, 1.6), (-.5, -.5, .5, .4, 1.6, 2.1))), ('stesen', K((-1.3, -.6, 1.3, .6, .8, 1.0), (-1.3, -.6, 1.3, .6, 1.5, 1.8), (-.4, .6, .4, 1.1, 0, 1.0))), ('hotel', K((-1.2, -1.1, 1.1, .9, 0, .7), (-1.0, -.9, .9, -.1, .7, 3.0))), ('universiti', K((-1.25, -1.1, 1.2, -.2, 0, 1.6), (-1.25, -.2, -.5, 1.0, 0, 1.2), (-.2, -.7, .3, -.3, 1.6, 2.6))), ('solar', K((-1.2, -1.2, 1.2, -.6, .1, .55), (-1.2, -.3, 1.2, .3, .1, .55), (-1.2, .6, 1.2, 1.2, .1, .55))), ('tamankota', K((-1.35, -1.35, 1.35, 1.35, 0, .05), (-.4, -.4, .4, .4, .05, .45)))]),
}
W, H = 1536, 1024
def benda(a, had=90): a = np.asarray(a.convert('RGB')).astype(int); return (np.minimum(a[..., 0], a[..., 2]) - a[..., 1]) < had
def kotak(m): y, x = np.where(m); return [int(x.min()), int(y.min()), int(x.max()) + 1, int(y.max()) + 1]
if '--semak' in sys.argv:
    for n in HELAI:
        f = SD + n + '.png'
        if not os.path.exists(f): print(n, 'belum sampai'); continue
        im = Image.open(f); g = json.load(open(GD + n + '.json')); r = []; im2 = im.resize((W, H), Image.LANCZOS) if im.size != (W, H) else im; m = benda(im2)
        if abs(im.width / im.height - 1.5) > .01: r.append(f'nisbah {im.size}')
        for c in g['sel']:
            x, y, w, h = c['sel']; q = m[y:y + h, x:x + w]
            if q.sum() < 900: r.append(c['sprite'] + ' kosong'); continue
            b = kotak(q); e = c['kotak']; tepi = q[:, :3].sum() + q[:, -3:].sum() + q[:3].sum() + q[-3:].sum(); lw = (b[2] - b[0]) / (e[2] - e[0])
            if tepi > 60: r.append(f"{c['sprite']} melepasi sel")
            if 'pusat' in c and not .82 < lw < 1.18: r.append(f"{c['sprite']} lebar {lw:.2f}x panduan")
        print(n, 'LULUS' if not r else 'REVISION_NEEDED: ' + '; '.join(r))
    sys.exit()
baked = json.load(open(B + '/senarai.json'))
for n, g in HELAI.items():
    k, b = g['k'], g['b']; w, h = W // k, H // b; o = Image.new('RGB', (W, H), (255, 0, 255)); d = ImageDraw.Draw(o); sel = []
    for i, c in enumerate(g['sel']):
        nm, blok = c if isinstance(c, tuple) else (c, None); X, Y = i % k * w, i // k * h; cell = Image.new('RGBA', (w, h), (255, 0, 255, 0)); e = ImageDraw.Draw(cell); info = dict(sprite=('ikon_' + nm) if g.get('ikon') else nm, sel=[X, Y, w, h])
        if g.get('ikon'): info['kotak'] = [28, 28, w - 28, h - 28]; e.rounded_rectangle((28, 28, w - 28, h - 28), 26, fill=(205, 205, 205, 255))
        else:
            u, s, cx, cy = g['u'], g['s'], w // 2, g['cy']; hw = s * 32 * u; isi = Image.new('RGBA', (w, h))
            if blok:
                t = ImageDraw.Draw(isi); P = lambda x, y, z: (cx + (x - y) * 32 * u, cy + (x + y) * 16 * u - z * 39.2 * u)
                for x0, y0, x1, y1, z0, z1 in sorted(blok, key=lambda q: (q[4], q[0] + q[1] + q[2] + q[3])):
                    t.polygon([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], fill=(176, 176, 176, 255), outline=(60, 60, 60, 255)); t.polygon([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], fill=(116, 116, 116, 255), outline=(60, 60, 60, 255)); t.polygon([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], fill=(214, 214, 214, 255), outline=(60, 60, 60, 255))
            else:
                px, by = baked[nm][:2]; q = Image.open(f'{B}/pand/{nm}.png').convert('RGBA'); z = u / 5; q = q.resize((round(q.width * z), round(q.height * z)), Image.LANCZOS); p = np.asarray(q).astype(float).copy(); a = p[..., 3]; p[..., 3] = np.where((a < 170) & (p[..., :3].max(2) < 70), 0, a); p[..., :3] = p[..., :3].mean(2, keepdims=True) * .55 + 90; isi.paste(Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA'), (round(cx - px / 2 * z), round(cy - px * by * z)))
            e.polygon([(cx, cy - hw / 2), (cx + hw, cy), (cx, cy + hw / 2), (cx - hw, cy)], outline=(255, 255, 255, 255), width=2); cell.alpha_composite(isi); info.update(kotak=list(isi.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox()), pusat=[cx, cy], petak=s, px_seunit=u); K0 = info['kotak']; assert K0[0] > 2 and K0[1] > 2 and K0[2] < w - 1 and K0[3] < h - 1, (nm, K0, w, h)
        o.paste(cell, (X, Y), cell); sel.append(info)
    o.save(GD + n + '_guide.png', optimize=True); json.dump(dict(id=n, helaian=1, nanti=g.get('nanti', 0), ikon=g.get('ikon', 0), sel=sel), open(GD + n + '.json', 'w'), indent=0); print(n, len(sel))
