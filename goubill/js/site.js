(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const doux=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=()=>innerWidth<=800;
const borne=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lisse=x=>(x=borne(x),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;

/* En-tête : couleur selon ce qu'il y a dessous, se cache en descendant */
const tete=$('.tete'),bm=$('.bmenu');let dernier=scrollY;
const zones=$$('[data-fond]');
const majTete=()=>{const z=zones.find(z=>{const r=z.getBoundingClientRect();return r.top<=48&&r.bottom>48});if(z)tete.classList.toggle('encre',z.dataset.fond==='clair');
  if(Math.abs(scrollY-dernier)>8){tete.classList.toggle('cachee',scrollY>dernier&&scrollY>200&&!tete.contains(document.activeElement));dernier=scrollY}};
const menu=o=>{document.documentElement.classList.toggle('menu',o);bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu'};
bm.onclick=()=>menu(!document.documentElement.classList.contains('menu'));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* Une seule boucle, réveillée par le défilement */
const taches=[majTete];let prevu=0;
const passe=()=>{prevu=0;for(const t of taches)t()};const reveil=()=>{prevu||=requestAnimationFrame(passe)};
addEventListener('scroll',reveil,{passive:true});addEventListener('resize',reveil);

/* Ouverture : une caméra au-dessus des bijoux */
const vol=$('.vol');
if(vol){
  const inn=$('.vol-in'),txt=$$('.vol-t'),grain=$('.vol-fil i'),fil=$('.vol-fil');
  const I=$$('img',inn).map(el=>({el,p:JSON.parse(el.dataset.p),b:JSON.parse(el.dataset.b),r:el.width/el.height,h:el.dataset.halte?+el.dataset.halte:0}));
  const haltes=[{c:[11,58,60]},...I.filter(i=>i.h).sort((a,b)=>a.h-b.h).map(i=>({i,c:i.el.dataset.c.match(/\w\w/g).map(x=>parseInt(x,16))}))];
  const N=haltes.length;let W,H,U,port,mx=0,my=0,cx=0,cy=0,cour=-1,vis=true,naissance=0,T=null;
  const mesure=()=>{W=inn.clientWidth;H=inn.clientHeight;port=W<H;U=Math.min(W,H);
    for(const i of I){const q=port?i.p.slice(3):i.p; i.x=q[0]*W/100;i.y=q[1]*H/100;i.s=q[2]/100*(port?W:Math.min(W*.62,H));
      const bw=i.b[2]-i.b[0],bh=i.b[3]-i.b[1]; // boîte du bijou dans l'image
      const cible=Math.min((port?.8:.5)*W/bw,(port?.4:.56)*H/(bh/i.r)); i.max=i.h?Math.min(cible,1700):i.s; i.zoom=i.max/i.s;
      i.w=i.max;i.el.style.width=i.w+'px';i.el.style.height=i.w/i.r+'px';
      i.ox=((i.b[0]+i.b[2])/2-.5)*i.w;i.oy=((i.b[1]+i.b[3])/2-.5)*i.w/i.r}
    haltes.forEach(h=>{h.x=h.i?h.i.x:0;h.y=h.i?h.i.y:0;h.z=h.i?h.i.zoom:1});};
  const dessine=()=>{
    const r=vol.getBoundingClientRect(),t=borne(-r.top/(r.height-H))*(N-1)*.9999; if(T===null)T=t; T=t;
    let k=Math.floor(T),f=T-k;const palier=k===0?.05:.2;f=lisse((f-palier)/(1-palier*2+ (k===0?.0:0)));
    const a=haltes[k],b=haltes[Math.min(k+1,N-1)];
    const creux=k===0?0:Math.sin(Math.PI*f)*.62;                       // on recule un peu en route
    const Z=Math.exp(mix(Math.log(a.z),Math.log(b.z),f)-creux*Math.log(Math.min(a.z,b.z)));
    // la caméra vise avant de zoomer
    const g=k===0?1-(1-f)*(a.z/Z):f;const X=mix(a.x,b.x,borne(g)),Y=mix(a.y,b.y,borne(g));
    const foc=k===0?lisse((f-.35)/.5):1-Math.sin(Math.PI*f)*.9;const milieu=[W*.5,H*(port?.36:.42)];const cxs=mix(W/2,milieu[0],k===0?f:1),cys=mix(H/2,milieu[1],k===0?f:1);
    const age=doux?1:borne((performance.now()-naissance)/1900);const ent=1-Math.pow(1-age,3);
    for(const i of I){const moi=(i===a.i&&f<.5)||(i===b.i&&f>=.5);
      const s=i.s*Z/i.w*mix(.8,1,ent),pr=(1+(i.s/U-.25)*.5),dx=(i.x-X)*Z,dy=(i.y-Y)*Z;
      const x=dx*(moi?1:pr)*mix(1.25,1,ent)+cxs-W/2+cx*i.s/U*46-i.ox*s,y=dy*(moi?1:pr)*mix(1.25,1,ent)+cys-H/2+cy*i.s/U*34-i.oy*s;
      const dehors=Math.abs(x)>W/2+i.w*s||Math.abs(y)>H/2+i.w*s;
      const o=dehors?0:(moi?1:1-foc)*lisse(age*2.2-(i.n||0)*.09);
      i.el.style.opacity=o;i.el.style.visibility=o<.01?'hidden':'visible';
      if(o>=.01)i.el.style.transform=`translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`}
    inn.style.backgroundColor=`rgb(${a.c.map((v,j)=>Math.round(mix(v,b.c[j],f)))})`;
    const pr=T/(N-1);grain.style.transform=`translateY(${pr*fil.clientHeight}px)`;
    const c=T-k<.3?k:T-k>.72?k+1:-1; if(c!==cour){cour=c;txt.forEach((e,j)=>e.classList.toggle('on',j===c))}
    return age<1;
  };
  I.forEach((i,n)=>i.n=n);mesure();addEventListener('resize',()=>{mesure();reveil()});
  taches.push(()=>{if(vol.getBoundingClientRect().bottom>0&&naissance)dessine()});
  const suite=()=>{const dx=mx-cx,dy=my-cy;cx+=dx*.07;cy+=dy*.07;const e=dessine();if(e||Math.abs(dx)+Math.abs(dy)>.002)requestAnimationFrame(suite);else suite.on=0};
  const lance=()=>{if(!suite.on){suite.on=1;requestAnimationFrame(suite)}};
  if(matchMedia('(hover:hover)').matches&&!doux)addEventListener('pointermove',e=>{if(vol.getBoundingClientRect().bottom<0)return;mx=.5-e.clientX/innerWidth;my=.5-e.clientY/innerHeight;lance()},{passive:true});
  Promise.race([Promise.all(I.map(i=>i.el.decode().catch(()=>0))),new Promise(r=>setTimeout(r,2500))]).then(()=>{naissance=performance.now();lance()});
}

/* Film : s'ouvre au défilement, se lit seulement à l'écran */
$$('.film').forEach(f=>{const v=$('video',f),b=$('.pause',f);let voulu=!doux;
  v.src=tel()?v.dataset.m:v.dataset.d;if(tel())v.poster=v.dataset.am;
  b.onclick=()=>{voulu=v.paused;voulu?v.play():v.pause()};v.onplay=v.onpause=()=>b.textContent=v.paused?'Lire':'Pause';
  new IntersectionObserver(([e])=>{e.isIntersecting&&voulu?v.play().catch(()=>{}):v.pause()},{threshold:.15}).observe(f);
  if(f.classList.contains('ouvre')&&!doux)taches.push(()=>{const r=f.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;const t=1-lisse((innerHeight-r.top)/(innerHeight*.95));f.style.setProperty('--h',t*(tel()?18:33)+'%');f.style.setProperty('--v',t*9+'%')})});

/* Savoir-faire : la couleur et le bijou suivent le mot */
const faire=$('.faire');
if(faire){const L=$$('li',faire),V=$$('.vue img',faire);const on=k=>{if(L[k].classList.contains('on'))return;L.forEach((l,j)=>l.classList.toggle('on',j===k));V.forEach((l,j)=>l.classList.toggle('on',j===k));faire.style.setProperty('--c',`var(--${L[k].dataset.c})`)};on(0);
  L.forEach((l,k)=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!tel())on(k)});l.addEventListener('focusin',()=>on(k))});
  taches.push(()=>{if(!tel())return;const c=innerHeight*.72;let m=0;L.forEach((l,k)=>{if(l.getBoundingClientRect().top<c)m=k});on(m)})}

