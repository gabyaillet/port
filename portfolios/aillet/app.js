import MOTS from './mots.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
const borne=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
const lin=(t,a,b)=>borne((t-a)/(b-a));
const E={io:x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,out:x=>1-(1-x)**4,expo:x=>x>=1?1:1-2**(-10*x),in:x=>x*x*x,ioe:x=>x<=0?0:x>=1?1:x<.5?2**(20*x-10)/2:(2-2**(-20*x+10))/2};
const seg=(t,a,b,e=E.io)=>e(lin(t,a,b));
const img=s=>{const i=new Image;i.decoding='async';i.src=s;return i};
const pret=i=>i.complete&&i.naturalWidth>0;

/* ---------- Le sigle : une lame (la photo) et une lecture (la vidéo) ---------- */
const LAME=[[0,100],[50,0],[82,0],[32,100]],LECT=[[62,100],[62,40],[114,70]];
const poly=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
function couvre(c,m,x,y,w,h,fx=.5,fy=.5,z=1){
  const mw=m.videoWidth||m.naturalWidth,mh=m.videoHeight||m.naturalHeight;if(!mw)return;
  const k=Math.max(w/mw,h/mh)*z,W=mw*k,H=mh*k;c.drawImage(m,x+(w-W)*fx,y+(h-H)*fy,W,H);
}
/* v : {x,y,s} place le sigle. o : photo, vidéo, remplissages blancs. */
function sigle(c,v,o){
  c.save();c.translate(v.x,v.y);c.scale(v.s,v.s);
  if(o.lame!==0){c.save();poly(c,LAME);c.clip();
    if(o.photo&&(o.blancL||0)<1){c.fillStyle='#111';c.fillRect(0,0,82,100);
      couvre(c,o.photo,0,0,82,100,o.fx,o.fy,o.zoom||1);
      if(o.suivante&&o.ouvre>0){c.save();const y=112-124*o.ouvre;poly(c,[[0,112],[0,y+10],[82,y-10],[82,112]]);c.clip();couvre(c,o.suivante,0,0,82,100,o.sx,o.sy,1);c.restore()}}
    if(o.blancL>0){c.fillStyle=o.ton||'#fff';const y=112-124*o.blancL;poly(c,[[-2,112],[-2,y+10],[84,y-10],[84,112]]);c.fill()}
    c.restore()}
  const q=o.lect??1;
  if(q>0){c.save();c.translate(62,70);c.scale(q,q);c.translate(-62,-70);poly(c,LECT);c.clip();
    c.fillStyle=o.ton||'#fff';if((o.blancP||0)<1){const m=o.video&&o.video.readyState>1?o.video:o.affiche;if(m)couvre(c,m,62,40,52,60,.5,.5,1.02);else c.fill()}
    if(o.blancP>0)c.fillRect(61,39,54*o.blancP,62);c.restore()}
  c.restore();
}
function guides(c,v,W,H,g,noeuds,ep=1){
  if(g<=0&&noeuds<=0)return;c.save();c.lineWidth=ep;c.strokeStyle='rgba(255,255,255,.27)';
  const X=x=>v.x+x*v.s,Y=y=>v.y+y*v.s;c.beginPath();
  [0,32,62,82,114].forEach((x,i)=>{const m=Y(50),k=borne(g*1.5-i*.1);c.moveTo(X(x),mix(m,-2,k));c.lineTo(X(x),mix(m,H+2,k))});
  [0,40,100].forEach((y,i)=>{const m=X(57),k=borne(g*1.5-i*.12);c.moveTo(mix(m,-2,k),Y(y));c.lineTo(mix(m,W+2,k),Y(y))});
  [[25,50],[57,50]].forEach(([x,y],i)=>{const k=borne(g*1.5-.2-i*.1)*Math.max(W,H)*1.2;c.moveTo(X(x)-k*.447,Y(y)+k*.894);c.lineTo(X(x)+k*.447,Y(y)-k*.894)});
  if(g>0)c.stroke();
  if(noeuds>0){c.globalAlpha=noeuds;c.strokeStyle='#fff';c.fillStyle='#000';const r=Math.max(2.5,ep*2.5);
    [...LAME,...LECT].forEach(p=>{c.beginPath();c.rect(X(p[0])-r,Y(p[1])-r,r*2,r*2);c.fill();c.stroke()})}
  c.restore();
}
const TR={nom:MOTS.nom.l.map(l=>[l[0],new Path2D(l[1])])};for(const k of['voir','sport','autrement'])TR[k]=new Path2D(MOTS[k].d);
const mot=(c,p,x,y,fs,a)=>{if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.scale(fs/1000,fs/1000);c.fill(p);c.restore()};

