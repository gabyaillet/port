import{creeLettres}from'./lettres.js?v=16';

const $=s=>document.querySelector(s),racine=document.documentElement;
const borne=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mele=(a,b,t)=>a+(b-a)*t,doux=t=>t*t*(3-2*t),va=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const estTel=()=>innerWidth<=760||innerWidth/innerHeight<.8;
const tel=estTel();
const ici=u=>u.replace(/^.*\/maquettes\//,'');
const rvb=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255));
const V='?v=1';

const data=await fetch('portfolios.json',{cache:'no-cache'}).then(r=>r.json()).catch(()=>[]);
const sites=data.filter(p=>p.pret!==false).map(p=>({...p,url:ici(p.url),prompt:ici(p.prompt),apercu:ici(p.apercu)}));
const N=sites.length;

/* ---------- le texte de la page ---------- */
$('#noms').innerHTML=sites.map(p=>`<a href="#${p.slug}">${p.nom}</a>`).join('');
$('#sites').innerHTML=sites.map((p,i)=>`<section class="site" id="${p.slug}" data-i="${i}" aria-label="${p.nom}"><div><h2>${p.nom}</h2><p><b>${p.metier}</b><span>${p.style}</span></p><div class="boutons"><button class="bouton" data-lire="${i}">Lire le prompt</button><button class="bouton plein" data-entre="${i}">Entrer dans le site</button></div></div></section>`).join('');
const S=[...document.querySelectorAll('.site')],debut=$('.ouverture'),fin=$('.fin'),liens=[...$('#noms').children];

/* ---------- les prompts ---------- */
const textes=sites.map(()=>null);
const texte=i=>textes[i]||(textes[i]=fetch(sites[i].prompt).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(()=>{textes[i]=null;return''}));
async function copie(i,b){const t=await texte(i);let ok=!!t;
 if(ok)try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}
 const m=ok?'Prompt copié':'Copie impossible';$('#annonce').textContent=m;b.style.minWidth=b.offsetWidth+'px';b.textContent=m;clearTimeout(b.t);b.t=setTimeout(()=>{b.textContent='Copier le prompt';b.style.minWidth=''},2200)}

const cv=$('#gl');
await Promise.race([Promise.all([document.fonts.load('600 40px Martian'),document.fonts.load('40px Viaoda')]),new Promise(r=>setTimeout(r,4000))]);
let G=null;try{G=creeLettres(cv,{tel,calme})}catch(e){console.error(e)}
if(!G||!N)simple();else lance();

function simple(){racine.classList.add('simple','pret');
 S.forEach((s,i)=>s.insertAdjacentHTML('afterbegin',`<img src="${sites[i].apercu}" alt="Aperçu du site de ${sites[i].nom}" loading="lazy" width="1600" height="1000">`));
 document.addEventListener('click',e=>{const l=e.target.closest('[data-lire]'),n=e.target.closest('[data-entre]');if(l)location.href=sites[l.dataset.lire].prompt;if(n)location.href=sites[n.dataset.entre].url})}

