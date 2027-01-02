# Pek sprite DAULAT -> gambar/daulat.webp + gambar/daulat.js. Atlas Prosperia (pek.py) tak disentuh.
#   python3 prosperia/alat/pek_daulat.py
# Lukisan D01_*.png dalam art/sumber/ diguna kalau ada; kalau belum, model sementara dari /tmp/bake/out (bakar.py d_ dr_).
import json, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); G = D + '/../gambar'; A = D + '/../art/sumber'; B = '/tmp/bake'; K = 2.5
# pose tunduk yang dilukis sedikit besar: kepala disamakan dengan bingkai berdiri orang yang sama
SKALA = dict(wt_awang_7=.8, wt_kakmas_7=.88, wt_pakngah_7=.86, wt_intan_6=.86, wt_intan_7=.86, wt_pakda_6=.89, wt_pakda_7=.89, wt_saad_7=.82, wt_daud_7=.93, wt_tukdin_6=1.07, pr_landasan_1=1.28)
# kain biru yang termakan semasa latar dibuang: [sel], baris atas dan bawah yang ditampal dengan warna kain di sebelahnya
TAMPAL = {**{f'wt_ahsin_{i}': (60, 208) for i in range(8)}, **{f'wt_bakar_{i}': (116, 205) for i in range(8)}, 'wt_maksu_2': (80, 155)}
def tampal(im, x, y, y0, y1):
    from scipy import ndimage as nd
    a = np.asarray(im).copy(); s = a[y:y + 256, x:x + 192].astype(float); m = np.minimum(s[..., 0], s[..., 2]) - s[..., 1] > 48; latar = np.minimum(s[..., 0], s[..., 2]) - s[..., 1] > 150; l, n = nd.label(latar); z = np.bincount(l.ravel()); z[0] = 0; luar = l == z.argmax(); luar2 = nd.binary_dilation(luar, iterations=1); b = m & ~luar2; b[:y0] = 0; b[y1:] = 0
    b2 = nd.binary_dilation(b, iterations=1) & ~luar2; b2[:y0] = 0; b2[y1:] = 0; sah = ~b2 & ~luar2 & (s.max(2) < 150); sah[:y0] = 0; sah[y1:] = 0; w = nd.gaussian_filter(sah.astype(float), 2.2) + 1e-6; h = np.dstack([nd.gaussian_filter(s[..., k] * sah, 2.2) / w for k in range(3)]); g = np.random.RandomState(5).normal(0, 4, s.shape[:2])[..., None]; s[b2] = (h + g)[b2]; a[y:y + 256, x:x + 192] = s.clip(0, 255).astype('uint8'); return Image.fromarray(a)
