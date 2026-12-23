# VAUCLAIR, fashion art director portfolio on pleated fabric: exact recreation prompt

Build a one-page portfolio for a fictional fashion art director, "Inès Vauclair". In the centre of a pale mauve wall hangs one large pleated sheet, in real 3D. It works like a lenticular print: the left side of every pleat carries one picture, the right side carries another. When you scroll, the pleats lean from one side to the other in a wave, and the photo turns into a huge printed title, then into the next photo. At the end the sheet folds up like an accordion against the left edge and the contact text appears.

Order of prints: name plate, photo 1, title 1, photo 2, title 2 … photo 5, title 5.

## 1. Technical constraints
- One `index.html`, CSS and JS inline, Three.js 0.188 only, import map to `https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js`.
- French copy exactly as below.

## 2. Assets (Unsplash, free licence; placeholders to replace)
Load each with `?w=1200&h=1500&fit=crop&q=80` (portrait 4:5), `crossOrigin` anonymous.
| Key | URL | Crop |
|---|---|---|
| 1 | https://images.unsplash.com/photo-1509631179647-0177331693ae | &crop=entropy |
| 3 | https://images.unsplash.com/photo-1581044777550-4cfa60707c03 | &crop=faces |
| 4 | https://images.unsplash.com/photo-1534528741775-53994a69daeb | &crop=faces |
| 5 | https://images.unsplash.com/photo-1483985988355-763728e1935b | &crop=faces |
| 6 | https://images.unsplash.com/photo-1515886657613-9f3515b0c78f | &crop=top |

## 3. Font and colours
- One family for everything: `Federo` 400 (Google Fonts, OFL). Text 18px / 1.42.
- Wall #d9d2dc, ink #2a1220.
- Title plates, 1200 × 1500 canvases. Each line of the word is stretched to fill 1100px of width, lines stacked and centred:
| Plate | Lines | Background | Letters |
|---|---|---|---|
| name | Inès / Vau / clair | #8f1d3f | #ffb59b |
| 1 | Grande / Enjam / bée | #e23b2e | #ffd9e4 |
| 2 | Champ / d’Hon / neur | #2f49c9 | #f6c6dc |
| 3 | Bleu / Nuit | #ff7a3c | #1c1450 |
| 4 | Col / Relevé | #efe2c6 | #7a1233 |
| 5 | Plein / Jaune | #123f3a | #ffc928 |

## 4. Layout (desktop)
- Sheet: hung from the very top of the viewport, 93 % of the viewport high, ratio 4:5, at most 44 % of the width, centred. Canvas fixed, transparent, above the name, `pointer-events:none`.
- Name in the page: "Inès" ends just left of the sheet, "Vauclair" starts just right of it, clamp(60px, 8.4vw, 176px), letter-spacing −.035em, top 43 %. On scroll they slide off to the left and right over the first .75 of a step.
- Header 20px: "Direction artistique, mode" left, "Écrire à Inès" right.
- Bottom left: current project, name at clamp(26px, 2.3vw, 38px) and two lines of text. Fade .35s, rise 12px in .7s cubic-bezier(.16,1,.3,1).
- Bottom right: the five project names, right-aligned, opacity .62; the current one is at 1 and shifted 14px left. Clicking scrolls to it.

## 5. Copy
- Grande Enjambée: "Campagne d'été pour Maison Brissac. Quatre jours, un mur vert et des pantalons rayés trop longs."
- Champ d'Honneur: "Couverture et douze pages pour la revue Ourlet. Tout en lumière du jour, à quarante minutes de Reims."
- Bleu Nuit: "Lancement du parfum Lazuli. Deux gélatines, aucun flacon à l'image."
- Col Relevé: "Manteaux d'hiver pour Hélion. Une seule source, les ombres de la rue ont fait le reste."
- Plein Jaune: "Identité et images de la ligne sport de Tilleul, d'Amsterdam à Marseille."
- End, h2 clamp(44px, 6.3vw, 118px): "Une image se plie toujours en deux." Then: "Je travaille avec des maisons, des revues et des photographes depuis 2014 : idée, casting, décor, lumière, mise en page. J'accepte six projets par an." Then `ines@vauclair.example` as an underlined mail link.

