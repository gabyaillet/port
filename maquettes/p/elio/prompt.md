# ELIO SANDRE, photographer portfolio in real 3D: exact recreation prompt

Build a one-page portfolio for a fictional French photographer, **Elio Sandre**. The idea that drives everything: **all of his work is printed on one single strip of paper, 117 units long. Seen from above, the strip stands on its edge and handwrites his first name, "elio". Scrolling takes the camera down between the letters, along the photos.** The front of the paper is white and carries the photographs, the back is yellow and carries words. One button unrolls the whole strip into a straight line, and writes the name again.

It must look like a real sheet of paper photographed in a studio: pale grey floor, one warm sun, true cast shadows, coloured light bouncing from the photos onto the floor. No gradients as decoration, no rounded corners, no icons, no arrows, no numbering, no uppercase labels.

## 1. Deliverable and constraints
- One `index.html`, CSS and JS inline, no build step. The only library is Three.js 0.188 (WebGLRenderer), loaded with an import map.
- All visible copy is in French, exactly as in the code below.
- Native continuous scrolling: never lock it, snap it or hijack it (it is only frozen while a photo is open).
- Must work inside a same-origin iframe. Zero console errors. No overlapping text from 360 to 2560 px wide, and at 844 x 390.

## 2. Assets (use these exact URLs, they allow cross-origin use)
Photos: `https://gabyaillet.github.io/port/maquettes/p/elio/photos/<name>.webp` (1100 px) and `https://gabyaillet.github.io/port/maquettes/p/elio/photos/<name>-g.webp` (2200 px, only loaded when a photo is opened). They are placeholders from Unsplash: replace them with your own, keep the ratios up to date in `SERIES`.

| Series | Place | Photos: name, caption (ratio) |
|---|---|---|
| La Citadelle | Calpe, Espagne, 2025 | `citadelle-1` Vue du toit (0.6664), `citadelle-2` Escalier nord (0.6773), `citadelle-3` Premier matin (0.6664), `citadelle-4` Cour intérieure (0.6664), `citadelle-5` Fenêtre sur fenêtre (0.6155), `citadelle-6` Façade, midi (0.6882), `citadelle-7` Mur et ciel (0.6664) |
| Couloir 3 | Championnats régionaux, 2024 | `couloir-1` Papillon, série 2 (0.6664), `couloir-2` Dernière longueur (0.6682), `couloir-3` Avant le départ (0.6673), `couloir-4` Finale (1.5007), `couloir-5` Entre deux courses (0.6664), `couloir-6` Plongeon (1.5007) |
| Dessert | Studio, Marseille, 2025 | `dessert-1` Deux cerises (0.8), `dessert-2` Poires, 16 h (0.6664), `dessert-3` Mandarine (0.8), `dessert-4` Raisin (0.8), `dessert-6` Une poire seule (0.6664) |
| Visages | Commandes et amis, 2022 à 2025 | `visages-1` Awa (1.4745), `visages-2` Joseph (0.8), `visages-3` Suzanne (0.6664), `visages-4` Inès (0.75), `visages-5` Camille (0.8), `visages-6` Mina, ascenseur (0.6673), `visages-7` Lou (0.6664) |
| Le Sel | Trois déserts blancs, 2023 | `sel-1` Avant l'orage (0.6664), `sel-2` Ils attendent la barque (1.5007), `sel-3` Pieds nus (0.6664), `sel-4` Lac bas (1.5007), `sel-5` Rive verte (0.6664), `sel-6` Le dernier (1.3333) |

## 3. Fonts (SIL Open Font License, self-hosted woff2)
- **Diplomata**, the wide engraved Roman: name, series titles printed on the paper, large headings, e-mail. `font-display:block`, and wait for it before drawing the printed titles.
- **Hanken Grotesk** variable 400 to 700: all small text.

## 4. Colours
Floor and page `#d8dbd9`, ink `#141311`, paper `#fbfaf5`, back of the paper `#ffc917`, labels and contact sheet `#f7f7f4`.

## 5. How it is built
1. **The name.** `MAIN` is a list of about 45 hand-placed points, joined by a centripetal Catmull-Rom curve, then resampled into 2400 equal steps storing x, y and the angle. The dot of the i is a separate small roll of paper (a spiral).
2. **The strip.** 1.7 units high, 0.044 thick: a white front, a yellow back and a white top edge. Photos and printed titles are curved patches that follow the same path, a few thousandths in front of the paper.
3. **Unrolling.** Do not interpolate positions. Multiply the angle by (1 - k) and integrate again from the anchor point: the length of the paper never changes, so it moves like paper. It lasts 2.6 s; the camera climbs, keeps the whole strip in frame, then comes down in front of the photo you were looking at. The same system runs at 55 % on opening, so the name writes itself.
4. **The camera.** Opening shot from above; then each series gets 1.75 screen heights of scroll, with 1.15 between two series where the camera rises over the letters. For 37 points per series the code searches the best distance, height and side offset from which no other fold hides the photo, then smooths the result. Keep that search: it is what makes any screen ratio work.
5. **The light.** Hemisphere light plus one shadow-casting sun that turns with the paper so the front is always lit. Contact shadow and colour bounce are painted once on a canvas and multiplied on the floor. Shadow map only refreshed when something moved, nothing is rendered when nothing changes.
6. **Opening a photo.** Clicking the paper raycasts, then the photo flies from its place on the strip to the centre, 900 ms, `cubic-bezier(.16,1,.3,1)`. Previous, next, Escape, arrow keys, focus kept inside.
7. **After the 3D.** A flat contact sheet of every photo (justified rows, also the accessible version), then a full yellow section, the back of the paper, with the biography, the details and the e-mail as wide as the screen.

## 6. Phone (width up to 760 px, or ratio under 0.8)
Wider lens (46 degrees), camera slightly further, shadow map 2048, pixel ratio capped at 1.75, series menu hidden, the label sits above the button. The opening shot always shows the whole name.

## 7. Reduced motion and no WebGL
With `prefers-reduced-motion`, no opening animation, no smoothing, the paper switches at once. Without WebGL the 3D track is hidden and the contact sheet stands alone.

## 8. Reference code
This is the complete reference. Reproduce it exactly, then change only the names, texts, photos and, if you want another first name, the points in `MAIN` (keep the curve continuous, and move the series starts in `DEBUT` so that each title begins after a crossing).

