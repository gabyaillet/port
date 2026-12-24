# YSÉ CORVANE, choreographer portfolio with living holograms: exact recreation prompt

Build a one-page portfolio for a fictional French choreographer, **Ysé Corvane**. The idea that drives everything: **real filmed dancers are rebuilt live, in volume, out of one million grains simulated on the graphics card**. You can turn around them, blow them away with the cursor, and hold the mouse to stop time: the body bursts and hangs in the air while the camera moves around it. As you scroll, the grains leave one dancer and rebuild the next one. At the end the last body is missing: the visitor turns on their webcam, an AI model running inside the browser computes depth, and the million grains take the visitor's own shape.

It must not look like a tech demo: each piece is one flat, very saturated colour, one enormous word behind the body, a real shadow, almost no interface. No black background with glowing dots, no gradients, no cards, no rounded corners, no icons, no arrows, no numbering, no uppercase labels.

## 1. Deliverable and constraints
- One `index.html`, CSS and JS inline, no build step, **no library**: raw WebGL2. The only extra file is the webcam worker, loaded on click only.
- All visible copy is in French, exactly as in the code below.
- Native continuous scrolling: never lock it, snap it or hijack it.
- Zero console errors. No overlapping text from 360 to 2560 px wide, and at 844 x 390.

## 2. Assets (use these exact URLs, they allow cross-origin use)
Base: `https://gabyaillet.github.io/port/maquettes/p/corvane/`
- `corps/tulle.mp4`, `corps/braise.mp4`, `corps/sirene.mp4`, `corps/dimanche.mp4`, `corps/fievre.mp4`: volumetric films, 24 fps, silent, 4 to 8 s loops.
- `vision/ouvrier.js`: the webcam worker (its code is in section 8), with ONNX Runtime Web 1.31 and `vision/profondeur.onnx`, Depth Anything V2 Small (Apache 2.0) with weights stored on 8 bits, input 252 x 196. About 25 MB of model plus the runtime, downloaded only when the visitor asks.
- `fonts/ClimateCrisis-400.woff2`, `fonts/Geologica-300-700.woff2`.

**Format of a volumetric film.** Width W, height 1.5 H. Top H pixels: the colour image, with the background removed and edge colours stretched outwards. Bottom left quarter (W/2 x H/2): depth, near is white, also stretched outwards. Bottom right quarter: the silhouette multiplied by the thickness of the body (0 outside, 70 to 255 inside).
To make your own: film one person on a plain background, run Depth Anything V2 on each frame, subtract the depth of the background row by row, keep what is in front, recentre each frame on the median depth of the body and smooth that value over time, then pack the three images with ffmpeg (H.264, crf 21). In `CLIPS`, `F` holds the half width (aspect ratio), the relief, the depth value of the body's centre, and the thickness of the back.

## 3. Fonts (SIL Open Font License, self-hosted woff2)
- **Climate Crisis**, variable axis `YEAR` 1979 to 2050: the letters melt as the value grows. All giant words. At rest 1979; when a body leaves, its title melts to 2050. Hovering a piece in the list or the e-mail address melts it too.
- **Geologica** variable 300 to 700: all small text.

## 4. Colours (page / ink)
Opening and Tulle `#f7a8cf` / `#4a0530`. Braise `#ff5a00` / `#2b0700`. Sirène `#03303d` / `#8df0ff`. Dimanche `#a44be0` / `#fff1b8`. Fièvre `#c6ee00` / `#7a0010`. À vous `#ece9e2` / `#160b10`. After: `#0c0709` / `#f6ece6`, tour dates `#ff5a00` / `#2b0700`. The page colour switches fast (12 % of an act) so it never goes through brown.

## 5. The engine
1. **State.** 1024 x 1024 grains on desktop, 640 x 640 on touch screens. Four textures, written in one pass: position and life, speed and age, home on the body (uv + which film), colour and light.
2. **A grain that belongs to the body** reads the film at its home every frame and moves there. If the silhouette is no longer there, it is left behind in the air: half come back at once, half drift. That is what makes movement leave a trail.
3. **A free grain** follows wind, gravity and turbulence for its piece (embers rise, water falls, tulle floats), stretches along its speed, lands on the floor, and later finds a new home on the body.
4. **Volume.** 70 % of grains are on the front, 30 % on a back surface placed behind using the thickness, so the body stays full from the side. Normals come from the depth; the light follows the cursor.
5. **Between two pieces** both films play. Each grain switches at its own moment, from the head down, so one body pours into the next.
6. **Stopping time.** Hold the mouse on the body, long press, or hold the button or the space bar: 42 % of the grains burst outwards, the clock slows to 3.5 %, the film pauses, the camera drifts around. On release everything flies back.
7. **Shadow.** One grain in eight is projected on the floor or the wall into a 512 texture, blurred, and drawn under the body and over the title.
8. **Opening.** The million grains start as sand on the floor and rise to build the first dancer.
9. **Performance.** If the median frame is over 24 ms, lower the pixel ratio, then the number of grains (each one gets bigger, so the body stays full). Pause films that are not visible and stop everything when the stage is off screen.

## 6. The webcam act
Before: the grains fall and lie on the floor as sand, « Il manque un corps. » On click: ask for the camera, download the model with a visible percentage, run depth in a worker with WebGPU when available, WebAssembly otherwise. Separate the person from the room with an Otsu threshold on depth, smooth it over time, mirror the image, and draw the same three-part layout as the films in a canvas used as film number 6. The picture never leaves the device. Clear French messages when the camera is refused, missing or busy.

## 7. Phone, reduced motion, no WebGL
Phone: the name is on two lines, the body sits above the text, the button is full width, a horizontal drag turns the body, a long press stops time. Reduced motion: still films, no drifting grains, no flying between bodies. Without WebGL2: titles, texts and the whole page still work.

## 8. Reference code
This is the complete reference. Reproduce it exactly, then change only names, texts, colours and films.

