# Potong latar magenta: kebun/art-asal/*.png -> kebun/art/*.webp   (python3 alat/potong.py)
from PIL import Image
import numpy as np, glob, os
LEBAR = dict(rumah_0=150,rumah_1=152,rumah_2=166,rumah_abu=152,rumah_senah=154,rumah_aina=154,kedai=170,warung=170,pasar=218,surau=192,sekolah=330)
TINGGI = dict(kelapa=112,rimbun=106,pisang=84,durian=122,buluh=100,semak=36)
def kunci(im):
    c=np.asarray(im.convert('RGB')).astype(np.float32)
    m=np.minimum(c[...,0],c[...,2])-c[...,1]
    a=1-np.clip((m-45)/170,0,1)                       # 0 = latar penuh
    rgb=(c-(1-a[...,None])*np.array([255,0,255]))/np.maximum(a[...,None],.05)
    # buang sisa merah jambu di garisan tepi
    luar=np.asarray(Image.fromarray((a<.98).astype('uint8')*255).resize(a.shape[::-1])).astype(bool)
    from PIL import ImageFilter
    tepi=np.asarray(Image.fromarray(luar.astype('uint8')*255).filter(ImageFilter.MaxFilter(5)))>0
    x=np.clip(np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1],0,255)*tepi
    rgb[...,0]-=x*.6; rgb[...,2]-=x
    o=np.dstack([rgb,a*255]).clip(0,255).astype('uint8'); o[a<.03]=0
    return Image.fromarray(o)
def simpan(im,k,n):
    # kecilkan dengan alpha didarab dulu supaya tiada garis gelap
    p=np.asarray(im).astype(np.float32); p[...,:3]*=p[...,3:]/255; sz=(round(im.width*k),round(im.height*k))
    ch=[np.asarray(Image.fromarray(p[...,i]).resize(sz,Image.LANCZOS)) for i in range(4)]
    A=np.clip(ch[3],0,255); q=np.dstack([np.where(A>0,ch[i]*255/np.maximum(A,1),0) for i in range(3)]+[A]).clip(0,255).astype('uint8')
    Image.fromarray(q).save(f'kebun/art/{n}.webp',quality=88,method=6); print(n,sz)
for f in sorted(glob.glob('kebun/art-asal/*.png')):
    n=os.path.basename(f)[:-4]; im=kunci(Image.open(f))
    if n.startswith('muka_'):                         # 3 riak: 0 biasa, 1 gembira, 2 risau; potongan sama supaya muka tak melompat
        L=[im.crop((i*512,0,i*512+512,1024)) for i in range(3)]
        B=[x.getchannel('A').point(lambda v:255*(v>50)).getbbox() for x in L]
        b=(min(x[0] for x in B),min(x[1] for x in B),max(x[2] for x in B),max(x[3] for x in B))
        for i,x in enumerate(L): x=x.crop(b); simpan(x,min(1,400/x.height),f'{n}_{i}')
        continue
    im=im.crop(im.getchannel('A').point(lambda v:255*(v>50)).getbbox())
    if n=='sekolah':                                  # dinding depan dilukis terlalu landai: condongkan ikut grid 2:1
        g=np.asarray(im); h,w=g.shape[:2]; sudut=int(w*.875); naik=(np.maximum(0,sudut-np.arange(w))*.21)
        t=int(naik.max())+1; z=np.zeros((h+t,w,4),'uint8')
        gp=g.astype(np.float32); gp[...,:3]*=gp[...,3:]/255
        for X in range(w):
            y=np.arange(h+t)-(t-naik[X]); v=np.stack([np.interp(y,np.arange(h),gp[:,X,c],left=0,right=0) for c in range(4)],1)
            v[:,:3]*=255/np.maximum(v[:,3:],1); z[:,X]=v.clip(0,255)
        im=Image.fromarray(z); im=im.crop(im.getchannel('A').getbbox())
    k=min(1,(LEBAR[n]*2.8/im.width) if n in LEBAR else TINGGI[n]*2.8/im.height)
    simpan(im,k,n)