/* ---------- Le film d’ouverture ---------- */
const film=$('#film'),fc=film.getContext('2d'),cadre=$('#cadre'),cint=$('.cadre-int'),bande=$('#bande');
const I={visage:img('img/ouverture.webp'),athlete:img('img/athlete.webp'),affiche:img('film/bande.jpg')};
const FIN=9.7;let W=0,H=0,D=1,T=calme?FIN:0,joue=false,brouillon=document.createElement('canvas'),bc=brouillon.getContext('2d');
const haut=()=>W/H<.8;

function placeAthlete(q=0){
  const p=haut();const a=p?W/520:H*1.44/875,z=1+q*.1;
  const tx=p?W*.82:Math.min(W*.56,765*a);return{x:tx-765*a*z-q*W*.06,y:(p?H*.135:H*.075)-70*a*z,w:1000*a*z,h:875*a*z,a:a*z};
}
function rectCadre(){const p=haut();const w=p?W*.66:Math.min(W*.37,H*.68),h=w/1.72;return p?{x:W-w-20,y:H*.53,w,h}:{x:Math.min(W*.585,W-w-20),y:H*.46-h/2,w,h}}

function dessineFilm(t,q){
  const c=fc,ep=D;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,film.width,film.height);c.setTransform(D,0,0,D,0,0);
  const p=haut();
  if(t<3.95){
    /* prises de vue : A plan serré, B sigle construit, C sigle et nom */
    const s0=H*(p?1.75:2.15)/100,sA=mix(s0*1.16,s0,lin(t,0,1.05)),sB=(p?W*.62/114:H*.44/100);
    const A={s:sA,x:(p?W*.30:W*.40)-50*sA,y:H*mix(.2,.09,seg(t,0,1.05,E.out))},B={s:sB,x:W/2-57*sB,y:H/2-50*sB};
    const fs=(p?W*.84:W*.56)/3.45,sC=fs*.00864,larg=114*sC+fs*.17+2.296*fs,C={s:sC,x:(W-larg)/2,y:H/2-50*sC};
    const k1=seg(t,1,1.5,E.ioe),k2=seg(t,2.12,2.66,E.ioe);
    /* le zoom se fait en échelle logarithmique, comme une vraie caméra */
    const zoom=(a,b,k)=>{const s=a.s*(b.s/a.s)**k,u=a.s===b.s?k:(a.s-s)/(a.s-b.s);return{s,x:mix(a.x,b.x,u),y:mix(a.y,b.y,u)}};
    let v=zoom(A,B,k1);v=zoom(v,C,k2);
    const fuite=seg(t,3.45,3.95,E.in)*W*1.15;v.x-=fuite;
    const o={photo:I.visage,fx:0,fy:.6,zoom:1.34-.14*lin(t,0,1.6),video:bande,affiche:I.affiche,blancL:seg(t,1.62,1.92),blancP:seg(t,1.86,2.14),lect:seg(t,1.2,1.52,E.out)};
    if(t<1.06){
      brouillon.width=film.width;brouillon.height=film.height;bc.setTransform(D,0,0,D,0,0);sigle(bc,v,{...o,lect:0});
      const pt=(x,y)=>[v.x+x*v.s,v.y+y*v.s],pied=pt(0,100),k=seg(t,0,.42,E.out),cr=mix(.925,1,k),tete=pt(50*cr,100-100*cr);
      const r0=Math.hypot(tete[0]-pied[0],tete[1]-pied[1]),r=r0*mix(1.0,1.75,seg(t,.3,1,E.io)),flou=mix(.3,.06,lin(t,0,.8));
      const g=bc.createRadialGradient(pied[0],pied[1],r*(1-flou),pied[0],pied[1],r);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');
      bc.globalCompositeOperation='destination-in';bc.fillStyle=g;bc.fillRect(0,0,W,H);bc.globalCompositeOperation='source-over';
      c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(brouillon,0,0);c.restore();
      /* le trait qui trace la lame */
      c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(...pied);c.lineTo(...tete);
      const k2=seg(t,.42,.62),k3=seg(t,.6,1);if(k2>0)c.lineTo(...pt(50+32*k2,0));if(k3>0)c.lineTo(...pt(82-50*k3,100*k3));c.stroke();
      const b=k3>0?pt(82-50*k3,100*k3):k2>0?pt(50+32*k2,0):tete;c.fillStyle='#000';c.beginPath();c.rect(b[0]-3.5,b[1]-3.5,7,7);c.fill();c.stroke();
    }else{
      const g=seg(t,1.28,1.6,E.out)*(1-seg(t,2.12,2.4));
      const vit=fuite?Math.min(W*.16,fuite*.22):0,n=vit>4?6:1;
      for(let i=0;i<n;i++){c.save();c.globalAlpha=n>1?.34:1;c.translate(vit*i/n,0);
        if(n===1)guides(c,v,W,H,g,seg(t,1.2,1.35)*(1-seg(t,2.45,2.75)));
        sigle(c,v,o);if(n===1)guides(c,v,W,H,0,seg(t,1.2,1.35)*(1-seg(t,2.45,2.75)));
        const x0=v.x+114*v.s+fs*.17,by=v.y+100*v.s;
        if(t>2.2){c.fillStyle='#fff';c.save();c.beginPath();c.rect(v.x+114*v.s+fs*.06,0,W*3,H);c.clip();
          TR.nom.forEach(([dx,pth],j)=>{const k=seg(t,2.24+(5-j)*.012,2.78+(5-j)*.012,E.expo);c.save();c.translate(x0+dx*fs/1000-(1-k)*fs*2.5,by);c.scale(fs/1000,fs/1000);c.globalAlpha*=borne(k*1.6);c.fill(pth);c.restore()});c.restore()}
        c.restore()}
    }
  }
  if(t>3.55&&t<6.12){
    /* « Voir le sport autrement » : tout s’éteint sauf le sport, puis on entre dedans */
    const e=seg(t,3.55,4.15,E.expo),dx=(1-e)*W*1.2,gris=mix(mix(.62,.2,seg(t,5.18,5.42)),0,seg(t,5.42,5.62));
    const fs=p?W*.86/4.473:W*.7/5.0,lh=fs*1.06;c.fillStyle='#fff';
    const x0=p?W*.07:(W-5.0*fs)/2,y0=H/2+(p?-lh+fs*.3:-fs*.22);
    const sx=p?x0:x0+2.72*fs,sy=p?y0+lh:y0;
    const vit=dx>3?Math.min(W*.14,dx*.3):0,n=vit>4?6:1;
    for(let i=0;i<n;i++){c.save();c.translate(dx+vit*i/n,0);const al=n>1?.3:1;
      mot(c,TR.voir,x0,y0,fs,gris*al);mot(c,TR.autrement,x0,p?y0+2*lh:y0+lh,fs,gris*al);
      if(n>1)mot(c,TR.sport,sx,sy,fs,al);c.restore()}
    if(n===1){const m=seg(t,5.4,5.68,E.io),z=seg(t,5.66,6.06,E.in);
      /* cible : le fût du p, pour finir plein blanc */
      const px=.59,py=-.2,f1=fs*mix(1,1.16,m),cx=mix(sx+px*fs,W/2-(1.145-px)*f1,m),cy=mix(sy+py*fs,H/2+(.27+py)*f1,m);
      const vers=(k,al)=>{const f=f1*(W/f1*22)**k,x=mix(cx,W/2,Math.min(1,k*2)),y=mix(cy,H/2,Math.min(1,k*2));mot(c,TR.sport,x-px*f,y-py*f,f,al)};
      if(z>0&&z<1){vers(Math.max(0,z-.05),.35);vers(Math.max(0,z-.025),.5)}vers(z,1)}
  }
  if(t>6&&t<8.6){
    /* plein blanc, puis le nuancier */
    c.globalAlpha=lin(t,6,6.07);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1;
    const N=[['Noir','#000000','0, 0, 0','#fff'],['Cendrée','#545454','84, 84, 84','#fff'],['Craie','#F7F7EB','247, 247, 235','#000'],['Blanc','#FFFFFF','255, 255, 255','#000']];
    const large=seg(t,7.7,8.4,E.ioe),l0=mix(W/4,W,large),f=p?Math.max(12.5,W*.034):Math.max(15,W*.0125);
    N.forEach((n,i)=>{const k=seg(t,6.3+i*.1,6.95+i*.1,E.expo),x=i?l0+(i-1)*W/4:0,w=i?W/4:l0;
      c.save();c.beginPath();c.rect(x-.5,0,w+1,H);c.clip();c.translate(0,-(1-k)*H);c.fillStyle=n[1];c.fillRect(x-.5,0,w+1,H);
      c.globalAlpha=(1-large)*(i<3?1:seg(t,6.6,7,E.out));c.fillStyle=n[3];c.textBaseline='alphabetic';const m=p?W*.024:W*.014;
      c.font=`500 ${f*1.12}px Manrope,sans-serif`;c.fillText(n[0],x+m,m+f*1.3);
      c.font=`400 ${f*.86}px Manrope,sans-serif`;if(p)c.fillText(n[1],x+m,H-m-f*.4);else{c.fillText('RGB '+n[2],x+m,H-m-f*1.5);c.fillText(n[1],x+m,H-m-f*.25)}
      c.restore()});
    if(t>7.7){c.save();c.beginPath();c.rect(0,0,l0,H);c.clip();portrait(c,t,q);c.restore()}
  }else if(t>=8.6)portrait(c,t,q);
}
function portrait(c,t,q){
  const k=seg(t,7.95,9.1,E.out),r=placeAthlete(q),p=haut();
  /* la lame blanche en grand, derrière lui */
  const m=seg(t,8.15,9,E.io);
  if(m>0){const s=H*1.25/100,v={s,x:p?-W*.62-q*W*.1:W*.47-q*W*.16,y:-H*.1};c.save();c.beginPath();const y=v.y+100*s*(1-m);c.rect(0,y,W,H);c.clip();sigle(c,v,{blancL:1,blancP:1,photo:null,ton:'#545454'});c.restore()}
  if(pret(I.athlete)&&k>0){c.save();c.globalAlpha=k;c.drawImage(I.athlete,r.x-(1-k)*W*.07,r.y,r.w,r.h);c.restore()}
  const g=c.createLinearGradient(0,H*(p?.5:.52),0,H*(p?.8:1));g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,p?'#000':'rgba(0,0,0,.92)');c.fillStyle=g;c.globalAlpha=k;c.fillRect(0,H*.5,W,H);c.globalAlpha=1;
}
let cadreVu=null;
function poseCadre(t,q){
  const a=seg(t,8.75,9.5,E.out),vu=a>0;if(vu!==cadreVu){cadre.style.visibility=vu?'visible':'hidden';cadreVu=vu}if(!vu)return;
  const r=rectCadre(),k=seg(q,.04,.56,E.io);
  /* il sort de l’œil, puis s’ouvre jusqu’à remplir l’écran */
  const o=placeAthlete(0),ox=o.x+740*o.a,oy=o.y+330*o.a;
  const x=mix(mix(ox,r.x,a),0,k),y=mix(mix(oy,r.y,a),0,k),w=Math.max(1,mix(r.w*a,W,k)),h=Math.max(1,mix(r.h*a,H,k));
  const sx=w/W,sy=h/H,s=Math.max(sx,sy);
  cadre.style.transform=`translate(${x}px,${y}px) scale(${sx},${sy})`;
  cint.style.transform=`translate(${(W-W*s/sx)/2}px,${(H-H*s/sy)/2}px) scale(${s/sx},${s/sy})`;
  /* la couleur ne vit que dans le petit cadre : en grand, elle s’éteint */
  const g=Math.round(seg(q,.22,.55,x=>x)*50)/50;if(bande._g!==g){bande._g=g;bande.style.filter=g?`grayscale(${g}) brightness(${1-g*.18}) contrast(${1+g*.12})`:''}
}
const plein=$$('.plein span'),hero=$('.hero');
function sceneOuverture(q){
  poseCadre(T,q);
  plein.forEach((e,i)=>{const k=seg(q,.56+i*.13,.72+i*.13,E.out);e.style.opacity=k;e.style.transform=`translateY(${(1-k)*40}px)`});
  const h=1-lin(q,.03,.2);hero.style.opacity=T>=FIN&&q>0?h:'';hero.style.visibility=h<=0?'hidden':'';
}
function finir(){T=FIN;joue=false;document.body.classList.remove('film-en-cours');cle=''}
function jouer(){T=0;joue=true;dernier=0;document.body.classList.add('film-en-cours');bande.currentTime=0;lire(bande)}
const lire=v=>{const p=v.play();p&&p.catch(()=>{})};
$$('[data-revoir]').forEach(b=>b.onclick=()=>{scrollTo({top:0,behavior:'instant'});doux=0;calme?finir():jouer()});
$('[data-passer]').onclick=finir;
for(const e of['wheel','touchmove'])addEventListener(e,()=>{if(joue)finir()},{passive:true});
addEventListener('keydown',e=>{if(joue&&['Escape','ArrowDown','PageDown','Space','End'].includes(e.code))finir()});