```html
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Elio Sandre, photographe</title>
<meta name="description" content="Tout le travail d'Elio Sandre tient sur une seule bande de papier. Vue du dessus, elle écrit son prénom.">
<meta name="theme-color" content="#d8dbd9">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M0 0h32v32H0z' fill='%23ffc917'/><path d='M7 18c9 0 14-4 13-9-1-4-9-3-10 6-1 8 9 11 15 4' fill='none' stroke='%23141311' stroke-width='3.200' stroke-linecap='round'/></svg>">
<link rel="preload" href="https://gabyaillet.github.io/port/maquettes/p/elio/fonts/Diplomata-400.woff2" as="font" type="font/woff2" crossorigin>
<script type="importmap">{"imports":{"three":"https://gabyaillet.github.io/port/maquettes/p/lib/three/three.module.min.js"}}</script>
<style>
@font-face{font-family:Diplomata;src:url(https://gabyaillet.github.io/port/maquettes/p/elio/fonts/Diplomata-400.woff2) format('woff2');font-display:block}
@font-face{font-family:Hanken;src:url(https://gabyaillet.github.io/port/maquettes/p/elio/fonts/HankenGrotesk-400-700.woff2) format('woff2');font-weight:400 700;font-display:swap}
:root{--sol:#d8dbd9;--encre:#141311;--jaune:#ffc917;--m:28px;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;margin:0}
html{background:var(--sol);-webkit-text-size-adjust:100%}
body{font:400 clamp(15px,.84vw,22px)/1.45 Hanken,system-ui,sans-serif;color:var(--encre);overflow-x:clip;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
a{color:inherit}
:focus-visible{outline:2.500px solid var(--encre);outline-offset:4px}
.dip{font-family:Diplomata,Georgia,serif;font-weight:400;line-height:1.08}
.vh{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
#piste{position:relative}
#scene{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:var(--sol)}
#scene canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 1.200s;touch-action:pan-y}
#scene.pret canvas{opacity:1}
/* accueil */
#accueil{position:absolute;inset:0;pointer-events:none;transition:opacity .5s,visibility .5s}
#accueil>*{pointer-events:auto}
#accueil h1{position:absolute;left:var(--m);top:16px;font-size:clamp(20px,1.900vw,46px)}
#accueil .mot{position:absolute;left:var(--m);bottom:24px;width:min(33em,58vw);text-wrap:balance}
.passe #accueil{opacity:0;visibility:hidden}
/* barre */
#haut{position:absolute;right:var(--m);top:8px;display:flex;gap:26px;z-index:3}
#haut a,#haut button{padding:11px 0;font-weight:600;text-decoration:none;background:linear-gradient(currentColor,currentColor) no-repeat 0 calc(100% - 9px)/0 2px;transition:background-size .4s var(--ease)}
@media (hover:hover){#haut a:hover,#haut button:hover{background-size:100% 2px}}
#plier{position:absolute;right:var(--m);bottom:22px;z-index:3;min-height:48px;padding:12px 20px;font-weight:700;background:var(--encre);color:#fff;transition:background .3s,color .3s}
@media (hover:hover){#plier:hover{background:var(--jaune);color:var(--encre)}}
#plier:disabled{opacity:.4}
#scene::before{content:"";position:absolute;inset:0 0 auto;height:58px;background:rgba(247,247,244,.975);z-index:1;transform:translateY(-101%);transition:transform .6s var(--ease)}
#scene.passe::before{transform:none}
/* cartel de la série */
#cartel{position:absolute;left:var(--m);bottom:22px;width:min(22em,calc(100vw - 2*var(--m)));padding:13px 17px 15px;background:#f7f7f4;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .4s,transform .7s var(--ease),visibility .4s}
#cartel.la{opacity:1;visibility:visible;transform:none}
#scene.bouge #cartel{opacity:0;visibility:hidden}
#cartel h2{font:700 1em/1.4 Hanken,sans-serif}
#cartel p+p{margin-top:4px}
#series{position:absolute;z-index:2;left:var(--m);top:8px;display:flex;gap:22px;opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s}
.passe #series{opacity:1;visibility:visible}
#series button{padding:11px 0;font-weight:600;opacity:.45;transition:opacity .3s}
#series [aria-current=true],#series button:hover{opacity:1}
/* photo ouverte */
#vue{position:fixed;inset:0;z-index:20;visibility:hidden;background:rgba(216,219,217,0);transition:background .5s,visibility 0s .5s}
#vue.la{visibility:visible;background:rgba(216,219,217,.97);transition:background .5s}
#vue img{position:absolute;left:0;top:0;transform-origin:0 0;box-shadow:0 2px 3px rgba(20,19,17,.16),0 24px 50px -18px rgba(20,19,17,.4);will-change:transform}
#vue .bas{position:absolute;left:var(--m);right:var(--m);bottom:16px;display:flex;align-items:center;gap:24px;opacity:0;transition:opacity .4s}
#vue.la .bas{opacity:1;transition-delay:.25s}
#vue .bas p{margin-right:auto}
#vue .bas button{min-height:44px;font-weight:700}
/* planche contact, puis verso jaune */
#planche{padding:clamp(90px,11vw,190px) var(--m);background:#f7f7f4;position:relative}
#planche h2{font-size:clamp(34px,5.600vw,112px);max-width:12em;text-wrap:balance}
#planche .bande{margin-top:clamp(44px,5vw,90px);border-top:2px solid;padding-top:12px;display:grid;grid-template-columns:minmax(0,3fr) minmax(0,9fr);gap:24px}
#planche h3{font:700 1em/1.4 Hanken,sans-serif}
#planche .photos{display:flex;gap:12px;align-items:flex-start}
#planche .photos button{flex:var(--r) 1 0;min-width:0;aspect-ratio:var(--r);overflow:hidden;background:var(--c)}
#planche img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s var(--ease)}
@media (hover:hover){#planche .photos button:hover img{transform:scale(1.05)}}
#verso{background:var(--jaune);padding:clamp(90px,11vw,190px) var(--m) 28px;position:relative}
#verso .grand{font-size:clamp(30px,5.300vw,108px);max-width:14em;text-wrap:balance}
#verso .cols{display:grid;grid-template-columns:repeat(12,1fr);gap:36px 24px;margin-top:clamp(50px,6vw,110px)}
#verso .bio{grid-column:1/7;font-size:clamp(18px,1.450vw,30px);line-height:1.42;text-wrap:pretty}#verso .bio p+p{margin-top:.9em}
#verso dl{grid-column:8/13}#verso dl div{display:grid;grid-template-columns:7em 1fr;padding:10px 0;border-top:2px solid}#verso dl div:last-child{border-bottom:2px solid}#verso dd{margin:0;font-weight:600}
#ecrire{display:block;margin-top:clamp(80px,10vw,180px);white-space:nowrap;text-decoration:none;line-height:1.250;background:linear-gradient(currentColor,currentColor) no-repeat 0 92%/0 .05em;transition:background-size .8s var(--ease)}
@media (hover:hover){#ecrire:hover{background-size:100% .05em}}
#verso .pied{display:flex;flex-wrap:wrap;gap:10px 30px;justify-content:space-between;margin-top:clamp(40px,5vw,80px)}
@media (max-width:900px){#accueil h1{max-width:9em}}
@media (max-width:760px){
:root{--m:18px}
#haut{gap:18px;top:8px}#haut a:first-child{display:none}
#accueil h1{top:18px;font-size:19px;max-width:9em}
#accueil .mot{bottom:84px;width:auto;right:var(--m)}
#series{display:none}
#cartel{bottom:82px;width:auto;right:var(--m)}
#plier{left:var(--m);right:auto;bottom:18px}
#planche .bande{grid-template-columns:1fr}
#planche .photos{flex-wrap:wrap;gap:8px}#planche .photos button{flex:1 1 auto;height:36vw}
#verso .bio,#verso dl{grid-column:1/13}
#vue .bas{gap:16px;flex-wrap:wrap}#vue .bas p{width:100%}
}
@media (max-height:520px){#cartel p,#accueil .mot{display:none}}
.sansgl #piste{display:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01s!important;transition-delay:0s!important}}
</style>
</head>
<body>
<main>
<div id="piste"><div id="scene">
<div id="accueil"><h1 class="dip">Elio Sandre, photographe</h1><p class="mot">Tout mon travail tient sur une seule bande de papier. Vue d'ici, elle écrit mon prénom. Descendez vous promener entre les lettres.</p></div>
<div id="series" role="group" aria-label="Séries"></div>
<nav id="haut" aria-label="Principal"><a href="#planche">Toutes les photos</a><a href="#verso">À propos</a><a href="#ecrire">Écrire</a></nav>
<div id="cartel" aria-live="polite"></div>
<button id="plier">Dérouler le papier</button>
</div></div>
<section id="planche"><h2 class="dip">Toutes les photos, à plat</h2></section>
<section id="verso">
<p class="grand dip">Au dos du papier, il y a celui qui l'a rempli.</p>
<div class="cols"><div class="bio"><p>Elio Sandre photographie des lieux vides, des gens pressés et des fruits. Il a appris dans un laboratoire de tirage à Marseille, où il a passé quatre ans à regarder les photos des autres sortir de la machine, en rouleaux.</p><p>Il travaille en lumière naturelle dès que possible, livre peu d'images et tire tout lui-même, sur papier mat.</p></div>
<dl><div><dt>Commandes</dt><dd>Architecture, portrait, nature morte</dd></div><div><dt>Tirages</dt><dd>Signés, 12 exemplaires par image</dd></div><div><dt>Atelier</dt><dd>14 rue des Trois-Rouleaux, Marseille</dd></div><div><dt>Téléphone</dt><dd>04 00 00 00 00</dd></div></dl></div>
<a id="ecrire" class="dip" href="mailto:elio@sandre.example">elio@sandre.example</a>
<div class="pied"><span>Photos d'exemple, voir les licences</span><a href="#">Remonter au prénom</a></div>
</section>
</main>
<div id="vue" role="dialog" aria-modal="true" aria-label="Photo"><img alt=""><div class="bas"><p></p><button data-v="-1">Précédente</button><button data-v="1">Suivante</button><button data-v="0">Fermer</button></div></div>
<script type="module">
import * as T from 'three';
const SERIES=[{"k":"citadelle","nom":"La Citadelle","lieu":"Calpe, Espagne, 2025","txt":"Une semaine dans un immeuble rouge, sans croiser personne. Les murs ont fini par poser.","ph":[{"n":"citadelle-1","r":0.6664,"c":"#765c66","l":"Vue du toit"},{"n":"citadelle-2","r":0.6773,"c":"#ac6860","l":"Escalier nord"},{"n":"citadelle-3","r":0.6664,"c":"#958ea9","l":"Premier matin"},{"n":"citadelle-4","r":0.6664,"c":"#bb7b71","l":"Cour intérieure"},{"n":"citadelle-5","r":0.6155,"c":"#9e5251","l":"Fenêtre sur fenêtre"},{"n":"citadelle-6","r":0.6882,"c":"#8b5555","l":"Façade, midi"},{"n":"citadelle-7","r":0.6664,"c":"#796882","l":"Mur et ciel"}]},{"k":"couloir","nom":"Couloir 3","lieu":"Championnats régionaux, 2024","txt":"Trois jours au bord du bassin, toujours au même couloir, pour ne garder que l'eau et la fatigue.","ph":[{"n":"couloir-1","r":0.6664,"c":"#47898a","l":"Papillon, série 2"},{"n":"couloir-2","r":0.6682,"c":"#6a8a80","l":"Dernière longueur"},{"n":"couloir-3","r":0.6673,"c":"#759fad","l":"Avant le départ"},{"n":"couloir-4","r":1.5007,"c":"#175374","l":"Finale"},{"n":"couloir-5","r":0.6664,"c":"#6f8a80","l":"Entre deux courses"},{"n":"couloir-6","r":1.5007,"c":"#73b0c7","l":"Plongeon"}]},{"k":"dessert","nom":"Dessert","lieu":"Studio, Marseille, 2025","txt":"Des fruits du marché, une seule lampe, et l'interdiction d'y toucher avant la photo.","ph":[{"n":"dessert-1","r":0.8,"c":"#afd8cc","l":"Deux cerises"},{"n":"dessert-2","r":0.6664,"c":"#746a60","l":"Poires, 16 h"},{"n":"dessert-3","r":0.8,"c":"#6cbfe7","l":"Mandarine"},{"n":"dessert-4","r":0.8,"c":"#c4d096","l":"Raisin"},{"n":"dessert-6","r":0.6664,"c":"#827657","l":"Une poire seule"}]},{"k":"visages","nom":"Visages","lieu":"Commandes et amis, 2022 à 2025","txt":"Des portraits faits en moins de dix minutes. Après, les gens commencent à poser.","ph":[{"n":"visages-1","r":1.4745,"c":"#5f4b80","l":"Awa"},{"n":"visages-2","r":0.8,"c":"#304767","l":"Joseph"},{"n":"visages-3","r":0.6664,"c":"#b0662d","l":"Suzanne"},{"n":"visages-4","r":0.75,"c":"#44473c","l":"Inès"},{"n":"visages-5","r":0.8,"c":"#8e4337","l":"Camille"},{"n":"visages-6","r":0.6673,"c":"#3c3525","l":"Mina, ascenseur"},{"n":"visages-7","r":0.6664,"c":"#886f4d","l":"Lou"}]},{"k":"sel","nom":"Le Sel","lieu":"Trois déserts blancs, 2023","txt":"Marcher jusqu'à ce que l'horizon ne serve plus à rien, puis demander à quelqu'un de continuer.","ph":[{"n":"sel-1","r":0.6664,"c":"#6182ba","l":"Avant l'orage"},{"n":"sel-2","r":1.5007,"c":"#8eafcf","l":"Ils attendent la barque"},{"n":"sel-3","r":0.6664,"c":"#909aac","l":"Pieds nus"},{"n":"sel-4","r":1.5007,"c":"#6693b6","l":"Lac bas"},{"n":"sel-5","r":0.6664,"c":"#959c99","l":"Rive verte"},{"n":"sel-6","r":1.3333,"c":"#9baab0","l":"Le dernier"}]}];
const $=s=>document.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,io=t=>t*t*t*(t*(t*6-15)+10);
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches,scene2=$('#scene'),racine=document.documentElement;

/* ================= 1. le prénom, écrit d'un seul trait ================= */
const MAIN=[[-2.2,1.2],[-.6,.9],[1.2,1.6],[2.7,3],[3,4.5],[1.9,5.2],[.6,4.3],[.3,2.4],[1.1,.6],[3,.1],[5.2,1.6],[7.2,5],[8.4,8.8],[8.1,11],[6.9,11.2],[6.1,9.4],[5.9,5.4],[6.4,1.6],[7.9,.1],[9.7,1.2],[10.9,3.4],[11.3,4.9],[11.95,5.35],[12.55,4.6],[12.6,3.2],[12.7,1.3],[13.7,.1],[15.3,.9],[16.6,2.9],[18.1,4.6],[20.3,4.7],[21.5,2.8],[20.8,.6],[18.8,-.2],[17,.8],[16.3,2.9],[17.1,5],[19.3,6],[22.3,5.3],[24.9,4.6],[26.7,2.8],[25.9,.2],[21.5,-1.9],[14.5,-2.7],[7,-2.6],[1,-3]];
const N=2400,HAUT=1.7,EP=.022;let LONG=0;
const base={x:new Float32Array(N+1),y:new Float32Array(N+1),a:new Float32Array(N+1)};
(function trace(){const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),E=[[2*MAIN[0][0]-MAIN[1][0],2*MAIN[0][1]-MAIN[1][1]],...MAIN];const n=MAIN.length;E.push([2*MAIN[n-1][0]-MAIN[n-2][0],2*MAIN[n-1][1]-MAIN[n-2][1]]);const Q=[];
 for(let i=1;i<E.length-2;i++)for(let k=0;k<80;k++){const [p0,p1,p2,p3]=[E[i-1],E[i],E[i+1],E[i+2]],t0=0,t1=Math.sqrt(d(p0,p1)),t2=t1+Math.sqrt(d(p1,p2)),t3=t2+Math.sqrt(d(p2,p3)),t=t1+(t2-t1)*k/80,L=(a,b,ta,tb)=>[((tb-t)*a[0]+(t-ta)*b[0])/(tb-ta),((tb-t)*a[1]+(t-ta)*b[1])/(tb-ta)];const A=L(p0,p1,t0,t1),B=L(p1,p2,t1,t2),C=L(p2,p3,t2,t3);Q.push(L(L(A,B,t0,t2),L(B,C,t1,t3),t1,t2))}
 Q.push(MAIN[n-1]);const D=[0];for(let i=1;i<Q.length;i++)D.push(D[i-1]+d(Q[i-1],Q[i]));LONG=D[D.length-1];let j=0;for(let i=0;i<=N;i++){const s=LONG*i/N;while(j<D.length-2&&D[j+1]<s)j++;const t=(s-D[j])/(D[j+1]-D[j]);base.x[i]=lerp(Q[j][0],Q[j+1][0],t);base.y[i]=lerp(Q[j][1],Q[j+1][1],t)}
 let p=0;for(let i=0;i<=N;i++){const a=Math.max(0,i-1),b=Math.min(N,i+1);let q=Math.atan2(base.y[b]-base.y[a],base.x[b]-base.x[a]);while(q-p>Math.PI)q-=2*Math.PI;while(q-p<-Math.PI)q+=2*Math.PI;base.a[i]=p=q}
 for(let r=0;r<6;r++){const c=base.a.slice();for(let i=1;i<N;i++)base.a[i]=(c[i-1]+2*c[i]+c[i+1])/4}})();
/* le papier courant : déroulé de 0 (prénom) à 1 (ligne droite). On déroule la courbure, donc la longueur ne change jamais. */
const P={x:base.x.slice(),y:base.y.slice(),a:base.a.slice()},ANCRE=Math.round(N*.47);let deroule=0;
function deroulePapier(k){deroule=k;const ds=LONG/N;if(!k){P.x.set(base.x);P.y.set(base.y);P.a.set(base.a);return}for(let i=0;i<=N;i++)P.a[i]=base.a[i]*(1-k);const x0=lerp(base.x[ANCRE],0,k),y0=lerp(base.y[ANCRE],0,k);P.x[ANCRE]=x0;P.y[ANCRE]=y0;for(let i=ANCRE+1;i<=N;i++){const a=(P.a[i]+P.a[i-1])/2;P.x[i]=P.x[i-1]+Math.cos(a)*ds;P.y[i]=P.y[i-1]+Math.sin(a)*ds}for(let i=ANCRE-1;i>=0;i--){const a=(P.a[i]+P.a[i+1])/2;P.x[i]=P.x[i+1]-Math.cos(a)*ds;P.y[i]=P.y[i+1]-Math.sin(a)*ds}}
const pt=[0,0,0];function sur(s,o=pt){const f=clamp(s/LONG)*N,i=Math.min(N-1,Math.floor(f)),t=f-i;o[0]=lerp(P.x[i],P.x[i+1],t);o[1]=lerp(P.y[i],P.y[i+1],t);o[2]=lerp(P.a[i],P.a[i+1],t);return o}

/* ================= 2. mise en page de la bande ================= */
const DEBUT=[3.4,20.5,39.5,60.900,87.7],ECART=.3,PH=1.24,places=[];/* chaque série : son titre imprimé, puis ses photos */
const largeurTitre={};function miseEnPage(ctx){SERIES.forEach((S,i)=>{let s=DEBUT[i];const ht=i==2?.34:.44;ctx.font='100px Diplomata';S.lt=ctx.measureText(S.nom).width/100*ht;S.ht=ht;S.s0=s;s+=S.lt+.55;S.ph.forEach((p,j)=>{const h=p.r>1?1.12:PH;p.h=h;p.w=h*p.r;p.s=s;p.serie=i;p.j=j;s+=p.w+(i==2?.2:ECART);places.push(p)});S.s1=s-.25;S.a=S.s0+(tel?(i==2?1.35:.5):Math.min(S.lt*.55,1.5));S.b=S.s1-(i==2?.8:.55)})}

/* ================= 3. la scène ================= */
let R,scene,cam,soleil,feuilles=[],sol,solMat,W=0,H=0,tel=false,sansGL=false;
const JAUNE='#ffc917';
/* bande courbe entre s0 et s1, de h0 à h1, côté recto (+1) ou verso (-1), décollée de e */
function bande(s0,s1,h0,h1,cote,e,seg,inverse){const n=seg||Math.max(2,Math.ceil((s1-s0)/LONG*N/2)),g=new T.BufferGeometry(),v=new Float32Array((n+1)*6),u=new Float32Array((n+1)*4),nn=new Float32Array((n+1)*6),id=[];
 for(let i=0;i<=n;i++){const x=inverse?1-i/n:i/n;u.set([x,0,x,1],i*4);if(i<n){const a=i*2;cote>0?id.push(a,a+2,a+1,a+1,a+2,a+3):id.push(a,a+1,a+2,a+1,a+3,a+2)}}
 g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('normal',new T.BufferAttribute(nn,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(id);g.d={s0,s1,h0,h1,cote,e,n};pose(g);return g}
function pose(g){const {s0,s1,h0,h1,cote,e,n}=g.d,v=g.attributes.position.array,nn=g.attributes.normal.array;for(let i=0;i<=n;i++){sur(lerp(s0,s1,i/n));const nx=Math.sin(pt[2])*cote,nz=Math.cos(pt[2])*cote,x=pt[0]+nx*e,z=-pt[1]+nz*e,k=i*6;v[k]=v[k+3]=x;v[k+2]=v[k+5]=z;v[k+1]=h0;v[k+4]=h1;nn[k]=nn[k+3]=nx;nn[k+2]=nn[k+5]=nz;nn[k+1]=nn[k+4]=0}g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;g.computeBoundingSphere()}
function tranche(){const n=N/2,g=new T.BufferGeometry(),v=new Float32Array((n+1)*6),nn=new Float32Array((n+1)*6),id=[];for(let i=0;i<=n;i++){nn[i*6+1]=nn[i*6+4]=1;if(i<n){const a=i*2;id.push(a,a+2,a+1,a+1,a+2,a+3)}}g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('normal',new T.BufferAttribute(nn,3));g.setIndex(id);g.d={tr:1,n};poseTranche(g);return g}
function poseTranche(g){const v=g.attributes.position.array,n=g.d.n;for(let i=0;i<=n;i++){sur(i/n*LONG);const nx=Math.sin(pt[2]),nz=Math.cos(pt[2]),k=i*6;v[k]=pt[0]+nx*EP;v[k+2]=-pt[1]+nz*EP;v[k+3]=pt[0]-nx*EP;v[k+5]=-pt[1]-nz*EP;v[k+1]=v[k+4]=HAUT}g.attributes.position.needsUpdate=true;g.computeBoundingSphere()}
/* un texte imprimé sur le papier */
function texte(t,ht,coul){const k=tel?150:220,c=document.createElement('canvas'),x=c.getContext('2d');const px=Math.min(k,4000/(t.length*1.15))/ht*ht;x.font=`${px}px Diplomata`;const w=x.measureText(t).width;c.width=Math.ceil(w+8);c.height=Math.ceil(px*1.45);x.font=`${px}px Diplomata`;x.fillStyle=coul;x.textBaseline='alphabetic';x.fillText(t,4,px*1.08);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return{m,w:c.width/px*ht,h:c.height/px*ht}}
const chargeur=new T.TextureLoader();
function mat(o){return new T.MeshLambertMaterial(o)}
function construit(){scene=new T.Scene();scene.background=new T.Color('#d8dbd9');scene.fog=new T.Fog('#d8dbd9',70,190);cam=new T.PerspectiveCamera(38,1,.05,200);
 scene.add(new T.HemisphereLight('#ffffff','#e6e2d8',2.5));soleil=new T.DirectionalLight('#fff1da',1.45);soleil.castShadow=true;const q=tel?2048:4096;soleil.shadow.mapSize.set(q,q);const sc=soleil.shadow.camera;sc.left=-24;sc.right=24;sc.top=17;sc.bottom=-17;sc.near=1;sc.far=90;soleil.shadow.bias=-.0006;soleil.shadow.normalBias=.012;soleil.shadow.radius=3.5;scene.add(soleil,soleil.target);
 const aj=(g,m,o,r)=>{const x=new T.Mesh(g,m);x.castShadow=!!o;x.receiveShadow=true;x.frustumCulled=true;if(r)x.renderOrder=r;scene.add(x);feuilles.push(x);return x};
 aj(bande(0,LONG,0,HAUT,1,EP,N/2),mat({color:'#fbfaf5'}),1);aj(bande(0,LONG,0,HAUT,-1,EP,N/2),mat({color:JAUNE}),1);aj(tranche(),mat({color:'#ffffff'}),0);
 /* recto : titres et photos */
 SERIES.forEach((S,i)=>{const t=texte(S.nom,S.ht,'#141311');aj(bande(S.s0,S.s0+t.w,.62,.62+t.h,1,EP+.004),mat({map:t.m,transparent:true,depthWrite:false}),0,2)});
 for(const p of places){const m=mat({color:p.c}),x=aj(bande(p.s,p.s+p.w,(HAUT-p.h)/2+.02,(HAUT+p.h)/2+.02,1,EP+.005),m,0,1);x.photo=p;p.mesh=x}
 /* verso : le texte court à l'envers de la bande */
 const dos=(t,ht,s,y)=>{const x=texte(t,ht,'#141311');aj(bande(s-x.w,s,y,y+x.h,-1,EP+.004,0,true),mat({map:x.m,transparent:true,depthWrite:false}),0,2);return x.w};
 const w=dos('photographe',.92,112.9,.26);dos('à Marseille',.92,112.9-w-1.3,.26);dos('bonjour',.98,12.4,.24);dos('fragile',.98,34.4,.24);dos('ne pas plier',.98,78.2,.24);
 point=rouleau();scene.add(point);
 sol=new T.Mesh(new T.PlaneGeometry(400,400),mat({color:'#d0d4d2'}));sol.rotation.x=-Math.PI/2;sol.receiveShadow=true;scene.add(sol);
 const b=new T.Mesh(new T.PlaneGeometry(44,28),new T.MeshBasicMaterial({map:cuitLeSol(),transparent:true,depthWrite:false,fog:false,blending:T.MultiplyBlending,premultipliedAlpha:true}));b.rotation.x=-Math.PI/2;b.position.set(11.500,.004,-4);b.renderOrder=-1;solMat=b.material;scene.add(b)}
/* le point du i : le bout de rouleau qui reste */
let point;function rouleau(){const g=new T.Group,n=420,tours=6,faces=[[],[],[]],h=1.25,q=.035,P3=(i,d)=>{const t=i/n,a=t*tours*2*Math.PI,r=.14+t*.52+d;return[Math.cos(a)*r,Math.sin(a)*r]};for(const [k,d,sens] of [[0,q/2,1],[1,-q/2,-1]]){const v=[],id=[];for(let i=0;i<=n;i++){const [x,z]=P3(i,d);v.push(x,0,z,x,h,z);if(i<n){const a=i*2;sens>0?id.push(a,a+1,a+2,a+1,a+3,a+2):id.push(a,a+2,a+1,a+1,a+2,a+3)}}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(id);b.computeVertexNormals();const m=new T.Mesh(b,mat({color:k?JAUNE:'#fbfaf5'}));m.castShadow=m.receiveShadow=true;g.add(m)}
 const v=[],id=[];for(let i=0;i<=n;i++){const [x,z]=P3(i,q/2),[X,Z]=P3(i,-q/2);v.push(x,h,z,X,h,Z);if(i<n){const a=i*2;id.push(a,a+1,a+2,a+1,a+3,a+2)}}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(id);b.computeVertexNormals();g.add(new T.Mesh(b,mat({color:'#fff',side:T.DoubleSide})));g.position.set(11.95,0,-7.8);return g}
/* le sol est cuit une fois : contact du papier, et couleurs qui rebondissent */
function cuitLeSol(){const k=tel?28:46,c=document.createElement('canvas');c.width=44*k;c.height=28*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.lineCap='round';x.lineJoin='round';const X=v=>(v+10.5)*k,Y=v=>(18-v)*k;
 const trait=(s0,s1,dec,coul,lmax,al,n)=>{for(let j=0;j<n;j++){const l=lmax*Math.pow(1-j/n,1.6)+.05;x.beginPath();const a=Math.floor(s0/LONG*N),b=Math.ceil(s1/LONG*N);for(let i=a;i<=b;i+=4){const px=base.x[i]+Math.sin(base.a[i])*dec,py=base.y[i]-Math.cos(base.a[i])*dec;i==a?x.moveTo(X(px),Y(py)):x.lineTo(X(px),Y(py))}x.strokeStyle=coul;x.globalAlpha=al;x.lineWidth=l*k;x.stroke()}x.globalAlpha=1};
 x.globalCompositeOperation='multiply';trait(0,LONG,-.3,'#ffd84a',1.1,.03,14);for(const p of places)trait(p.s,p.s+p.w,.34,p.c,1,.02,12);trait(0,LONG,0,'#8d908e',1.1,.045,16);trait(0,LONG,0,'#55524c',.16,.10,4);{const g=x.createRadialGradient(X(11.95),Y(7.8),.4*k,X(11.95),Y(7.8),1.2*k);g.addColorStop(0,'rgba(90,86,80,.5)');g.addColorStop(1,'rgba(90,86,80,0)');x.fillStyle=g;x.fillRect(X(10),Y(10),4.2*k,4.8*k)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
let aCharger=[];function chargePhotos(){const v=[...places];const suite=()=>{const p=v.shift();if(!p)return;chargeur.load(`https://gabyaillet.github.io/port/maquettes/p/elio/photos/${p.n}.webp`,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;p.mesh.material.map=t;p.mesh.material.color.set('#ffffff');p.mesh.material.needsUpdate=true;sale=3;suite()},0,suite)};for(let i=0;i<6;i++)suite()}

