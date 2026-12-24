/* Le parcours : où est la bille, et d'où on la regarde, pour chaque position de défilement. */
import{REPERES,C0,PENCHE,RAYON as R,G,panneaux,repartit,GLYPHES}from'./monde.js?v=1';
const mele=(a,b,t)=>a+(b-a)*t,mv=(a,b,t)=>a.map((v,k)=>mele(v,b[k],t));
const Z=-1.3,H=6.65+R;
/* les cascades, une par lettre, en unités du dessin (0 à 7,7) : [genre, x, y, durée] */
const TOURS={
 A:[['pose',1.75,H,0],['roule',3.29,H,.42],['chute',3.74,R,.42]],
 S:[['pose',1.95,H,0],['roule',2.98,H-.05,.2],['roule',6.86+.772*R,1.79+.6355*R,.62],['chute',7.95,R,.26]],
 O:[['pose',2.55,H-.12,0],['roule',3.34,H,.3],['chute',3.74,R,.5]],
 L:[['pose',1.3,H,0],['roule',3.28,H,.34],['chute',5.55,1.98+R,.4],['roule',6.84,1.98+R,.24],['chute',7.75,R,.2]],
 T:[['pose',1.2,H,0],['roule',8.61,H,.7],['chute',9.75,R,.4]],
 E:[['pose',5.9,H,0],['roule',4.13,H,.26],['chute',3.72,3.97+R,.26],['roule',5.24,3.97+R,.24],['chute',5.95,1.98+R,.2],['roule',6.84,1.98+R,.16],['chute',7.75,R,.18]]};