/* ---------- La phrase ---------- */
const phrase=$('.phrase');phrase.innerHTML=phrase.textContent.split(' ').map(m=>`<span>${m}</span>`).join(' ');const motsP=$$('span',phrase);
function sceneDit(p){if(calme)return;const n=motsP.length,k=lin(p,.04,.86)*(n+4);motsP.forEach((e,i)=>{const o=(.2+.8*borne((k-i)/4)).toFixed(2);if(e._o!==o)e.style.opacity=e._o=o})}

/* ---------- Les terrains ---------- */
const lame=$('#lame'),lc=lame.getContext('2d'),arts=$$('.terrains article');
const vid=s=>{const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.preload='none';v.src=s;return v};
const TER=[{photo:'plongee',v:'athletisme',fx:.5,fy:.45},{photo:'nage',v:'triathlon',fx:.38,fy:.5},{photo:'frappe',v:'foot',fx:.5,fy:.3}];let TERpret=false;
function chargeTerrains(){if(TERpret)return;TERpret=true;TER.forEach(t=>{t.i=img(`img/${t.photo}.webp`);t.vi=vid(`film/${t.v}.mp4`);t.vi.preload='auto'})}
let LW=0,LH=0,LD=1;
function sceneTerrains(p){
  const c=lc,h=haut(),n=3,arr=.17,dep=.88;/* entrée, puis trois temps, puis plongée */
  c.setTransform(LD,0,0,LD,0,0);c.fillStyle='#000';c.fillRect(0,0,LW,LH);if(!TERpret)return;
  const u=lin(p,arr,dep)*n,i=Math.min(n-1,u|0),f=u-i;
  const sB=h?LW*.84/114:Math.min(LH*.66/100,LW*.5/114),B={s:sB,x:h?LW*.08:LW-114*sB-Math.max(28,LW*.075),y:h?LH*.15:LH/2-50*sB};
  const s0=(h?LH*2.1:LW*2.4)/100,A={s:s0,x:LW*.5-41*s0,y:LH*.5-50*s0};
  const ent=1-seg(p,0,arr*.95,E.io),sor=seg(p,dep,1,E.io),k=Math.max(ent,sor);
  const s=sB*(s0/sB)**k,w=(s-sB)/(s0-sB),v={s,x:mix(B.x,A.x,w),y:mix(B.y,A.y,w)};
  const tr=i<n-1?seg(f,.74,.88,E.io):0,ou=i<n-1?0:0,debut=i>0?1-seg(f,0,.14,E.io):0;
  const t=TER[i];TER.forEach((x,j)=>{if(j===i&&!calme){if(x.vi.paused)lire(x.vi)}else if(!x.vi.paused)x.vi.pause()});
  const g=(1-k)**3;
  if(g>.02)guides(c,v,LW,LH,g,g);
  /* le blanc monte, puis la photo suivante le chasse par le bas */
  sigle(c,v,{photo:pret(t.i)?t.i:null,fx:t.fx,fy:t.fy,zoom:1.12-.1*f,video:t.vi,blancL:tr,blancP:tr,lect:seg(1-k,.45,.95,E.out)});
  if(debut>0){c.save();c.translate(v.x,v.y);c.scale(v.s,v.s);c.fillStyle='#fff';const y=-12+124*(1-debut);
    c.save();poly(c,LAME);c.clip();poly(c,[[-2,-12],[84,-12],[84,112-y-20],[-2,112-y]]);c.fill();c.restore();
    c.save();poly(c,LECT);c.clip();c.fillRect(61+54*(1-debut),39,54,62);c.restore();c.restore()}
  if(g>.02)guides(c,v,LW,LH,0,g);
  if(sor>.6){c.globalAlpha=lin(sor,.72,1);c.fillStyle='#000';c.fillRect(0,0,LW,LH);c.globalAlpha=1}
  arts.forEach((a,j)=>{let o=0,y=0;if(j===i){const e=j?seg(f,.03,.2,E.out):seg(p,arr*.75,arr*1.15,E.out),x=j<n-1?seg(f,.78,.92,E.in):seg(p,dep-.02,dep+.03,E.in);o=e*(1-x);y=(1-e)*36-x*36}
    a.style.opacity=o;a.style.transform=`translateY(${y}px)`;a.style.visibility=o>.01?'visible':'hidden'});
}

