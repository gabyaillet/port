# KERVELLA, photographer portfolio in a darkroom: exact recreation prompt

Build a one-page portfolio for a fictional film photographer, "Malo Kervella". The first part is a developing tray seen from above, full screen, lit only by a red safelight. Sheets of blank photographic paper lie in moving water and the pictures come up slowly, the way they do in a real bath. Scrolling develops each print, lifts it out of the tray and slides the next blank sheet in. Pressing and holding on the paper develops it faster around the finger. At the end of the bath, someone switches the light on: the page turns pale grey and all the prints hang drying on a line.

## 1. Technical constraints
- One `index.html`, CSS and JS inline, no library. Raw WebGL2 for the tray. French copy exactly as below.

## 2. Assets (Unsplash, free licence; placeholders to replace)
Portrait 4:5, `?w=1200&h=1500&fit=crop&crop=entropy&q=80&sat=-100`, `crossOrigin` anonymous. Always shown in black and white.
| Key | URL |
|---|---|
| lou | https://images.unsplash.com/photo-1524504388940-b1c1722653e1 |
| route | https://images.unsplash.com/photo-1500530855697-b586d89ba3ee |
| chat | https://images.unsplash.com/photo-1518791841217-8f162f1e1131 |
| crete | https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05 |
| voie | https://images.unsplash.com/photo-1519681393784-d120267933ba |
| avenue | https://images.unsplash.com/photo-1449824913935-59a10b8d2000 |
| sentier | https://images.unsplash.com/photo-1441974231531-c6227db76b6e |
| arbre | https://images.unsplash.com/photo-1502082553048-f009c37129b9 |

## 3. Font and colours
- `Savate` variable, 200 to 900 (Google Fonts, OFL), for everything. Titles 900, letter-spacing −.045em, line-height .82. Text 450, 17 to 18px.
- Dark: background #160203, text and lines #ff3a22 (nothing else: a safelight has one colour). Light: background #dfe2dd, ink #181313, print border #fbfaf7.

