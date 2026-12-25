import{SITE,PORTFOLIOS}from'./donnees.js?v=1';

const $=s=>document.querySelector(s),cree=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const borne=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),racine=document.documentElement;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,PEAUX=[SITE,...PORTFOLIOS],N=PORTFOLIOS.length;
const COURRIEL='contact@obturastudio.fr',MAX=40,PAS=1.5,REPOS=.3;
const scene=$('#scene'),haut=$('#haut'),boite=$('#nom'),champ=$('#champ'),forme=$('#ecrire'),curseur=$('#curseur'),aide=$('#aide'),menu=$('#menu'),recap=$('#recap'),visite=$('#visite'),cadre=visite.querySelector('iframe');
let W=0,H=0,tel=false,M=40,LIGNES=[],prix={},choisi=-1,ouvert=-1;

/* ---------- le nom ---------- */
const propre=s=>[...String(s).normalize('NFC').replace(/[\u0000-\u001f\u007f<>{}\\`"$]/g,'')].slice(0,MAX).join('');
const range={lis(k){try{return sessionStorage.getItem(k)||''}catch{return''}},mets(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
const deLAdresse=()=>{const m=location.hash.match(/^#nom=(.*)$/);if(!m)return'';try{return propre(decodeURIComponent(m[1]))}catch{return''}};
let brut=deLAdresse()||propre(range.lis('nom'));
const nom=()=>brut.replace(/\s+/g,' ').trim(),montre=()=>nom()||'Votre nom';
champ.value=brut;

/* ---------- mesures : une fois par nom, par police et par taille d'écran ---------- */
const ctx=document.createElement('canvas').getContext('2d');
const connue=(p,t)=>![...t].some(c=>p.manque.includes(c)||c.codePointAt(0)>0x17f&&!/[\u1e00-\u1eff\u2010-\u2026]/.test(c));
const habille=(p,t)=>p.haut?[...t].map(c=>{const u=c.toLocaleUpperCase('fr');return[...u].length==1?u:c}).join(''):t;
function peau(p,t){const h=habille(p,t);return connue(p,h)?{...p,t:h}:{...SITE,fond:p.fond,encre:p.encre,t}}
/* largeur de chaque lettre, crénage compris, pour un corps de 1 */
function etale(q,t){ctx.font=`${q.graisse||400} 1000px ${q.police},${SITE.police},system-ui,sans-serif`;const l=[...t],s=(q.serre||0)*1000,x=[],w=[];
 l.forEach((c,i)=>{const seul=ctx.measureText(c).width;w.push(seul/1000);x.push((ctx.measureText(l.slice(0,i+1).join('')).width-seul+s*i)/1000)});
 const m=ctx.measureText(l.join('')||'x'),b=ctx.measureText(l[0]||'x'),d=ctx.measureText(l.at(-1)||'x'),n=l.length-1;
 const g=-b.actualBoundingBoxLeft/1000,fin=n<0?0:x[n]+d.actualBoundingBoxRight/1000;
 return{x,w,g,fin,bout:n<0?0:x[n]+w[n],base:(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2000}}
const coupe=t=>{if(!tel)return[t];const i=t.indexOf(' ');return i<0?[t]:[t.slice(0,i),t.slice(i+1)]};
/* G : la grille commune. Le nom ne bouge jamais d'un portfolio à l'autre. */
const G={};
function grille(){const s=getComputedStyle(racine);M=parseFloat(s.getPropertyValue('--m'));const mh=menu.offsetHeight;G.dispo=W-2*M;
 if(tel){G.cap=Math.min(W*.2,H*.115);G.y=[mh+20+G.cap*1.3,mh+20+G.cap*2.85];G.haut=G.y[1]+G.cap*.42;G.bas=H-12-48-48-10}
 else{const b=H<480?64:104;G.cap=Math.min(W*.105,H*.2);G.y=[H-b-G.cap*.34];G.haut=mh;G.bas=G.y[0]-G.cap*1.36}}
/* composition du nom dans une peau : corps, puis place de chaque lettre */
function compose(p,t,maxCap=G.cap,dispo=G.dispo){const q=peau(p,t),ls=coupe(q.t).map(l=>({t:l,...etale(q,l)}));let c=maxCap/q.cap;
 for(const l of ls)if(l.fin-l.g>0)c=Math.min(c,dispo/(l.fin-l.g));
 return{q,c,ls}}

/* ---------- les lettres : un dessin par portfolio, sur la même ligne de base ---------- */
let L=[],etat=[],K=[];
function lettres(tout=true){const t=montre();boite.classList.add('net');boite.textContent='';boite.classList.toggle('vide',!nom());L=[];K=[];
 const ks=tout?PEAUX.map((_,i)=>i):[0];ks.forEach(k=>K[k]=compose(PEAUX[k],t));
 K[0].ls.forEach((l,li)=>[...l.t].forEach((c,i)=>{if(c==' ')return;const o={li,i,s:[]};ks.forEach(k=>{const e=cree('span','',[...K[k].ls[li].t][i]),q=K[k].q;e.dataset.k=k;e.style.fontFamily=`${q.police},${SITE.police},system-ui,sans-serif`;e.style.fontWeight=q.graisse||400;e.style.fontSize=K[k].c+'px';boite.append(e);o.s[k]=e});L.push(o)}));
 etat=L.map(()=>-1);K.tout=tout;place(true)}
let minuteur;const relance=()=>{clearTimeout(minuteur);minuteur=setTimeout(()=>{lettres();liste();fin()},140)};

/* k0 → k1, a = avancée de 0 à 1 */
function place(force){if(!K.length)return;const{k,a}=ou();const n=L.length,but=L.map((_,i)=>a>=(calme?.5:.06+.88*(i+.5)/n)?k+1:k);
 if(!force&&but.every((v,i)=>v==etat[i]))return;
 const saute=force||but.some((v,i)=>Math.abs(v-etat[i])>1);if(saute)boite.classList.add('net');
 const bouts=[];
 L.forEach((o,i)=>{const s=but[i],C=K[s]||K[0],l=C.ls[o.li],m=o.li;
  if(bouts[m]==null)bouts[m]={x:M-l.g*C.c,av:null};const b=bouts[m];
  /* la lettre se pose après la précédente, avec l'écart prévu par sa propre police */
  if(b.av){const av=b.av;b.x+=av.s==s?(l.x[o.i]-l.x[av.i])*C.c:av.L.w[av.i]*av.c+((o.i-av.i>1?ecartMot(l,o.i,av.i)*C.c:0))}
  o.x=b.x;b.av={s,i:o.i,L:l,c:C.c};b.f=b.x+l.w[o.i]*C.c});
 /* pendant le mélange de deux polices, la ligne peut dépasser : on la resserre depuis la gauche */
 L.forEach((o,i)=>{const b=bouts[o.li],z=b.f>W-M+2&&but[0]!=but[n-1]?(W-2*M)/(b.f-M):1,y=G.y[o.li],s=but[i],Cs=K[s]||K[0],ws=Cs.ls[o.li].w[o.i]*Cs.c;
  o.s.forEach((e,j)=>{const vu=j==s,utile=vu||j==etat[i];if(!utile&&!force&&!saute){if(e.style.opacity!='0')e.style.opacity=0;return}
   const Cj=K[j],w=Cj.ls[o.li].w[o.i]*Cj.c,yj=y-Cj.ls[o.li].base*Cj.c*(z);
   if(!vu&&!utile){e.style.opacity=0;return}
   if(vu&&!saute&&etat[i]!=s){/* le nouveau dessin part de la largeur de l'ancien */const p=K[etat[i]],wp=p.ls[o.li].w[o.i]*p.c;e.style.transition='none';e.style.transform=`translate(${o.xp}px,${yj}px) scale(${borne(wp/w,.3,3)},1)`;void e.offsetWidth;e.style.transition=''}
   e.style.transform=`translate(${M+(o.x-M)*z}px,${yj}px) scale(${(vu?1:borne(ws/w,.3,3))*z},${z})`;e.style.opacity=vu?1:0})
  ;o.xp=M+(o.x-M)*z});
 etat=but;if(saute){void boite.offsetWidth;requestAnimationFrame(()=>boite.classList.remove('net'))}}
const ecartMot=(l,i,j)=>l.x[i]-l.x[j]-l.w[j];

/* ---------- où en est-on ? ---------- */
const pas=()=>H*PAS;
function ou(){const u=borne(scrollY/pas(),0,N),k=Math.min(N-1,Math.floor(u)),a=borne((u-k-REPOS)/(1-REPOS));return{u,k,a}}
const arret=i=>Math.round(i*pas()+(i?pas()*REPOS*.5:0));

/* ---------- images et fiches ---------- */
const P=PORTFOLIOS.map((p,i)=>{const b=cree('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.dataset.visite=i;const im=cree('img');im.alt='';im.decoding='async';im.dataset.src=p.cle;b.append(im);$('#vues').append(b);
 const li=cree('li','bas'),inf=cree('div','infos'),act=cree('div','actes'),vis=()=>{const v=cree('button','visiter','Visiter');v.type='button';v.dataset.visite=i;v.setAttribute('aria-label','Visiter : '+p.quoi);return v};
 inf.append(cree('h2','',p.quoi),cree('p','prix'));li.append(inf,act);
 if(p.vente===false){act.append(vis(),cree('p','nonvendu','Pas encore en vente : ses images doivent être remplacées.'))}
 else{const pr=cree('button','plein','Prendre celui-ci');pr.type='button';pr.dataset.prendre=i;act.append(cree('p','prix'),vis(),pr)}
 li.style.setProperty('--f',p.fond);li.style.setProperty('--e',p.encre);$('#fiches').append(li);return{p,b,im,li}});
const texte=p=>p.vente===false?'':prix[p.cle]!=null?`${prix[p.cle]} €`:'Prix à venir';
const ecrisPrix=()=>P.forEach(o=>o.li.querySelectorAll('.prix').forEach(e=>e.textContent=texte(o.p)));
function charge(i){const o=P[i];if(!o||o.im.src)return;o.im.src=`vues/${o.p.cle}${tel||W*devicePixelRatio<900?'-p':''}.webp?v=1`}
function cadres(){for(const{p,b,im}of P){const v=p.vue,zone=G.bas-G.haut-(tel?0:8);let w,h,x,y;
  if(tel){w=W;h=Math.min(zone,W/v.rt);if(p.vente===false&&im.dataset.src=='jack')h=Math.min(h,W);x=0;y=G.bas-h}
  else{const g=v.bord&&v.bord.includes('g'),d=v.bord&&v.bord.includes('d'),large=W-(g?0:M)-(d?0:M);h=Math.min(zone,H*.62)*v.h;w=h*v.r;
   if(g&&d)w=W;if(w>large){w=large;if(!(g&&d))h=w/v.r}
   if(g&&d)h=Math.min(h,W/v.r);
   x=g?0:d?W-w:M+(large-w)*v.x;y=G.haut+8+(zone-h)*v.y}
  b._w=w;b._h=h;b.style.cssText+=`;left:${x}px;top:${y}px;width:${w}px;height:${h}px`;im.style.objectPosition=v.p}}

let vuK=-2,vuC=-2;
function peins(){const{u,k,a}=ou(),c=a>=.5?k+1:k; // peau visible
 P.forEach((o,i)=>{const j=i+1;let g=0,d=0,vu=false;
  if(j==k&&a<.5){vu=true;g=calme?0:borne(a/.46)}else if(j==k+1&&a>=.5){vu=true;d=calme?0:1-borne((a-.54)/.46)}
  if(vu){o.b.style.clipPath=g||d?`inset(0 ${(d*100).toFixed(2)}% 0 ${(g*100).toFixed(2)}%)`:'none'}
  if(o.vu!==vu){o.vu=vu;o.b.style.visibility=vu?'visible':'hidden'}});
 if(c!=vuC){vuC=c;const p=PEAUX[c];racine.style.setProperty('--f',p.fond);racine.style.setProperty('--e',p.encre);scene.classList.toggle('debut',c==0);P.forEach((o,i)=>o.li.classList.toggle('la',i+1==c));for(let i=c-2;i<c+3;i++)charge(i)}
 /* le menu prend la couleur de ce qu'il recouvre */
 const sorti=scrollY>haut.offsetHeight-menu.offsetHeight;if(sorti!==menu._s){menu._s=sorti;menu.style.background=sorti?'#fff':'';menu.style.color=sorti?'#111':'';}
 const teinte=sorti?'#ffffff':PEAUX[c].fond;if(teinte!=vuK){vuK=teinte;$('meta[name=theme-color]').content=teinte}
 place()}

/* ---------- le champ ---------- */
function cale(){const C=K[0];if(!C)return;const h0=G.y[0]-G.cap*1.45,bas=G.y.at(-1)+G.cap*.45;forme.style.top=h0+'px';forme.style.height=bas-h0+'px';
 const l=C.ls[0];champ.style.fontSize=C.c+'px';champ.style.padding=`0 ${M}px 0 ${Math.max(0,M-l.g*C.c)}px`;champ.style.lineHeight=bas-h0+'px';
 if(tel){aide.style.top=bas+4+'px'}else aide.style.top='';tige()}
/* le curseur du navigateur ne sait pas écrire sur deux lignes : on dessine le nôtre */
function tige(){const C=K[0];if(!C)return;const t=nom()?montre():'',avant=(brut.slice(0,champ.selectionStart??brut.length)).replace(/\s+/g,' ').replace(/^ /,''),n=[...avant].length;let li=0,i=n;
 if(tel&&t){const e=t.indexOf(' ');if(e>=0&&n>e){li=1;i=n-e-1}else if(e<0&&/\s$/.test(avant)){li=1;i=0}}
 const l=C.ls[li]||C.ls[0];let x;if(!t||!C.ls[li])x=M-6;else{const g=M-l.g*C.c;x=i>=l.x.length?g+l.bout*C.c+(i>l.x.length?C.c*.24:0)+C.c*.03:g+l.x[i]*C.c-C.c*.01}
 const h=G.cap*1.28,w=Math.max(3,G.cap*.035),y0=parseFloat(forme.style.top);
 curseur.style.cssText=`width:${w}px;height:${Math.min(h,C.c*.95)}px;transform:translate(${Math.min(x,W-w-4)}px,${G.y[li]-y0-Math.min(h,C.c*.95)*.86}px)`;curseur.style.animation='none';void curseur.offsetWidth;curseur.style.animation=''}
let adresse;
champ.addEventListener('input',()=>{const p=propre(champ.value);if(p!=champ.value){const s=champ.selectionStart;champ.value=p;champ.setSelectionRange(s,s)}brut=p;range.mets('nom',nom());
 clearTimeout(adresse);adresse=setTimeout(()=>history.replaceState(history.state,'',nom()?'#nom='+encodeURIComponent(nom()):location.pathname+location.search),250);
 lettres(false);cale();relance()});
document.addEventListener('selectionchange',()=>{if(document.activeElement==champ)tige()});
champ.addEventListener('click',e=>{if(!nom()||champ.selectionStart!=champ.selectionEnd)return;const C=K[0],li=tel&&C.ls[1]&&e.clientY>G.y[0]+G.cap*.3?1:0,l=C.ls[li],x=(e.clientX-(M-l.g*C.c))/C.c;let i=l.x.findIndex((v,j)=>x<v+l.w[j]/2);if(i<0)i=l.x.length;
 const pos=[...montre()].slice(0,(li?[...C.ls[0].t].length+1:0)+i).join('').length+(brut.length-brut.trimStart().length);champ.setSelectionRange(pos,pos);tige()});
forme.addEventListener('submit',e=>{e.preventDefault();champ.blur();aller(arret(1))});
champ.addEventListener('keydown',e=>{if(e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();champ.blur();aller(arret(1))}});

/* ---------- la liste ---------- */
const rangs=PORTFOLIOS.map((p,i)=>{const li=cree('li'),b=cree('button'),n=cree('span','n'),im=cree('img');b.type='button';b.dataset.aller=i+1;b.style.setProperty('--f',p.fond);b.style.setProperty('--e',p.encre);im.loading='lazy';im.alt='';im.src=`vues/${p.cle}-p.webp?v=1`;im.style.objectPosition=p.vue.p;b.append(n,cree('span','q',p.quoi),im);li.append(b);$('#liste').append(li);return{b,n}});
function liste(){const t=montre(),h=rangs[0].b.offsetHeight;rangs.forEach((r,i)=>{const p=PORTFOLIOS[i],q=peau(p,t),e=etale(q,q.t),c=Math.min(h*.5/q.cap,(tel?W-M-112:W*.7)/(e.fin-e.g));r.n.textContent=q.t;r.n.style.cssText=`font-family:${q.police},Host,system-ui;font-weight:${q.graisse||400};font-size:${c}px;letter-spacing:${q.serre||0}em;margin-left:${-e.g*c}px;transform:translateY(${(q.cap/2-e.base)*c}px)`;r.b.setAttribute('aria-label',`${p.quoi}, voir à votre nom`)})}

/* ---------- la fin ---------- */
function fin(){const t=montre(),z=$('#nom-fin'),C=compose(SITE,t);z.textContent='';z.className='net';const y=l=>G.cap*(1.3+1.55*l);z.style.height=y(C.ls.length-1)+G.cap*.3+'px';
 z.setAttribute('role','img');z.setAttribute('aria-label',t);C.ls.forEach((l,li)=>[...l.t].forEach((c,i)=>{if(c==' ')return;const e=cree('span','',c);e.style.cssText=`font:500 ${C.c}px/0 Host,system-ui,sans-serif;opacity:1;transform:translate(${M+(l.x[i]-l.g)*C.c}px,${y(li)-l.base*C.c}px);${nom()?'':'color:#767676'}`;z.append(e)}));
 const pr=nom().split(' ')[0];$('#salut').textContent=pr?`Enchanté, ${pr}.`:'Enchanté.';
 const c=$('#choix');c.textContent='';const b=cree('button','lien');b.type='button';
 if(!nom()){b.textContent='Écrire mon nom';b.dataset.vers='haut'}else if(choisi>=0){c.append('Vous avez choisi le '+PORTFOLIOS[choisi].quoi.replace(/^P/,'p')+'. ');b.textContent='Le reprendre';b.dataset.prendre=choisi}else{b.textContent='Choisir un portfolio';b.dataset.vers='tous'}c.append(b)}

/* ---------- déplacements ---------- */
let lenis=null;
function aller(y,net){if(lenis&&!net&&!calme)lenis.scrollTo(y,{duration:Math.min(1.4,.5+Math.abs(y-scrollY)/H*.35)});else if(lenis)lenis.scrollTo(y,{immediate:true,force:true});else scrollTo({top:y,behavior:net||calme?'auto':'smooth'})}
function vers(id){const y=id=='haut'?0:$('#'+id).offsetTop;aller(y,Math.abs(y-scrollY)>H*2);if(id=='haut'){if(!tel||nom()=='')champ.focus({preventScroll:true})}else{const t=$('#t-'+id);t.tabIndex=-1;t.focus({preventScroll:true});t.style.outline='none'}}
/* au clavier, la fiche qui reçoit le focus vient à l'écran */
$('#fiches').addEventListener('focusin',e=>{const i=P.findIndex(o=>o.li.contains(e.target));if(i>=0&&vuC!=i+1)aller(arret(i+1),true)});
addEventListener('keydown',e=>{if(recap.open||visite.open||e.target==champ||e.altKey||e.ctrlKey||e.metaKey)return;const s=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(!s||scrollY>N*pas()+H*.6)return;const i=borne(vuC+s,0,N);e.preventDefault();aller(arret(i))});

/* ---------- prendre, visiter ---------- */
const prets={};
async function prompt(p){const t=await(prets[p.cle]??=fetch(p.prompt).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(()=>{delete prets[p.cle];return''}));if(!t||!nom())return t;
 const n=nom().replace(/'/g,'’');
 return`THIS SITE IS FOR: ${n}\n\nWherever the brief below shows the example name “${p.ex}”, or only a part of it (page title, giant letters, 3D lettering, email, copyright), use “${n}” instead and refit the sizes so that it never leaves the screen. Keep every asset URL unchanged.\n\n---\n\n`+t.split(p.ex).join(n).split(p.ex.toLocaleUpperCase('fr')).join(n.toLocaleUpperCase('fr'))}
function vetements(d,p){d.style.setProperty('--f',p.fond);d.style.setProperty('--e',p.encre)}
function ouvre(d){racine.classList.add('pris');lenis&&lenis.stop();d.showModal();history.pushState({d:1},'',location.href)}
function ferme(d){d.close()}
for(const d of[recap,visite])d.addEventListener('close',()=>{if(d==visite)cadre.src='about:blank';if(!recap.open&&!visite.open){racine.classList.remove('pris');lenis&&lenis.start();if(history.state&&history.state.d)history.back()}});
addEventListener('popstate',()=>{if(recap.open)recap.close();if(visite.open)visite.close()});
function prendre(i){const p=PORTFOLIOS[i];choisi=ouvert=i;range.mets('choix',p.cle);fin();const dedans=visite.open;vetements(recap,p);$('#r-quoi').textContent=p.quoi;$('#r-prix').textContent=texte(p);
 const q=peau(p,montre()),e=etale(q,q.t),c=Math.min(Math.min(W*.105,H*.17)/q.cap,G.dispo/(e.fin-e.g)),z=$('#r-nom');z.textContent=q.t;z.style.cssText=`font-family:${q.police},Host,system-ui;font-weight:${q.graisse||400};font-size:${c}px;letter-spacing:${q.serre||0}em;margin-left:${-e.g*c}px`;
 $('#r-texte').textContent=nom()?`Le prompt complet, déjà au nom de ${nom()}. Collez-le dans votre outil d’IA : il refait ce portfolio. Il vous restera à mettre vos images et vos textes.`:'Le prompt complet. Collez-le dans votre outil d’IA : il refait ce portfolio. Écrivez votre nom en haut de la page et il sera déjà dedans.';
 $('#copier').textContent='Copier le prompt';$('#reserver').href=`mailto:${COURRIEL}?subject=${encodeURIComponent('Portfolio pour '+(nom()||'moi'))}&body=${encodeURIComponent(`Bonjour,\n\nJe voudrais prendre le ${p.quoi.replace(/^P/,'p')} (${p.cle})${nom()?` au nom de ${nom()}`:''}.\n\nMerci,\n${nom()}`)}`;
 prompt(p);if(dedans){racine.classList.add('pris');recap.showModal()}else ouvre(recap)}
function visiter(i){const p=PORTFOLIOS[i];ouvert=i;vetements(visite,p);cadre.src=p.url;cadre.title=p.quoi;const v=p.visite||p.ex;$('#v-note').textContent=p.vente===false?`Il garde ici son nom d’exemple, ${v}. Pas encore en vente.`:`Il garde ici son nom d’exemple, ${v}. Le vôtre prendra sa place.`;$('#v-prendre').hidden=p.vente===false;ouvre(visite)}
$('#copier').addEventListener('click',async e=>{const b=e.currentTarget,t=await prompt(PORTFOLIOS[ouvert]);let ok=!!t;if(ok)try{await navigator.clipboard.writeText(t)}catch{const a=cree('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';recap.append(a);a.select();ok=document.execCommand('copy');a.remove();b.focus()}
 const m=ok?(nom()?'Copié, à votre nom.':'Copié.'):'La copie n’a pas marché';b.textContent=m;$('#dit').textContent=m;clearTimeout(b._t);b._t=setTimeout(()=>b.textContent='Copier le prompt',2600)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-vers],[data-aller],[data-visite],[data-prendre],[data-ferme],#v-prendre');if(!b)return;const d=b.dataset;
 if(d.vers){e.preventDefault();vers(d.vers)}else if(d.aller)aller(arret(+d.aller),true);else if(d.visite)visiter(+d.visite);else if(d.prendre)prendre(+d.prendre);else if('ferme'in d)ferme(b.closest('dialog'));else prendre(ouvert)});

/* ---------- mise en page ---------- */
function mesure(){const v=scrollY/(H||1);const w=racine.clientWidth;const change=w!=W;W=w;H=scene.offsetHeight;tel=innerWidth<=760;haut.style.height=(N*PAS+1+PAS*REPOS)*H+'px';grille();cadres();lettres();cale();liste();fin();vuC=-2;P.forEach(o=>o.vu=null);peins();return v}
let tr;addEventListener('resize',()=>{if(racine.clientWidth==W&&scene.offsetHeight==H)return;clearTimeout(tr);tr=setTimeout(()=>{const r=scrollY/(H*PAS),dedans=r<=N;mesure();if(dedans)aller(r*pas(),true)},100)});
let attend=false;addEventListener('scroll',()=>{if(attend)return;attend=true;requestAnimationFrame(()=>{attend=false;peins()})},{passive:true});
addEventListener('hashchange',()=>{const n=deLAdresse();if(n&&n!=nom()){brut=champ.value=n;range.mets('nom',n);lettres();cale();liste();fin()}});

const c0=range.lis('choix');choisi=PORTFOLIOS.findIndex(p=>p.cle==c0);
const f=q=>document.fonts.load(`${q.graisse||400} 40px ${q.police}`,'Aé').catch(()=>{});
await Promise.race([f(SITE),new Promise(r=>setTimeout(r,1200))]);
mesure();ecrisPrix();racine.classList.add('pret');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){if(scrollY<H*.2){champ.focus({preventScroll:true});champ.setSelectionRange(brut.length,brut.length)}
 if(!calme){const js=cree('script');js.src='vendor/lenis.min.js';js.onload=()=>{lenis=new window.Lenis({lerp:.14,smoothWheel:true});window.__lenis=lenis;if(recap.open||visite.open)lenis.stop();const b=t=>{lenis.raf(t);requestAnimationFrame(b)};requestAnimationFrame(b)};document.head.append(js)}}
fetch('prix.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{prix=j;ecrisPrix()}).catch(()=>{});
Promise.all(PORTFOLIOS.map(f)).then(()=>{lettres();cale();liste();peins()});
const reste=()=>P.forEach((_,i)=>charge(i));'requestIdleCallback'in window?requestIdleCallback(reste,{timeout:4000}):setTimeout(reste,2500);