/* ---------- Le montage : 12 plans de longueurs inégales ---------- */
const DUR=[1.6,1.1,1.9,.8,1.5,1.3,1,.7,1.8,1.1,1.4,1.7],TOT=DUR.reduce((a,b)=>a+b),PL=[];
const ecran=$('#ecran'),ec=ecran.getContext('2d'),piste=$('.piste'),regle=$('.regle'),temps=$('#temps');let pas=0,mCharge=false,dernPlan='';
function chargeMontage(){if(mCharge)return;mCharge=true;
  /* une image sur trois d’abord : on peut lire tout de suite, le reste affine */
  const ordre=[];for(const r of[0,5,2,7,1,3,4,6,8,9])for(let i=0;i<12;i++)ordre.push([i,r]);
  for(let i=0;i<12;i++)PL[i]=[];let enCours=0;const suite=()=>{while(enCours<6&&ordre.length){const[i,j]=ordre.shift(),m=new Image;enCours++;m.onload=m.onerror=()=>{enCours--;if(m.naturalWidth){PL[i][j]=m;dernPlan=''}suite()};m.src=`montage/${String(i).padStart(2,'0')}${j}.webp`}};suite();
  $$('i',piste).forEach((e,i)=>e.style.backgroundImage=`url(montage/${String(i).padStart(2,'0')}0.webp)`)}