function lance(){
/* ---------- les films ---------- */
const fmt=tel?'tel':'ordi',RATIO=tel?390/844:1.6;
const films=sites.map((p,i)=>{const o=G.image(),f={o,neuf:false,v:null,i};
 const im=new Image;im.decoding='async';im.onload=()=>{if(!f.vu){G.poseImage(o,im);sale=3}f.poster=1};im.onerror=()=>{im.onerror=null;im.src=p.apercu};im.src=`films/${p.slug}-${fmt}.jpg${V}`;
 texte(i).then(t=>{if(t)G.posePrompt(o,t);sale=3});return f});
function film(f){if(f.v||calme)return f.v;const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.src=`films/${sites[f.i].slug}-${fmt}.mp4${V}`;
 if(v.requestVideoFrameCallback){const g=()=>{f.neuf=true;v.requestVideoFrameCallback(g)};v.requestVideoFrameCallback(g)}else v.addEventListener('timeupdate',()=>{});
 return f.v=v}
function joue(f,oui){const v=oui?film(f):f.v;if(!v)return;
 if(oui){if(v.paused&&!f.essai){f.essai=1;v.play().catch(()=>{}).finally(()=>setTimeout(()=>f.essai=0,600))}
  if(v.readyState>=2&&(v.requestVideoFrameCallback?f.neuf:v.currentTime!=f.t)){f.neuf=false;f.t=v.currentTime;f.vu=1;G.poseImage(f.o,v)}}
 else if(!v.paused)v.pause()}

/* ---------- le parcours, en hauteurs d'écran ---------- */
const OUV=2,TIENT=.75,VOL=calme?.8:2,FIN=1.7;
const place=i=>OUV+i*(TIENT+VOL),TOTAL=place(N-1)+TIENT+FIN;
let U=innerHeight,W=0,H=0,E=[0,0,1,1],dpr=1,qualite=1,sale=3;
function taille(){W=innerWidth;H=cv.clientHeight||innerHeight;dpr=Math.min(devicePixelRatio||1,tel?1.6:1.5)*qualite;
 const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 const pi=$('#piste');pi.style.height=(TOTAL+1)*100+'svh';U=pi.offsetHeight/(TOTAL+1)||innerHeight;etat.tete=1-2*(tel?62:70)/H;
 /* l'écran se loge entre le haut de page et le nom */
 const bas=Math.max(...S.map(s=>s.firstElementChild.offsetHeight))+(tel?H*.06:H*.095),haut=tel?64:H<560?58:Math.max(76,H*.092);
 let hh=H-bas-haut,ww=hh*RATIO;const mw=W*(tel?.8:.84);if(ww>mw){ww=mw;hh=ww/RATIO}
 const cy=haut+(H-bas-haut)/2;E=[0,1-cy/H*2,ww/H,hh/H];sale=3}

/* ---------- la souris ---------- */
const M=new Float32Array(18),sv=Array.from({length:6},()=>[0,0]);let sx=0,sy=0,tx=0,ty=0,force=0,vise=0,ix=0,iy=0;
if(!calme)addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;tx=(e.clientX/W*2-1)*W/H;ty=1-e.clientY/H*2;if(!vise)sv.forEach(p=>{p[0]=tx;p[1]=ty});vise=1},{passive:true});
document.addEventListener('pointerleave',()=>vise=0);

/* ---------- le mode : hall, lecture, entrée ---------- */
let mode='hall',cible=0,page=0,pageC=0,plein=0,pleinC=0,trou=0,trouC=0,charge=0,chargeC=0,u=0,cur=-1,retour=null,ouvertI=-1;
const pageQ=[0,0,1,1],pageN=[1,1],X=[0,0,1,1];
const lec=$('#lecture'),lp=lec.querySelector('.l-page'),pre=lp.firstElementChild,vrai=$('#vrai'),barre=$('#barre');

let lignes=[];
function compose(t){const s=document.createElement('span');s.textContent='0'.repeat(100);pre.textContent='';pre.append(s);const cw=s.getBoundingClientRect().width/100;pre.textContent='';
 const pc=Math.max(20,Math.min(92,Math.floor((lp.clientWidth-14)/cw)));lignes=[];
 for(const l of t.replace(/\r/g,'').replace(/\t/g,'  ').split('\n')){let r=l;if(!r){lignes.push('');continue}
  while(r.length>pc){let k=r.lastIndexOf(' ',pc);if(k<pc*.4)k=pc;lignes.push(r.slice(0,k));r=r.slice(k).replace(/^ /,'')}lignes.push(r)}
 pre.textContent=lignes.join('\n');return{cw,pc}}
