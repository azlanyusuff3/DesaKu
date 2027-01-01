# Panduan carta dunia DLT-010 dan DLT-011 dari garis pantai carta.js: python3 prosperia/alat/panduan_carta.py
import json, os, subprocess
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); J = json.loads(subprocess.run(['node', '-e', f"require('{D}/../peta.js');require('{D}/../data.js');require('{D}/../data_daulat.js');require('{D}/../pelabuhan.js');require('{D}/../alam.js');require('{D}/../carta.js');const api={{S:()=>({{}}),D:DATA}};console.log(JSON.stringify({{d:CARTA.DARAT,p:CARTA.PAPAR,l:CARTA.LALU,m:CARTA.MELAKA,k:Object.fromEntries(Object.entries(ALAM(api,null).KUASA).map(([k,v])=>[k,v.pos]))}}))"], capture_output=True, text=True, check=True).stdout)
W, H = 1536, 1024
for v, (a, t, b, d) in J['p'].items():
    P = lambda q: ((q[0] - a) / (b - a) * W, (t - q[1]) / (t - d) * H); o = Image.new('RGB', (W, H), (150, 176, 182)); g = ImageDraw.Draw(o)
    for c in J['d']: p = [P(q) for q in c]; g.polygon(p, fill=(205, 205, 205)); g.line(p + p[:1], fill=(40, 40, 40), width=4)
    for k, q in {**J['k'], 'MELAKA': J['m']}.items():
        x, y = P(q)
        if -10 < x < W + 10 and -10 < y < H + 10: g.ellipse((x - 46, y - 46, x + 46, y + 46), outline=(0, 200, 60), width=4); g.ellipse((x - 6, y - 6, x + 6, y + 6), fill=(255, 60, 30)); print(v, k, round(x), round(y))
    for k, L in J['l'].items(): g.line([P(q) for q in [J['m']] + L + [J['k'][k]]], fill=(0, 220, 255), width=3)
    o.save(f'{D}/../art/guides/D03_carta_{v}_guide.png', optimize=True)
