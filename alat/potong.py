# Potong latar magenta: kebun/art-asal/*.png -> kebun/art/*.webp   (python3 alat/potong.py)
from PIL import Image
import numpy as np, glob, os
LEBAR = dict(rumah_0=150,rumah_1=152,rumah_2=166,rumah_abu=152,rumah_senah=154,rumah_aina=154,kedai=170,warung=170,pasar=218,surau=192,sekolah=330,reban=116)
TINGGI = dict(kelapa=112,rimbun=106,pisang=84,durian=122,buluh=100,semak=36)
def kunci(im, lindung=False):
    c=np.asarray(im.convert('RGB')).astype(np.float32)
    m=np.minimum(c[...,0],c[...,2])-c[...,1]
    a=1-np.clip((m-45)/170,0,1)                       # 0 = latar penuh
    if lindung:                                       # warna ungu/merah jambu di dalam objek dikekalkan
        from PIL import ImageFilter
        dk=np.asarray(Image.fromarray(((m>200)*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)))>0; a=np.where(dk,a,1)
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
    S=[]
    for b in (0,1):
        sel=[g[b*512:b*512+512,c*384:c*384+384].copy() for c in range(4)]
        d=sel[1].copy()                               # berdiri: salin kaki yang lurus, ganti kaki yang terangkat
        if n in DIRI:
            x0,x1,y0,dx,dy,hx,hy,tx,ty,by=DIRI[n][b]
            src=d[y0:480,x0:x1].copy(); k=1 if dx>0 else -1
            if k>0: src[:by-y0,hx-x0:]=0; d[ty:by,hx:]=0; d[hy:ty,hx:tx]=0
            else: src[:by-y0,:hx-x0]=0; d[ty:by,:hx]=0; d[hy:ty,tx:hx]=0
            kaki=np.zeros_like(d); kaki[y0+dy:480+dy,x0+dx:x1+dx]=src
            A=Image.fromarray(kaki); A.alpha_composite(Image.fromarray(d)); d=np.asarray(A).copy()
        if n in KAIN and b==0:                        # kain/skirt: salin sebelah kaki, buang kaki yang terangkat
            (x0,x1,y0,y1),dx,(m0,m1)=KAIN[n]
            t=np.zeros_like(d); t[y0-4:y1-4,x0+dx:x1+dx]=d[y0:y1,x0:x1]
            xs=np.where(d[m0,:,3]>50)[0]; pus=xs[0]+xs[-1]     # belah kanan kain = cermin belah kiri, jadi kaki terangkat hilang
            for y in range(m0,m1):
                kn=np.arange(pus//2+1,384); d[y,kn]=d[y,np.clip(pus-kn,0,383)]
            A=Image.fromarray(t); A.alpha_composite(Image.fromarray(d)); d=np.asarray(A).copy()
        S.append(sel+[d])
    o=Image.new('RGBA',(5*300,2*450))
    for b in (0,1):
        for c in range(5):
            f=S[b][c]; al=f[...,3]>50; t=np.where(al.any(1))[0][0]; xs=np.where(al[t:t+120].any(0))[0]; cx=(xs[0]+xs[-1])//2
            y=np.where(al.any(1))[0][-1]
            o.alpha_composite(Image.fromarray(f).crop((cx-150,y-434,cx+150,y+16)),(c*300,b*450))
    simpan(o,.48,n)
# kaki lurus dalam pose 2 disalin: x0,x1,y0 | geser dx,dy | sempadan kaki terangkat hx | hy..ty: buang antara hx dan tx sahaja (tangan kekal) | ty..by: buang semua
KAIN={'jalan_abu':((150,218,422,476),36,(352,424)),'jalan_aina':((144,212,432,476),32,(352,434)),'jalan_senah':((136,210,430,476),44,(352,432))}
DIRI={'jalan_perempuan':[(142,214,314,50,-6,190,309,190,309,424),(172,238,312,-46,-4,177,310,177,310,424)],
 'jalan_lelaki':[(136,206,311,47,-6,187,305,187,305,430),(172,236,300,-46,-6,177,300,156,321,428)]}
HELAIAN={'tanaman':(4,5),'ikan':(4,2),'hutan_alat':(4,2),'masakan':(3,3),'ayam':(6,4),'ternak':(3,2)}; KOTAK={}   # lajur, baris
for f in sorted(glob.glob('kebun/art-asal/*.png')):
    n=os.path.basename(f)[:-4]; im=kunci(Image.open(f), n in HELAIAN)
    if n in HELAIAN:                                  # satu helaian banyak benda: kekal satu fail, kedudukan setiap benda ditulis ke ikon.js
        L,B=HELAIAN[n]; k=.62; im=im.resize((round(im.width),round(im.height))); al=im.getchannel('A').point(lambda v:255*(v>50)); KOTAK[n]=[]
        for i in range(L*B):
            x0,y0=round(i%L*im.width/L),round(i//L*im.height/B); b=al.crop((x0,y0,round(x0+im.width/L),round(y0+im.height/B))).getbbox()
            KOTAK[n].append([round(v*k,1) for v in(x0+b[0]-1,y0+b[1]-1,b[2]-b[0]+2,b[3]-b[1]+2)])
        simpan(im,k,n); continue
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
import json
open('kebun/ikon.js','w').write('// dijana oleh alat/potong.py: kedudukan [x, y, w, h] setiap benda dalam helaian art\nconst KOTAK = '+json.dumps(KOTAK)+';\n')