/* ================= 4. le parcours : une pose de caméra pour chaque point du défilement ================= */
/* pour chaque point du parcours on cherche où se mettre : le plus loin possible, sans qu'un autre pli du papier passe devant */
const REGARD=.80,BASSE=.42,PAS=36,OBL=[-.75,-.7,-.7,-.55,-.7],plans=[];
function libre(cx,cy,h,s,marge){sur(s);const tx=pt[0],ty=pt[1],dx=cx-tx,dy=cy-ty;for(let i=0;i<N;i+=6){const S=i/N*LONG;const x1=base.x[i]-tx,y1=base.y[i]-ty,j=Math.min(N,i+6),x2=base.x[j]-tx,y2=base.y[j]-ty;const px=base.x[i]-cx,py=base.y[i]-cy;if(px*px+py*py<marge*marge&&h<2.1)return false;if(Math.abs(S-s)<.5)continue;const ex=x2-x1,ey=y2-y1,k=dx*ey-dy*ex;if(!k)continue;const t=(x1*ey-y1*ex)/k,q=(x1*dy-y1*dx)/k;if(t>.02&&t<1&&q>=0&&q<=1&&BASSE+(h-BASSE)*t<HAUT+.1)return false}return true}
function repere(){plans.length=0;const gd=deroule;if(gd)deroulePapier(0);const large=W/H;SERIES.forEach((S,i)=>{const L=[];for(let k=0;k<=PAS;k++){const s=lerp(S.a,S.b,k/PAS);let m=null,c0=1e9;for(let d=1.7;d<=(tel?4.3:3.5);d+=.15)for(let h=1.5;h<=4.2;h+=.15)for(const o of [OBL[i],OBL[i]*.5,0,.5]){const [x,y,a]=sur(s,[0,0,0]),cx=x+Math.sin(a)*d+Math.cos(a)*o,cy=y-Math.cos(a)*d+Math.sin(a)*o;const c=Math.abs(d-(tel?3.700:3.05))*1.5+Math.abs(h-1.75)*1.1+Math.abs(o-OBL[i])*.5;if(c>=c0)continue;const w=tel?.8:1.1;if(libre(cx,cy,h,s,.55)&&libre(cx,cy,h,Math.max(0,s-w),.55)&&libre(cx,cy,h,Math.min(LONG,s+w),.55)){c0=c;m=[d,h,o]}}L.push(m||[1.8,2.6,0])}
 for(let r=0;r<14;r++){const c=L.map(x=>[...x]);for(let k=0;k<=PAS;k++)for(let q=0;q<3;q++)L[k][q]=(c[Math.max(0,k-1)][q]+2*c[k][q]+c[Math.min(PAS,k+1)][q])/4}plans.push(L)});if(gd)deroulePapier(gd)}