## 4. The bath
- Section 940vh with a sticky 100svh stage and a full-size canvas. Six sheets in order: the name, lou, route, chat, crete, voie.
- Sheet 0 is not a photo but the name, exposed as one: a 1200 × 1500 canvas, dark radial gradient (#8a8a8a to #050505), white letters "Malo / Ker / vella" in Savate 900, each line stretched to 1090px. It develops by itself in about 2.5 s on load.
- Desktop: sheet ratio 4:5, 82 % of the viewport height at most, on the right (about .12 of the width from the edge). Mobile: 84 % wide, centred.
- Left column over the canvas: project title top left, clamp(54px, 8.6vw, 168px); text bottom left, max 22em.
- Bottom right: "Gardez appuyé sur le papier" and a 46px ring that fills with the development.
- Top right, fixed: "Allumer" and a drawn wall switch (30 × 46px, 2px border, a block that slides from top to bottom). It jumps to the light part and becomes "Éteindre" there, ink on the light background.

### Copy
- Sheet 0: "Photographe à Douarnenez. Tout est tiré à la main, sous une lampe rouge, un mardi sur deux."
- "Lou, un an": "Un portrait par mois, toujours au même tabouret. Il en reste douze."
- "Tout droit": "Neuf cents kilomètres sans tourner le volant, ou presque."
- "Michel": "Le chat du laboratoire. Seul modèle qui ne demande jamais à voir l'image."
- "Brume basse": "Trois hivers à attendre que le nuage descende au bon endroit."
- "Nuit blanche": "Quarante secondes de pose, quatre heures de marche, une seule plaque."

### Main fragment shader, use as is
`v` is the 0..1 screen coordinate of a full-screen triangle. `ph` current photo, `pp` next, `rev` development map, `base` development from scroll, `f1` / `f2` sheets (x, y, angle, 0) in viewport heights, `taille` sheet size, `onde[6]` ripples (x, y, start time).
```glsl
#version 300 es
precision highp float;in vec2 v;out vec4 o;
uniform vec2 res;uniform float t,agite,base,lampe;uniform sampler2D ph,pp,rev;uniform vec4 f1,f2;uniform vec3 onde[6];uniform vec2 taille;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float eau(vec2 p){float h=0.;vec2 q=p*2.1;
 h+=no(q+vec2(t*.17,t*.11))*.55;h+=no(q*2.3-vec2(t*.21,-t*.13))*.24;h+=no(q*5.1+vec2(-t*.3,t*.26))*.07;
 h+=sin(p.x*3.1+p.y*1.7+t*.9)*.035*(1.+agite);
 for(int i=0;i<6;i++){float a=t-onde[i].z;if(a<0.||a>4.)continue;float d=length(p-onde[i].xy);h+=sin((d-a*.55)*46.)*exp(-pow((d-a*.55)*7.,2.))*exp(-a*1.5)*.11;}
 return h;}
/* feuille : xy centre, z angle, w profondeur (0 posée, >0 sortie de l'eau) */
vec4 feuille(vec2 p,vec4 f,sampler2D im,float d,bool actif){vec2 q=p-f.xy;float c=cos(f.z),s=sin(f.z);q=mat2(c,s,-s,c)*q;vec2 u=q/taille+.5;
 vec2 b=abs(q)-taille*.5;float ext=max(b.x,b.y);if(ext>.0)return vec4(0.,0.,0.,ext);
 vec2 mg=vec2(.045,.036);vec2 w=(u-mg)/(1.-2.*mg);float papier=.93+.03*no(u*220.);
 vec2 mb=min(w,1.-w);float dd=smoothstep(-.0015,.0035,min(mb.x,mb.y*1.25));if(dd>0.){float im1=texture(im,vec2(w.x,1.-w.y)).r;float D=1.-im1*im1*.85-im1*.15;
  float e=d+(actif?texture(rev,u).r:0.);e-=(no(u*vec2(5.,6.)+3.)-.5)*.34*(1.-smoothstep(.75,1.15,e));
  float seuil=(1.-D)*.62;float dens=D*smoothstep(seuil,seuil+.42,e)*mix(.55,1.,smoothstep(.2,1.,e));
  dens*=dd;papier*=1.-dens*.97;papier+=(h2(floor(w*vec2(620.,775.)))-.5)*.07*dens;}
 return vec4(vec3(papier),ext);}
void main(){float as=res.x/res.y;vec2 p=(v-.5)*vec2(as,1.);
 float e=.0035,h=eau(p);vec2 g=vec2(eau(p+vec2(e,0.))-h,eau(p+vec2(0.,e))-h)/e;
 vec2 r=p+g*.0095;
 /* fond de cuve émaillé, rainures */
 float ra=abs(fract((r.x+r.y*.32)*7.)-.5);float fond=.105+.05*smoothstep(.36,.5,ra)-.055*smoothstep(.30,.36,ra)*(1.-smoothstep(.36,.42,ra));
 fond*=.8+.35*no(r*3.);
 vec3 L=vec3(fond);
 vec4 A=feuille(r,f1,ph,base,true),B=feuille(r,f2,pp,0.,false);
 float so=smoothstep(.085,0.,max(A.w,0.))*.62;L*=1.-so;L*=1.-smoothstep(.085,0.,max(B.w,0.))*.62;
 float aa=1.2/res.y;L=mix(L,B.rgb,smoothstep(aa,-aa,B.w));L=mix(L,A.rgb,smoothstep(aa,-aa,A.w));
 /* caustiques et reflets de la lampe */
 float ca=pow(clamp(1.-abs(h-.46)*5.5,0.,1.),5.);L*=.86+ca*.42;
 vec2 lp=vec2(as*.17,.78);float dl=length(p-lp);float ec=mix(1.25,.34,smoothstep(.1,1.35,dl));
 vec3 n=normalize(vec3(-g*.17,1.));vec3 dir=normalize(vec3(lp-p,.55));float sp=pow(max(dot(n,normalize(dir+vec3(0.,0.,1.))),0.),150.);
 float lum=L.r*ec;vec3 c=lum*vec3(1.,.085,.035)+vec3(.030,.002,.002);c+=vec3(1.,.42,.28)*sp*.5;c+=max(lum-.72,0.)*vec3(.0,.35,.2);
 c=mix(c,vec3(.875,.886,.866)*(.62+.38*L)+sp*.3,lampe);
 o=vec4(pow(c,vec3(.86)),1.);}
```
### Development map
A 96 × 120 half-float texture, ping-pong, reset at each new sheet. While the pointer is down:
```glsl
#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D m;uniform vec2 pt;uniform float force,dt,raz;
void main(){float a=texture(m,v).r;vec2 d=(v-pt)*vec2(.8,1.);a+=dt*force*(1.1*exp(-dot(d,d)*16.)+.10);o=vec4(raz>.5?0.:min(a,1.4),0.,0.,1.);}
```
### Timing inside each sheet (f = 0..1 of its scroll)
- development `base` = clamp((f − .16)/.5) × 1.12;
- from f = .80, eased, the sheet leaves through the top while the next blank one arrives from the bottom; angles alternate between .03 and −.035 rad;
- the last sheet does not leave.
- Pointer moves drop a ripple every 260 ms, pointer down drops one at once. Scroll is damped `1 − exp(−7 dt)`.
- Canvas pixel ratio capped at 1.5 (1.25 mobile), lowered by 15 % steps when frames exceed 28 ms.

## 5. The light
- Next section, background #dfe2dd, covered by a #160203 veil whose opacity goes from 1 to 0 between 12 % and 67 % of its entry. Clicking the switch jumps there and plays one brightness move .15, 1.25, 1 in 900 ms. No flicker.
- Title "Au sec.", Savate 900, clamp(56px, 13vw, 230px).
- Two drying lines (an SVG curve that sags), four prints each: white border clamp(6px, .8vw, 13px), wooden peg 12 × 38px drawn with a gradient, soft shadow, different drop per print (14, 34, 36, 16px). Order: Lou, un an / Six heures du matin (avenue) / Michel / Brume basse // Derrière la maison (sentier) / Tout droit / Le seul arbre (arbre) / Nuit blanche. Caption under each.
- Prints sway: ±.55° sine, each with its own phase, plus the scroll speed.
- Click: native `dialog` with the print at 90svh.
- Bottom: "Je réponds aux commandes de presse, de maisons d'édition et de gens qui veulent un vrai portrait. Comptez trois semaines, séchage compris." and `labo@kervella.example` (900, clamp(23px, 3vw, 52px)).

## 6. Mobile (max-width 760px)
Title 17vw under the switch, text at the bottom, ring without its label, prints two per row with a straight line behind each. `touch-action:pan-y` on the canvas so the page still scrolls.

## 7. Reduced motion
Water still, no sway, no damping, name already developed.

## 8. Acceptance checklist
1. Nothing in the dark part is white, blue or grey: only red on near-black.
2. A new sheet arrives truly blank; the darkest parts of the photo appear first, unevenly.
3. The paper edges bend with the water, and the photo stays readable.
4. Holding the pointer makes the picture come up faster around it.
5. The name is itself a photograph in the bath.
6. The change to daylight is one clean move and the prints are neutral black and white.
7. No text overlaps another from 360 to 1920 px. No console error.