const VOL=1.25,PRES=.55,LONG=.75,FUITE=.9;
export function trace(n,tel,aspect){
 const parts=repartit(n),B=[],K=[],arrets=[],lettres=[];let u=.95,num=0;
 const monde=(i,p)=>{const r=REPERES[i];return p.map((v,k)=>r.o[k]+v*r.s)};
 const bille=(u,i,p,s)=>B.push({u,p:monde(i,p),s:s||REPERES[i].s,i});
 const fov=tel?54:32,tv=Math.tan(fov*Math.PI/360);
 /* première vue : le mot est à plat */
 const fo=2*Math.atan(Math.tan(25*Math.PI/180)/aspect)*180/Math.PI*(tel?1.0:1);
 const dir=[0,-Math.sin(PENCHE),-Math.cos(PENCHE)];
 const cle=(u,i,p,c,o={})=>K.push({u,p:monde(i,p),c:monde(i,c),s:REPERES[i].s,f:o.f||fov,d:o.d||0,v:o.v});
 K.push({u:0,p:C0,c:C0.map((v,k)=>v+dir[k]*61),s:4,f:fo,d:0},{u:.12,p:C0,c:C0.map((v,k)=>v+dir[k]*61),s:4,f:fo,d:0});
 REPERES.forEach((r,i)=>{const c=r.c,w=r.w/2,P=panneaux(parts[i],tel),T=TOURS[c];
  const L=T.map(t=>[t[1]-w,t[2],Z]);let t0=u;
  lettres.push(i?u-.12:.0);
  /* l'envol depuis l'esplanade précédente */
  if(i){const a=B[B.length-1],b=monde(i,L[0]),s0=a.s,h=1.9*r.s;for(let k=1;k<=26;k++){const t=k/26;const p=mv(a.p,b,t);p[1]+=h*4*t*(1-t);B.push({u:u-VOL*(1-t),p,s:mele(s0,r.s,t),i:t<.5?i-1:i})}}
  else{bille(0,0,L[0]);bille(u,0,L[0])}
  const vL=tel?1.55:1;
  /* bord droit de l'esplanade d'avant, vu d'ici : la caméra descend de ce côté */
  const xs=i?(REPERES[i-1].o[0]-r.o[0]+11*REPERES[i-1].s)/r.s:0;
  if(i){cle(u-VOL*.5,i,[Math.max(xs+3,4),12.5,8.5*vL],[L[0][0]*.4,6.5,-2]);cle(u-.08,i,[Math.max(xs+1.6,L[0][0]+3.4),9,12.4*vL],[tel?0:-.6,3.7,-1.5])}
  else cle(u-.02,i,[L[0][0]-4.6,9.2,12.2*vL],[tel?0:1.1,3.7,-1.5]);
  /* la cascade dans la lettre */
  for(let k=1;k<T.length;k++){const[g,,,d]=T[k],a=L[k-1],b=L[k];for(let j=1;j<=16;j++){const t=j/16;let p;if(g=='roule')p=mv(a,b,k==1?t*t*(2-t):t);else{p=[mele(a[0],b[0],Math.pow(t,.8)),mele(a[1],b[1],t*t),Z]}bille(u+d*t,i,p)}u+=d}
  const bas=L[L.length-1],trou=c=='A'||c=='O';
  if(trou)cle((t0+u)/2+.03,i,[bas[0]+(i?1.5:-1.5)*(tel?.4:1),4.2,8.4*vL],[bas[0],3.4,-1.5]);
  else cle((t0+u)/2,i,[bas[0]+(tel?1:2.6),5.4,10*vL],[mele(L[0][0],bas[0],.55),3.5,-1.5]);
  /* au sol : on file vers les panneaux */
  const front=(p,x,z=.95)=>[p.x+Math.cos(p.a)*x+Math.sin(p.a)*z,R,p.z-Math.sin(p.a)*x+Math.cos(p.a)*z];
  const sol=[[0,bas]];let q=0;
  if(trou)sol.push([.16,[bas[0],R,-3]],[.3,[bas[0]-.6,R,-5.6]]);else sol.push([.14,[bas[0]+.7,R,-2.2]],[.32,[bas[0]-1.6,R,-5.4]]);
  const u1=u;q=PRES+(trou?.4:.45);
  if(trou){cle(u+.06,i,[bas[0],1.7,1.9],[bas[0]-.05,1.75,-7]);cle(u+.4,i,[bas[0]-.03,1.8,-2.9],[bas[0]-2.2,1.9,-11])}else{cle(u+.1,i,[Math.max(w+2,bas[0]+1.8),3.6,5.6*(tel?1.2:1)],[bas[0]-1.2,1.7,-5.5]);cle(u+.42,i,[Math.max(w+1.9,bas[0]+1),3.1,-1.4],[bas[0]*.3-1.5,1.9,-11])}
  P.forEach((p,k)=>{sol.push([q,front(p,-p.W*.44)]);const a=u+q;sol.push([q+LONG*.5,front(p,0)]);q+=LONG;sol.push([q,front(p,p.W*.44)]);
   const lar=tel?.80:aspect<1.45?.66:.60,hau=tel?.54:.585;const D=Math.max(p.W/lar/(2*tv*aspect),p.H/hau/(2*tv));const nx=Math.sin(p.a),nz=Math.cos(p.a),cy=p.B+p.H/2;
   const vue=(e,g)=>[[p.x+nx*D+Math.cos(p.a)*g,cy+.75,p.z+nz*D-Math.sin(p.a)*g],[p.x+Math.cos(p.a)*g*.35,cy,p.z-Math.sin(p.a)*g*.35]];
   const dv=tel?.18:.7,v0=vue(0,-dv),v1=vue(0,dv);const lent=[0,1].map(j=>v1[j].map((x,m)=>(x-v0[j][m])*r.s/(LONG-.08)*.8));cle(a+.04,i,...v0,{d:tel?.20:.16,v:lent});cle(a+LONG-.04,i,...v1,{d:tel?.20:.16,v:lent});
   arrets.push({u:a+LONG*.5,a,b:a+LONG,i,k,num:num++,p,m:monde(i,[p.x,cy,p.z])});if(k<P.length-1)q+=PRES});
  const der=P[P.length-1];
  if(i<5){sol.push([q+.2,[Math.min(10,front(der,der.W*.5)[0]+1.6),R,der.z-1.6]],[q+FUITE,[Math.min(9.6,front(der,der.W*.5)[0]+1.1),R,-21.1]])}
  else sol.push([q+.3,[4.5,R,-10.5]],[q+.7,[0,R,-9]]);
  /* courbe lissée au sol */
  const cr=(a,b,c,d,t)=>a.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t));
  for(let k=0;k<sol.length-1;k++){const a=sol[Math.max(0,k-1)][1],b=sol[k][1],c2=sol[k+1][1],d=sol[Math.min(sol.length-1,k+2)][1];for(let j=1;j<=14;j++){const t=j/14;const p=cr(a,b,c2,d,t);p[1]=R;bille(u1+mele(sol[k][0],sol[k+1][0],t),i,p)}}
  u=u1+sol[sol.length-1][0];
  if(i<5){const e=sol[sol.length-1][1];cle(u-FUITE+.38,i,[12.6,4.8,-9.4],[8.4,1.4,-16.5]);cle(u+.1,i,[14.4,3.6,-15.5],[9.6,-1.5,-24.5]);u+=VOL}
  else cle(u,i,[0,2.7,-3.3],[0,1.3,-9]);
 });
 const fin=u;B.push({...B[B.length-1],u:fin+2});K.push({...K[K.length-1],u:fin+2});
 /* tangentes de la caméra */
 const chps=['p','c'];K.forEach((k,j)=>{const a=K[Math.max(0,j-1)],b=K[Math.min(K.length-1,j+1)],d=b.u-a.u||1;for(const q of chps)k['t'+q]=k.v?k.v[q=='p'?0:1]:k[q].map((_,m)=>j==0||j>=K.length-2||j==1?0:(b[q][m]-a[q][m])/d)});
 const cherche=(T,u)=>{let a=0,b=T.length-1;while(b-a>1){const m=a+b>>1;T[m].u<=u?a=m:b=m}return a};
 return{fin,arrets,lettres,parts,fovMin:fov,
  bille(u){const j=cherche(B,u),a=B[j],b=B[j+1],t=Math.min(1,Math.max(0,(u-a.u)/(b.u-a.u||1)));return{p:mv(a.p,b.p,t),s:mele(a.s,b.s,t),i:t<.5?a.i:b.i}},
  camera(u){const j=cherche(K,u),a=K[j],b=K[j+1],d=b.u-a.u||1,t=Math.min(1,Math.max(0,(u-a.u)/d)),t2=t*t,t3=t2*t,h=[2*t3-3*t2+1,t3-2*t2+t,-2*t3+3*t2,t3-t2],e=t*t*(3-2*t);
   const f=q=>a[q].map((v,m)=>h[0]*v+h[1]*d*a['t'+q][m]+h[2]*b[q][m]+h[3]*d*b['t'+q][m]);return{p:f('p'),c:f('c'),f:mele(a.f,b.f,e),d:mele(a.d,b.d,e),s:Math.exp(mele(Math.log(a.s),Math.log(b.s),e))}}}}
