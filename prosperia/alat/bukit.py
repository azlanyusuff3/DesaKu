# python3 prosperia/alat/bukit.py -> gambar/bukit.webp (2 px seunit dunia, sudut kiri atas di X0,Y0 dalam lukis.js)
import json, os, subprocess
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); b = subprocess.run(['node', D + '/bukit.js'], capture_output=True, check=True).stdout; W, H, X, Y = json.loads(b[:64]); im = Image.frombytes('RGBA', (W, H), b[64:]); im.save(D + '/../gambar/bukit.webp', quality=82, method=6); print(W, H, 'X0,Y0', X, Y)