/* Les trois angles d'une même bague */
const ang=$('.angles');if(ang){const V=$$('img',ang);const f=()=>{const r=ang.getBoundingClientRect(),k=Math.min(V.length-1,Math.floor(borne(-r.top/(r.height-innerHeight))*V.length));V.forEach((v,j)=>v.classList.toggle('on',j===k))};taches.push(f)}

/* Ouvert ou fermé, à l'heure de Janzé */
const HO={1:[],2:[[600,750],[870,1110]],4:[[600,750]],6:[[600,750],[870,1080]],0:[]};HO[3]=HO[5]=HO[2];
const NJ=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],hh=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),g=t=>p.find(x=>x.type===t).value;
 const j=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m=+g('hour')*60+ +g('minute');$$(`tr[data-j~="${j}"]`).forEach(e=>e.classList.add('jour'));
 const o=HO[j].find(([a,b])=>m>=a&&m<b);let t;if(o)t=`Ouvert jusqu’à ${hh(o[1])}`;else{const s=HO[j].find(([a])=>a>m);if(s)t=`Fermé, ouvre à ${hh(s[0])}`;else{let d=1;while(!HO[(j+d)%7].length)d++;t=`Fermé, ouvre ${d===1?'demain':NJ[(j+d)%7]} à ${hh(HO[(j+d)%7][0][0])}`}}
 $$('.etat').forEach(e=>{e.textContent=t;e.hidden=false;e.classList.toggle('ouvert',!!o)})}

