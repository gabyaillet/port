import numpy as np,cv2
D=np.load('dem.npy').astype(np.float32)
D=cv2.medianBlur(D,5)
# etoffe : on garde les cretes, on efface le bruit
g=cv2.bilateralFilter(D,9,60,3);g=cv2.GaussianBlur(g,(0,0),2.6)
N=1024
y0,x0,S=300,260,900
H=cv2.resize(g[y0:y0+S,x0:x0+S],(N,N),interpolation=cv2.INTER_CUBIC);H=cv2.GaussianBlur(H,(0,0),1.6)
mn,mx=H.min(),H.max();H=(H-mn)/(mx-mn)
SIZE=10.;AMP=1.85   # unites monde
Z=H*AMP;px=SIZE/N
gy,gx=np.gradient(Z,px)
nn=np.sqrt(gx*gx+gy*gy+1);nx,nz=-gx/nn,-gy/nn
def horizon(az,L=260,step=1.6):
    dx,dy=float(np.cos(az)),float(np.sin(az));h=np.full((N,N),-9.,np.float32);yy,xx=np.mgrid[0:N,0:N].astype(np.float32);d=1.5
    while d<L:
        s=cv2.remap(Z.astype(np.float32),np.float32(xx+dx*d),np.float32(yy+dy*d),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        h=np.maximum(h,(s-Z)/(d*px));d*=1.0+step/20;d+=.6
    return np.arctan(h)
sun=np.deg2rad(215)   # direction du soleil dans le plan (x,z)
hz=horizon(sun)
ao=np.mean([1-np.sin(np.clip(horizon(a,90),0,None)) for a in np.linspace(0,2*np.pi,12,endpoint=False)],0)
hz1=np.clip(hz/1.2,0,1)
base=cv2.GaussianBlur(Z,(0,0),26);rel=np.clip((Z-base)/.45*.5+.5,0,1)
u8=lambda a:np.uint8(np.clip(a*255+.5,0,255))
cv2.imwrite('m1.png',cv2.merge([u8(hz1),u8(nz*.5+.5),u8(nx*.5+.5)]))      # R nx G nz B horizon
q=np.uint16(H*65535);cv2.imwrite('m2.png',cv2.merge([u8(ao),np.uint8(q&255),np.uint8(q>>8)])) # R haut G bas B ao
cv2.imwrite('m3.png',u8(rel))
print(mn,mx,AMP);import os;print([os.path.getsize(f) for f in('m1.png','m2.png','m3.png')])
i,j=np.unravel_index(H.argmax(),H.shape);print('sommet uv',j/N,i/N)
l=np.array([np.cos(sun),.45,np.sin(sun)]);l/=np.linalg.norm(l)
sh=np.clip(nx*l[0]+l[1]/nn+nz*l[2],0,1)*(hz<.45);cv2.imwrite('sh.jpg',u8(sh*.8*ao+.15*ao))
