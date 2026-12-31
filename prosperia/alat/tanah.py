# python3 prosperia/alat/tanah.py  -> prosperia/gambar/tanah_<kol>_<baris>.webp (1.5x), jalankan bila peta.js atau tanah.js berubah
import base64, io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(D, '..', 'gambar'); R = 1.5; CW, CH = 750, 850
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(); g.set_default_timeout(580000)
    g.on('pageerror', lambda e: print('ERR', e)); g.set_content('<body></body>'); g.add_script_tag(path=D + '/../peta.js'); g.add_script_tag(path=D + '/tanah.js')
    W, H = g.evaluate('r=>lukis(r)', R); W = int(W); H = int(H); im = Image.new('RGB', (W, H))
    for y in range(0, H, CH):
        for x in range(0, W, CW):
            q = Image.open(io.BytesIO(base64.b64decode(g.evaluate('a=>ambil(...a)', [x, y, CW, CH])))).convert('RGB'); im.paste(q, (x, y)); q.save(f'{O}/tanah_{x//CW}_{y//CH}.webp', quality=80, method=6)
    im.resize((240, 136)).save(f'{O}/mini.webp', quality=85); print(W, H)