const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3,D=new T.Vector3,camP=new T.Vector3,camC=new T.Vector3;
function poseSerie(i,t,pos,cib){const S=SERIES[i],f=t*PAS,k=Math.min(PAS-1,Math.floor(f)),g=f-k,[d,h,o]=[0,1,2].map(q=>lerp(plans[i][k][q],plans[i][k+1][q],g));sur(lerp(S.a,S.b,t));const sa=Math.sin(pt[2]),ca=Math.cos(pt[2]);cib.set(pt[0],REGARD,-pt[1]);pos.set(pt[0]+sa*d+ca*o,h,-pt[1]+ca*d-sa*o)}
function poseHaut(pos,cib){const e=W/H,l=tel?31/e:Math.max(20,30.2/e);/* le prénom entier, vu d'en haut, un peu de biais */const dist=l/(2*Math.tan(cam.fov*Math.PI/360));cib.set(12.2,0,tel?-3.2:-2.75);const a=tel?1.180:1.02;pos.set(12.2+(tel?0:-1.2),Math.sin(a)*dist,cib.z+Math.cos(a)*dist)}
const LS=1.75,LT=1.15,TOTAL=LT+SERIES.length*LS+(SERIES.length-1)*LT+LT+.25;/* en hauteurs d'écran */
function posePapier(u,pos,cib){let x=u;if(x<=0){poseHaut(pos,cib);return-1}
 for(let i=0;i<=SERIES.length;i++){if(x<LT){const t=io(x/LT);if(i==0)poseHaut(A,B);else poseSerie(i-1,1,A,B);if(i==SERIES.length)poseHaut(C,D);else poseSerie(i,0,C,D);pos.lerpVectors(A,C,t);cib.lerpVectors(B,D,t);if(i>0&&i<SERIES.length)pos.y+=Math.sin(Math.PI*t)*5.2;return t>.5?(i==SERIES.length?-1:i):i-1}x-=LT;if(i==SERIES.length){poseHaut(pos,cib);return-1}if(x<LS){poseSerie(i,x/LS,pos,cib);return i}x-=LS}
 poseHaut(pos,cib);return-1}
