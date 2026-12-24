import{LETTRES,REPERES,panneaux}from'./monde.js?v=1';
import{trace}from'./chemin.js?v=2';
import{creeRendu,mul,vue,persp}from'./rendu.js?v=2';

const $=s=>document.querySelector(s),racine=document.documentElement;
const borne=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mele=(a,b,t)=>a+(b-a)*t,doux=t=>{t=borne(t);return t*t*(3-2*t)};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,estTel=()=>innerWidth<=760||innerWidth/innerHeight<.8,tel=estTel();
const V='?v=3';
const sites=await fetch('portfolios.json'+V,{cache:'no-cache'}).then(r=>r.json()).catch(()=>[]),N=sites.length;

/* ---------- textes ---------- */
$('#mot').innerHTML=[...LETTRES].map((l,i)=>`<a href="#${l}" data-l="${i}" aria-label="Lettre ${l}">${l}</a>`).join('');
$('#stops').innerHTML=sites.map((p,i)=>`<section class="stop" id="${p.slug}" aria-label="${p.nom}"><div><div><h2><span>${p.nom}</span></h2><p>${p.metier}</p></div><div class="actions"><button class="b" data-prompt="${i}">Le prompt</button><button class="b rouge" data-voir="${i}">Visiter</button></div></div></section>`).join('');
$('#liste').innerHTML=sites.map((p,i)=>`<li><a href="#/${p.slug}" data-voir="${i}">${p.nom}</a></li>`).join('');
const stops=[...document.querySelectorAll('.stop')],mots=[...$('#mot').children],debut=$('#debut'),fin=$('#fin'),iris=$('#iris'),visite=$('#visite'),cadre=visite.querySelector('iframe'),feuille=$('#feuille');

const textes={};const texte=i=>textes[i]||(textes[i]=fetch(sites[i].prompt+V).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(()=>{delete textes[i];return''}));
async function copie(b){const t=await texte(ouvertI);let ok=!!t;if(ok)try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}
 const m=ok?'Prompt copié':'Copie impossible';$('#annonce').textContent=m;b.style.minWidth=b.offsetWidth+'px';b.textContent=m;clearTimeout(b.t);b.t=setTimeout(()=>{b.textContent='Copier le prompt';b.style.minWidth=''},2200)}

/* ---------- iris : la bille rouge s'ouvre sur le site ---------- */
let mode='hall',ouvertI=-1,retour=null,pt=[.5,.5],origine=()=>[innerWidth/2,innerHeight/2];
const attend=ms=>new Promise(r=>setTimeout(r,ms));
const rayon=([x,y])=>Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+4;
function cercle(el,a,b,[x,y],d,ease){el.style.visibility='visible';const f=r=>({clipPath:`circle(${r}px at ${x}px ${y}px)`});el.style.clipPath=f(b).clipPath;return el.animate([f(a),f(b)],{duration:calme?1:d,easing:ease||'cubic-bezier(.7,0,.2,1)'}).finished.catch(()=>{})}
async function voir(i,pousse=true){if(mode!='hall')return;mode='visite';ouvertI=i;retour=document.activeElement;racine.classList.add('pris');const o=origine(i),R=rayon(o);visite._o=o;
 visite.hidden=false;cadre.title=`Le site : ${sites[i].nom}`;let pret;const charge=new Promise(r=>pret=r);cadre.onload=()=>pret();cadre.src=sites[i].url;visite.querySelector('a').href=sites[i].url;if(pousse)history.pushState({v:1},'',`#/${sites[i].slug}`);
 await cercle(iris,0,R,o,850);await Promise.race([charge.then(()=>attend(350)),attend(9000)]);if(mode!='visite')return;
 visite.classList.add('ouvert');await cercle(cadre,0,R,o,950);if(mode!='visite')return;cadre.style.clipPath='none';iris.style.visibility='hidden';mode='dedans';visite.querySelector('[data-ferme]').focus({preventScroll:true})}
async function quitte(){if(mode!='dedans'&&mode!='visite')return;mode='sortie';const o=origine(ouvertI),R=rayon(o);if(!feuille.hidden)fermeFeuille(true);
 iris.style.visibility='visible';iris.style.clipPath='none';visite.classList.remove('ouvert');await cercle(cadre,R,0,o,700);visite.hidden=true;cadre.src='about:blank';await cercle(iris,R,0,o,700);iris.style.visibility='hidden';mode='hall';racine.classList.remove('pris');ouvertI=-1;retour&&retour.focus&&retour.focus({preventScroll:true})}