piste.innerHTML=DUR.map(()=>'<i></i>').join('');const clips=$$('i',piste);
function tailleMontage(){pas=W<760?150:Math.max(190,W*.16);clips.forEach((e,i)=>e.style.width=DUR[i]*pas-3+'px');regle.style.width=TOT*pas+W+'px'}
function sceneMontage(p){
  const t=lin(p,.02,.98)*(TOT-.001);let i=0,a=0;while(t>=a+DUR[i]){a+=DUR[i];i++}
  const j=Math.min(9,(t-a)/DUR[i]*10|0),x=W/2-t*pas;
  piste.style.transform=`translate3d(${x}px,0,0)`;regle.style.transform=`translate3d(${W/2%100-100-(t*pas)%100}px,0,0)`;
  const im=Math.floor(t%1*25);temps.textContent=`00:${String(t|0).padStart(2,'0')}:${String(im).padStart(2,'0')}`;
  const cl=i+'-'+j;if(cl!==dernPlan&&PL[i]){let m=PL[i][j];for(let d=1;!m&&d<10;d++)m=PL[i][j-d]||PL[i][j+d];if(m){ec.drawImage(m,0,0,1120,630);dernPlan=cl}}
  clips.forEach((e,k)=>{if(e._i!==(k===i)){e._i=k===i;e.classList.toggle('ici',k===i)}});
}