const PA=4.2,PB=()=>SERIES[4].s1-.4,sPlat=u=>lerp(PA,PB(),clamp((u-LT*.5)/(TOTAL-LT))),uPlat=s=>LT*.5+clamp((s-PA)/(PB()-PA))*(TOTAL-LT);
function posePlat(u,pos,cib){const s=sPlat(u);const x=P.x[0]+s,d=HAUT/(tel?.42:.56)/(2*Math.tan(cam.fov*Math.PI/360));pos.set(x-.5,HAUT/2+1.1,d-P.y[0]);cib.set(x,HAUT/2-.05,-P.y[0]);let q=-1;SERIES.forEach((S,i)=>{if(s>S.s0-2)q=i});return q}
const debutSerie=i=>LT+i*(LS+LT);

/* ================= 5. boucle ================= */
let u=0,ouvert=false,plat=0,cible=0,sale=3,serie=-2,T0=0,entree=reduit?1:0,souris=[0,0],sx=0,sy=0,ku=0,vuK=-1,vuU=-9;
/* le soleil tourne avec le papier, comme sur un cadran, pour que le recto reste éclairé */
let az=[];function azimuts(){const A0=2.2,nr=s=>Math.PI/2-base.a[Math.round(clamp(s/LONG)*N)]+.62,pres=(v,w)=>v+Math.round((w-v)/(2*Math.PI))*2*Math.PI;let p=A0;az=[[A0,A0]];SERIES.forEach(S=>{const a=pres(nr(S.a+.5),p),b=a+(nr(S.b-.5)-nr(S.a+.5));az.push([a,b]);p=b});const f=pres(A0,p);az.push([f,f])}
function soleille(u,p){let a,h=.88,x=u;for(let i=0;i<=SERIES.length+1;i++){if(x<LT||i==SERIES.length+1){a=az[Math.min(i,6)][0];if(i<=SERIES.length){const t=io(clamp(x/LT));a=lerp(az[i][1],az[i+1][0],t);if(i==0)h=lerp(.72,.88,t);if(i==SERIES.length)h=lerp(.88,.72,t)}else h=.72;break}x-=LT;if(i<SERIES.length&&x<LS){a=lerp(az[i+1][0],az[i+1][1],x/LS);break}x-=LS}a=lerp(a,2.2,p);soleil.target.position.set(cible3.x,0,cible3.z);soleil.position.set(cible3.x+Math.cos(a)*Math.cos(h)*40,Math.sin(h)*40,cible3.z+Math.sin(a)*Math.cos(h)*40);soleil.target.updateMatrixWorld()}const cible3=new T.Vector3(11,0,-4);
function taille(){const w0=W;W=scene2.clientWidth;H=scene2.clientHeight;tel=W<=760||W/H<.8;if(!sansGL){R.setPixelRatio(Math.min(devicePixelRatio||1,tel?1.75:1.6));R.setSize(W,H,false);cam.aspect=W/H;cam.fov=tel?46:38;cam.updateProjectionMatrix();repere()}$('#piste').style.height=(TOTAL+1)*H+'px';const a=$('#ecrire');a.style.cssText='font-size:100px;display:inline-block';const w=a.getBoundingClientRect().width;a.style.cssText=`font-size:${(document.documentElement.clientWidth-2*(tel?18:28))/w*100}px`;sale=3}
function boucle(n){requestAnimationFrame(boucle);if(document.hidden)return;const dt=Math.min(.05,(n-T0)/1000||.016);T0=n;const top=scene2.getBoundingClientRect().top;if(top<-H||top>H)return;
 const v=clamp(scrollY/H,0,TOTAL),k=1-Math.exp(-dt*(reduit?99:7));u+=(v-u)*k;if(Math.abs(v-u)<.0004)u=v;
 if(plat!=cible){plat=reduit?cible:clamp(plat+Math.sign(cible-plat)*dt/2.6);sale=2;if(plat==cible)$('#plier').disabled=false}
 if(entree<1){entree=Math.min(1,entree+dt/2.6);sale=2}
 sx+=(souris[0]-sx)*k*.6;sy+=(souris[1]-sy)*k*.6;const bouge=Math.abs(souris[0]-sx)+Math.abs(souris[1]-sy)>.002;
 if(u==vuU&&!sale&&!bouge)return;vuU=u;if(sale)sale--;
 /* le papier s'écrit à l'ouverture, se déroule ou se replie ensuite */
 const kd=plat>0?io(clamp((plat-.12)/.76)):1-(1-Math.pow(1-entree,3));const kk=plat>0?kd:Math.pow(1-entree,3)*.55;
 if(kk!=vuK){vuK=kk;deroulePapier(kk);for(const f of feuilles)f.geometry.d.tr?poseTranche(f.geometry):pose(f.geometry);solMat.opacity=clamp(1-kk*22);solMat.visible=solMat.opacity>0;R.shadowMap.needsUpdate=true}
 let q=posePapier(u,camP,camC);
 if(plat>0){const q2=posePlat(u,A,B);/* on remonte en gardant tout le papier dans le cadre, puis on redescend devant */
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<=N;i+=40){x0=Math.min(x0,P.x[i]);x1=Math.max(x1,P.x[i]);y0=Math.min(y0,P.y[i]);y1=Math.max(y1,P.y[i])}
  const ex=Math.min(78,Math.max((x1-x0)*1.12/(W/H),(y1-y0)*1.15,20)),di=ex/(2*Math.tan(cam.fov*Math.PI/360));D.set((x0+x1)/2,0,-(y0+y1)/2);C.set(D.x,Math.sin(1.02)*di,D.z+Math.cos(1.02)*di);
  const t1=io(clamp(plat/.3)),t2=io(clamp((plat-.6)/.4));camP.lerp(C,t1);camC.lerp(D,t1);camP.lerp(A,t2);camC.lerp(B,t2);if(plat>.5)q=q2}
 cam.position.copy(camP);const haut=clamp((camP.y-2)/8);cam.position.x+=sx*(.12+haut*1.100);cam.position.y-=sy*(.05+haut*.6);cam.up.set(0,1,0);cam.lookAt(camC);
 cible3.set(lerp(11,camC.x,plat>.5?1:0),0,-4*(plat>.5?0:1));soleille(u,kk);if(point){point.position.x=11.95+kk*kk*46;point.rotation.y=-kk*kk*30;point.visible=kk<.9}if(Math.abs(u-ku)>.004||kk!=0){ku=u;R.shadowMap.needsUpdate=true}
 R.render(scene,cam);
 scene2.classList.toggle('bouge',plat!=cible);scene2.classList.toggle('passe',u>.35||plat>.5);if(q!=serie){serie=q;cartel(q)}}