let dessous='hall',de=[0,0];
async function prompt(i,b){if(mode!='hall'&&mode!='dedans')return;const t=await texte(i);if(!t){location.href=sites[i].prompt;return}dessous=mode;mode='feuille';ouvertI=i;feuille._r=b;const r=b.getBoundingClientRect();de=[r.left+r.width/2,r.top+r.height/2];
 racine.classList.add('pris');$('#t-feuille').textContent=sites[i].nom;feuille.querySelector('pre').textContent=t;feuille.hidden=false;feuille.querySelector('.texte').scrollTop=0;await cercle(feuille,0,rayon(de),de,800);if(mode=='feuille'){feuille.style.clipPath='none';feuille.querySelector('[data-copie]').focus({preventScroll:true})}}
async function fermeFeuille(vite){if(feuille.hidden)return;if(!vite)await cercle(feuille,rayon(de),0,de,600);feuille.hidden=true;if(vite)return;mode=dessous;if(mode=='hall'){racine.classList.remove('pris');ouvertI=-1}feuille._r&&feuille._r.focus({preventScroll:true})}
const sort=()=>{if(history.state&&history.state.v)history.back();else{history.replaceState(null,'',location.pathname);quitte()}};
const vers=()=>location.hash.startsWith('#/')?sites.findIndex(p=>p.slug==location.hash.slice(2)):-1;
addEventListener('popstate',()=>{const i=vers();if(i<0&&(mode=='dedans'||mode=='visite'||dessous=='dedans'))quitte();else if(i>=0&&mode=='hall')voir(i,false)});
let aller=()=>{};
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-voir]')){e.preventDefault();voir(+b.dataset.voir)}else if(b=q('[data-prompt]'))prompt(b.dataset.prompt===''?ouvertI:+b.dataset.prompt,b);
 else if(b=q('[data-copie]'))copie(b);else if(b=q('[data-ferme]'))b.closest('#feuille')?fermeFeuille():sort();
 else if(b=q('[data-l]')){e.preventDefault();aller('l',+b.dataset.l)}else if(q('#tous')){e.preventDefault();aller('fin')}});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(mode=='feuille')fermeFeuille();else if(mode=='dedans')sort()}
 if(e.key=='Tab'&&mode=='feuille'){const l=[...feuille.querySelectorAll('button,.texte')],k=l.indexOf(document.activeElement);e.preventDefault();l[(k+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});

function simple(){fin.querySelector('h2').style.fontSize='16.5vw';racine.classList.add('simple','parti');debut.classList.add('la');stops.forEach((s,i)=>s.insertAdjacentHTML('afterbegin',`<img src="vues/${sites[i].slug}.webp" alt="Aperçu de ${sites[i].nom}" width="1280" height="800" loading="lazy">`));aller=(k,i)=>(k=='fin'?fin:stops[Math.min(N-1,i*2)]).scrollIntoView({behavior:'smooth'});window.__pret=true}

const cv=$('#gl');let G=null;
try{G=await creeRendu(cv,tel?'-t':'',f=>{$('#charge').style.transform=`scale(${.08+f*.92})`})}catch(e){console.error(e)}
if(!G||!N)simple();else lance();

async function lance(){
let W=0,H=0,U=1,q=1,C=null,TOTAL=1;
/* ---------- images et films des panneaux ---------- */
const suf=tel?'-t':'';
const P=sites.map((s,i)=>{const o={t:G.texture(),i,s};const im=new Image;im.decoding='async';im.onload=()=>{G.pose(o.t,im,true);o.ok=1;sale=3};o.charge=()=>{if(!im.src)im.src=`vues/${s.slug}${suf}.webp${V}`};return o});
P.slice(0,3).forEach(p=>p.charge());
function film(p){if(p.v||calme||!p.s.film)return;const v=p.v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';p.j=G.texture();v.src=`vues/${p.s.slug}${suf}.mp4${V}`;if(v.requestVideoFrameCallback){const f=()=>{p.neuf=1;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}}
function joue(p,oui,dt){const v=p.v;if(!v)return;if(oui){if(v.paused&&!p.essai){p.essai=1;v.play().catch(()=>{}).finally(()=>setTimeout(()=>p.essai=0,700))}
  if(v.readyState>=2&&(v.requestVideoFrameCallback?p.neuf:v.currentTime!=p.ct)){p.neuf=0;p.ct=v.currentTime;G.pose(p.j,v);p.vu=1}}else if(!v.paused)v.pause();p.mel=borne((p.mel||0)+(oui&&p.vu?dt*2.5:-dt*2.5))}

let sale=3,u=0,cur=-1,lettre=-1,T=0,etaitNuit=null,R=[1,0,0,0,1,0,0,0,1],pb=null,sx=0,sy=0,tx=0,ty=0,survol=0,mx=-1,my=-1,camM=null,E=null;
const montre=[];let tic=0,hauts=[];
function taille(){W=innerWidth;H=cv.clientHeight||innerHeight;const d=Math.min(devicePixelRatio||1,tel?1.75:1.6)*q,w=Math.round(W*d),h=Math.round(H*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 C=trace(N,tel,W/H);TOTAL=C.fin+1.15;const pi=$('#piste');pi.style.height=(TOTAL+1)*100+'svh';U=pi.offsetHeight/(TOTAL+1)||innerHeight;{const h=fin.querySelector('h2');h.style.fontSize='100px';const cs=getComputedStyle(fin);h.style.fontSize=Math.min(100*(fin.clientWidth-parseFloat(cs.paddingLeft)*2)/h.firstChild.offsetWidth,H*(H<540?.4:.62))+'px'}
 /* chaque nom tient sur une ligne, quelle que soit la largeur */
 stops.forEach(s=>{const h=s.querySelector('h2');h.style.fontSize='';const l=h.firstChild.offsetWidth,m=h.parentNode.parentNode.clientWidth-(tel?0:s.querySelector('.actions').offsetWidth+28);if(l>m)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*m/l*.995+'px'});
 hauts=[$('#mot'),$('#tous')].map(n=>[n,n.getBoundingClientRect()]);sale=3}
aller=(k,i)=>{const c=k=='fin'?TOTAL:k=='l'?(i?C.arrets.find(a=>a.i==i).u:0):C.arrets[i].u;const loin=Math.abs(c-u)>9;scrollTo({top:c*U,behavior:calme||loin?'auto':'smooth'});if(loin&&!calme){/* trop loin pour défiler : on passe par le rouge */
  const o=[innerWidth/2,innerHeight/2],Ra=rayon(o);cercle(iris,0,Ra,o,1).then(()=>{u=c;pb=null;cercle(iris,Ra,0,o,900).then(()=>iris.style.visibility='hidden')})}};
if(!calme){addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;tx=e.clientX/W*2-1;ty=1-e.clientY/H*2;mx=tx;my=ty},{passive:true});document.addEventListener('pointerleave',()=>{mx=my=-9})}

const projette=(m,p)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w,(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w,w]};
origine=i=>{const a=i>=0&&C.arrets[i];if(!E||cur!=i&&!fin.classList.contains('la')||fin.classList.contains('la'))return[mx>-2&&mx!=-1?(mx+1)/2*W:W/2,my>-2&&my!=-1?(1-my)/2*H:H/2];const p=projette(E.VP,E.bille);return[borne((p[0]+1)/2)*W,borne((1-p[1])/2)*H]};
/* où la souris touche-t-elle le panneau ? */
function touche(a,x,y){const c=E.cam,f=Math.tan(c.f*Math.PI/360),v=E.V,dx=x*f*W/H,dy=(y-E.dy)*f;const d=[0,1,2].map(k=>v[k*4]*dx+v[k*4+1]*dy-v[k*4+2]);const n=[Math.sin(a.p.a),0,Math.cos(a.p.a)],e=E.oeil,m=a.m;const dn=d[0]*n[0]+d[2]*n[2];if(dn>-1e-4)return null;const t=((m[0]-e[0])*n[0]+(m[2]-e[2])*n[2])/dn,s=REPERES[a.i].s,h=[0,1,2].map(k=>(e[k]+d[k]*t-m[k])/s);const uu=(h[0]*n[2]-h[2]*n[0])/a.p.W+.5,vv=.5-h[1]/a.p.H;return uu>0&&uu<1&&vv>0&&vv<1?[uu,vv]:null}
const K=[.5,.5,0];
cv.addEventListener('click',e=>{if(mode!='hall'||cur<0)return;if(touche(C.arrets[cur],e.clientX/W*2-1,1-e.clientY/H*2))voir(cur)});

function pas(dt){T+=dt;const y=borne(scrollY/U,0,TOTAL);u+=(y-u)*(1-Math.exp(-dt*(calme?60:7)));if(Math.abs(y-u)<.0002)u=y;
 const uc=Math.min(u,C.fin),b=C.bille(uc),cam=C.camera(uc);
 /* la bille roule : on tourne autour de l'axe perpendiculaire à son élan */
 if(pb){const d=b.p.map((v,k)=>v-pb[k]),l=Math.hypot(d[0],d[2],d[1]*.6);if(l>1e-5){let ax=d[2],az=-d[0];const n=Math.hypot(ax,az)||1;if(n<l*.15){ax=0;az=-1}else{ax/=n;az/=n}const an=Math.min(3,l/(.36*b.s)),c=Math.cos(an),s=Math.sin(an),t=1-c;
  const r=[t*ax*ax+c,s*az,t*ax*az,-s*az,c,s*ax,t*ax*az,-s*ax,t*az*az+c],o=R.slice();for(let j=0;j<3;j++)for(let i=0;i<3;i++)R[j*3+i]=r[i]*o[j*3]+r[3+i]*o[j*3+1]+r[6+i]*o[j*3+2];
  for(let j=0;j<3;j++){let v=R.slice(j*3,j*3+3);for(let k=0;k<j;k++){const w=R.slice(k*3,k*3+3),q=v[0]*w[0]+v[1]*w[1]+v[2]*w[2];v=v.map((x,m)=>x-q*w[m])}const n2=Math.hypot(...v)||1;for(let i=0;i<3;i++)R[j*3+i]=v[i]/n2}}}pb=b.p;
 const plat=1-doux((u-.12)/.55),ar=C.arrets;
 /* la nuit tombe quand la bille plonge dans le O */
 const nO=C.lettres[2],nuit=doux((u-nO-.42)/.42);
 const fond=[.902,.902,.89].map((v,k)=>mele(v,[.043,.043,.043][k],nuit));
 /* la souris fait pencher la vue */
 const sk=1-Math.exp(-dt*4);sx+=(tx-sx)*sk;sy+=(ty-sy)*sk;const oeil=cam.p.slice(),dir=cam.c.map((v,k)=>v-cam.p[k]),amp=(1-plat)*cam.s*.55;const lh=Math.hypot(dir[0],dir[2])||1;oeil[0]+=-dir[2]/lh*sx*amp;oeil[2]+=dir[0]/lh*sx*amp;oeil[1]+=sy*amp*.45;
 const Vm=vue(oeil,cam.c),dy=cam.d,VP=mul(persp(cam.f,W/H,.06*cam.s*(1+plat*30),900*(1+plat)+cam.s*80,dy),Vm);
 /* arrêts */
 let c=-1;ar.forEach((a,k)=>{const o=Math.min(borne((u-a.a+.16)/.2),borne((a.b+.14-u)/.2));if(o>.5)c=k;const s=stops[k],v=o>.001&&u<C.fin+.2;if(montre[k]!==v){montre[k]=v;s.classList.toggle('la',v)}if(v){const t=doux(o);s.querySelector('h2 span').style.transform=t<1?`translateY(${(u<a.u?1:-1)*(1-t)*115}%)`:'none';s.querySelector('p').style.opacity=t;const ac=s.querySelector('.actions');ac.style.opacity=t;ac.style.visibility=t>.3?'':'hidden'}
  const d=Math.abs(u-a.u);if(d<5)P[k].charge();if(d<1.6)film(P[k]);joue(P[k],mode!='dedans'&&d<.75,dt)});
 cur=c;const og=1-borne((u-.05)/.22);debut.classList.toggle('la',og>0);debut.style.opacity=og;
 const E0={VP,V:Vm,oeil,cam,dy,plat,nuit,fond,s:cam.s,brume:mele(46,40,nuit),bille:b.p,bs:b.s,bi:b.i,rot:R,rougi:doux((u-C.fin+.22)/.2)};E=E0;
 /* couleur sous la souris */
 let hi=null;if(mode=='hall'&&c>=0&&mx>-2&&!calme)hi=touche(ar[c],mx,my);if(hi){if(survol<.02){K[0]=hi[0];K[1]=hi[1]}K[0]+=(hi[0]-K[0])*(1-Math.exp(-dt*9));K[1]+=(hi[1]-K[1])*(1-Math.exp(-dt*9))}survol+=((hi?1:0)-survol)*(1-Math.exp(-dt*6));if(survol<.004)survol=0;cv.style.cursor=hi?'pointer':'';
 E0.pan=REPERES.map((r,i)=>ar.filter(a=>a.i==i).map(a=>({x:a.p.x,y:a.p.B+a.p.H/2,z:a.p.z,a:a.p.a,W:a.p.W,H:a.p.H,t:P[a.num].t,j:P[a.num].vu?P[a.num].j:null,mel:P[a.num].vu?P[a.num].mel:0,k:a.num==c?[K[0],K[1],survol*1.9]:null})));
 E0.voir=REPERES.map((_,i)=>u<1.1||i>=b.i-1&&i<=b.i+3);
 let l=0;C.lettres.forEach((v,i)=>{if(u>=v+.3)l=i});if(l!=lettre){lettre=l;mots.forEach((m,i)=>m.setAttribute('aria-current',i==l))}
 racine.classList.toggle('parti',u>.6);const nu=nuit>.5;if(nu!=etaitNuit){etaitNuit=nu;hauts.forEach(([n])=>n.classList.toggle('clair',nu));racine.classList.toggle('nuit',nu);$('meta[name=theme-color]').content=nu?'#0b0b0b':'#e6e6e3'}
 /* fin : la bille grossit jusqu'à tout remplir */
 const f=borne((u-C.fin)/.85);if(f>0||fin.f){fin.f=f>0;if(mode=='hall'){if(f>0){const p=projette(VP,b.p),o=[(p[0]+1)/2*W,(1-p[1])/2*H],r0=.36*b.s/p[2]/Math.tan(cam.f*Math.PI/360)*H/2;iris.style.visibility='visible';iris.style.zIndex=2;iris.style.clipPath=`circle(${mele(r0*.98,rayon(o),f*f*f)}px at ${o[0]}px ${o[1]}px)`}else{iris.style.visibility='hidden';iris.style.zIndex='';iris.style.clipPath='circle(0)'}}}
 const la=f>.86;fin.classList.toggle('la',la);racine.classList.toggle('finale',f>.5);fin.style.opacity=doux((f-.86)/.14);
 if(mode!='dedans'&&f<1){G.dessine(E0);
  if(++tic%4==0){const k=cv.height/H;for(const[n,r]of hauts)G.clarte(n.id,r.left*k,cv.height-(r.top+r.height/2)*k,r.width*k,v=>{const c=n.classList.contains('clair');if(c?v>.56:v<.44)n.classList.toggle('clair',!c)})}}}

let avant=0,lent=0,nb=0;
function boucle(n){if(window.__stop&&self===top)return;requestAnimationFrame(boucle);if(document.hidden){avant=n;return}const ms=n-avant;avant=n;if(calme&&!sale&&Math.abs(scrollY/U-u)<.0003)return;if(calme&&Math.abs(scrollY/U-u)>.0003)sale=12;if(sale)sale--;
 pas(Math.min(.05,ms/1000||.016));if(ms<200&&mode=='hall'){nb++;if(ms>21)lent++;if(nb>=60){if(lent>28&&q>.5){q*=.84;taille()}nb=lent=0}}}
let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(estTel()!=tel){location.reload();return}const r=u/TOTAL;taille();if(Math.abs(scrollY/U/TOTAL-r)>.02&&mode=='hall')scrollTo(0,r*TOTAL*U)},140)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
await document.fonts.ready;taille();u=borne(scrollY/U,0,TOTAL);window.__pas=pas;window.__e={voir,prompt,aller,get C(){return C},get mode(){return mode},get u(){return u},set u(v){u=v;pb=null},va(v){scrollTo(0,v*U);u=v;pb=null},souris(x,y){tx=mx=x/W*2-1;ty=my=1-y/H*2},P};
const d=vers();if(d>=0){u=C.arrets[d].u;scrollTo(0,u*U);setTimeout(()=>voir(d,false),400)}
/* la bille du chargement va se poser sur le A, puis le mot apparaît */
const part=()=>requestAnimationFrame(n=>{avant=n;window.__pret=true;racine.classList.add('pret');boucle(n)});
pas(.016);if(u>.1||calme||window.__stop)part();else{const p=projette(E.VP,E.bille),c=$('#charge'),r=.36*E.bs/p[2]/Math.tan(E.cam.f*Math.PI/360)*H;await attend(260);c.style.transform=`translate(${p[0]*W/2}px,${-p[1]*H/2}px) scale(${r/64})`;await attend(520);racine.classList.add('pose');await attend(420);part()}}