F = {}; s = open(D + '/pek.py').read(); exec(s[s.index('def potong'):s.index('# 1. model')]); exec(s[s.index('def bintik'):s.index('def pekat')])
# model yang dipakai sementara. Yang lain guna lukisan Prosperia sedia ada sampai helaian DLT sampai
SEMENTARA = ['d_lesung', 'd_bengkel', 'd_gerai', 'd_surau', 'd_syahbandar', 'd_tumpangan', 'd_api', 'd_limbungan', 'd_lombong', 'd_berek', 'd_gelanggang', 'd_kandang', 'd_puing', 'd_batu_x', 'd_batu_y', 'd_batub', 'd_pintub_x', 'd_pintub_y', 'd_kububatu', 'd_masjid', 'd_madrasah', 'd_pengadilan', 'd_kgjawa', 'd_kggujarat', 'd_kgcina', 'd_perigi', 'd_ampaian', 'd_jala', 'd_wakaf', 'd_pelita', 'd_rosak'] + [f'd_lancang_{i}' for i in range(8)] + ['d_lancang_gulung'] + [f'd_galeon_{i}' for i in range(8)] + ['d_galeon_gulung'] + ['ikon_timah', 'ikon_lada', 'ikon_kain']; siap = []
S = json.load(open(B + '/senarai.json')) if os.path.exists(B + '/senarai.json') else {}
SEMENTARA = [n for n in SEMENTARA if n in S]   # tanpa /tmp/bake, cuma lukisan yang dipek
for n in SEMENTARA:
    px, by = S[n]; im = Image.open(f'{B}/out/{n}.png').convert('RGBA'); p = np.asarray(im).astype(np.float32).copy(); a = p[..., 3]; gelap = (a < 170) & (p[..., :3].max(2) < 70)
    p[..., 3] = np.where(gelap, np.clip((a - 34) * 1.05, 0, 255), a); l = p[..., :3] / 255; l = np.clip(l, 0, 1) ** 1.18 * np.array([1.0, .93, .8]); p[..., :3] = l * 255   # jerami sedikit lebih tua supaya sepadan dengan lukisan
    im = tajam(prakali(Image.fromarray(p.clip(0, 255).astype('uint8'), 'RGBA'), px // 2, px // 2)); F[n] = potong(im, px / 4, px / 2 * by)
TEMBOK = ('DLT-004', 'DLT-041')   # dinding: kedudukan asal dikekalkan supaya bersambung
adegan = {}   # lukisan penuh dalam panel, dimuat bila perlu
for f in sorted(glob.glob(D + '/../art/guides/D[01][0-9]_*.json')):
    g = json.load(open(f)); src = f"{A}/{g['fail']}"
    if not os.path.exists(src): print('belum sampai', g['id']); continue
    im = Image.open(src).convert('RGB'); assert im.size == (1536, 1024), (src, im.size)
    if g.get('penuh'):
        for c in g['sel']: x, y, w, h = c['sel']; im.crop((x + 3, y + 2, x + w - 3, y + h - 2)).resize((720, 480), Image.LANCZOS).save(f"{G}/{c['sprite']}.webp", quality=82, method=6); adegan[c['sprite'][7:]] = c['sprite'] + '.webp?v=1'
        continue
    for c in g['sel']:
        if c['sprite'] in TAMPAL: im = tampal(im, c['sel'][0], c['sel'][1], *TAMPAL[c['sprite']])
    for c in g['sel']:   # cili belum sampai ke Asia sekitar 1400: mangkuk kedua jadi halia dan kunyit kering
        if c['sprite'] == 'pr_rempah': a = np.asarray(im).copy(); x, y, w, h = c['sel']; s = a[y:y + h, x + 88:x + 128].astype(float); m = (s[..., 0] > s[..., 1] * 2.1) & (s[..., 0] > 90) & (s[..., 2] < 90) & (np.arange(h)[:, None] < 222 - 24); l = s.max(2) / 255; s[m] = (np.dstack([l * 214, l * 176, l * 112]))[m]; a[y:y + h, x + 88:x + 128] = s.clip(0, 255); im = Image.fromarray(a.astype('uint8'))
    if g['id'] in ('DLT-067', 'DLT-068', 'DLT-069', 'DLT-070', 'DLT-071'):   # D16 dilukis lebih merah daripada D14 dan D15: kulit dan kain diselaraskan. Latar magenta tak disentuh
        a = np.asarray(im).astype(float); lt = np.minimum(a[..., 0], a[..., 2]) - a[..., 1] > 90; b = a.copy(); mr = np.clip((a[..., 0] - a[..., 1]) / 255, 0, 1); b[..., 1] += a[..., 0] * mr * .2; b[..., 2] += a[..., 0] * mr * .04; b[..., 0] *= .97; b[lt] = a[lt]; im = Image.fromarray(b.clip(0, 255).astype('uint8'))
    for c in g['sel']:   # jaring: sisa warna latar di celah mata jaring jadi benang kelabu
        if c['sprite'] in ('pr_jala', 'pr_jalagantung', 'pr_ikanjemur', 'wt_seman_6', 'wt_makngah_6', 'wt_makngah_7'): a = np.asarray(im).astype(float); x, y, w, h = c['sel']; q = a[y:y + h, x:x + w]; t = np.minimum(q[..., 0], q[..., 2]) - q[..., 1]; m = (t > 14) & (t < 200) & (q[..., 2] > q[..., 1] * 1.12); l = q.mean(2) * .72; q[m] = np.dstack([l * 1.08, l * .98, l * .8])[m]; im = Image.fromarray(a.clip(0, 255).astype('uint8'))
    im = kunci(im)
    for c in g['sel']:
        n = c['sprite']; x, y, w, h = c['sel']; q = im.crop((x, y, x + w, y + h)); bb = q.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()
        if not bb: print('KOSONG', n); continue
        if n[:3] == 'ks_':   # kesan: saiz sebenar dalam dunia, sauh di kaki (atau tengah untuk panah dan serpihan)
            u = dict(percik=30, percik_besar=42, asap_kecil=30, asap_besar=44, api_kecil=24, api_besar=50, serpihan=36, panah=30)[n[3:]]; q = q.crop(bb); z = u * K / q.width; q = tajam(prakali(q, round(q.width * z), round(q.height * z)), 30); F[n] = (q, -q.width / 2, -q.height / (2 if n in ('ks_serpihan', 'ks_panah') else 1)); siap.append(n); continue
        if g.get('orang') and (n.startswith('wt_') and n[-1] in '1245' or n.startswith(('ps_', 'hw_')) and n.endswith('_1')):   # sauh bingkai melangkah: badan atas dipadankan dengan bingkai berdiri, supaya askar tak terhuyung
            o0 = next(e for e in g['sel'] if e['sprite'] == n[:-1] + ('3' if n[:3] == 'wt_' and n[-1] in '45' else '0')); X0, Y0, w0, h0 = o0['sel']; A0 = np.asarray(im.crop((X0, Y0, X0 + w0, Y0 + h0)).convert('L')).astype(float); B0 = np.asarray(im.crop((c['sel'][0], c['sel'][1], c['sel'][0] + w0, c['sel'][1] + h0)).convert('L')).astype(float); t0, t1 = o0['kotak'][1], o0['kotak'][1] + int((o0['kotak'][3] - o0['kotak'][1]) * .55); gs = {d: np.abs(np.roll(B0, -d, 1)[t0:t1] - A0[t0:t1]).mean() for d in range(-45, 46)}; c['pusat'][0] += min(gs, key=gs.get)
        if g.get('orang'): z = K / c['px_seunit'] * SKALA.get(n, 1); q = q.crop(bb); F[n] = potong(tajam(prakali(q, max(1, round(q.width * z)), max(1, round(q.height * z))), 30), (c['pusat'][0] - bb[0]) * z, (c['pusat'][1] - bb[1]) * z); siap.append(n); continue
        if g['ikon']: q = q.crop(bb); z = min(210 / q.width, 260 / q.height) if n[:3] in ('utu', 'pb_', 'kl_', 'kp_', 'pj_') else min(230 / q.width, 200 / q.height); F[n] = (tajam(prakali(q, round(q.width * z), round(q.height * z)), 30), 0, 0); siap.append(n); continue
        r = K / c['px_seunit']; q = q.crop(bb); e = c['kotak']
        if g['id'] in TEMBOK and n != 'd_kububatu' or n.startswith(('d_lancang', 'd_jong', 'd_lanun', 'd_penjajap', 'd_nau', 'd_galeon', 'd_ghali')): z = r; ax, ay = (c['pusat'][0] - bb[0]) * r, (c['pusat'][1] - bb[1]) * r   # dinding: kedudukan asal dikekalkan supaya bersambung
        else: z = (e[2] - e[0]) / q.width * r; ax = q.width * z / 2 - ((e[0] + e[2]) / 2 - c['pusat'][0]) * r; ay = q.height * z - (e[3] - c['pusat'][1]) * r
        q = tajam(prakali(q, round(q.width * z), round(q.height * z)), 30); hw = c['petak'] * 32 * K * .84
        F[n] = potong(q, ax, ay) if n in ('d_pengkalan', 'd_limbungan') or n.startswith(('d_lancang', 'd_jong', 'd_lanun', 'd_penjajap', 'd_nau', 'd_galeon', 'd_ghali')) or g['id'] in TEMBOK and n != 'd_kububatu' else potong(bayang(q, 0, 0, [(ax - hw, ay), (ax, ay + hw / 2), (ax + hw * 1.3, ay - hw * .15), (ax + hw * .5, ay - hw * .62)], .5, 9), ax + 80, ay + 60); siap.append(n)
# ikon antara muka U01: kecil, di halaman ketiga supaya ada sebaik peta dibuka
f = f'{A}/U01_ikon.png'
if os.path.exists(f):
    g = json.load(open(D + '/../art/guides/U01_ikon.json')); im = kunci(Image.open(f).convert('RGB'))
    for c in g['sel']: x, y, w, h = c['sel']; q = im.crop((x, y, x + w, y + h)); q = q.crop(q.getchannel('A').point(lambda v: 255 * (v > 90)).getbbox()); z = 116 / max(q.size); F[c['sprite']] = (tajam(prakali(q, round(q.width * z), round(q.height * z)), 40), 0, 0); siap.append(c['sprite'])
# kapal: lima arah dilukis, tiga lagi dicerminkan (paksi x dan y bertukar, jadi arah i jadi 2 - i)
from PIL import ImageOps
for kp in ('lancang', 'jong', 'lanun', 'penjajap', 'nau', 'galeon', 'ghali'):
    if f'd_{kp}_0' not in siap: continue
    for a, b in ((0, 2), (7, 3), (6, 4)): im, ox, oy = F[f'd_{kp}_{a}']; F[f'd_{kp}_{b}'] = (ImageOps.mirror(im), -(ox + im.width), oy); siap.append(f'd_{kp}_{b}')
# pagar: belah dua tepat di tengah petak supaya selekoh dan simpang boleh dibina dari separuh kiri + separuh kanan
for a, pg, pn in [(a, *k) for k in (('d_pagar_', 'd_pintu_'), ('d_batu_', 'd_pintub_')) for a in 'xy']:
    n = pg + a
    if n not in F: continue
    im, ox, oy = F.pop(n); c = round(-ox); F[n + '_kiri'] = (im.crop((0, 0, c, im.height)), ox, oy); F[n + '_kanan'] = (im.crop((c, 0, im.width, im.height)), ox + c, oy)
    # pintu terbuka: buang daun pintu antara dua tiang. Satah pintu lalu di tengah petak; 1 petak tinggi = 39.2 unit
    n = pn + a; im, ox, oy = F[n]; e = 1 if a == 'x' else -1; P = lambda t, h: ((e * t * 32) * K - ox, (t * 16 - h * 39.2) * K - oy); m = Image.new('L', (im.width * 4, im.height * 4), 0)
    ImageDraw.Draw(m).polygon([tuple(v * 4 for v in P(t, h)) for t, h in ((-.5, -.17), (.5, -.17), (.5, 1.12), (-.5, 1.12))], fill=255); m = np.asarray(m.resize(im.size, Image.LANCZOS)) / 255; q = np.asarray(im).copy(); q[..., 3] = q[..., 3] * (1 - m); F[n + '_buka'] = (Image.fromarray(q), ox, oy)
P2N = {'ikon_' + n for n in 'bekal semangat ufti naung rampas ampun wangian permata muslin meriam pangkalan pengaruh hujan ribut banjir kemarau api demam kanun ubat layar kira hikayat ramai perisik keluarga mahir besi perak kontrak w_makmur w_rakyat w_ilmu w_pengaruh w_daulat konvoi zaman saingan pandu pindah muzik'.split()}; P2 = ('utu', 'pb_', 'kl_', 'kp_', 'pj_', 'kt_', 'mw_')   # potret duduk di halaman kedua, dimuat bila panel pertama dibuka
P3 = ('ui_', 'meterai_', 'dakwat', 'ikatan', 'wt_', 'hw_', 'pr_', 'ps_', 'ks_', 'or_', 'd_nau', 'd_galeon', 'd_ghali', 'd_jong', 'd_penjajap', 'd_lanun', 'd_lancang', 'd_kapal')   # halaman ketiga: kapal, askar, orang dan kesan, dimuat awal bersama peta
W = 2048
def pek(nama, pilih, k, kualiti):
    L = sorted(((n, q) for n, q in F.items() if pilih(n)), key=lambda q: (-q[1][0].height, q[0])); x = y = r = 0; M = {}; O = Image.new('RGBA', (W, 4096))
    for n, (im, ox, oy) in L:
        if x + im.width > W: x = 0; y += r + 2; r = 0
        assert y + im.height < 4096, nama + ' penuh'
        O.paste(im, (x, y)); M[n] = [x, y, im.width, im.height, round(ox / K * k, 1), round(oy / K * k, 1)]; x += im.width + 2; r = max(r, im.height)
    O.crop((0, 0, W, y + r + 1)).save(f'{G}/{nama}.webp', quality=kualiti, method=6, alpha_quality=92); print(nama, len(M), 'sprite', W, 'x', y + r + 1); return M
d2 = lambda n: n[:3] in P2 or n in P2N
d3 = lambda n: not d2(n) and n.startswith(P3)
M = pek('daulat', lambda n: not d2(n) and not d3(n), 1, 87); M3 = pek('kapal', d3, 1, 87); M2 = pek('potret', d2, 0, 88)
def bersihCarta(im):   # tampalan satu warna rata (bekas laluan dalam panduan) diganti tekstur laut sebenar dan garis pantai
    from scipy import ndimage as nd
    p = np.asarray(im).astype(np.float32); kod = (p[..., 0] * 65536 + p[..., 1] * 256 + p[..., 2]).astype(np.int64); rata = np.zeros(kod.shape, bool)
    for warna in ((102, 183, 175), (98, 178, 168)):
        m = kod == warna[0] * 65536 + warna[1] * 256 + warna[2]; l, n = nd.label(nd.binary_opening(m, np.ones((5, 5)))); z = np.bincount(l.ravel()); z[0] = 0; rata |= (z > 50)[l]
    rata = nd.binary_dilation(rata, iterations=3); darat = nd.median_filter((p[..., 0] > p[..., 2] + 12).astype('uint8'), 5) > 0; laut = ~nd.binary_dilation(darat, iterations=7) & ~rata
    w = nd.gaussian_filter(laut.astype(np.float32), 22) + 1e-4; isi = np.dstack([nd.gaussian_filter(p[..., i] * laut, 22) / w for i in range(3)]); Z = [(x, y) for y in range(20, 880, 20) for x in range(20, 1390, 20) if laut[y:y + 120, x:x + 120].all()]; x, y = Z[len(Z) // 2]; q = p[y:y + 120, x:x + 120]; q = q - q.mean((0, 1)); q = np.tile(np.concatenate([np.concatenate([q, q[:, ::-1]], 1), np.concatenate([q[::-1], q[::-1, ::-1]], 1)]), (5, 7, 1))[:p.shape[0], :p.shape[1]]
    a = np.clip(nd.gaussian_filter(rata.astype(np.float32), 1.2), 0, 1)[..., None]; o = p * (1 - a) + (isi + q * .8) * a; tepi = nd.binary_dilation(darat & ~rata, iterations=2) & rata; t = nd.gaussian_filter(tepi.astype(np.float32), .9)[..., None] * .75; o = o * (1 - t) + np.array([92, 74, 38.]) * t; print('   carta: tampalan dibersihkan', int(rata.sum()), 'px'); return Image.fromarray(o.clip(0, 255).astype('uint8'))
carta = {}   # carta dunia: lukisan penuh, bukan sprite
for v in ('selat', 'lautan'):
    f = f'{A}/D03_carta_{v}.png'
    if os.path.exists(f): im = Image.open(f).convert('RGB'); assert im.size == (1536, 1024), f; im = bersihCarta(im); im.resize((1080, 720), Image.LANCZOS).save(f'{G}/carta_{v}.webp', quality=84, method=6); carta[v] = f'carta_{v}.webp?v=1'
open(G + '/daulat.js', 'w').write('// Dijana oleh alat/pek_daulat.py. siap = sprite yang dah ada lukisan DLT\nself.DAULAT_ART=' + json.dumps(dict(peta=M, kapal=M3, potret=M2, siap=siap, carta=carta, adegan=adegan), separators=(',', ':')) + ';\n'); print(len(M), 'sprite', len(siap), 'lukisan', os.path.getsize(G + '/daulat.webp') // 1024, 'KB')
