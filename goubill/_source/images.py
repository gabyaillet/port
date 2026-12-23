"""2e étape : fond enlevé, niveaux, ombre douce. Entrées : /tmp/w/o (originaux du site du client), /tmp/w/m (masques de masques.py)."""
import cv2,numpy as np,glob,os,sys,json
from multiprocessing import Pool
cv2.setNumThreads(1)
from PIL import Image
def go(i,out='/tmp/w/b/'):
    f=glob.glob(f'/tmp/w/o/{i}*')[0];a=cv2.imread(f);M=cv2.imread(f'/tmp/w/m/{i}.png',0);H,W=a.shape[:2]
    # plus gros morceaux seulement
    c,l,s,_=cv2.connectedComponentsWithStats((M>110).astype(np.uint8))
    if c<2:return i,None
    k=[q for q in range(1,c) if s[q,4]>s[1:,4].max()*.02];keep=cv2.dilate(np.isin(l,k).astype(np.uint8),np.ones((9,9),np.uint8));M=M*keep
    ys,xs=np.where(M>110);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();w,h=x1-x0,y1-y0
    d=int(.16*max(w,h));X0,X1=max(0,x0-d),min(W,x1+d);Y0,Y1=max(0,y0-d//2),min(H,y1+int(.42*h)+d//3)
    a=a[Y0:Y1,X0:X1];M=M[Y0:Y1,X0:X1];sc=min(1,1600/max(a.shape[:2]))
    a=cv2.resize(a,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);M=cv2.resize(M,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA)
    m=np.clip((M.astype(np.float32)/255-.12)/.76,0,1)
    m=np.minimum(m,cv2.erode(m,np.ones((3,3),np.uint8))*.55+m*.45)
    g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY)
    hh,ww=g.shape;oy,ox=np.where(m>.5);bx0,bx1,by0,by1=ox.min(),ox.max(),oy.min(),oy.max()
    # photo coupée au bord (chaînes) : on fond le bord ; sinon ombre douce sous le bijou
    R=np.zeros_like(m);t=[y0<14,y1>H-14,x0<14,x1>W-14];yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32);fa=np.ones_like(m)
    for on,dd in zip(t,[yy/hh,1-yy/hh,xx/ww,1-xx/ww]):
        if on:fa*=np.clip(dd/.2,0,1)**1.3
    m=m*fa
    if not t[0] and i not in('20220224_094812','20230915_151547','20230613_161147'):
        bw=bx1-bx0;e=((xx-(bx0+bx1)/2)/(bw*.47))**2+((yy-by1-.012*bw)/(bw*.055))**2;R=np.exp(-e*1.3)*.42*np.clip((hh-yy)/(.06*hh),0,1)*np.clip(np.minimum(xx,ww-xx)/(.12*ww),0,1)**2
    r=R
    # niveaux du bijou
    J=a.astype(np.float32);L=g[m>.9];lo,hi=np.percentile(L,1),np.percentile(L,98.5)
    J=np.clip((J-lo*.6)/(max(hi*1.03,150)-lo*.6),0,1.06);J=np.clip(J,0,1)**np.clip(.98-.16*(1-np.median(L)/130),.76,.98)*np.array([238,250,250],np.float32)
    A=m+(1-m)*r;col=(J*m[...,None]+np.array([6,8,8],np.float32)*((1-m)*r)[...,None])/np.maximum(A,1e-4)[...,None]
    A8=(A*255+np.random.default_rng(1).random(A.shape)*(A<.9)).clip(0,255).astype(np.uint8)
    im=np.dstack([np.clip(col[:,:,::-1],0,255).astype(np.uint8),A8]);im[A8==0]=0
    P=Image.fromarray(im,'RGBA');P.save(f'{out}{i}.webp',quality=82,method=4)
    t=P.copy();t.thumbnail((720,720),Image.LANCZOS);t.save(f'{out}{i}-s.webp',quality=80,method=4)
    # boîte du bijou dans l'image, en fraction
    yy,xx=np.where(m>.5);hh,ww=m.shape
    return i,[ww,hh]+[round(float(z),4) for z in(xx.min()/ww,yy.min()/hh,xx.max()/ww,yy.max()/hh)]
if __name__=='__main__':
    ids=sys.argv[1:] or [os.path.basename(f)[:15] for f in sorted(glob.glob('/tmp/w/m/*.png'))]
    with Pool(4) as p:R=dict(p.map(go,ids))
    json.dump(R,open('/tmp/w/b/t.json','w'));T=[]
    for k,i in enumerate(ids):
        if not R[i]:print(i,'vide');continue
        im=np.asarray(Image.open(f'/tmp/w/b/{i}-s.webp').convert('RGBA')).astype(np.float32);c=[(60,58,11),(38,12,74),(70,36,16),(40,50,14)][k%4]
        s=300/max(im.shape[:2]);im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);t=np.full((300,300,3),c,np.float32);y=(300-im.shape[0])//2;x=(300-im.shape[1])//2;al=im[...,3:]/255
        z=t[y:y+im.shape[0],x:x+im.shape[1]];z[:]=im[...,2::-1]*al+z*(1-al);t=t.astype(np.uint8).copy();cv2.putText(t,i,(4,12),0,.4,(255,255,255));T.append(t)
    while len(T)%6:T.append(T[0]*0)
    cv2.imwrite('/tmp/w/b.jpg',np.vstack([np.hstack(T[r:r+6]) for r in range(0,len(T),6)]))