/* ---------- Avant, après ---------- */
const cmp=$('#compare'),glis=$('input',cmp);let main=false;
const regleLame=v=>cmp.style.setProperty('--v',v+'%');
glis.oninput=()=>{main=true;regleLame(+glis.value)};
function sceneCompare(p){if(main)return;const v=mix(-20,82,seg(p,.05,.85,E.io));if(cmp._v!==v){cmp._v=v;regleLame(v.toFixed(2));glis.value=borne(v,0,100)}}

/* ---------- Le nuancier ---------- */
const bandes=$$('.nuancier li');
function sceneNuancier(p){const petit=W<=760;bandes.forEach((b,i)=>{const k=calme?1:seg(p,i*.15,i*.15+.42,E.out);b.style.transform=petit?`translate3d(${(k-1)*101}%,0,0)`:`translate3d(0,${(k-1)*101}%,0)`})}

/* ---------- Les photos ---------- */
const PHO=[['regard','a',2,3,'Sur la piste, avant l’appel'],['velo','t',3,2,'Filé à vélo'],['frappe','f',2,3,'Reprise de volée'],['blocs','a',2,3,'Sortie des blocs'],['nage','t',3,2,'Nage en eau libre'],['corner','f',3,4,'Corner'],['plongee','a',5,7,'Départ vu d’en haut'],['virage','t',3,2,'Dans le virage'],['jongle','f',3,2,'Au sol, ballon en l’air'],['nuit','a',2,3,'En position, la nuit'],['depart','t',3,2,'Avant le départ'],['semelle','f',2,3,'Ballon sous la semelle'],['file','a',2,3,'Relance'],['banc','t',2,3,'Le peloton de nage'],['duel','f',2,3,'Duel'],['aero','t',4,3,'Position aérodynamique'],['appuis','a',4,3,'Prise d’appuis'],['boucles','a',4,3,'Retour au calme']];
const mur=$('.mur'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
let vues=PHO,ou=0;
function pose(f){vues=PHO.filter(p=>!f||p[1]===f);mur.innerHTML=vues.map((p,i)=>`<button type="button" data-i="${i}" aria-label="Agrandir : ${p[4]}"><img src="img/${p[0]}-p.webp" alt="${p[4]}" width="${p[2]*300}" height="${p[3]*300}" loading="lazy"></button>`).join('');$$('button',mur).forEach(b=>io.observe(b))}
pose('');
$$('.filtres button').forEach(b=>b.onclick=()=>{$$('.filtres button').forEach(x=>x.setAttribute('aria-pressed',x===b));pose(b.dataset.f);mesure()});
const vis=$('#visionneuse');const montre=i=>{ou=(i+vues.length)%vues.length;const p=vues[ou];$('img',vis).src=`img/${p[0]}.webp`;$('img',vis).alt=p[4];$('p',vis).textContent=p[4]};
mur.onclick=e=>{const b=e.target.closest('button');if(b){montre(+b.dataset.i);vis.showModal()}};
vis.onclick=e=>{const d=e.target.dataset?.d;if(d)montre(ou+ +d);else vis.close()};
vis.onkeydown=e=>{if(e.key==='ArrowRight')montre(ou+1);if(e.key==='ArrowLeft')montre(ou-1)};

/* ---------- La signature ---------- */
{const f=120.5,x0=114+20;$('#grand').innerHTML=`<defs><clipPath id="cl"><path d="M0 100 50 0h32L32 100z"/></clipPath></defs><image href="img/plongee-p.webp" x="0" y="-8" width="82" height="116" preserveAspectRatio="xMidYMid slice" clip-path="url(#cl)"/><path class="jouer" d="M62 100V40l52 30z"/>`+MOTS.nom.l.map(l=>`<path transform="translate(${x0+l[0]*f/1000} 100) scale(${f/1000})" d="${l[1]}"/>`).join('');$('#grand').setAttribute('viewBox',`0 0 ${Math.ceil(x0+2.27*f)} 101.5`);const b=$('.signature button'),t=x0+2.27*f;b.style.left=62/t*100+'%';b.style.width=52/t*100+'%'}

/* ---------- Une seule boucle ---------- */
const SC={ouverture:sceneOuverture,dit:sceneDit,terrains:sceneTerrains,montage:sceneMontage,compare:sceneCompare,nuancier:sceneNuancier};
let scenes=[],doux=scrollY,dernier=0,cle='';
function mesure(){
  const pl=$('.ouverture .plateau');const nw=pl.clientWidth,nh=pl.clientHeight;
  if(nw!==W||nh!==H){W=nw;H=nh;D=Math.min(devicePixelRatio||1,W<760?2:1.6);if(W*D>2600)D=2600/W;film.width=W*D;film.height=H*D;LW=W;LH=H;LD=Math.min(D,1.6);lame.width=LW*LD;lame.height=LH*LD;tailleMontage();cle=''}
  scenes=$$('[data-scene]').map(e=>({f:SC[e.dataset.scene],n:e.dataset.scene,y:e.getBoundingClientRect().top+scrollY,h:e.offsetHeight,p:-1}));
}
new ResizeObserver(mesure).observe(document.body);
function image(now){
  const dt=Math.min(.05,dernier?(now-dernier)/1000:0);dernier=now;
  if(joue){T+=dt;if(T>=FIN)finir()}
  const y=scrollY;doux=calme||W<760||Math.abs(y-doux)>H*4?y:Math.abs(y-doux)<.3?y:doux+(y-doux)*(1-Math.exp(-dt*11));
  dessine();teintes();
}
function dessine(){
  for(const s of scenes){
    const p=borne((doux-s.y)/(s.h-H)),pres=scrollY>s.y-H*1.2&&scrollY<s.y+s.h+H*.2;
    if(scrollY>s.y-H*3){if(s.n==='terrains')chargeTerrains();if(s.n==='montage')chargeMontage()}
    if(s.n==='ouverture'){if(pres!==s.v&&!joue){s.v=pres;pres?lire(bande):bande.pause()}}
    if(s.n==='terrains'&&!pres&&s.v&&TERpret)TER.forEach(t=>t.vi.pause());if(s.n==='terrains')s.v=pres;
    if(!pres&&p===s.p)continue;
    if(s.n==='ouverture'){const c=T+'|'+p.toFixed(4);if(c!==cle&&p<.62){cle=c;dessineFilm(T,lin(p,0,.6)*.9)}}
    if(p!==s.p||s.n==='ouverture'||s.n==='terrains'||s.n==='montage')s.f(p);s.p=p;
  }
}
const corps=document.body.classList,passer=$('.passer');let tons='';
function teintes(){
  /* le haut de page prend la couleur lisible sur ce qui passe dessous */
  const v=n=>{const s=scenes.find(s=>s.n===n);return s&&doux+30>s.y&&doux+30<s.y+s.h?borne((doux-s.y)/(s.h-H)):-1},n=v('nuancier'),clair=$('.clair'),y=clair.getBoundingClientRect().top,c=y<30&&y+clair.offsetHeight>30;
  const nav=c||(W>760&&n>.42),logo=c,k=nav+'|'+logo;if(k!==tons){tons=k;corps.toggle('nav-noir',nav);corps.toggle('logo-noir',logo)}
  if(joue)passer.classList.toggle('sur-blanc',T>6&&T<8.1)
}
function boucle(n){image(n);requestAnimationFrame(boucle)}
document.addEventListener('visibilitychange',()=>{dernier=0});
/* Pour filmer la page à temps fixe (export vidéo et contrôles). */
window.__film=async t=>{joue=false;T=t;cle='';document.body.classList.toggle('film-en-cours',t<FIN);if(bande.duration){const v=t%bande.duration;if(Math.abs(bande.currentTime-v)>.01){bande.pause();await new Promise(r=>{bande.onseeked=r;bande.currentTime=v;setTimeout(r,400)})}}};
window.__saut=y=>{scrollTo({top:y,behavior:'instant'});doux=y;if(joue)finir()};

const attente=Promise.all([document.fonts.load('500 16px Manrope'),I.visage.decode(),I.athlete.decode(),I.affiche.decode()].map(p=>p.catch(()=>{})));
mesure();
Promise.race([attente,new Promise(r=>setTimeout(r,6000))]).then(()=>{mesure();requestAnimationFrame(boucle);
  const reste=/fixe/.test(location.hash);if(calme||scrollY>10||location.hash)finir();else jouer()});
