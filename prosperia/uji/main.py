# Ujian hujung ke hujung dalam Chrome (saiz iPhone, sentuhan sebenar): python3 prosperia/uji/main.py [folder gambar]
import sys, json, os, subprocess, tempfile, shutil
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../..'); O = sys.argv[1] if len(sys.argv) > 1 else tempfile.mkdtemp(); K = tempfile.mkdtemp(); PORT = 8766; U = f'http://localhost:{PORT}/'
import atexit
PR = []
def layan(d): q = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=d, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); PR.append(q); return q
atexit.register(lambda: [q.kill() for q in PR])
ralat = []; n = 0
def ok(t, c, x=''):
    global n; print(('ok ' if c else 'GAGAL ') + t, x); n += not c
# laman lama (sebelum Prosperia) untuk uji naik taraf PWA
subprocess.run(f'git -C "{R}" archive f7ce6d5 | tar -x -C "{K}"', shell=True, check=False)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def buka(w=844, h=390, d=2):
        c = b.new_context(viewport=dict(width=w, height=h), device_scale_factor=d, has_touch=True, is_mobile=True); g = c.new_page()
        g.on('pageerror', lambda e: ralat.append(str(e))); g.on('console', lambda m: ralat.append(m.text) if m.type == 'error' else 0); g.on('response', lambda r: ralat.append(f'{r.status} {r.url}') if r.status >= 400 else 0); return c, g
    c, g = buka(); s = None
    if os.path.exists(K + '/kebun/index.html'):
        s = layan(K); g.wait_for_timeout(600); g.goto(U); g.wait_for_url('**/kebun/'); g.evaluate("()=>{localStorage.setItem('desaku_v1','LAMA1');localStorage.setItem('desaku_kebun_v1','LAMA2');return caches.open('app-lain').then(()=>navigator.serviceWorker.ready)}"); g.wait_for_timeout(1500); s.kill(); s.wait()
    s = layan(R); g.wait_for_timeout(600); g.goto(U); g.wait_for_selector('#utama[open]', timeout=30000)
    ok('PWA lama terus buka Prosperia', '/prosperia/' in g.url, g.url)
    g.wait_for_timeout(2500); lama = g.evaluate("[localStorage.desaku_v1,localStorage.desaku_kebun_v1]"); ok('save lama masih ada', lama[0] == 'LAMA1' and bool(lama[1])); ks = g.evaluate('caches.keys()'); ok('cache app lain kekal, cache desaku dibuang', 'app-lain' in ks and not any(k.startswith('desaku-') for k in ks), ks)
    g.tap('#sambung'); g.wait_for_selector('#dlg[open]'); g.tap('#dlg button'); g.wait_for_timeout(400)
    cdp = c.new_cdp_session(g); T = lambda t, pts: cdp.send('Input.dispatchTouchEvent', dict(type=t, touchPoints=[dict(x=x, y=y, id=i) for i, (x, y) in enumerate(pts)]))
    kam = lambda: g.evaluate('[__p.L.cam.x,__p.L.cam.y,__p.L.cam.z]')
    a = kam(); T('touchStart', [(500, 300)]); [T('touchMove', [(500 - i * 10, 300 - i * 6)]) for i in range(1, 8)]; g.wait_for_timeout(120); T('touchMove', [(430, 258)]); T('touchEnd', []); g.wait_for_timeout(500); d = kam(); ok('satu jari gerak peta', abs(d[0] - a[0] - 70 / a[2]) < 8 and d[2] == a[2], [a, d])
    w0 = g.evaluate('__p.L.keDunia(420,200)'); z = kam()[2]; T('touchStart', [(380, 200), (460, 200)]); [T('touchMove', [(380 - i * 5, 200), (460 + i * 5, 200)]) for i in range(1, 8)]; g.wait_for_timeout(80); w1 = g.evaluate('__p.L.keDunia(420,200)'); T('touchEnd', []); ok('cubit zum pada titik tengah', kam()[2] > z * 1.4 and abs(w0[0] - w1[0]) < 2 and abs(w0[1] - w1[1]) < 2, kam()); g.evaluate("()=>{const q=__p.L.cam;q.z=.85;q.x=-560;q.y=800;__p.L.kunciKam()}"); g.wait_for_timeout(200)
    # misi 1: sawah
    g.tap('[data-tunjuk=sawah]'); g.wait_for_timeout(700); wang = g.evaluate('__p.S.wang'); q = g.evaluate('__p.L.keSkrin(__p.alat.x+1.5,__p.alat.y+1.5)')
    T('touchStart', [(q[0] - 60, 150), (q[0] + 60, 150)]); T('touchMove', [(q[0] - 70, 150), (q[0] + 70, 150)]); T('touchEnd', []); g.wait_for_timeout(200); ok('cubit tak letak bangunan', g.evaluate("!__p.S.b.some(b=>b.k=='sawah')"))
    g.tap('[data-act=sah]'); g.wait_for_timeout(500); ok('sawah siap', g.evaluate("__p.S.b.some(b=>b.k=='sawah')") and g.evaluate('__p.S.wang') < wang - 250)   # kos RM500, ganjaran misi RM200 boleh masuk dulu
    g.wait_for_timeout(500); g.tap('[data-tunjuk=kilangpadi]'); g.wait_for_timeout(700); x = g.evaluate("()=>{const p=__p.L.keSkrin(16.5,35.5);return p}")
    if 0 < x[0] < 844 and 0 < x[1] < 300: wg = g.evaluate('__p.S.wang'); g.touchscreen.tap(*x); g.wait_for_timeout(200); ok('tempat tak sah tunjuk sebab', g.locator('#letak small.x').count() == 1 and g.locator('[data-act=sah]').is_disabled(), g.locator('#letak small').inner_text()); g.tap('[data-act=batal]'); g.tap('[data-tunjuk=kilangpadi]'); g.wait_for_timeout(700)
    g.tap('[data-act=sah]'); g.wait_for_timeout(700)
    if g.evaluate('!!__p.alat'): g.tap('[data-act=batal]')
    # group chat
    g.evaluate("()=>{const c=__p.C.kini();c.mula=1;c.q=[];c.tanya={id:'nakikan',u:c.u};c.log=[{w:'din',x:'Bos, saya ni nelayan tapi takde bangsal',m:0,t:0}];c.belum=1;c.tidur=99}"); g.wait_for_timeout(400); ok('lencana chat', g.locator('#bSembang.ada').count() == 1); g.tap('#bSembang'); g.wait_for_timeout(500); g.screenshot(path=O + '/chat.png'); g.tap('[data-jawab="0"]'); g.wait_for_timeout(2600); ok('jawab jadi janji dan dibalas', g.evaluate("__p.S.smb.janji.length==1&&__p.S.smb.log.length>=3"), g.evaluate('__p.S.smb.log.length')); g.screenshot(path=O + '/chat2.png'); g.tap('[data-act=sebab]'); g.wait_for_timeout(200); g.screenshot(path=O + '/chat3.png'); g.tap('#pX'); g.wait_for_timeout(300)
    # seret jalan
    g.evaluate("()=>{const q=__p.L.cam;q.z=1;q.x=__p.L.kx(19,29);q.y=__p.L.ky(19,29);__p.L.kunciKam()}"); g.tap('[data-p=bina]'); g.wait_for_timeout(350); g.tap('[data-alat=jalan]'); g.wait_for_timeout(300); nj = g.evaluate('__p.S.jl.length'); A = g.evaluate('__p.L.keSkrin(14.5,29.5)'); Z = g.evaluate('__p.L.keSkrin(20.5,29.5)'); T('touchStart', [A]); [T('touchMove', [(A[0] + (Z[0] - A[0]) * i / 8, A[1] + (Z[1] - A[1]) * i / 8)]) for i in range(1, 9)]; g.wait_for_timeout(100); g.screenshot(path=O + '/jalan.png'); T('touchEnd', []); g.wait_for_timeout(200); ok('seret jalan 6 petak', g.evaluate('__p.S.jl.length') == nj + 6, g.evaluate('__p.S.jl.length') - nj); g.tap('[data-act=batal]')
    g.tap('[data-l="5"]'); g.tap('[data-p=dagang]'); g.wait_for_timeout(400); g.tap('[data-pes="beras:jual"]'); g.wait_for_timeout(200); ok('skrin tak teranjak', g.evaluate('document.getElementById("cv").getBoundingClientRect().top') == 0); g.screenshot(path=O + '/dagang.png'); g.tap('#pX')
    for _ in range(40):
        g.wait_for_timeout(1000)
        if g.evaluate('__p.S.dagang.log.length'): break
    ok('jualan pertama untung', g.evaluate('__p.S.dagang.log[0]&&__p.S.dagang.log[0].untung>0'), g.evaluate('JSON.stringify(__p.S.dagang.log[0]||0)')); g.screenshot(path=O + '/jual.png')
    g.tap('[data-l="0"]'); g.wait_for_timeout(300); t0 = g.evaluate('__p.S.t'); g.wait_for_timeout(900); ok('jeda', g.evaluate('__p.S.t') == t0)
    s1 = g.evaluate('(__p.simpan(),__p.M.simpan())'); g.reload(); g.wait_for_selector('#utama[open]'); ok('muat semula sama', g.evaluate('__p.M.simpan()') == s1); g.tap('#sambung')
    g.tap('[data-l="1"]'); t0 = g.evaluate('__p.S.t'); g.evaluate("()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"); g.wait_for_timeout(1500); t1 = g.evaluate('__p.S.t'); g.evaluate("()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"); g.wait_for_timeout(400); ok('beku masa tersembunyi', t1 - t0 < .8 and g.evaluate('__p.S.t') - t1 < 1.2, [t0, t1])
    ok('save lama tak disentuh selepas bermain', g.evaluate("[localStorage.desaku_v1,localStorage.desaku_kebun_v1]") == lama)
    g.evaluate('__p.simpan()'); s.kill(); s.wait(); g.reload(); g.wait_for_function('window.__p&&__p.S', timeout=20000); g.wait_for_timeout(600); ok('buka tanpa internet', g.evaluate('__p.S.dagang.log.length') > 0); ralat[:] = [e for e in ralat if 'ERR_CONNECTION' not in e]
    s = layan(R); g.wait_for_timeout(600); g.evaluate("localStorage.setItem('prosperia_v1','{rosak')"); g.evaluate("window.dispatchEvent=()=>1"); c2 = c.new_page(); c2.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('prosperia_v1','{rosak')}"); c2.goto(U + 'prosperia/'); c2.wait_for_function('window.__p&&__p.S'); ok('simpanan rosak guna sandaran', c2.evaluate('__p.S.dagang.log.length') > 0); c2.close(); c.close()
    # bandar besar
    besar = subprocess.run(['node', '-e', open(os.path.dirname(os.path.abspath(__file__)) + '/besar.js').read()], cwd=R + '/prosperia/uji', capture_output=True, text=True); assert besar.returncode == 0, besar.stderr
    for nama, w, h in [('lanskap', 844, 390), ('potret', 390, 844), ('desktop', 1440, 900), ('kecil', 667, 375)]:
        c, g = buka(w, h, 3 if w < 900 else 1); g.goto(U + 'prosperia/'); g.wait_for_selector('#utama[open]'); g.tap('#sambung'); g.wait_for_selector('#dlg[open]'); g.tap('#dlg button'); assert g.evaluate('s=>__p.buka(s)', besar.stdout.strip()); g.evaluate("()=>{const q=__p.L.cam;q.z=innerWidth<innerHeight?.62:Math.max(.62,innerWidth/1500);q.x=__p.L.kx(18,31);q.y=__p.L.ky(18,31);__p.L.kunciKam()}"); g.wait_for_timeout(4000); g.evaluate('__p.ukur.n=__p.ukur.ms=0'); g.wait_for_timeout(2500); u = g.evaluate('__p.ukur'); print('   ', nama, 'CPU lukis', round(u['ms'] / u['n'], 2), 'ms sebingkai,', u['n'], 'bingkai/2.5s'); g.screenshot(path=f'{O}/{nama}.png')
        g.evaluate("()=>{const c=__p.C.kini();c.mula=1;c.q=[['senah','Hari ni mak cik masak gulai ikan. Lebih banyak, siapa nak?',1,.1]]}"); g.wait_for_timeout(1000); ok(nama + ' gelembung', g.locator('#gelem.on').count() == 1); g.screenshot(path=f'{O}/{nama}_gelem.png')
        for pn in ['sembang', 'bina', 'hasil', 'dagang', 'kapal', 'peta']:
            g.evaluate('p=>__p.bukaP(p)', pn); g.wait_for_timeout(350); lim = g.evaluate("()=>{const r=document.getElementById('panel').getBoundingClientRect(),i=document.getElementById('pI');return [r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,i.scrollWidth<=i.clientWidth+1]}"); 
            if not all(lim): ok(f'{nama} panel {pn}', False, lim)
            if nama in ('potret', 'lanskap'): g.screenshot(path=f'{O}/{nama}_{pn}.png')
        g.evaluate("__p.bukaP('bangunan',__p.S.b.find(b=>b.k=='rumah'&&b.lv==1)||__p.S.b.find(b=>b.k=='rumah'))"); g.wait_for_timeout(350); g.screenshot(path=f'{O}/{nama}_rumah.png'); g.tap('#pX'); g.wait_for_timeout(300); kc = g.evaluate("[...document.querySelectorAll('.laju button,.gear,.bar button')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),r.width|0,r.height|0,r.left>=0&&r.right<=innerWidth]})"); ok(nama + ' butang dalam skrin', all(k[3] for k in kc), [k for k in kc if k[1] < 44 or k[2] < 44]); c.close()
    s.kill(); b.close()
shutil.rmtree(K, ignore_errors=True); ok('tiada ralat konsol', not ralat, ralat[:6]); print('GAGAL' if n else 'SEMUA LULUS'); sys.exit(1 if n else 0)
