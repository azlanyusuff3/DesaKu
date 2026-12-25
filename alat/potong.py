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
def jalan(im,n):
    """8 pose jalan -> jalur 5x2: 4 langkah + 1 berdiri. Baris 0 depan, baris 1 belakang. Kepala diselaraskan supaya tak bergegar."""
    g=np.asarray(im).copy()
    if n=='jalan_lelaki':                             # rambut dilukis coklat, digelapkan jadi hitam
        for b in (0,512):
            h=g[b:b+(150 if b==0 else 200)].astype(np.float32); r,q,u=h[...,0],h[...,1],h[...,2]
            m=(r<198)&(r>q)&(q>=u-4)&(r-u<88)&(h[...,3]>0); m=m[...,None]*1.
            l=h[...,:3].mean(2,keepdims=True); h[...,:3]=h[...,:3]*(1-m)+m*(l*.50*np.array([1.08,.98,.98]))
            g[b:b+h.shape[0]]=h.clip(0,255).astype('uint8')
    S=[]
    for b in (0,1):
        sel=[g[b*512:b*512+512,c*384:c*384+384].copy() for c in range(4)]
        d=sel[1].copy()                               # berdiri: salin kaki yang lurus, ganti kaki yang terangkat
        if n in DIRI:
            x0,x1,y0,dx,dy,hx,hy=DIRI[n][b]
            kaki=np.zeros_like(d); src=d[y0:480,x0:x1].copy(); src[:428-y0,199-x0:]*=(0 if dx>0 else 1); kaki[y0+dy:480+dy,x0+dx:x1+dx]=src
            if dx>0: d[hy:430,hx:]=0
            else: d[hy:,:hx]=0
            A=Image.fromarray(kaki); A.alpha_composite(Image.fromarray(d)); d=np.asarray(A).copy()
        S.append(sel+[d])
    o=Image.new('RGBA',(5*300,2*450))
    for b in (0,1):
        for c in range(5):
            f=S[b][c]; al=f[...,3]>50; t=np.where(al.any(1))[0][0]; xs=np.where(al[t:t+120].any(0))[0]; cx=(xs[0]+xs[-1])//2
            y=np.where(al.any(1))[0][-1]
            o.alpha_composite(Image.fromarray(f).crop((cx-150,y-434,cx+150,y+16)),(c*300,b*450))
    simpan(o,.48,n)
# kaki lurus dalam pose 2: x0,x1,y0, geser x,y, dan sempadan buang kaki terangkat (x,y)
DIRI={'jalan_lelaki':[(136,214,330,50,-7,199,334),(178,248,326,-50,-7,180,334)]}
for f in sorted(glob.glob('kebun/art-asal/*.png')):
    n=os.path.basename(f)[:-4]; im=kunci(Image.open(f))
    if n.startswith('jalan_'): jalan(im,n); continue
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