`index.html`
```html
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Ysé Corvane, chorégraphe</title>
<meta name="description" content="Des corps filmés, rendus en volume par un million de grains, en direct dans la page. Maintenez pour arrêter le temps.">
<meta name="theme-color" content="#f7a8cf">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M0 0h32v32H0z' fill='%23f7a8cf'/><g fill='%234a0530'><circle cx='15' cy='8' r='4'/><path d='M10 13h10l3 9H8z'/><circle cx='24' cy='25' r='1.500'/><circle cx='19' cy='27' r='1.200'/><circle cx='12' cy='26' r='1.800'/><circle cx='6' cy='28' r='1'/></g></svg>">
<link rel="preload" href="https://gabyaillet.github.io/port/maquettes/p/corvane/fonts/ClimateCrisis-400.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Fonte;src:url(https://gabyaillet.github.io/port/maquettes/p/corvane/fonts/ClimateCrisis-400.woff2) format('woff2');font-display:block}
@font-face{font-family:Geologica;src:url(https://gabyaillet.github.io/port/maquettes/p/corvane/fonts/Geologica-300-700.woff2) format('woff2');font-weight:300 700;font-display:swap}
:root{--fond:#f7a8cf;--encre:#4a0530;--m:28px;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;margin:0}
html{background:var(--fond);-webkit-text-size-adjust:100%}
body{font:400 clamp(15px,.86vw,22px)/1.45 Geologica,system-ui,sans-serif;color:var(--encre);overflow-x:clip;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}a{color:inherit}
:focus-visible{outline:3px solid currentColor;outline-offset:4px}
.vh{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.gros{font-family:Fonte,Impact,sans-serif;font-weight:400;font-variation-settings:'YEAR' var(--an,1979);line-height:.95}
#piste{position:relative}
#scene{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:var(--fond);color:var(--encre);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#titres{position:absolute;inset:0}
#titres span{text-align:center;position:absolute;left:50%;top:50%;white-space:nowrap;transform:translate(-50%,-50%);font-size:100px;visibility:hidden;will-change:transform,font-variation-settings}
#toile{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}
.fige #toile{cursor:grabbing}
.dessus{position:absolute;z-index:3}
#nom{left:calc(var(--m) - 12px);top:14px;padding:10px 12px;background:var(--fond);text-decoration:none;font-weight:600}
#nav{right:calc(var(--m) - 12px);top:14px;display:flex;gap:2px}
#nav a{padding:10px 12px;font-weight:600;text-decoration:none;background:linear-gradient(currentColor,currentColor) no-repeat 12px calc(100% - 7px)/0 2px var(--fond);transition:background-size .4s var(--ease)}
@media (hover:hover){#nav a:hover{background-size:calc(100% - 24px) 2px}}
#fiche{left:var(--m);bottom:24px;width:min(25em,44vw);padding:14px 18px 15px;background:var(--fond);transition:opacity .35s,transform .7s var(--ease)}
#fiche.non{opacity:0;transform:translateY(12px)}
#fiche b{font-weight:600}
#temps{right:var(--m);bottom:24px;min-height:52px;padding:0 22px;background:var(--encre);color:var(--fond);font-weight:600;touch-action:none;position:absolute;overflow:hidden;isolation:isolate;transition:transform .4s var(--ease)}
#temps:active,.fige #temps{transform:scale(.96)}
#temps:disabled{opacity:.6}
#temps i{position:absolute;inset:0;background:var(--fond);mix-blend-mode:difference;opacity:.35;transform:scaleX(var(--p,0));transform-origin:0 0;z-index:-1}
#charge{position:absolute;left:50%;top:calc(50% + 22vh);transform:translateX(-50%);z-index:4;transition:opacity .6s;font-weight:600}
.pret #charge{opacity:0;visibility:hidden}
/* la suite, en papier */
#suite{position:relative;z-index:5;background:#0c0709;color:#f6ece6}
#suite section{padding:clamp(90px,11vw,200px) var(--m)}
#suite h2{font-size:clamp(34px,6.400vw,132px);text-wrap:balance}
#pieces ul{list-style:none;padding:0;margin-top:clamp(44px,5vw,90px)}
#pieces li{border-top:2px solid #f6ece6}#pieces li:last-child{border-bottom:2px solid #f6ece6}
#pieces button{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr) minmax(0,3fr);gap:24px;align-items:center;width:100%;padding:clamp(14px,1.300vw,26px) 0;position:relative}
#pieces .gros{font-size:clamp(28px,4.300vw,90px);transition:font-variation-settings .7s var(--ease),color .3s}
@media (hover:hover){#pieces button:hover .gros{font-variation-settings:'YEAR' 2040;color:var(--c)}}
#dates{background:#ff5a00!important;color:#2b0700}
#suite #dates{background:#ff5a00;color:#2b0700}
#dates table{width:100%;border-collapse:collapse;margin-top:clamp(44px,5vw,90px);font-size:clamp(17px,1.500vw,32px)}
#dates td{padding:.62em 0;border-top:2px solid;vertical-align:baseline}#dates tr:last-child td{border-bottom:2px solid}#dates td:last-child{text-align:right}
#propos .cols{display:grid;grid-template-columns:repeat(12,1fr);gap:40px 24px;margin-top:clamp(44px,5vw,90px)}
#propos .bio{grid-column:1/8;font-size:clamp(18px,1.700vw,36px);line-height:1.38;font-weight:300;text-wrap:pretty}#propos .bio p+p{margin-top:.8em}
#propos .cot{grid-column:9/13}#propos .cot p+p{margin-top:1.2em}
#ecrire{display:inline-block;text-decoration:none;white-space:nowrap;margin-top:clamp(80px,9vw,170px);font-variation-settings:'YEAR' 1979;transition:font-variation-settings 1.100s var(--ease);line-height:1.200}
@media (hover:hover){#ecrire:hover{font-variation-settings:'YEAR' 2045}}
.pied{display:flex;flex-wrap:wrap;gap:10px 30px;justify-content:space-between;margin-top:clamp(40px,5vw,80px)}
@media (max-width:760px){
:root{--m:18px}
#nav a:nth-child(2){display:none}
#fiche{bottom:90px;width:auto;right:var(--m)}
#temps{left:var(--m);right:var(--m);bottom:20px;text-align:center}
#pieces button{grid-template-columns:1fr;gap:4px}
#propos .bio,#propos .cot{grid-column:1/13}
#dates td:nth-child(2){display:none}
}
@media (max-height:520px){#fiche p{display:none}#fiche b{display:block}}
.sansgl #toile,.sansgl #temps{display:none}
</style>
</head>
<body>
<div id="piste"><div id="scene">
<div id="titres" class="gros" aria-hidden="true"></div>
<canvas id="toile" aria-hidden="true"></canvas>
<a id="nom" class="dessus" href="#piste">Ysé Corvane, chorégraphe</a>
<nav id="nav" class="dessus" aria-label="Principal"><a href="#pieces">Pièces</a><a href="#dates">Dates</a><a href="#propos">Écrire</a></nav>
<div id="fiche" class="dessus non" aria-live="polite"></div>
<button id="temps" class="dessus"><i></i><span>Maintenir pour arrêter le temps</span></button>
<p id="charge" role="status">Un million de grains arrivent</p>
</div></div>
<main id="suite">
<section id="pieces"><h1 class="vh">Ysé Corvane, chorégraphe</h1><h2 class="gros">Cinq pièces, un million de grains</h2><ul></ul></section>
<section id="dates"><h2 class="gros">En tournée</h2><table><tbody>
<tr><td>14 et 15 janvier</td><td>Tulle</td><td>Théâtre des Marées, Brest</td></tr>
<tr><td>2 février</td><td>Braise</td><td>La Filature haute, Mulhouse</td></tr>
<tr><td>21 au 25 février</td><td>Sirène</td><td>Halle aux Sels, Dunkerque</td></tr>
<tr><td>12 mars</td><td>Fièvre</td><td>Le Grand Plateau, Grenoble</td></tr>
<tr><td>9 avril</td><td>Dimanche</td><td>Kanal Theater, Bruxelles</td></tr></tbody></table></section>
<section id="propos"><h2 class="gros">Un corps, ça ne tient pas en place</h2><div class="cols"><div class="bio"><p>Ysé Corvane écrit des pièces pour un seul corps. Elle a dansé douze ans, puis elle a commencé à filmer les répétitions pour garder ce que la scène perd chaque soir.</p><p>Ici, chaque interprète est rejoué en volume, grain par grain. Vous pouvez tourner autour, souffler dessus, arrêter le temps. Au théâtre, on ne peut pas.</p></div><div class="cot"><p>Compagnie Corvane<br>8 quai des Filets, Dunkerque</p><p>Diffusion : Noam Tessier<br>03 00 00 00 00</p><p>Pièces disponibles en tournée, en film et en installation.</p></div></div>
<a id="ecrire" class="gros" href="mailto:bonjour@corvane.example">bonjour@corvane.example</a>
<div class="pied"><span>Vidéos d'exemple, voir les licences</span><a href="#piste">Revenir au premier corps</a></div></section>
</main>
<script type="module">
/* ===== le moteur : un million de grains simulés sur la carte graphique ===== */
const RND=`float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}`;
const CORPS=`uniform sampler2D uA,uB;uniform vec4 uFA,uFB;/* largeur, relief, zéro, épaisseur */
vec3 lit(sampler2D t,vec2 uv){return texture(t,vec2(uv.x,(1.-uv.y)*2./3.)).rgb;}
float prof(sampler2D t,vec2 uv){return (texture(t,vec2(clamp(uv.x,.004,.996)*.5,2./3.+(1.-uv.y)/3.)).g-.0627)*1.067;}
float masque(sampler2D t,vec2 uv){return texture(t,vec2(.5+clamp(uv.x,.006,.994)*.5,2./3.+clamp(1.-uv.y,.004,.996)/3.)).g;}
vec3 place(sampler2D t,vec4 F,vec2 uv,float dos,float m){float z=(prof(t,uv)-F.z)*F.y;z-=dos*(.05+F.w*max(0.,(m-.27)/.73));return vec3((uv.x*2.-1.)*F.x,uv.y*2.-1.,z);}`;
const VS_PLEIN=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FS_SIM=`#version 300 es
precision highp float;precision highp sampler2D;
layout(location=0) out vec4 oP;layout(location=1) out vec4 oV;layout(location=2) out vec4 oH;layout(location=3) out vec4 oC;
uniform sampler2D tP,tV,tH,tC;${CORPS}
uniform float uT,uDt,uMix,uIA,uIB,uPerte,uVol,uColle,uRafale,uSol,uBas,uGel;uniform vec3 uForce,uVent,uLum;uniform float uCurl,uVie;
uniform vec3 uRo,uRd,uMv;uniform float uRayon;
${RND}
vec3 curl(vec3 p,float t){vec3 a=p.yzx*2.1+vec3(t*.31,t*.23,-t*.27),b=p.zxy*4.7+vec3(-t*.4,t*.37,t*.5);
 vec3 v=vec3(sin(a.x)*cos(a.y*1.3),sin(a.y+1.7)*cos(a.z*1.2),sin(a.z+4.1)*cos(a.x*1.1));v+=.55*vec3(cos(b.y)*sin(b.z),cos(b.z+2.)*sin(b.x),cos(b.x+4.)*sin(b.y));vec3 c=(p+v*.12).zxy*11.+t*.6;return v+.28*vec3(sin(c.x+c.y),sin(c.y-c.z),sin(c.z+c.x));}