## 6. The pleats
- 26 pleats on desktop, 14 on mobile. Each pleat has 2 independent faces, each face is a strip with 40 vertical segments. Attributes: `position.y` 0 to 1, `bord` 0/1 (left or right edge of the face), `pli` = (pleat index, face 0 or 1). Pleat depth = sheet width / N × 1.35.
- The key idea: the ridge of each pleat slides sideways between 4.5 % and 95.5 % of the pleat width. At 95.5 % face A covers almost everything and its picture reads undistorted; at 4.5 % face B does. Texture coordinates follow the pleat, not the face, so both pictures always stay aligned.
- Vertex shader, use as is:
```glsl
uniform float L,H,penche,prof,serre,t,vit,onde;uniform vec2 souris;const float N=26. /* 14. on mobile */;
/* position de l'arête du pli i : 0 = tout à gauche (face B visible), 1 = tout à droite (face A visible) */
float arete(float i,float y){float u=(i+.5)/N;float r=clamp(penche*(1.+onde)-u*onde,0.,1.);r=r*r*(3.-2.*r);
 float s=exp(-pow((u-souris.x)*4.5,2.))*.30*(1.-abs(r-.5)*.6);r+=(.5-r)*s;
 return mix(.045,.955,r);}
attribute float bord;attribute vec2 pli;varying vec2 vUv;varying float vF,vB,vY,vA;varying vec3 vP;
void main(){float i=pli.x,f=pli.y,y=position.y;float P=1./N;float a=arete(i,y);
 float u=(i+(f<.5?bord*a:a+bord*(1.-a)))*P;            // abscisse le long du tissu déplié
 float ouvert=mix(1.,.2,serre);float bas=pow(1.-y,2.);
 float larg=L*ouvert*(1.+bas*(.05+.035*sin(t*.7+u*5.)+vit*.05));
 float crete=f<.5?bord:1.-bord;                        // 0 = creux, 1 = arête
 float p=prof*mix(1.,2.6,serre)*(1.+bas*.45);
 vec3 q=vec3((u-.5)*larg,(y-.5)*H,(crete-.5)*p);
 q.z+=bas*(.05*sin(t*.9+u*6.3)+vit*.22)+sin(u*3.14159)*.05;q.y+=bas*(.012*sin(t*.8+u*9.)+abs(vit)*.02);
 q.x-=serre*L*.5;
 vUv=vec2((i+bord)*P,y);vF=f;vB=bord;vY=y;vA=a;vec4 w=modelMatrix*vec4(q,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
```
- Fragment shader, use as is:
```glsl
uniform sampler2D tA,tB;uniform float H,L;varying vec2 vUv;varying float vF,vB,vY,vA;varying vec3 vP;
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.z<0.)n=-n;
 vec3 c=vF<.5?texture2D(tA,vUv).rgb:texture2D(tB,vUv).rgb;
 vec3 l=normalize(vec3(-.55,.35,.9));float d=clamp(dot(n,l),0.,1.);
 float creux=vF<.5?vB:1.-vB;                           // 0 au fond du pli
 float ao=mix(.42,1.,smoothstep(0.,.62,creux));
 vec3 h=normalize(l+vec3(0.,0.,1.));float s=pow(clamp(dot(n,h),0.,1.),22.)*.10;
 float trame=.985+.03*step(.5,fract(gl_FragCoord.y*.5));
 float ar=smoothstep(.965,1.,creux)*.16;               // arête marquée au fer
 float our=smoothstep(.0,.0015,abs(vY-.022)-.0012);    // couture de l'ourlet
 c*=(.52+.72*d)*ao*trame*mix(.72,1.,our);c+=s+ar*(.35+c);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}
```
- Behind the sheet: a soft shadow plane (rgb .17 .07 .13, max alpha .42, .26 unit blur) .3 behind and .1 lower.
- Camera fov 24 at z = 5. Renderer transparent, pixel ratio max 2.

## 7. Scroll
- One step = 1.15 viewport heights, 10 steps, then .95 viewport of room for the closing move, then the end section.
- `v` = scroll in steps, damped `1 − exp(−7 dt)`. In step i with fraction f, lean e = smoothstep((f − .30)/.62): the print rests for the first 30 %, then the wave runs. `onde` = .85, so the left pleats move before the right ones.
- Even step: A = print i, B = print i+1, penche = 1 − e. Odd step: A = print i+1, B = print i, penche = e. The swap happens while the changed face is hidden, so it is never visible.
- On load, the lean goes from the name plate to photo 1 up to 62 % in 1.9 s; the first scroll finishes it.
- Scroll speed feeds `vit` (−1 to 1): the free bottom edge swings.
- The pointer locally pushes the ridges back to the middle around it, and turns the sheet by up to .11 rad.
- End: `serre` 0 to 1 over .95 viewport: width × .2, pleats 2.6 times deeper, the sheet slides to the left edge, the list fades out.

## 8. Mobile (max-width 760px)
Sheet 84 % wide, below the header. Name at 21vw on two staggered lines at the bottom. List hidden, project text full width at the bottom. End text starts at 27vw from the left, next to the folded sheet.

## 9. Reduced motion
No swing, no pointer effect, no damping; scroll still turns the pleats.

## 10. Acceptance checklist
1. First screen: name on both sides, pleats half-way between the burgundy name plate and the green photo.
2. At rest, the photo reads clearly, with only thin slivers of the other print in the folds.
3. The change runs from left to right as a wave, never as a fade.
4. Titles are perfectly legible when the pleats have finished leaning.
5. Valleys are darker than ridges, and the hem at the bottom shows a stitch line.
6. At the end the sheet is a narrow bundle on the left and no text touches it.
7. No horizontal scroll at 360, 390, 768, 1280, 1440, 1920 px. No console error.
