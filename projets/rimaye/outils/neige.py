s=open('hero.py').read().split('# alpha de brouillard')[0]
exec(s)
o=np.clip(out,0,250).astype(np.float32)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
OV=340
def couture(g,d):  # joint g|d sur OV px, chemin de moindre difference
    e=((g[:,-OV:]-d[:,:OV])**2).sum(2);e=cv2.GaussianBlur(e,(0,0),3);c=e.copy()
    e+=0
    for y in range(1,h):
        p=np.pad(c[y-1],1,constant_values=1e18);c[y]+=np.minimum(np.minimum(p[:-2],p[1:-1]),p[2:])
    ix=np.zeros(h,int);ix[-1]=c[-1].argmin()
    for y in range(h-2,-1,-1):
        a0=max(ix[y+1]-1,0);ix[y]=a0+c[y][a0:ix[y+1]+2].argmin()
    m=np.arange(OV)[None]<ix[:,None];m=cv2.GaussianBlur(m.astype(np.float32),(0,0),5)[...,None]
    j=g[:,-OV:]*m+d[:,:OV]*(1-m)
    return np.concatenate([g[:,:-OV],j,d[:,OV:]],1)
G=o[:,:int(.315*w)];D=o[:,int(.725*w):]
F=D[:,::-1];ext=couture(F,o);nl=D.shape[1]-OV;ext=couture(G,ext);nl+=G.shape[1]-OV
ext=couture(ext,G[:,::-1]);ext=couture(ext,D)
B=150
ext=cv2.copyMakeBorder(ext,0,B,0,0,cv2.BORDER_REFLECT_101)
H2,W2=ext.shape[:2];print(ext.shape,nl)
a2=np.zeros((H2,W2,1),np.float32);a2[:h,nl:nl+w,0]=fg/255.
rng=np.random.default_rng(5)
yy,xx=np.mgrid[0:H2:4,0:W2:4].astype(np.float32)
big=lambda a,b:cv2.resize(rng.random((a,b)).astype(np.float32),(xx.shape[1],xx.shape[0]),interpolation=cv2.INTER_CUBIC)-.5
n1,n2=big(7,12),big(16,30)
X=xx+(n1*420+n2*200)*(.25+.75*ss(.34,.8,yy/h));v=yy/h
# la brume se referme plus tot en haut (cretes) qu'au sol
q=ss(.34,.80,v)
mix=lambda p,r:p+(r-p)*q
Al=ss(mix(nl+70,nl-900),mix(nl+w*.44,nl+100),X)*ss(20,300,xx)*ss(mix(nl-20,0),mix(nl+w*.40,200),xx)
Ar=(1-ss(mix(nl+w*.66,nl+w+0),mix(nl+w-190,W2-200),X))*(1-ss(W2-300,W2-20,xx))*(1-ss(mix(nl+w-200,W2-200),mix(nl+w,W2),xx))
A=Al*Ar*ss(.02,.24,v)*(1-ss(.90,1.035,v+n1*.05))
A=cv2.GaussianBlur(A,(0,0),12)*(1-ss(1.0,1.043,v))
A=np.maximum(cv2.resize(A,(W2,H2),interpolation=cv2.INTER_LINEAR)[...,None],a2)
W=np.array([250,250,250],np.float32)
fin=np.uint8(np.round(np.clip(ext*A+W*(1-A),0,255)))
cv2.imwrite('heroB.png',fin);np.save('hero_ox.npy',np.array([nl,w,h,W2,H2]))
for (vw,vh,n,cx,H,by) in ((1440,900,"o1",.70,.80,1.0),(390,844,"o2",.60,.62,.90)):
  k=vh*H/h;r=cv2.resize(fin,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
  X0=int(vw*cx-(nl+.49*w)*k);Y0=int(vh*by-h*k)
  t=cv2.warpAffine(r,np.float32([[1,0,X0],[0,1,Y0]]),(vw,vh),borderMode=cv2.BORDER_CONSTANT,borderValue=W.tolist())
  cv2.imwrite(n+'.jpg',t,[1,95])