void main(){ivec2 ij=ivec2(gl_FragCoord.xy);vec2 id=gl_FragCoord.xy;vec4 P=texelFetch(tP,ij,0),V=texelFetch(tV,ij,0),H=texelFetch(tH,ij,0),C=texelFetch(tC,ij,0);
 vec2 r=h2(id*1.7+.5),s=h2(id*.73+fract(uT*7.13)*97.);float dos=step(.70,r.x);
 float seuil=mix(r.y,clamp(.5-P.y*.5,0.,1.),.62);bool versB=seuil<uMix;float veut=versB?uIB:uIA;
 vec3 p=P.xyz,v=V.xyz;float age=V.w,vie=P.w;
 if(age>=0.){/* le grain appartient au corps */
  bool surA=abs(H.z-uIA)<.5,surB=abs(H.z-uIB)<.5;float m=surA?masque(uA,H.xy):surB?masque(uB,H.xy):0.;
  bool part=false;vec3 elan=vec3(0.);
  if(abs(H.z-veut)>.5){part=true;elan=curl(p*1.3,uT)*.5*uVol+uVent*(.6+r.x);vie=.25+1.1*s.x;}
  else if(m<.2&&age<1.6){/* encore en vol : il change de place sur le corps sans se perdre */ vec2 uv;for(int i=0;i<6;i++){uv=h2(id*1.31+vec2(float(i)*17.3+fract(uT*2.91)*173.,float(i)*7.1));float mm=surA?masque(uA,uv):masque(uB,uv);if(mm>.24){H.xy=uv;break;}}age=max(age,.12)+uDt;p+=v*uDt*.6;}
  else if(m<.2){part=true;elan=v*.55;vie=s.y<.55?.02:uVie*(s.y-.35)*1.6;}
  else{vec3 q=surA?place(uA,uFA,H.xy,dos,m):place(uB,uFB,H.xy,dos,m);float k=1.-pow(1.-mix(.06,uColle,smoothstep(0.,.75,age)),max(uDt*60.,.0));
   vec3 n=mix(p,q,k);v=mix(v,(n-p)/max(uDt,.004),.5);v=clamp(v,-6.,6.);p=n;age+=uDt;
   vec3 c=surA?lit(uA,H.xy):lit(uB,H.xy);C.rgb=age<.6?mix(C.rgb,c,.12):c;
   float e=.007;float gx=surA?prof(uA,H.xy+vec2(e,0.))-prof(uA,H.xy-vec2(e,0.)):prof(uB,H.xy+vec2(e,0.))-prof(uB,H.xy-vec2(e,0.));float gy=surA?prof(uA,H.xy+vec2(0.,e))-prof(uA,H.xy-vec2(0.,e)):prof(uB,H.xy+vec2(0.,e))-prof(uB,H.xy-vec2(0.,e));
   vec4 F=surA?uFA:uFB;vec3 nn=normalize(vec3(-gx*F.y/(4.*e*F.x),-gy*F.y/(4.*e),1.));if(dos>.5)nn.z=-nn.z;C.a=mix(C.a,.5+.5*dot(nn,normalize(uLum-p*.5)),.5);
   float bas=uBas*smoothstep(.16,.0,H.y);float ch=uPerte*(.35+2.2*smoothstep(.55,.95,h1(floor(H.xy*vec2(9.,13.))+floor(uT*.7))))+bas*3.;
   if(s.x<ch*uDt){part=true;elan=v*.4+curl(p*2.,uT)*.12;vie=uVie*(.3+s.y);}
   if(s.y<uRafale){part=true;vec3 d=normalize(p-vec3(0.,.1,-.3)+.001);elan=(d*(1.2+3.2*r.x*r.x)+curl(p*1.7,uT)*1.3)*vec3(1.,1.,1.3);vie=1.2+2.*r.y;}
  }
  vec3 w=p-uRo;float dd=length(w-uRd*dot(w,uRd));if(dd<uRayon&&dot(uMv,uMv)>.02&&s.x<.6*(1.-dd/uRayon)){part=true;elan=uMv*(.35+.6*r.x)+curl(p*3.,uT)*.5;vie=.7+1.3*r.y;}
  if(part){age=-1.;v=elan;}
 }else{
  vec3 a=uForce+curl(p*1.15+r.x*.25,uT)*uCurl;v+=a*uDt;v*=pow(.32,uDt);p+=v*uDt;
  if(p.y<uSol){p.y=uSol+.002*r.x;v*=vec3(.8,-.12,.8);}
  vie-=uDt;
  if(vie<0.){bool ok=false;vec2 uv;float m;for(int i=0;i<7;i++){uv=h2(id+vec2(float(i)*13.7+fract(uT*3.77)*211.,float(i)*5.3));m=versB?masque(uB,uv):masque(uA,uv);if(m>.24){ok=true;break;}}
   if(ok){H=vec4(uv,veut,0.);age=0.;if(uVol<.5){p=versB?place(uB,uFB,uv,dos,m):place(uA,uFA,uv,dos,m);v=vec3(0.);age=2.;C.rgb=versB?lit(uB,uv):lit(uA,uv);}}else vie=.02;}
 }
 oP=vec4(p,vie);oV=vec4(v,age);oH=H;oC=C;}`;
const VS_GRAIN=`#version 300 es
precision highp float;precision highp sampler2D;uniform sampler2D tP,tV,tC;uniform mat4 uVP;uniform float uPx,uFin,uFil,uAmb;uniform vec3 uTeinte;uniform vec4 uFond;out vec4 vC;out vec3 vE;
${RND}
void main(){int S=textureSize(tP,0).x;ivec2 ij=ivec2(gl_VertexID%S,gl_VertexID/S);vec4 P=texelFetch(tP,ij,0),V=texelFetch(tV,ij,0),C=texelFetch(tC,ij,0);vec2 r=h2(vec2(ij)+.5);
 vec4 q=uVP*vec4(P.xyz,1.);gl_Position=q;bool libre=V.w<0.;float t=uFin*(.72+.7*r.x*r.x+(r.y>.985?1.1:0.));if(libre)t*=.85+.5*r.y;if(libre&&P.w<.35)t*=smoothstep(0.,.35,P.w);
 vec4 q2=uVP*vec4(P.xyz+V.xyz*uFil,1.);vec2 d=(q2.xy/q2.w-q.xy/q.w)*uPx*.5;float L=libre?min(length(d),26.):0.;float b=max(t*uPx/q.w,1.);
 gl_PointSize=min(b+L,64.);vE=vec3(L>1.?normalize(d):vec2(1.,0.),b/(b+L));
 float l=C.a;vec3 c=C.rgb*(uAmb+(1.55-uAmb)*l*l*1.25);c+=pow(max(l-.72,0.)*3.2,3.)*.35*uTeinte;float g=dot(C.rgb,vec3(.3,.6,.1));
 c*=.9+.2*r.y;if(libre)c=mix(c,C.rgb*1.2+.03,.6);float loin=smoothstep(uFond.w,uFond.w+3.2,q.w);vC=vec4(mix(c,uFond.rgb,loin*.8),b);if(P.y>50.)gl_Position=vec4(9.);}`;
const FS_GRAIN=`#version 300 es
precision highp float;in vec4 vC;in vec3 vE;out vec4 o;void main(){vec3 c=vC.rgb;vec2 u=gl_PointCoord*2.-1.;u.y=-u.y;if(vE.z<.98){vec2 q=vec2(dot(u,vE.xy),dot(u,vec2(-vE.y,vE.x))/vE.z);if(dot(q,q)>1.)discard;}else if(vC.a>2.4){float d=dot(u,u);if(d>1.)discard;c*=1.06-.3*d+.18*max(0.,dot(u,vec2(-.5,.6)))*(1.-d);}o=vec4(c,1.);}`;
const VS_OMBRE=`#version 300 es
precision highp float;precision highp sampler2D;uniform sampler2D tP;uniform vec3 uLum;uniform float uMur,uPlan,uEch;uniform int uPas;
void main(){int S=textureSize(tP,0).x,k=gl_VertexID*uPas;vec3 p=texelFetch(tP,ivec2(k%S,k/S),0).xyz;vec3 L=normalize(uLum);vec2 q;if(uMur>.5){float t=(p.z-uPlan)/L.z;q=(p-L*t).xy;}else{float t=(p.y-uPlan)/L.y;q=(p-L*t).xz;}gl_Position=vec4(q/uEch,0.,1.);gl_PointSize=2.;}`;
const FS_OMBRE=`#version 300 es
precision mediump float;uniform float uK;out vec4 o;void main(){o=vec4(uK);}`;
const FS_FLOU=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 d;out vec4 o;void main(){vec2 u=gl_FragCoord.xy/vec2(textureSize(t,0));float s=0.,w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);s+=min(texture(t,u+d*float(i)).r,1.)*k;w+=k;}o=vec4(s/w);}`;
const VS_PLAN=`#version 300 es
precision highp float;uniform mat4 uVP;uniform float uMur,uPlan,uEch;out vec2 u;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;u=p*.5+.5;vec3 q=uMur>.5?vec3(p*uEch,uPlan):vec3(p.x*uEch,uPlan,p.y*uEch);gl_Position=uVP*vec4(q,1.);}`;
const FS_PLAN=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D t;uniform vec4 uCol;out vec4 o;void main(){float s=smoothstep(.02,1.,texture(t,u).r);vec2 e=smoothstep(0.,.12,u)*smoothstep(1.,.88,u);float a=s*uCol.a*e.x*e.y;o=vec4(uCol.rgb*a,a);}`;
class Moteur{
 constructor(canvas,S){const gl=this.gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!gl)throw 0;const fl=gl.getExtension('EXT_color_buffer_float');if(!fl&&!gl.getExtension('EXT_color_buffer_half_float'))throw 0;this.S=S;this.part=1;
  const pr=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
  this.sim=pr(VS_PLEIN,FS_SIM);this.grain=pr(VS_GRAIN,FS_GRAIN);this.omb=pr(VS_OMBRE,FS_OMBRE);this.flou=pr(VS_PLEIN,FS_FLOU);this.plan=pr(VS_PLAN,FS_PLAN);gl.bindVertexArray(gl.createVertexArray());
  const tx=(f,F,T,w,h,d,flt)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,f,w,h,0,F,T,d);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,flt],[gl.TEXTURE_MAG_FILTER,flt],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};this.tx=tx;
  const n=S*S*4,p0=new Float32Array(n),v0=new Float32Array(n),h0=new Float32Array(n),c0=new Uint8Array(n);for(let i=0;i<n;i+=4){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*1.9;p0[i]=Math.cos(a)*r;p0[i+1]=-1+Math.random()*.05;p0[i+2]=Math.sin(a)*r*.7;p0[i+3]=Math.random()*1.3;v0[i+3]=-1;h0[i+2]=-9;const g=.6+Math.random()*.9;c0[i]=150*g;c0[i+1]=52*g;c0[i+2]=104*g;c0[i+3]=140}
  const N=gl.NEAREST,ff=fl?gl.RGBA32F:gl.RGBA16F;this.e=[0,1].map(()=>{const T=[tx(ff,gl.RGBA,gl.FLOAT,S,S,p0,N),tx(gl.RGBA16F,gl.RGBA,gl.FLOAT,S,S,v0,N),tx(fl?gl.RGBA32F:gl.RGBA16F,gl.RGBA,gl.FLOAT,S,S,h0,N),tx(gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,S,S,c0,N)];const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);T.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));gl.drawBuffers([0,1,2,3].map(i=>gl.COLOR_ATTACHMENT0+i));return{T,f}});
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!=gl.FRAMEBUFFER_COMPLETE)throw Error('tampon');
  this.o=[0,1].map(()=>{const t=tx(gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,512,512,null,gl.LINEAR),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f}});this.vid=new Map}
 video(k,src){const gl=this.gl;let t=this.vid.get(k);if(!t){t=this.tx(gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,1,1,new Uint8Array([0,0,0,255]),gl.LINEAR);this.vid.set(k,t);t.w=0}if(src){gl.bindTexture(gl.TEXTURE_2D,t);const w=src.videoWidth||src.width,h=src.videoHeight||src.height;if(w){if(t.w!=w||t.h!=h){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);t.w=w;t.h=h}else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,src)}}return t}
 lie(P,L){const gl=this.gl;let i=0;for(const k in L){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,L[k]);gl.uniform1i(P.u[k],i++)}gl.activeTexture(gl.TEXTURE0)}
 met(P,U){const gl=this.gl;for(const k in U){const v=U[k],l=P.u[k];if(l===undefined)continue;typeof v=='number'?gl.uniform1f(l,v):gl['uniform'+v.length+'fv'](l,v)}}
 simule(U,tA,tB){const gl=this.gl,[a,b]=this.e;gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);const h=Math.ceil(this.S*this.part);gl.viewport(0,0,this.S,this.S);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,this.S,h);gl.useProgram(this.sim.p);this.lie(this.sim,{tP:a.T[0],tV:a.T[1],tH:a.T[2],tC:a.T[3],uA:tA,uB:tB});this.met(this.sim,U);gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);this.e.reverse()}
 rend(R){const gl=this.gl,T=this.e[0].T,n=this.S*Math.ceil(this.S*this.part);
  if(R.ombre>.01){const pas=Math.max(1,Math.round(n/130000)),[x,y]=this.o;gl.bindFramebuffer(gl.FRAMEBUFFER,x.f);gl.viewport(0,0,512,512);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(this.omb.p);this.lie(this.omb,{tP:T[0]});this.met(this.omb,{uLum:R.lum,uMur:R.mur,uPlan:R.plan,uEch:R.ech,uK:.2});gl.uniform1i(this.omb.u.uPas,pas);gl.drawArrays(gl.POINTS,0,Math.floor(n/pas));gl.disable(gl.BLEND);gl.useProgram(this.flou.p);
   for(const [s,d,v] of [[x,y,[1/512,0]],[y,x,[0,1/512]],[x,y,[2.6/512,0]],[y,x,[0,2.6/512]]]){gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);this.lie(this.flou,{t:s.t});gl.uniform2fv(this.flou.u.d,v);gl.drawArrays(gl.TRIANGLES,0,3)}}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,R.w,R.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(R.ombre>.01){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(this.plan.p);this.lie(this.plan,{t:this.o[0].t});this.met(this.plan,{uMur:R.mur,uPlan:R.plan,uEch:R.ech,uCol:[...R.colOmbre,R.ombre]});gl.uniformMatrix4fv(this.plan.u.uVP,false,R.VP);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND)}
  gl.enable(gl.DEPTH_TEST);gl.useProgram(this.grain.p);this.lie(this.grain,{tP:T[0],tV:T[1],tC:T[3]});this.met(this.grain,{uPx:R.h,uFin:R.fin,uFil:R.fil,uAmb:R.amb,uTeinte:R.teinte,uFond:[...R.fond,R.dist+1]});gl.uniformMatrix4fv(this.grain.u.uVP,false,R.VP);gl.drawArrays(gl.POINTS,0,n)}
}
/* ===== les pièces ===== */
/* F : demi-largeur, relief, zéro de profondeur, épaisseur du dos ; f : force permanente ; c : tourbillon ; perte : grains lâchés par seconde ; vie ; fin : taille du grain ; d : recul */
const CLIPS=[
{n:'tulle',x:-.3,F:[1.289,.95,.62,.34],f:[0,.10,0],c:.55,perte:.05,vie:1.700,fin:.0036,d:4.900,sol:-.985,mur:0,bas:0,y:-.02,amb:.62},
{n:'braise',F:[.978,1.05,0.49,.42],f:[0,1.050,0],c:.85,perte:.06,vie:1.1,fin:.0042,d:4.700,sol:-3,mur:1,bas:1,y:-.02,amb:.55},
{n:'sirene',F:[.978,1.05,.58,.4],f:[0,-.95,0],c:.35,perte:.07,vie:1.600,fin:.0042,d:4.700,sol:-3,mur:1,bas:1,y:.0,amb:.95},
{n:'dimanche',F:[1.067,1.05,0.55,.4],f:[.9,.12,0],c:.75,perte:.09,vie:1.400,fin:.0042,d:4.700,sol:-3,mur:1,bas:1,y:-.02,amb:.62},
{n:'fievre',F:[1.778,1.35,.4,.5],f:[0,-.35,.5],c:.9,perte:.06,vie:1.500,fin:.0068,d:4.500,sol:-3,mur:1,bas:1,y:-.05,amb:.5},
{n:'vous',F:[1.333,1.25,.6,.4],f:[0,-1.600,0],c:.25,perte:.06,vie:2.200,fin:.0056,d:4.9,sol:-.93,mur:0,bas:0,y:-.05,amb:.55}];
const ACTES=[
{t:'Ysé Corvane',c:0,fond:'#f7a8cf',encre:'#4a0530',txt:'<b>Un million de grains, un seul corps.</b><p>Bougez la souris pour tourner autour, traversez-le pour le disperser.</p>'},
{t:'Tulle',c:0,fond:'#f7a8cf',encre:'#4a0530',txt:'<b>Tulle, 2023, 48 minutes</b><p>Une danseuse classique tourne jusqu\'à ce que son costume ne suive plus.</p>',i:'Créée à Dunkerque'},
{t:'Braise',c:1,fond:'#ff5a00',encre:'#2b0700',txt:'<b>Braise, 2024, 35 minutes</b><p>Un homme écoute au casque une musique que la salle n\'entendra jamais.</p>',i:'Créée à Mulhouse'},
{t:'Sirène',c:2,fond:'#03303d',encre:'#8df0ff',txt:'<b>Sirène, 2024, 52 minutes</b><p>Une seule consigne : garder les bras au-dessus de l\'eau.</p>',i:'Créée à Brest'},
{t:'Dimanche',c:3,fond:'#a44be0',encre:'#fff1b8',txt:'<b>Dimanche, 2025, 20 minutes</b><p>Danser seule dans sa cuisine, comme si personne ne regardait.</p>',i:'Créée à Bruxelles'},
{t:'Fièvre',c:4,fond:'#c6ee00',encre:'#7a0010',txt:'<b>Fièvre, 2025, 41 minutes</b><p>Trente-neuf degrés, un visage, et presque rien qui bouge.</p>',i:'Créée à Grenoble'},
{t:'À vous',c:5,fond:'#ece9e2',encre:'#160b10',txt:'<b>Il manque un corps.</b><p>Allumez votre caméra et les grains prennent votre forme. L\'image reste sur votre appareil, rien n\'est envoyé.</p>'}];
const $=s=>document.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,lisse=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches,scene=$('#scene'),toile=$('#toile'),racine=document.documentElement;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),mel=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),css=c=>`rgb(${c.map(v=>Math.round(v*255)).join()})`;
if(matchMedia('(pointer:coarse)').matches)ACTES[0].txt='<b>Un million de grains, un seul corps.</b><p>Glissez le doigt de côté pour tourner autour, appuyez longtemps pour arrêter le temps.</p>';
const PAS=1.7;/* hauteurs d'écran par acte */
const tel0=innerWidth<=760,doigt=matchMedia('(pointer:coarse)').matches;$('#titres').innerHTML=ACTES.map((a,i)=>`<span>${tel0&&!i?'Ysé<br>Corvane':a.t}</span>`).join('');const titres=[...$('#titres').children];
$('#pieces ul').innerHTML=ACTES.slice(1,6).map((a,i)=>`<li><button data-a="${i+1}" style="--c:${a.fond}"><span class="gros">${a.t}</span><span>${a.txt.match(/<p>(.*)<\/p>/)[1]}</span><span>${a.txt.match(/, (.*?)<\/b>/)[1]}<br>${a.i}</span></button></li>`).join('');
/* films */
const films=CLIPS.slice(0,5).map(c=>{const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.crossOrigin='anonymous';v.preload='none';v.setAttribute('playsinline','');v.src=`https://gabyaillet.github.io/port/maquettes/p/corvane/corps/${c.n}.mp4`;v.defaultPlaybackRate=v.playbackRate=.82;return v});
const veille=(i,on)=>{const v=films[i];if(!v)return;if(on){if(v.preload!='auto'){v.preload='auto';v.load()}if(v.paused&&!reduit)v.play().catch(()=>{})}else if(!v.paused)v.pause()};
/* petites matrices */
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o},nor=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cro=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const FOV=.5;/* angle vertical, en radians */
let M,W=0,H=0,dpr=1,tel=false,s=0,mixte=0,acte=-1,souris=[0,0],sL=[0,0],sP=null,vit=[0,0],lacet=0,tang=0,fige=false,tFige=0,rafale=0,temps=0,vitesse=1,T0=0,camOn=false,yaw=0,dyaw=0,gM=null;
function taille(){W=scene.clientWidth;H=scene.clientHeight;tel=W<=760||W/H<.8;if(M){toile.width=Math.round(W*dpr);toile.height=Math.round(H*dpr)}$('#piste').style.height=((ACTES.length-1)*PAS+1.9)*H+'px';
 titres.forEach((e,i)=>{e.style.fontSize='100px';const w=e.offsetWidth,m=i==0&&tel?.98:1;e.b=Math.min((W-2*(tel?14:28))/w*100*m,H*(tel?.42:.92));e.style.fontSize=e.b+'px'});
 const a=$('#ecrire');a.style.fontSize='100px';a.style.fontSize=(racine.clientWidth-2*(tel?18:28))/a.offsetWidth*99+'px'}