/* les lettres se posent exactement là où le texte est affiché */
function rangePage(m){const lh=parseFloat(getComputedStyle(pre).lineHeight),r=pre.getBoundingClientRect(),pt=parseFloat(getComputedStyle(pre).paddingTop);
 const y0=r.top+pt,l0=Math.max(0,Math.floor(-y0/lh)),nl=Math.min(Math.floor((lp.getBoundingClientRect().bottom-Math.max(0,y0))/lh),Math.floor(G.cols*G.ligs/m.pc));
 G.posePage(lignes.slice(l0,l0+nl),m.pc);pageQ[0]=r.left/W*2-1;pageQ[1]=1-(y0+l0*lh)/H*2;pageQ[2]=m.cw/W*2;pageQ[3]=lh/H*2;pageN[0]=m.pc;pageN[1]=nl}
let mes=null;
async function lire(i){if(mode!='hall')return;const t=await texte(i);if(!t){location.href=sites[i].prompt;return}
 mode='lecture';ouvertI=i;retour=document.activeElement;racine.classList.add('pris');$('#l-nom').textContent=sites[i].nom;lec.hidden=false;lec.classList.remove('lu');lp.scrollTop=0;
 mes=compose(t);rangePage(mes);pageC=1;requestAnimationFrame(()=>lec.classList.add('la'));lec.querySelector('[data-copie]').focus({preventScroll:true})}
function ferme(){if(mode!='lecture')return;rangePage(mes);page=1;pageC=0;lec.classList.remove('la','lu');mode='retour';sale=3}
function finFerme(){mode='hall';lec.hidden=true;ouvertI=-1;racine.classList.remove('pris');const f=retour;setTimeout(()=>mode=='hall'&&f&&f.focus({preventScroll:true}),500)}

function cadre(){const h=vrai.offsetHeight||H-56,r=RATIO;let w=W,k=W/r;if(k<h){k=h;w=h*r}X[0]=0;X[1]=1-h/H;X[2]=w/W;X[3]=k/H}
let pret=false,t0=0;
function entre(i,pousse=true){if(mode!='hall')return;mode='entree';ouvertI=i;retour=document.activeElement;racine.classList.add('pris');pleinC=1;pret=false;t0=performance.now();
 vrai.title=`Le site de ${sites[i].nom}`;vrai.hidden=false;cadre();vrai.onload=()=>{if(vrai.src!='about:blank')setTimeout(()=>pret=true,700)};vrai.src=sites[i].url;
 barre.querySelector('a').href=sites[i].url;if(pousse)history.pushState({s:1},'',`#/${sites[i].slug}`)}
function arrive(){mode='dedans';cv.classList.add('parti');barre.hidden=false;barre.querySelector('[data-revenir]').focus({preventScroll:true})}
function revient(){if(mode!='dedans'&&mode!='entree')return;cv.classList.remove('parti');barre.hidden=true;mode='sortie';trouC=0;chargeC=1;sale=3}
function finSortie(){mode='hall';ouvertI=-1;racine.classList.remove('pris');retour&&retour.focus&&retour.focus({preventScroll:true})}
const sort=()=>{if(history.state&&history.state.s)history.back();else{history.replaceState(null,'',location.pathname);revient()}};
addEventListener('popstate',()=>{if(mode=='dedans'||mode=='entree')revient();else{const i=vers();if(i>=0){aller(i,false);entre(i,false)}}});
const vers=()=>location.hash.startsWith('#/')?sites.findIndex(p=>p.slug==location.hash.slice(2)):-1;

const aller=(i,d=true)=>scrollTo({top:i<0?0:(place(i)+TIENT*.45)*U,behavior:d&&!calme?'smooth':'auto'});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-lire]'))lire(+b.dataset.lire);else if(b=q('[data-entre]'))entre(+b.dataset.entre);
 else if(b=q('[data-copie]'))copie(ouvertI,b);else if(q('[data-ferme]'))ferme();else if(q('[data-revenir]'))sort();
 else if(b=q('.haut a')){e.preventDefault();aller(b.classList.contains('marque')?-1:liens.indexOf(b))}});
