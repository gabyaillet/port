"""1re étape : masque de chaque bijou, modèle BiRefNet (rembg birefnet-general-lite), environ 10 s par photo, un seul processus."""
import cv2,numpy as np,onnxruntime as ort,glob,os,time
so=ort.SessionOptions();so.intra_op_num_threads=4;so.enable_cpu_mem_arena=False
S=ort.InferenceSession('/tmp/w/mod/bl.onnx',so);n=S.get_inputs()[0].name
def inf(b):
    h,w=b.shape[:2];x=cv2.resize(b[:,:,::-1],(1024,1024),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    x=(x-[.485,.456,.406])/[.229,.224,.225]
    p=S.run(None,{n:x.transpose(2,0,1)[None].astype(np.float32)})[-1][0,0];p=1/(1+np.exp(-p))
    return cv2.resize(p,(w,h),interpolation=cv2.INTER_LINEAR)
for f in sorted(glob.glob('/tmp/w/o/20*.jpg')):
    i=os.path.basename(f)[:15];o=f'/tmp/w/m/{i}.png'
    if os.path.exists(o):continue
    t=time.time();a=cv2.imread(f);h,w=a.shape[:2]
    b=np.clip(a.astype(np.float32)*1.6,0,255).astype(np.uint8)
    # 1er passage grossier par seuil pour cadrer, puis réseau sur le recadrage
    g=cv2.medianBlur(cv2.cvtColor(cv2.resize(a,(w//4,h//4),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY),7)
    k=g>max(80,np.percentile(g,90)*.9);c,l,s,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((31,31),np.uint8)))
    x0=y0=0;x1,y1=w,h
    if c>1:
        big=s[1:,4].max();K=[q for q in range(1,c) if s[q,4]>big*.08]
        X0=min(s[q,0] for q in K)*4;Y0=min(s[q,1] for q in K)*4;X1=max(s[q,0]+s[q,2] for q in K)*4;Y1=max(s[q,1]+s[q,3] for q in K)*4
        d=int(.22*max(X1-X0,Y1-Y0));x0,y0,x1,y1=max(0,X0-d),max(0,Y0-d),min(w,X1+d),min(h,Y1+d)
    M=np.zeros((h,w),np.uint8);M[y0:y1,x0:x1]=inf(b[y0:y1,x0:x1])*255;cv2.imwrite(o,M);print(i,a.shape,(x0,y0,x1,y1),round(time.time()-t,1),flush=True)