/* deux clips en jeu : celui de l'acte, et celui vers lequel les grains partent */
function etat(){const x=clamp(scrollY/(H*PAS),0,ACTES.length-1),i=Math.min(ACTES.length-2,Math.floor(x)),f=x-i;return{x,i,f,A:ACTES[i].c,B:ACTES[i+1].c,m:lisse(.42,.92,f)}}
function boucle(n){requestAnimationFrame(boucle);if(document.hidden)return;const dt=Math.min(.05,(n-T0)/1000||.016);T0=n;if(scene.getBoundingClientRect().bottom<0){films.forEach((v,i)=>veille(i,false));return}pas(dt);mesure(dt)}
let mes=[],regl=0,debut=1e12;function mesure(dt){if(window.__fixe||!M.pret||performance.now()-debut<3500)return;mes.push(dt);if(mes.length>=45){const m=mes.sort((a,b)=>a-b)[22];mes=[];if(m>.024&&regl<9){regl++;if(dpr>1.2){dpr=Math.max(1,dpr*.8);taille()}else M.part=Math.max(.22,M.part*.75)}}}
function pas(dt){
 const E=etat(),a=ACTES[E.i],b=ACTES[E.i+1],cA=CLIPS[E.A],cB=CLIPS[E.B],k=E.m,col=lisse(.5,.62,E.f);
 s+=(E.x-s)*(1-Math.exp(-dt*8));
 const fond=mel(hex(a.fond),hex(b.fond),col),encre=mel(hex(a.encre),hex(b.encre),lisse(.55,.7,E.f));scene.style.setProperty('--fond',css(fond));scene.style.setProperty('--encre',css(encre));
 films.forEach((v,i)=>veille(i,!fige&&(i==E.A||i==E.B&&E.f>.25)));if(E.B<5&&films[E.B].preload=='none'&&M.pret)veille(E.B,true);
 /* titres : ils fondent quand le corps s'en va */
 titres.forEach((e,i)=>{const d=E.x-i,v=Math.abs(d)<.62;e.style.visibility=v&&M.pret?'visible':'hidden';if(!v)return;const an=1979+71*lisse(.12,.55,Math.abs(d));e.style.setProperty('--an',an.toFixed(1));e.style.opacity=1-lisse(.42,.6,Math.abs(d));e.style.transform=`translate(calc(-50% + ${(-lacet*W*.03).toFixed(1)}px),calc(-50% + ${(-d*H*.16+(tel?-H*.12:0)).toFixed(1)}px))`});
 const q=Math.round(E.x);if(q!=acte){acte=q;fiche()}
 /* temps */
 if(fige){tFige+=dt;vitesse=lerp(vitesse,.035,1-Math.exp(-dt*4.5))}else vitesse+=(1-vitesse)*(1-Math.exp(-dt*5));$('#temps').style.setProperty('--p',fige?clamp(tFige/4):0);
 /* caméra */
 sL=sL.map((v,i)=>v+(souris[i]-v)*(1-Math.exp(-dt*4)));dyaw+=((fige?.42:0)-dyaw)*(1-Math.exp(-dt*2.5));yaw=fige?yaw+dyaw*dt:yaw*Math.exp(-dt*1.8);if(yaw>1.15)yaw=1.15;
 lacet=sL[0]*(tel?.35:.62)+yaw*(sL[0]<0?-1:1)+(reduit?0:Math.sin(temps*.35)*.07);tang=-sL[1]*.2+.05;
 const asp=W/H,recul=c=>{const besoin=c.n=='fievre'?1.25:c.n=='tulle'?1.05:.78;return Math.max(c.d,besoin*(tel?1.02:1.1)/(Math.tan(FOV/2)*asp))};const d=lerp(recul(cA),recul(cB),k)*(1-.12*lisse(0,1.200,tFige)*(fige?1:0)),cx=lerp(cA.x||0,cB.x||0,k),cy=lerp(cA.y,cB.y,k)+(tel?-.16*d/4.700:0);
 const ey=[cx+Math.sin(lacet)*Math.cos(tang)*d,cy+Math.sin(tang)*d,Math.cos(lacet)*Math.cos(tang)*d-.1],z=nor([ey[0]-cx,ey[1]-cy,ey[2]+.1]),x=nor(cro([0,1,0],z)),y=cro(z,x),V=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,ey),-dot(y,ey),-dot(z,ey),1]),f=1/Math.tan(FOV/2),pr=new Float32Array([f/asp,0,0,0,0,f,0,0,0,0,-1.01,-1,0,0,-.2,0]),VP=mul(pr,V);
 /* la souris est un rayon qui traverse le corps */
 const rd=nor([0,1,2].map(i=>x[i]*souris[0]/f*asp-y[i]*souris[1]/f-z[i])),vx=vit[0]*d*.5/f*asp,vy=-vit[1]*d*.5/f,mv=[0,1,2].map(i=>clamp(x[i]*vx+y[i]*vy,-3,3));vit=vit.map(v=>v*Math.exp(-dt*9));
 const lum=[1.7*Math.cos(temps*.3)*.4+sL[0]*2.6-.8,1.9-sL[1]*1.3,2.300];
 const te=(i)=>i<5?M.video(i,films[i].readyState>=2&&!(fige&&films[i].seeking)?films[i]:null):M.video(5,window.__corps||null);const tA=te(E.A),tB=E.B==E.A?tA:te(E.B);
 const L=(p)=>Array.isArray(cA[p])?mel(cA[p],cB[p],k):lerp(cA[p],cB[p],k),sdt=dt*vitesse*(reduit?1:1);temps+=sdt;
 const vol=(E.f>.4&&E.A!=E.B)||fige||tRetour>0?1:0;tRetour-=sdt;
 if(E.A==E.B){const u=lisse(.4,.55,E.f)-lisse(.55,.7,E.f);if(u>.2&&!passe){passe=1;rafale=.3;tRetour=2}if(u<.05)passe=0}
 M.simule({uT:temps,uDt:sdt,uMix:E.A==E.B?0:k*1.02,uIA:E.A,uIB:E.B,uFA:cA.F,uFB:cB.F,uPerte:reduit?0:L('perte'),uVol:reduit?0:vol,uColle:.72,uRafale:rafale,uSol:lerp(cA.sol,cB.sol,E.f>.75?1:0),uBas:reduit?0:L('bas'),uGel:0,uForce:L('f'),uVent:[1.300*(E.i%2?-1:1),.55,.35],uLum:lum,uCurl:L('c')*1.300,uVie:L('vie'),uRo:ey,uRd:rd,uMv:mv,uRayon:.13},tA,tB);rafale=0;
 const cl=k<.5?cA:cB;M.rend({w:toile.width,h:toile.height,VP,lum:[lum[0]*.5+.3,2.4,1.9],mur:cl.mur,plan:cl.mur?-1.15:-.985,ech:cl.mur?3.2:2.6,ombre:.42*Math.abs(1-2*lisse(.3,.7,k))*(cl.n=='sirene'?1.300:1),colOmbre:mel(fond,encre,cl.n=='sirene'?0:.75).map(v=>cl.n=='sirene'?v*.1:v*.8),fin:L('fin')/Math.sqrt(M.part*M.S*M.S/1048576)*.5/Math.tan(FOV/2),fil:.018,amb:L('amb'),teinte:mel(fond,[1,1,1],.6),fond,dist:d})}
