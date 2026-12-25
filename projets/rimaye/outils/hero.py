import cv2,numpy as np
im=cv2.imread('src/1739808914858-13260e6abb8e.jpg')
h,w=im.shape[:2]
l=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
# courbe : les clairs montent vers le blanc neige, les sombres restent
x=np.arange(256)/255
f=lambda x:np.where(x<.30,x,.30+(x-.30)*1.0)
s=np.clip((x-.28)/.42,0,1);s=s*s*(3-2*s)
g=x+(1-x)*.62*s
lut=np.uint8(np.clip(g*255,0,255))
hi=cv2.LUT(im,lut)
# desature un peu la neige
gr=cv2.cvtColor(cv2.cvtColor(hi,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR)
# masque silhouette (pour ne pas toucher peau et manteau) : grabcut en petit
q=cv2.resize(im,(w//5,h//5),interpolation=cv2.INTER_AREA)
m=np.full(q.shape[:2],cv2.GC_BGD,np.uint8)
def R(x0,y0,x1,y1,v):m[int(y0*q.shape[0]):int(y1*q.shape[0]),int(x0*q.shape[1]):int(x1*q.shape[1])]=v
R(.29,.07,.72,.99,cv2.GC_PR_BGD);R(.33,.24,.66,.78,cv2.GC_PR_FGD);R(.42,.11,.52,.2,cv2.GC_FGD);R(.42,.40,.60,.72,cv2.GC_FGD);R(.36,.3,.42,.5,cv2.GC_FGD);R(.43,.87,.47,.93,cv2.GC_FGD);R(.56,.82,.61,.845,cv2.GC_FGD)
cv2.grabCut(q,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
fg=np.uint8((m==1)|(m==3))*255
n,lab,st,_=cv2.connectedComponentsWithStats(fg);fg=np.uint8(lab==1+np.argmax(st[1:,4]))*255
fg=cv2.GaussianBlur(cv2.resize(fg,(w,h),interpolation=cv2.INTER_CUBIC),(0,0),5)
cv2.imwrite('fg.png',fg)
a=fg[...,None].astype(np.float32)/255
out=(im*a+(hi*.45+gr*.55)*(1-a))
# alpha de brouillard
yy,xx=np.mgrid[0:h:4,0:w:4].astype(np.float32);u=xx/w;v=yy/h
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
rng=np.random.default_rng(3);no=cv2.resize(rng.random((9,7)).astype(np.float32),(u.shape[1],u.shape[0]),interpolation=cv2.INTER_CUBIC)-.5
k=no*.10
A=ss(.0,.36,u+k*ss(0,.1,u))*ss(.0,.36,1-u+k*ss(0,.1,1-u))*ss(0,.30,v)*ss(0,.13,1-v)
A=cv2.GaussianBlur(A,(0,0),12);A*=ss(0,.03,u)*ss(0,.03,1-u)*ss(0,.02,1-v)*ss(0,.03,v)
A=cv2.resize(A,(w,h),interpolation=cv2.INTER_LINEAR)[...,None]
A=np.maximum(A,a)
W=np.array([251,251,250],np.float32)
fin=np.uint8(np.clip(out*A+W*(1-A),0,255))
cv2.imwrite('heroA.png',fin)
# simulation ouverture 1440x900
for (vw,vh,n,cx,H,by) in ((1440,900,'o1',.69,.86,1.0),(390,844,'o2',.56,.62,.90)):
  S=np.empty((vh,vw,3),np.uint8);S[:]=W
  ph=int(vh*H);pw=int(ph*w/h);r=cv2.resize(fin,(pw,ph),interpolation=cv2.INTER_AREA)
  x0=int(vw*cx-pw*.49);y0=int(vh*by)-ph
  X0=max(x0,0);X1=min(x0+pw,vw);S[y0:y0+ph,X0:X1]=r[:,X0-x0:X1-x0]
  cv2.imwrite(n+'.jpg',S)