addEventListener('keydown',e=>{if(e.key=='Escape'){if(mode=='lecture')ferme();else if(mode=='dedans')sort()}
 if(e.key=='Tab'&&mode=='lecture'){const l=[...lec.querySelectorAll('button'),lp],k=l.indexOf(document.activeElement);e.preventDefault();l[(k+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});

/* ---------- l'image suivante ---------- */
const nuits=sites.map(p=>{const c=rvb(p.couleurs[0]);return c.map(v=>v*.030+.030)}),N0=[.040,.033,.042];
const lueurs=[0,1,2].map(k=>rvb((sites[k%N].couleurs)[k<N?0:1]).map(v=>Math.pow(v,1.4)));
const etat={T:0,E,I:[0,0],passe:0,mer:1,page:0,plein:0,trou:0,charge:0,nait:0,fin:0,X,Q:pageQ,QG:pageN,M,lueurs,nuit:N0};
let T=0,avant=0,lent=0,compte=0,montre=[];
const voir=(s,k,o)=>{const a=o>.004;if(montre[k]!==a){montre[k]=a;s.classList.toggle('la',a)}return a};

function pas(dt){
 T+=dt;const suit=1-Math.exp(-dt*(calme?60:9)),y=borne(scrollY/U,0,TOTAL);
 u+=(y-u)*suit;if(Math.abs(y-u)<.0002)u=y;
 etat.nait=calme?1:Math.min(1,etat.nait+dt/2.2);
 /* où en est-on */
 let i=0,passe=0,mer=0,enFin=0;
 if(u<OUV)mer=1-borne((u-.15)/(OUV-.25));
 else{i=Math.min(N-1,Math.floor((u-OUV)/(TIENT+VOL)));const r=u-place(i)-TIENT;
  if(i<N-1){passe=borne(r/VOL);if(passe>=1){i++;passe=0}}else if(r>0){enFin=1;mer=borne(r/(FIN-.15))}}
 const a=films[i],b=films[Math.min(N-1,i+1)];
 etat.a=a.o;etat.b=b.o;etat.passe=passe;etat.mer=mer;etat.fin=enFin;
 /* page et entrée */
 const glisse=(v,c,d)=>calme?c:v<c?Math.min(c,v+dt/d):Math.max(c,v-dt/d);
 page=glisse(page,pageC,1.7);
 if(mode=='lecture'&&page==1&&!lec.classList.contains('lu')){lec.classList.add('lu');pageN[1]=0}
 if(mode=='retour'&&page==0)finFerme();
 if(mode=='entree'){plein=glisse(plein,1,1.35);if(plein>=1){const at=performance.now()-t0;if(!pret||charge<1){charge=glisse(charge,1,.6)}if((pret||at>12000)&&charge>=1)trouC=1}
  trou=glisse(trou,trouC,1.5);if(trou>=1)arrive()}
 if(mode=='sortie'){trou=glisse(trou,0,1.1);if(trou==0){if(!vrai.hidden){vrai.hidden=true;vrai.src='about:blank'}charge=glisse(charge,0,.6);if(charge<.5)plein=glisse(plein,0,1.25);if(plein==0&&charge==0){trouC=0;finSortie()}}}
 etat.page=va(page)*.35+page*.65;etat.plein=va(plein);etat.trou=trou;etat.charge=charge;
 /* films */
 films.forEach((f,k)=>joue(f,mode!='dedans'&&(k==i&&(mer<1||enFin)||k==i+1&&passe>0&&k<N)&&!(mode=='lecture'&&page>=1)));
 if(u>.05&&N&&!films[0].v)film(films[0]);if(passe==0&&i+1<N&&u>place(i)&&!films[i+1].v)film(films[i+1]);
 /* souris et respiration */
 const k=1-Math.exp(-dt*11);sx+=(tx-sx)*k;sy+=(ty-sy)*k;const surEcran=mode=='hall'&&vise&&Math.abs(sx-E[0])<E[2]&&Math.abs(sy-E[1])<E[3]?1:0;force+=(surEcran-force)*(1-Math.exp(-dt*5));
 let px=sx,py=sy;for(let j=0;j<6;j++){const p=sv[j],q=1-Math.exp(-dt*(15-j*2.1));p[0]+=(px-p[0])*q;p[1]+=(py-p[1])*q;px=p[0];py=p[1];M[j*3]=p[0];M[j*3+1]=p[1];M[j*3+2]=force*(1-j*.13)}
 const L=mode=='hall'?1:0;ix+=((calme?0:sx/(W/H)*.13*vise+Math.sin(T*.35)*.02)*L-ix)*k*.35;iy+=((calme?0:-sy*.07*vise+Math.cos(T*.29)*.012)*L-iy)*k*.35;
 etat.I[0]=ix;etat.I[1]=iy;
 /* l'écran avance un peu quand il se forme */
 const recul=1-mer;etat.E=[E[0],E[1],E[2]*(.94+.06*recul),E[3]*(.94+.06*recul)];etat.T=T;
 const n1=nuits[i],n2=nuits[Math.min(N-1,i+1)],q=doux(passe),m=doux(mer);etat.nuit=n1.map((v,j)=>mele(mele(v,n2[j],q),N0[j],m));

 /* le texte */
 const hall=mode=='hall'?1:0,od=(1-borne((u-.10)/.42))*hall;
 if(voir(debut,'d',od)){debut.style.opacity=doux(od);debut.style.transform=`translateY(${-u*(calme?0:9)}vh)`}
 S.forEach((s,k)=>{const d=u-place(k),o=(k==0?borne((d+.34)/.34):borne((d+.30)/.30))*(1-borne((d-TIENT+.04)/.26));const v=voir(s,k,o*(mode=='hall'?1:0));
  if(v){const h=s.firstElementChild;h.style.opacity=doux(borne(o*1.25));const e=d<TIENT/2?`inset(-10% ${(1-doux(o))*100}% -10% -5%)`:`inset(-10% -5% -10% ${(1-doux(o))*100}%)`;h.firstElementChild.style.clipPath=o<1?e:'none'}});
 const of=borne((u-TOTAL+.55)/.5)*hall;if(voir(fin,'f',of))fin.style.opacity=doux(of);
 const c=u<OUV-.4||mer>.6&&enFin?-1:passe>.5?i+1:i;if(c!=cur){cur=c;liens.forEach((l,k)=>l.setAttribute('aria-current',k==c))}
 racine.classList.toggle('passe',u>.55);
 if(mode!='dedans')G.dessine(etat);
}
window.__pas=pas;window.__e={lire,entre,ferme,sort,etat,aller,get mode(){return mode},get u(){return u},set u(v){u=v},films,souris(x,y){tx=(x/W*2-1)*W/H;ty=1-y/H*2;vise=1}};
function boucle(n){if(window.__stop&&self===top)return;requestAnimationFrame(boucle);if(document.hidden){avant=n;return}const ms=n-avant;avant=n;
 if(calme&&!sale&&mode=='hall'&&Math.abs(scrollY/U-u)<.0003&&page==pageC)return;if(sale)sale--;
 pas(Math.min(.05,ms/1000||.016));
 /* si l'appareil peine, on dessine un peu moins fin plutôt que de saccader */
 if(ms<200&&mode!='dedans'){compte++;if(ms>21)lent++;if(compte>=70){if(lent>35&&qualite>.55){qualite*=.84;taille()}compte=lent=0}}}
let to,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(estTel()!=tel){location.reload();return}lw=innerWidth;taille();cadre();if(mode=='lecture'){textes[ouvertI].then(t=>{mes=compose(t);rangePage(mes);if(lec.classList.contains('lu'))pageN[1]=0})}},120)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});

taille();cadre();u=borne(scrollY/U,0,TOTAL);
const d=vers();if(d>=0){aller(d,false);u=place(d)+TIENT*.45;setTimeout(()=>entre(d,false),500)}
else if(location.hash.length>1){const i=sites.findIndex(p=>p.slug==location.hash.slice(1));if(i>=0)aller(i,false)}
document.fonts.ready.then(taille);
requestAnimationFrame(n=>{avant=n;racine.classList.add('pret');window.__pret=true;boucle(n)});
}