/* Créations : une table que l'on fait glisser dans tous les sens */
const crea=$('.crea');
if(crea){
  const D=JSON.parse($('#pieces').textContent),table=$('.table',crea),L=$$('li',table),dlg=$('.piece'),vue=$('.piece-v',dlg),btn=$$('.modes button');
  let x=0,y=0,vx=-.35,vy=-.2,tire=null,bouge=0,C,cols,rows,P=[],boucle=0,liste=false,touche=false;
  const al=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
  const mesure=()=>{const po=innerWidth<innerHeight;cols=po?5:9;rows=Math.ceil(L.length/cols);C=po?Math.max(200,innerWidth*.54,(innerHeight+260)/rows):Math.max(300,innerWidth/4.9,(innerHeight+C0())/rows);
    P=L.map((l,n)=>{const c=n%cols,r=Math.floor(n/cols),s=C*mix(.62,.96,al(n+3));l.style.width=l.style.height=s+'px';return{l,s,x:(c+.5+(r%2?.28:-.2))*C+(al(n)-.5)*C*.2,y:(r+.5)*C+(al(n+50)-.5)*C*.24}})};
  const C0=()=>Math.max(300,innerWidth/4.9);
  const pose=()=>{const WW=cols*C,HH=rows*C,m=C*.6;for(const p of P){let a=((p.x+x)%WW+WW)%WW,b=((p.y+y)%HH+HH)%HH;if(a>WW-m)a-=WW;if(b>HH-m)b-=HH;const hors=a-p.s/2>innerWidth||b-p.s/2>innerHeight;p.l.style.visibility=hors?'hidden':'visible';if(!hors)p.l.style.transform=`translate3d(${(a-p.s/2).toFixed(1)}px,${(b-p.s/2).toFixed(1)}px,0)`}};
  const tour=()=>{boucle=0;if(liste||dlg.open||document.hidden)return;if(!tire){x+=vx;y+=vy;if(touche){vx*=.945;vy*=.945}}pose();if(tire||!touche&&!doux||Math.abs(vx)+Math.abs(vy)>.05)va()};
  const va=()=>{boucle||=requestAnimationFrame(tour)};
  table.addEventListener('pointerdown',e=>{if(liste||e.button)return;tire={x:e.clientX,y:e.clientY,t:performance.now()};bouge=0;touche=true;vx=vy=0;table.classList.add('tire');va()});
  addEventListener('pointermove',e=>{if(!tire)return;const dx=e.clientX-tire.x,dy=e.clientY-tire.y;x+=dx;y+=dy;bouge+=Math.abs(dx)+Math.abs(dy);vx=mix(vx,dx,.5);vy=mix(vy,dy,.5);tire.x=e.clientX;tire.y=e.clientY;tire.t=performance.now()});
  const lache=()=>{if(!tire)return;if(performance.now()-tire.t>90)vx=vy=0;tire=null;table.classList.remove('tire');va()};addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
  crea.addEventListener('wheel',e=>{if(liste)return;e.preventDefault();touche=true;x-=e.deltaX;y-=e.deltaY;vx=vy=0;va()},{passive:false});
  table.addEventListener('dragstart',e=>e.preventDefault());
  table.addEventListener('focusin',e=>{if(liste||!e.target.matches(':focus-visible'))return;const p=P.find(p=>p.l.contains(e.target));touche=true;vx=vy=0;crea.scrollTop=crea.scrollLeft=table.scrollTop=table.scrollLeft=0;x=innerWidth/2-p.x;y=innerHeight*.42-p.y;va()});
  document.addEventListener('visibilitychange',va);addEventListener('resize',()=>{mesure();va()});
  const mode=l=>{liste=l;crea.classList.toggle('liste',l);btn.forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='liste')===l));L.forEach(e=>{e.style.visibility='';if(!l)e.hidden=false});if(!l){scrollTo(0,0);F.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==='tout'));mesure();va()}};
  const F=$$('.filtres button');F.forEach(b=>b.onclick=()=>{F.forEach(c=>c.setAttribute('aria-pressed',c===b));L.forEach(l=>l.hidden=b.dataset.f!=='tout'&&l.dataset.k!==b.dataset.f)});btn.forEach(b=>b.onclick=()=>mode(b.dataset.m==='liste'));
  /* une pièce en grand */
  let k=0,ph=0;const src=(i,g)=>`img/b/${i}${g?'':'-s'}.webp`;
  const montre=(n,de,angle=0)=>{k=(n+D.length)%D.length;ph=angle;const d=D[k];dlg.style.setProperty('--c',`var(--${d.c})`);
    $('h2',dlg).textContent=d.n;$('small',dlg).textContent=d.m?'Réalisé sur mesure':'';const ba=$('.autre',dlg);ba.hidden=d.p.length<2;
    const im=new Image;im.src=src(d.p[ph],1);im.alt=d.n;const vieux=$$('img',vue);im.style.opacity=0;vue.append(im);
    im.decode().catch(()=>0).then(()=>{im.style.opacity=1;vieux.forEach(v=>v.animate({opacity:[1,0]},{duration:doux?1:260,fill:'forwards'}).finished.then(()=>v.remove()));
      if(doux)return;if(de){const a=de.getBoundingClientRect(),b=vue.getBoundingClientRect(),r=im.naturalWidth/im.naturalHeight,w=Math.min(b.width,b.height*r);
        im.animate({transform:[`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/w})`,'none']},{duration:1100,easing:'cubic-bezier(.22,.7,.18,1)'})}
      else im.animate({opacity:[0,1]},{duration:420})});
    history.replaceState(null,'','#'+d.p[0])};
  L.forEach((l,n)=>$('button',l).addEventListener('click',()=>{if(bouge>8){bouge=0;return}const im=$('img',l);dlg.style.setProperty('--c','var(--paon)');dlg.showModal();crea.classList.add('ouverte');dlg.offsetWidth;montre(n,im)}));
  $('.fermer',dlg).onclick=()=>dlg.close();dlg.addEventListener('close',()=>{crea.classList.remove('ouverte');vue.replaceChildren();history.replaceState(null,'',location.pathname);va()});
  $$('[data-d]',dlg).forEach(b=>b.onclick=()=>montre(k+ +b.dataset.d));$('.autre',dlg).onclick=()=>montre(k,null,(ph+1)%D[k].p.length);
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')montre(k+1);if(e.key==='ArrowLeft')montre(k-1)});
  mesure();pose();mode(doux);va();
  const h=location.hash.slice(1);if(F.some(b=>b.dataset.f===h)){mode(true);F.find(b=>b.dataset.f===h).click()}else{const n=D.findIndex(d=>d.p.includes(h));if(n>=0){dlg.showModal();crea.classList.add('ouverte');montre(n,null,D[n].p.indexOf(h))}}
}

/* Formulaire : prépare un e-mail */
const fo=$('form');if(fo)fo.onsubmit=e=>{e.preventDefault();const v=n=>fo.elements[n].value.trim(),er=$('.erreur',fo);
  const manque=!v('nom')?['nom','Indiquez votre nom.']:!v('contact')?['contact','Indiquez un téléphone ou un e-mail pour vous répondre.']:!v('message')?['message','Écrivez quelques mots sur votre projet.']:null;
  er.hidden=!manque;if(manque){er.textContent=manque[1];fo.elements[manque[0]].focus();return}
  location.href=`mailto:${fo.dataset.mail}?subject=${encodeURIComponent('Demande de '+v('nom'))}&body=${encodeURIComponent(v('message')+'\n\n'+v('nom')+'\n'+v('contact'))}`};
passe();
})();
