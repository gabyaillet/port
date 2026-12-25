import cv2,numpy as np,os
from PIL import Image
O='/home/user/port/projets/rimaye/img/'
def sv(a,n,q=80):
    Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB)).save(O+n+'.webp',quality=q,method=6);print(n,a.shape[:2][::-1],os.path.getsize(O+n+'.webp')//1024,'ko')
def rs(a,w):return cv2.resize(a,(w,round(a.shape[0]*w/a.shape[1])),interpolation=cv2.INTER_AREA)
L=lambda i:cv2.imread(next('src/'+f for f in os.listdir('src') if f.startswith(i)))
h=cv2.imread('heroB.png');sv(rs(h,3000),'neige',80);sv(rs(h,1500),'neige-m',76)
A=L('1739808914858');B=L('1739808914849');K=L('1739808914851');K2=L('1739808914852-aee');N=L('1739808914852-865')
C=L('1641805072006');C2=L('1641805072005');C3=L('1641805072010')
def two(a,n,w=1800,q=80):sv(rs(a,w),n,q);sv(rs(a,900),n+'-m',74)
two(A,'croise');two(B,'croise-dos');two(N,'croise-profil');two(C,'ceinture');two(C2,'ceinture-2');two(C3,'ceinture-3');two(K,'col');two(K2,'col-2')
hh,ww=B.shape[:2];b=B[int(.38*hh):int(.86*hh),int(.05*ww):int(.95*ww)];sv(rs(b,2200),'dos',82);sv(rs(b,1200),'dos-m',76)
two(B[1080:1980,900:2100],'croise-matiere',1200);two(C[1500:2400,1250:2150],'ceinture-matiere',900);two(K2[1000:2100,0:900],'col-matiere',900)
def froid(a,sat=.45,lift=1.0):
    g=cv2.cvtColor(cv2.cvtColor(a,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR).astype(np.float32);o=g+(a-g)*sat;o*=np.array([1.01,1.0,.985]);return np.uint8(np.clip(o*lift,0,255))
two(froid(L('1747755648920'),.5),'laine-brute',2000);two(froid(L('1670764732262'),.35,1.08),'laine-filee',2000);two(froid(L('1634225036053'),.1,1.05),'laine-tissee',2000);two(froid(L('1710179380559'),.4),'laine-foulee',2000)
T=L('1649225404558');t=froid(T,.12);t=np.float32(t);m=np.percentile(t,96);t=np.clip(t*(247/m),0,251)
H=t.shape[0];f=np.clip(np.arange(H)/(H*.45),0,1);f=(f*f*(3-2*f))[:,None,None];t=t*f+np.array([250,250,250])*(1-f);two(np.uint8(np.round(t)),'traces',2600,82)
# matiere : fibres, uniforme, raccordable par miroir
w=cv2.cvtColor(L('1683106185141'),cv2.COLOR_BGR2GRAY).astype(np.float32);print('fibre',w.shape)
w=w[:1400,:1400];w=w-cv2.GaussianBlur(w,(0,0),60);w=w/w.std()*34+128;w=cv2.resize(np.uint8(np.clip(w,0,255)),(1024,1024),interpolation=cv2.INTER_AREA)
sv(cv2.merge([w]*3),'fibre',78)
for a in('m1','m2','m3'):
    i=cv2.imread(a+'.png',1)
    if a=='m2':cv2.imwrite(O+'relief-h.png',i,[16,9])
    else:sv(i,'relief-n' if a=='m1' else 'relief-r',90)
