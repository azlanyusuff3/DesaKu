# Bakar model.js -> PNG mentah di /tmp/bake/out (perlu: npm i three@0.160 esbuild dalam /tmp/bake)
#   python3 prosperia/alat/bakar.py [awalan ...]   lepas tu python3 prosperia/alat/pek.py
import base64, os, subprocess, sys, json, math
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
D = os.path.dirname(os.path.abspath(__file__)); B = '/tmp/bake'; PAND = '--panduan' in sys.argv; O = B + ('/pand' if PAND else '/out'); os.makedirs(O, exist_ok=True)
R = 5  # piksel dirender bagi setiap unit dunia; pek.py kecilkan ke 2.5
#      nama, arah, kanvas(px), asal menegak, bayang
def senarai():
    L = [(n, [0], 1000, .72, 1) for n in ['pondok_0', 'pondok_1', 'kilangpadi', 'kilangpapan', 'pembalak', 'kuari']] + [('jeti', [0], 1300, .66, 0)] + [(f'sawah_{i}', [0], 1100, .56, 0) for i in range(4)]
    L += [(f'batu_{i}', [0], 420, .62, 1) for i in range(3)] + [(n, [0], 460, .6, 0) for n in ['jam_x', 'jam_xd', 'jam_y', 'jam_yd']] + [('lampu', [0], 300, .85, 1)]
    L += [('kereta_' + g, range(0, 8, 2), 400, .62, 1) for g in ['kosong', 'ikan', 'padi', 'beras', 'balak', 'papan', 'batu']]
    L += [(f'sampan_{i}', range(8), 460, .62, 0) for i in (0, 1)] + [('kapal', range(8), 1100, .8, 0)] + [('ikon_' + g, [0], 460, .68, 0) for g in ['ikan', 'padi', 'beras', 'balak', 'papan', 'batu', 'duit', 'peta', 'dagang', 'bina']]
    # DAULAT: panduan DLT dan sprite sementara
    L += [(n, [0], 1100, .7, 1) for n in [f'dr_{i}' for i in range(12)] + 'd_besi d_pustaka d_penjara d_pintuair d_puing d_madrasah d_pengadilan d_perigi d_ampaian d_jala d_wakaf d_pelita d_rosak d_nelayan d_gerbang d_serambi d_menara d_lesung d_bengkel d_gerai d_surau d_syahbandar d_tumpangan d_api d_lombong'.split()] + [(n, [0], 1500, .66, int(n != 'd_pengkalan')) for n in 'd_pengkalan d_batu_x d_batu_y d_batub d_pintub_x d_pintub_y d_kububatu d_taman d_loji d_masjid d_kgjawa d_kggujarat d_kgcina d_berek d_gelanggang d_kandang d_gudang d_pasar d_balai d_pintu_x d_pintu_y'.split()] + [('d_istana', [0], 1900, .66, 1), ('d_limbungan', [0], 1500, .66, 0), ('d_lancang', range(8), 1100, .8, 0), ('d_lancang_gulung', [0], 1100, .8, 0), ('d_ghali', range(8), 1100, .8, 0), ('d_ghali_gulung', [0], 1100, .8, 0), ('d_galeon', range(8), 1100, .8, 0), ('d_galeon_gulung', [0], 1100, .8, 0), ('d_nau', range(8), 1100, .8, 0), ('d_nau_gulung', [0], 1100, .8, 0), ('d_penjajap', range(8), 1100, .8, 0), ('d_penjajap_gulung', [0], 1100, .8, 0), ('d_lanun', range(8), 1100, .8, 0), ('d_lanun_gulung', [0], 1100, .8, 0), ('d_jong', range(8), 1400, .8, 0), ('d_jong_gulung', [0], 1400, .8, 0)] + [('ikon_' + g, [0], 460, .68, 0) for g in ['timah', 'lada', 'kain']] + [(n, [0], 600, .7, 1) for n in ['d_pagar_x', 'd_pagar_y', 'd_bucu']]
    return [(n if len(a) == 1 else f'{n}_{i}', n, -i * math.pi / 4, px, by, s) for n, a, px, by, s in L for i in a]
def kerja(L):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(); g.set_default_timeout(580000)
        g.on('pageerror', lambda e: print('ERR', e)); g.on('console', lambda m: print(m.text[:500]) if m.type == 'error' else 0); g.set_content('<body></body>'); g.evaluate('p=>{window.PANDUAN=p}', PAND); g.add_script_tag(path=B + '/model.out.js')
        for f, n, a, px, by, s in L: open(f'{O}/{f}.png', 'wb').write(base64.b64decode(g.evaluate('a=>snap(...a)', [n, a, R, px, by, s])))
if __name__ == '__main__':
    subprocess.run([B + '/node_modules/.bin/esbuild', D + '/model.js', '--bundle', '--minify', f'--outfile={B}/model.out.js', '--log-level=error'], check=True, env={**os.environ, 'NODE_PATH': B + '/node_modules'})
    A = [a for a in sys.argv[1:] if a[0] != '-']; L = [q for q in senarai() if not A or any(q[0].startswith(a) for a in A)]
    json.dump({q[0]: [q[3], q[4]] for q in senarai()}, open(B + '/senarai.json', 'w'))
    with Pool(2) as P: P.map(kerja, [L[i::2] for i in range(2)])
    print(len(L), 'bingkai')