function cartel(q){const c=$('#cartel');[...$('#series').children].forEach((b,i)=>b.setAttribute('aria-current',i==q));c.classList.remove('la');if(q>=0)setTimeout(()=>{if(serie!=q)return;const S=SERIES[q];c.innerHTML=`<h2>${S.lieu}</h2><p>${S.txt}</p>`;c.classList.add('la')},reduit?0:260)}
const va=(y,doux=true)=>scrollTo({top:y,behavior:doux&&!reduit?'smooth':'auto'});
const uPourS=(s,p)=>{if(p)return uPlat(s);for(let i=0;i<SERIES.length;i++){const S=SERIES[i];if(s<=S.s1||i==SERIES.length-1){return debutSerie(i)+clamp((s-S.a)/(S.b-S.a))*LS}}return 0},sPourU=(u,p)=>{if(p)return sPlat(u);for(let i=0;i<SERIES.length;i++){const S=SERIES[i],d=debutSerie(i);if(u<d+LS+LT*.5){return lerp(S.a,S.b,clamp((u-d)/LS))}}return SERIES[4].s1};
function plie(){const p=cible,y=scrollY/H,s=sPourU(y,p);cible=p?0:1;$('#plier').textContent=cible?'Réécrire le prénom':'Dérouler le papier';$('#plier').disabled=true;const nu=!p&&y<.3?LT*.5:p&&s<4.5?0:uPourS(s,cible);u=nu;scrollTo(0,nu*H);sale=3}

