(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement;
const doux=matchMedia('(prefers-reduced-motion:reduce)').matches,souris=matchMedia('(hover:hover)').matches;

/* En-tête : se resserre en défilant */
const tete=$('.tete');const camp=$('.camp');const serre=()=>{const haut=camp?camp.offsetHeight-90:40;tete.classList.toggle('petite',scrollY>haut);if(camp)tete.classList.toggle('sur',scrollY<=haut&&!$('.pan.on')&&!R.classList.contains('ouvert'))};addEventListener('resize',serre);addEventListener('scroll',serre,{passive:true});serre();

/* Panneaux du menu : au survol, au clic et au clavier */
const B=$$('.nl[aria-controls]'),voile=$('.voile');let att=0,parSurvol=0;
const montre=b=>{clearTimeout(att);B.forEach(x=>{const o=x===b;x.setAttribute('aria-expanded',o);$('#'+x.getAttribute('aria-controls')).classList.toggle('on',o)});voile.classList.toggle('on',!!b);serre()};
B.forEach(b=>{b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(att);att=setTimeout(()=>{parSurvol=performance.now();montre(b)},voile.classList.contains('on')?0:110)});
  b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';if(o&&performance.now()-parSurvol<500)return;montre(o?null:b)})});
if(souris){tete.addEventListener('pointerleave',()=>{clearTimeout(att);att=setTimeout(()=>montre(null),220)});tete.addEventListener('pointerenter',()=>{if(voile.classList.contains('on'))clearTimeout(att)});
  $$('.barre a.nl,.marque').forEach(a=>a.addEventListener('pointerenter',()=>montre(null)))}
voile.addEventListener('click',()=>montre(null));tete.addEventListener('focusout',e=>{if(e.relatedTarget&&!tete.contains(e.relatedTarget))montre(null)});
$$('.pan').forEach(p=>$$('a',p).forEach(a=>{const f=()=>$$('img',p).forEach(i=>i.classList.toggle('on',i.dataset.i===a.dataset.i));a.addEventListener('pointerenter',f);a.addEventListener('focus',f);a.addEventListener('click',()=>montre(null))}));

/* Menu du téléphone */
const bm=$('.bmenu'),menu=$('.menu');const ouvre=o=>{R.classList.toggle('ouvert',o);menu.inert=!o;bm.setAttribute('aria-expanded',o);bm.textContent=o?'Fermer':'Menu';serre()};
bm.onclick=()=>ouvre(!R.classList.contains('ouvert'));$$('a',menu).forEach(a=>a.addEventListener('click',()=>ouvre(false)));
addEventListener('keydown',e=>{if(e.key!=='Escape')return;ouvre(false);const b=B.find(b=>b.getAttribute('aria-expanded')==='true');if(b){montre(null);b.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',()=>ouvre(false));

/* Films : lus seulement à l'écran */
const F={campagne:['campagne.mp4','campagne-tel.mp4','campagne-tel.jpg'],affiche:['film.mp4','film-m.mp4','affiche-m.jpg']};
$$('.film').forEach(f=>{const v=$('video',f),b=$('.pause',f),[d,m,am]=F[v.dataset.n],t=innerWidth<=700;let voulu=!doux;v.src='video/'+(t?m:d);if(t)v.poster='video/'+am;
  v.onplay=v.onpause=()=>b.textContent=v.paused?'Lire':'Pause';b.onclick=()=>{voulu=v.paused;voulu?v.play():v.pause()};if(doux)b.textContent='Lire';
  new IntersectionObserver(([e])=>{e.isIntersecting&&voulu?v.play().catch(()=>{}):v.pause()},{threshold:.1}).observe(f)});

/* Bijoux : filtres et fiche */
const J=$('#pieces');if(J){const D=JSON.parse(J.textContent),L=$$('.cat li'),X=$$('.filtres button'),dlg=$('.fiche'),fv=$('.fv');let k=0;
  const filtre=c=>{X.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===c));L.forEach(l=>l.hidden=c!=='tout'&&l.dataset.k!==c)};
  X.forEach(b=>b.onclick=()=>{filtre(b.dataset.f);history.replaceState(null,'',b.dataset.f==='tout'?location.pathname:'#'+b.dataset.f);scrollTo(0,0)});
  const vue=(d,i)=>{const im=new Image;im.src=`img/pieces/${d.p[i]}.webp`;im.alt=d.n;fv.replaceChildren(im);$$('.fa button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};
  const fiche=(n,i=0)=>{k=(n+D.length)%D.length;const d=D[k];$('h2',dlg).textContent=d.n;$('.fm').hidden=!d.m;const fa=$('.fa');fa.replaceChildren(...(d.p.length>1?d.p.map((p,j)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Vue '+(j+1));b.innerHTML=`<img src="img/pieces/${p}.webp" alt="">`;b.onclick=()=>vue(d,j);return b}):[]));vue(d,i);if(!dlg.open){dlg.showModal();R.style.overflow='hidden'}history.replaceState(null,'','#'+d.p[i])};
  const vis=d=>{let n=k;do n=(n+d+D.length)%D.length;while(L[n].hidden);fiche(n)};
  L.forEach((l,n)=>$('button',l).onclick=()=>fiche(n));$('.fermer').onclick=()=>dlg.close();dlg.addEventListener('close',()=>{R.style.overflow='';const c=X.find(b=>b.getAttribute('aria-pressed')==='true').dataset.f;history.replaceState(null,'',c==='tout'?location.pathname:'#'+c)});
  $$('[data-d]',dlg).forEach(b=>b.onclick=()=>vis(+b.dataset.d));dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')vis(1);if(e.key==='ArrowLeft')vis(-1)});
  const lit=()=>{const h=location.hash.slice(1);if(X.some(b=>b.dataset.f===h))return filtre(h);const n=D.findIndex(d=>d.p.includes(h));if(n>=0)fiche(n,D[n].p.indexOf(h));else if(!h)filtre('tout')};addEventListener('hashchange',()=>{if(dlg.open)dlg.close();lit();scrollTo(0,0)});lit()}

/* Ouvert ou fermé, à l'heure de Janzé */
const HO={0:[],1:[],2:[[600,750],[870,1110]],4:[[600,750]],6:[[600,750],[870,1080]]};HO[3]=HO[5]=HO[2];
const NJ=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],hh=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),g=t=>p.find(x=>x.type===t).value,j=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m=+g('hour')*60+ +g('minute');
 $$(`tr[data-j~="${j}"]`).forEach(e=>e.classList.add('jour'));const o=HO[j].find(([a,b])=>m>=a&&m<b);let t;if(o)t=`Ouvert jusqu’à ${hh(o[1])}`;else{const s=HO[j].find(([a])=>a>m);if(s)t=`Fermé, ouvre à ${hh(s[0])}`;else{let d=1;while(!HO[(j+d)%7].length)d++;t=`Fermé, ouvre ${d===1?'demain':NJ[(j+d)%7]} à ${hh(HO[(j+d)%7][0][0])}`}}
 $$('.etat').forEach(e=>{e.textContent=t;e.hidden=false;e.classList.toggle('ouvert',!!o)})}

/* Formulaire : prépare un e-mail */
const fo=$('form');if(fo)fo.onsubmit=e=>{e.preventDefault();const v=n=>fo.elements[n].value.trim(),er=$('.erreur',fo),q=!v('nom')?['nom','Indiquez votre nom.']:!v('contact')?['contact','Indiquez un téléphone ou un e-mail pour vous répondre.']:!v('message')?['message','Écrivez quelques mots sur votre demande.']:null;er.hidden=!q;if(q){er.textContent=q[1];fo.elements[q[0]].focus();return}
  location.href=`mailto:${fo.dataset.mail}?subject=${encodeURIComponent('Demande de '+v('nom'))}&body=${encodeURIComponent(v('message')+'\n\n'+v('nom')+'\n'+v('contact'))}`};
})();