let tRetour=0,passe=0;
function fiche(){const f=$('#fiche');f.classList.add('non');const q=acte;setTimeout(()=>{if(q!=acte)return;f.innerHTML=ACTES[q].txt;f.classList.remove('non')},reduit?0:280);const b=$('#temps span');b.textContent=q==6&&!camOn?'Allumer ma caméra':'Maintenir pour arrêter le temps'}
/* arrêter le temps */
const gele=on=>{if(on==fige||acte==6&&!camOn)return;fige=on;scene.classList.toggle('fige',on);if(on){tFige=0;rafale=reduit?0:.42;films.forEach(v=>v.pause())}else tRetour=1.5};
function deplace(e){if(!W)return;const r=scene.getBoundingClientRect(),p=[(e.clientX-r.left)/W*2-1,(e.clientY-r.top)/H*2-1];if(sP){const t=Math.max(8,e.timeStamp-sP[2])/1000;vit=[lerp(vit[0],(p[0]-sP[0])/t,.5),lerp(vit[1],(p[1]-sP[1])/t,.5)]}sP=[...p,e.timeStamp];souris=p}
scene.addEventListener('pointermove',deplace,{passive:true});scene.addEventListener('pointerleave',()=>{sP=null;if(tel)souris=[0,0]});
let app;toile.addEventListener('pointerdown',e=>{sP=null;if(e.pointerType=='mouse'){if(e.button==0)gele(true)}else{clearTimeout(app);app=setTimeout(()=>gele(true),170)}});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>{clearTimeout(app);gele(false);if(tel)souris=[0,0]});toile.addEventListener('webglcontextlost',()=>location.reload(),{once:true});toile.addEventListener('contextmenu',e=>e.preventDefault());
const bt=$('#temps');bt.addEventListener('pointerdown',e=>{e.preventDefault();if(acte==6&&!camOn)return;gele(true)});bt.addEventListener('click',()=>{if(acte==6&&!camOn)camera()});bt.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.key==' '&&document.activeElement==bt){e.preventDefault();if(!e.repeat)acte==6&&!camOn?camera():gele(true)}});addEventListener('keyup',e=>{if(e.key==' ')gele(false)});addEventListener('blur',()=>gele(false));
/* liens */
const va=y=>scrollTo({top:y,behavior:reduit?'auto':'smooth'});document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();va($(a.getAttribute('href')).getBoundingClientRect().top+scrollY)});$('#pieces ul').onclick=e=>{const b=e.target.closest('button');if(b)va(b.dataset.a*PAS*H)};
/* ===== la caméra du visiteur : une IA calcule la profondeur dans un ouvrier, puis on fabrique la même image que pour les films ===== */
let flux=null;const dit=t=>{$('#fiche').innerHTML=t;$('#fiche').classList.remove('non')};
async function camera(){
 if(flux)return;if(self!==top){open(location.href,'_blank');return}const b=$('#temps'),t=b.querySelector('span');flux=1;b.disabled=true;t.textContent='Autorisez la caméra';
 try{
  const v=document.createElement('video');v.muted=v.playsInline=true;flux=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}},audio:false});v.srcObject=flux;await v.play();
  const w=new Worker(URL.createObjectURL(new Blob([`import ${JSON.stringify('https://gabyaillet.github.io/port/maquettes/p/corvane/vision/ouvrier.js')}`],{type:'text/javascript'})),{type:'module'}),CW=640,CH=480,c=document.createElement('canvas');c.width=CW;c.height=CH*1.5;const x=c.getContext('2d'),pr=document.createElement('canvas');pr.width=252;pr.height=196;const px=pr.getContext('2d'),mq=document.createElement('canvas');mq.width=252;mq.height=196;const mx=mq.getContext('2d'),ip=px.createImageData(252,196),im=mx.createImageData(252,196);
  let lo=0,hi=1,se=.5,zp=null;
  const prise=async()=>{if(!flux.active)return;const r=v.videoWidth/v.videoHeight,sw=r>4/3?v.videoHeight*4/3:v.videoWidth,sh=sw*3/4,i=await createImageBitmap(v,(v.videoWidth-sw)/2,(v.videoHeight-sh)/2,sw,sh,{resizeWidth:CW,resizeHeight:CH});w.postMessage(i,[i])};
  await new Promise((ok,non)=>{w.onerror=()=>non(Error('ouvrier'));w.onmessage=({data:d})=>{
   if(d.erreur)return non(Error(d.erreur));if(d.part){const p=Math.round(Math.min(1,d.part)*100);b.style.setProperty('--p',p/100);t.textContent=p<100?`Je prépare vos grains, ${p} %`:'Encore un instant';return}
   if(d.pret){w.gpu=d.pret;prise();return}
   if(d.z){const z=d.z,n=z.length;if(!zp)zp=z.slice();else for(let i=0;i<n;i++){const e=z[i]-zp[i];zp[i]+=e*(Math.abs(e)>.25?.9:.45)}
    const tri=Float32Array.from(zp.filter((_,i)=>i%11==0)).sort(),q=p=>tri[Math.floor(p*(tri.length-1))];lo=lerp(lo,q(.02),zp.vu?.1:1);hi=lerp(hi,q(.985),zp.vu?.1:1);
    /* seuil d'Otsu : sépare la personne, plus proche, du reste de la pièce */
    const h=new Float32Array(64);for(const a of tri)h[clamp(Math.floor((a-lo)/(hi-lo)*64),0,63)]++;let tot=tri.length,sm=0;h.forEach((a,i)=>sm+=a*i);let wb=0,sb=0,best=0,ot=30;for(let i=0;i<64;i++){wb+=h[i];if(!wb||wb==tot)continue;sb+=i*h[i];const mb=sb/wb,mf=(sm-sb)/(tot-wb),va=wb*(tot-wb)*(mb-mf)**2;if(va>best){best=va;ot=i}}se=lerp(se,lo+(ot+1)/64*(hi-lo),zp.vu?.08:1);zp.vu=1;
    const ec=(hi-lo)*.05;for(let i=0;i<n;i++){const a=clamp((zp[i]-se)/(hi-se)),m=clamp((zp[i]-se+ec)/(2*ec)),g=16+a*239;ip.data[i*4]=ip.data[i*4+1]=ip.data[i*4+2]=g;ip.data[i*4+3]=255;const e=m>.5?70+150*Math.sqrt(a):0;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=e;im.data[i*4+3]=255}px.putImageData(ip,0,0);mx.putImageData(im,0,0);
    x.save();x.scale(-1,1);x.drawImage(d.im,-CW,0,CW,CH);x.drawImage(pr,-CW/2,CH,CW/2,CH/2);x.drawImage(mq,-CW,CH,CW/2,CH/2);x.restore();d.im.close();
    if(!window.__corps){window.__corps=c;tRetour=5;ok()}if(!document.hidden&&acte>=5)prise();else{const id=setInterval(()=>{if(!document.hidden&&acte>=5){clearInterval(id);prise()}},400)}}};w.postMessage('charge')});
  camOn=true;b.disabled=false;b.style.setProperty('--p',0);t.textContent='Maintenir pour arrêter le temps';ACTES[6].txt='<b>C\'est vous.</b><p>Bougez, tendez les bras vers l\'écran, puis arrêtez le temps.</p>';if(acte==6)dit(ACTES[6].txt);
 }catch(e){if(flux&&flux.getTracks)flux.getTracks().forEach(t=>t.stop());flux=null;b.disabled=false;b.style.setProperty('--p',0);t.textContent='Réessayer avec ma caméra';dit(e&&e.name=='NotAllowedError'?'<b>La caméra est bloquée.</b><p>Autorisez-la dans la barre d\'adresse, puis réessayez.</p>':e&&e.name=='NotFoundError'||!navigator.mediaDevices?'<b>Aucune caméra trouvée.</b><p>Ouvrez cette page sur un téléphone ou un ordinateur avec caméra.</p>':'<b>La caméra n\'a pas démarré.</b><p>Fermez les autres applications qui l\'utilisent, puis réessayez.</p>');console.info(e&&e.message)}
}
/* départ */
await document.fonts.load("100px Fonte","Ysé");
const demande=+new URLSearchParams(location.search).get('grains');
try{M=new Moteur(toile,demande||(innerWidth<=760||matchMedia('(pointer:coarse)').matches?640:1024))}catch(e){console.info(e&&e.message);racine.classList.add('sansgl')}
dpr=Math.min(devicePixelRatio||1,innerWidth<=760?1.75:1.5);if(!M)M={pret:true,video(){},simule(){},rend(){}};
taille();let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(scene.clientWidth!=W||Math.abs(scene.clientHeight-H)>2)taille()},120)});
const pr=()=>{M.pret=true;debut=performance.now();tRetour=2.2;scene.classList.add('pret');if(reduit)films[0].pause();setTimeout(()=>films.slice(1).forEach(v=>{v.preload='auto';v.load()}),2500)};
films[0].preload='auto';films[0].addEventListener('loadeddata',pr,{once:true});films[0].load();if(!reduit)films[0].play().catch(()=>{});
if(!window.__stop)requestAnimationFrame(boucle);
</script>
</body>
</html>
```

`vision/ouvrier.js` (already hosted, for reference)
```js
// Calcule la profondeur d'une image de la caméra, sur l'appareil du visiteur. Rien n'est envoyé.
import * as ort from './ort.webgpu.min.mjs';
const W=252,H=196,c=new OffscreenCanvas(W,H),x=c.getContext('2d',{willReadFrequently:true}),e=new Float32Array(3*W*H);let s;
ort.env.wasm.wasmPaths=new URL('./',import.meta.url).href;ort.env.wasm.numThreads=1;ort.env.logLevel='error';
async function charge(){
 const r=await fetch(new URL('./profondeur.onnx',import.meta.url));if(!r.ok)throw Error('modèle '+r.status);const n=24870239,b=new Uint8Array(n+64);let k=0;const l=r.body.getReader();for(;;){const {done,value}=await l.read();if(done)break;b.set(value,k);k+=value.length;postMessage({part:k/n})}
 const m=b.subarray(0,k);let gpu=false;try{gpu=!!(self.navigator.gpu&&await navigator.gpu.requestAdapter())}catch{}
 for(const ep of gpu?['webgpu','wasm']:['wasm'])try{s=await ort.InferenceSession.create(m,{executionProviders:[ep],graphOptimizationLevel:'all'});postMessage({pret:ep});return}catch(q){if(ep=='wasm')throw q}
}
self.onmessage=async m=>{try{if(m.data=='charge')return await charge();
 x.drawImage(m.data,0,0,W,H);const d=x.getImageData(0,0,W,H).data;for(let i=0,p=0;i<W*H;i++,p+=4){e[i]=(d[p]/255-.485)/.229;e[i+W*H]=(d[p+1]/255-.456)/.224;e[i+2*W*H]=(d[p+2]/255-.406)/.225}
 const r=await s.run({image:new ort.Tensor('float32',e,[1,3,H,W])}),z=new Float32Array(await r[s.outputNames[0]].getData());postMessage({z,im:m.data},[z.buffer,m.data])}catch(q){postMessage({erreur:String(q&&q.message||q)})}};
```

## 9. Acceptance checklist
- [ ] The first thing you see is sand rising into a dancer in front of a giant name.
- [ ] Moving the cursor turns the body in real 3D and scatters grains where it passes.
- [ ] Holding stops time, the burst hangs in the air, releasing rebuilds the body.
- [ ] Scrolling pours one dancer into the next, in both directions.
- [ ] The title is behind the body, and melts when the body leaves.
- [ ] The webcam act turns the visitor into grains, and nothing is sent anywhere.
- [ ] Zero console errors, no horizontal scroll at 360 px.