/* ================= 6. ouvrir une photo ================= */
const vue=$('#vue'),vi=vue.querySelector('img');let act=null,retour=null;const rayon=new T.Raycaster,v2=new T.Vector2;
function touche(e){const r=scene2.getBoundingClientRect();v2.set((e.clientX-r.left)/W*2-1,-(e.clientY-r.top)/H*2+1);rayon.setFromCamera(v2,cam);const h=rayon.intersectObjects(feuilles,false).filter(x=>!x.object.material.transparent)[0];return h&&h.object.photo}
function rectDe(p){const b=[1e9,1e9,-1e9,-1e9],g=p.mesh.geometry.attributes.position;for(const i of [0,1,g.count-2,g.count-1]){A.fromBufferAttribute(g,i).project(cam);const x=(A.x+1)/2*W,y=(1-A.y)/2*H;b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}return[b[0],b[1],b[2]-b[0],b[3]-b[1]]}
function cadreVue(p){const w=innerWidth,h=innerHeight,m=tel?18:28,lw=w-2*m,lh=h-(tel?150:104),l=Math.min(lw,lh*p.r);return[(w-l)/2,(tel?28:24)+(lh-l/p.r)/2,l,l/p.r]}
function ouvre(p,de,bouton){act=p;retour=bouton||document.activeElement;vue.classList.add('la');racine.style.overflow='hidden';montre(p,de);vue.querySelector('[data-v="0"]').focus({preventScroll:true})}
function montre(p,de,sens=0){const c=cadreVue(p);vi.src=`https://gabyaillet.github.io/port/maquettes/p/elio/photos/${p.n}.webp`;vi.alt=`${p.l}, série ${SERIES[p.serie].nom}`;const g=new Image;g.onload=()=>{if(act==p)vi.src=g.src};g.src=`https://gabyaillet.github.io/port/maquettes/p/elio/photos/${p.n}-g.webp`;vi.style.cssText=`width:${c[2]}px;height:${c[3]}px;transform:translate(${c[0]}px,${c[1]}px)`;vue.querySelector('p').innerHTML=`<b>${p.l}</b><br>${SERIES[p.serie].nom}`;
 if(!reduit){const f=`translate(${c[0]}px,${c[1]}px)`;if(de)vi.animate([{transform:`translate(${de[0]}px,${de[1]}px) scale(${de[2]/c[2]},${de[3]/c[3]})`},{transform:f}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'});else vi.animate([{transform:`translate(${c[0]+sens*innerWidth*.5}px,${c[1]}px) rotate(${sens*2.5}deg)`,opacity:0},{transform:f,opacity:1}],{duration:750,easing:'cubic-bezier(.16,1,.3,1)'})}}
function ferme(){if(!act)return;const p=act;act=null;vue.classList.remove('la');racine.style.overflow='';if(!reduit)vi.animate([{opacity:1},{opacity:0}],{duration:380,fill:'forwards'}).finished.then(a=>a.cancel());retour&&retour.focus&&retour.focus({preventScroll:true})}
function tourne(d){const i=(places.indexOf(act)+d+places.length)%places.length;act=places[i];montre(act,null,d)}
vue.onclick=e=>{const b=e.target.closest('button');if(b)+b.dataset.v?tourne(+b.dataset.v):ferme();else if(e.target!=vi)ferme()};
addEventListener('keydown',e=>{if(!act)return;if(e.key=='Escape')ferme();if(e.key=='ArrowRight')tourne(1);if(e.key=='ArrowLeft')tourne(-1);if(e.key=='Tab'){const l=[...vue.querySelectorAll('button')],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});

/* ================= 7. départ ================= */
$('#series').innerHTML=SERIES.map(S=>`<button>${S.nom}</button>`).join('');
$('#planche').insertAdjacentHTML('beforeend',SERIES.map((S,i)=>`<div class="bande"><div><h3>${S.nom}</h3><p>${S.lieu}</p></div><div class="photos">${S.ph.map((p,j)=>`<button data-i="${i}" data-j="${j}" style="--r:${p.r};--c:${p.c}" aria-label="Ouvrir ${p.l}"><img loading="lazy" decoding="async" src="https://gabyaillet.github.io/port/maquettes/p/elio/photos/${p.n}.webp" alt="${p.l}"></button>`).join('')}</div></div>`).join(''));
SERIES.forEach((S,i)=>S.ph.forEach((p,j)=>{p.serie=i;p.j=j}));
$('#planche').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect();ouvre(SERIES[b.dataset.i].ph[b.dataset.j],[r.left,r.top,r.width,r.height],b)};
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();const h=a.getAttribute('href');va(h=='#'?0:$(h).getBoundingClientRect().top+scrollY)});
await Promise.all([document.fonts.load('40px Diplomata','elio'),document.fonts.load('400 16px Hanken')]);
W=scene2.clientWidth;H=scene2.clientHeight;tel=W<=760||W/H<.8;
miseEnPage(document.createElement('canvas').getContext('2d'));
try{R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){sansGL=true;racine.classList.add('sansgl')}
if(!sansGL){R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.NoToneMapping;scene2.prepend(R.domElement);R.domElement.setAttribute('aria-hidden','true');construit();azimuts();taille();u=clamp(scrollY/H,0,TOTAL);chargePhotos();
 $('#series').onclick=e=>{const i=[...$('#series').children].indexOf(e.target.closest('button'));if(i>=0)va((cible?uPourS(SERIES[i].s0+1.6,1):debutSerie(i)+.02)*H)};
 $('#plier').onclick=plie;
 const cn=R.domElement;let dx=0,dy=0;cn.addEventListener('pointerdown',e=>{dx=e.clientX;dy=e.clientY});cn.addEventListener('click',e=>{if(Math.hypot(e.clientX-dx,e.clientY-dy)>8)return;const p=touche(e);if(p)ouvre(p,rectDe(p))});
 cn.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;if(!reduit)souris=[e.clientX/W*2-1,e.clientY/H*2-1];cn.style.cursor=touche(e)?'pointer':''},{passive:true});
 requestAnimationFrame(n=>{T0=n;boucle(n);scene2.classList.add('pret')})}else taille();
let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(scene2.clientWidth!=W||Math.abs(scene2.clientHeight-H)>2){const k=scrollY/H;taille();if(k<=TOTAL)scrollTo(0,k*H)}},120)});
</script>
</body>
</html>
```

## 9. Acceptance checklist
- [ ] From above you read "elio" at once, dot included, on every screen size.
- [ ] The strip is one continuous object: the photos of the first series can be seen from the fourth.
- [ ] Shadows are cast by the paper on the floor and on itself, and the front is never in the dark.
- [ ] No fold hides the photo being shown.
- [ ] « Dérouler le papier » keeps the length of the paper, and brings you back to the same photo.
- [ ] Clicking a photo opens it from its place on the paper; Escape closes it.
- [ ] The page is still when you do not scroll: no useless frame is rendered.
- [ ] Zero console errors, no horizontal scroll at 360 px.
