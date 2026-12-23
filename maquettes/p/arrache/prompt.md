# RITA SAUVAGE, poster artist portfolio on a torn billboard: exact recreation prompt

Build a one-page portfolio for a fictional poster artist, "Rita Sauvage". The whole viewport is a street wall with seven full-screen posters pasted on top of each other. Scrolling, dragging or pressing the button peels the top one off: the paper really rolls up in 3D, shows its grey back with the print ghosting through, throws a shadow on the poster below, and leaves torn white-edged scraps along the borders. The scraps pile up, so the last poster is framed by pieces of all the others.

## 1. Technical constraints
- One `index.html`, CSS and JS inline, Three.js 0.188 only (import map to `https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js`).
- No image file: all posters are drawn in 2D canvas at the viewport's own proportions, with a separate composition for portrait screens. French copy exactly as below.

## 2. Fonts (Google Fonts, OFL)
`Boldonse`, `Exile`, `Tac One`, `Rampart One` for poster lettering; `Smooch Sans` 500 / 800 for the label and small poster text.

## 3. Palette
yellow #f5c400, blue #1b45d8, black #141210, cream #f6efe0, red #e8372a, orange #ff6a13, pinks #ff9fbd and #ffb3d1, teal #0c6b6e, green #0d7a43.

## 4. The posters
All lettering goes through one helper that stretches a word to fill an exact box, like wood type. Backgrounds and shapes may run off the sheet; lettering stays inside a safe area (7.5 % on the sides, 5 % top and bottom; portrait 11.5 % and the bottom 24 % free for the label; 2 % for the first poster). Use this drawing code as is (`x` 2D context, `w`,`h` safe size, `p` true on portrait, `dir` peel direction in radians):
```js
const J='#f5c400',B='#1b45d8',N='#141210',C='#f6efe0',RG='#e8372a',O='#ff6a13',PI=Math.PI;
/* fit : étire un mot pour qu'il remplisse exactement une boîte, comme du bois gravé */
function fit(x,t,f,X,Y,W,H,c){x.save();x.letterSpacing='.01px';x.font=`400 200px "${f}"`;x.textBaseline='alphabetic';const m=x.measureText(t),l=m.actualBoundingBoxLeft,w=l+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;x.translate(X,Y);x.scale(W/w,H/h);x.fillStyle=c;x.fillText(t,l,m.actualBoundingBoxAscent);x.restore()}
const rond=(x,a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const petit=(x,t,X,Y,s,c,al='left',p=800)=>{x.fillStyle=c;x.font=`${p} ${s}px "Smooch Sans"`;x.textAlign=al;t.split('|').forEach((l,i)=>x.fillText(l,X,Y+i*s*.98))};
const AFF=[
{t:'Rita Sauvage',d:'Affichiste à Marseille. Je dessine à la main, j’imprime à deux ou trois encres et je colle moi-même.',a:'2015, 2026',dir:-.62,f(x,w,h,p){x.fillStyle=J;x.fillRect(-w,-h,3*w,3*h);const m=w*.035;
  if(p){fit(x,'RI','Boldonse',m,h*.09,w-2*m,h*.25,N);fit(x,'TA','Boldonse',m,h*.36,w-2*m,h*.25,N);fit(x,'SAUVAGE','Boldonse',m,h*.63,w-2*m,h*.13,RG)}
  else{fit(x,'RITA','Boldonse',m,m*1.9,w-2*m,h*.50,N);fit(x,'SAUVAGE','Boldonse',w*.27,m*1.9+h*.54,w*.73-m,h*.29,RG)}}},
{t:'Fanfares sur mer',d:'Festival de cuivres sur le port de Brest. Trois encres, cent vingt sur cent soixante-seize.',a:'2026',dir:-2.45,f(x,w,h,p){x.fillStyle=B;x.fillRect(-w,-h,3*w,3*h);const u=Math.min(w,h);
  const pav=(a,b,r,cs)=>cs.forEach((c,i)=>rond(x,a,b,r*(1-i/cs.length),c));
  pav(w*(p?.5:.77),h*(p?.76:.68),u*(p?.62:.56),[O,C,B,O,'#ffb3d1',N]);pav(w*(p?.05:.36),h*(p?.98:.95),u*.36,['#ffb3d1',B,C,N]);pav(w*(p?1.06:.99),h*(p?.50:.06),u*.27,[C,O,N]);
  if(p){fit(x,'FAN','Exile',w*.05,h*.09,w*.9,h*.17,C);fit(x,'FARES','Exile',w*.05,h*.275,w*.9,h*.13,C)}else{fit(x,'FAN','Exile',w*.03,h*.07,w*.40,h*.36,C);fit(x,'FARES','Exile',w*.03,h*.46,w*.43,h*.22,C)}
  petit(x,'Port de Brest|12, 13, 14 juin',w*(p?.05:.45),h*(p?.455:.13),u*.047,C)}},
{t:'Le Grand Plongeon',d:'Affiche de saison pour le théâtre de la Piscine, à Sète.',a:'2025',dir:-.95,f(x,w,h,p){x.fillStyle='#ff9fbd';x.fillRect(-w,-h,3*w,3*h);const u=Math.min(w,h),cx=w*(p?.52:.70),e=p?h*.70:h*.70;
  rond(x,cx+u*.1,h*(p?.52:.30),u*(p?.4:.33),J);
  /* la plongeuse : capsules, tête en bas */
  const cap=(a,b,c,d,r,k)=>{x.strokeStyle=k;x.lineCap='round';x.lineWidth=r;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+u*.02,(b+d)/2,c,d);x.stroke()},k=u*(p?.86:.86),y=e-k*.10;
  cap(cx+k*.05,y-k*.33,cx+k*.20,y-k*.70,k*.062,N);cap(cx+k*.02,y-k*.33,cx+k*.09,y-k*.72,k*.062,N);
  cap(cx,y-k*.16,cx+k*.035,y-k*.34,k*.125,RG);cap(cx-k*.03,y-k*.15,cx-k*.035,y+k*.12,k*.042,N);cap(cx+k*.02,y-k*.15,cx-k*.005,y+k*.13,k*.042,N);rond(x,cx-k*.012,y-k*.05,k*.052,N);
  for(let i=0;i<6;i++){x.fillStyle=['#0c6b6e',C,B,'#0c6b6e','#7fd0c4',B][i];const yy=e+i*(h-e)/5.6,a=u*.028,L=w/(p?4:9);x.beginPath();x.moveTo(-L,h*2);x.lineTo(-L,yy);for(let q=-1;q<=w/L+2;q++){const X=q*L+(i%2)*L/2;x.quadraticCurveTo(X+L*.25,yy-a*2,X+L*.5,yy);x.quadraticCurveTo(X+L*.75,yy+a*2,X+L,yy)}x.lineTo(w+3*L,h*2);x.fill()}
  if(p){fit(x,'LE GRAND','Tac One',w*.05,h*.09,w*.9,h*.085,N);fit(x,'PLONGEON','Tac One',w*.05,h*.19,w*.9,h*.12,N)}else{fit(x,'LE','Tac One',w*.03,h*.07,w*.12,h*.20,N);fit(x,'GRAND','Tac One',w*.165,h*.07,w*.315,h*.20,N);fit(x,'PLON','Tac One',w*.03,h*.29,w*.45,h*.23,N);fit(x,'GEON','Tac One',w*.03,h*.545,w*.45,h*.23,N)}}},
{t:'La nuit du court',d:'Vingt-deux films, une seule nuit, au cinéma l’Étoile de Lorient.',a:'2024',dir:-2.2,f(x,w,h,p){x.fillStyle=N;x.fillRect(-w,-h,3*w,3*h);const u=Math.min(w,h),a=w*(p?.80:.87),b=h*(p?.86:.80);
  x.fillStyle='#ffe98a';x.beginPath();x.moveTo(a,b-u*.03);x.lineTo(-w*.1,-h*(p?.02:.10));x.lineTo(-w*.1,h*(p?.60:.86));x.lineTo(a,b+u*.03);x.fill();
  for(let i=0;i<9;i++){x.strokeStyle=N;x.lineWidth=u*.004;x.beginPath();x.moveTo(a,b);x.lineTo(-w*.1,h*(p?.02:-.04)+i*h*(p?.066:.105));x.stroke()}
  rond(x,a,b,u*.17,RG);rond(x,a,b,u*.115,C);rond(x,a,b,u*.066,N);rond(x,a-u*.024,b-u*.024,u*.018,C);
  x.save();x.lineJoin='round';const L=p?[['LA NUIT',.05,.10,.9,.13],['DU',.05,.255,.36,.13],['COURT',.05,.41,.9,.17]]:[['LA NUIT',.04,.12,.56,.26],['DU',.04,.42,.13,.2],['COURT',.19,.42,.41,.31]];const mots=c=>L.forEach(([t,X,Y,W,H])=>fit(x,t,'Rampart One',w*X,h*Y,w*W,h*H,c));mots(C);x.beginPath();x.moveTo(a,b-u*.03);x.lineTo(-w*.1,-h*(p?.02:.10));x.lineTo(-w*.1,h*(p?.60:.86));x.lineTo(a,b+u*.03);x.clip();x.fillStyle='#ffe98a';x.fillRect(-w,-h,3*w,3*h);for(let i=0;i<9;i++){x.strokeStyle=N;x.lineWidth=u*.004;x.beginPath();x.moveTo(a,b);x.lineTo(-w*.1,h*(p?.02:-.04)+i*h*(p?.066:.105));x.stroke()}mots(N);x.restore();rond(x,a,b,u*.17,RG);rond(x,a,b,u*.115,C);rond(x,a,b,u*.066,N);rond(x,a-u*.024,b-u*.024,u*.018,C);
  petit(x,'Lorient|cinéma l’Étoile|21 décembre',w*(p?.95:.965),h*(p?.68:.10),u*.05,C,'right')}},
{t:'Contre la montre',d:'Critérium cycliste de Roubaix. Une affiche faite au compas et à la règle.',a:'2023',dir:-.75,f(x,w,h,p){x.fillStyle=RG;x.fillRect(-w,-h,3*w,3*h);const u=Math.min(w,h);
  const roue=(a,b,r,c,n,o)=>{x.strokeStyle=c;x.lineWidth=r*.075;x.beginPath();x.arc(a,b,r,0,7);x.stroke();x.lineWidth=r*.022;x.beginPath();x.arc(a,b,r*.88,0,7);x.stroke();x.lineWidth=r*.011;for(let i=0;i<n;i++){const q=i/n*2*PI+o,s=i%2?.42:-.42;x.beginPath();x.moveTo(a+Math.cos(q+s)*r*.08,b+Math.sin(q+s)*r*.08);x.lineTo(a+Math.cos(q)*r*.88,b+Math.sin(q)*r*.88);x.stroke()}rond(x,a,b,r*.09,c)};
  x.globalCompositeOperation='multiply';rond(x,w*(p?.12:.22),h*(p?.66:.52),u*(p?.62:.60),'#ffb000');x.globalCompositeOperation='source-over';
  roue(w*(p?.12:.22),h*(p?.66:.52),u*(p?.58:.55),N,44,.03);roue(w*(p?.98:.80),h*(p?.42:.34),u*(p?.52:.50),C,44,.05);
  x.save();x.transform(1,0,-.18,1,h*.06,0);if(p){fit(x,'CONTRE','Boldonse',w*.06,h*.10,w*.80,h*.10,C);fit(x,'LA','Boldonse',w*.16,h*.62,w*.40,h*.08,C);fit(x,'MONTRE','Boldonse',w*.13,h*.72,w*.80,h*.075,C)}else{fit(x,'CONTRE LA','Boldonse',w*.35,h*.60,w*.60,h*.12,C);fit(x,'MONTRE','Boldonse',w*.35,h*.755,w*.60,h*.17,N)}x.restore()}},
{t:'Marché aux agrumes',d:'Tous les samedis de janvier, cours Julien. Imprimée avec un vert qui sent presque.',a:'2022',dir:-2.6,f(x,w,h,p){x.fillStyle='#0d7a43';x.fillRect(-w,-h,3*w,3*h);const cols=p?3:6,s=w/cols,rows=Math.ceil(h/s)+4;
  const pal=[['#ffe14a','#fff6bf'],['#ff8a1f','#ffd08a'],['#bfe04a','#f1f9c4'],['#ff6b5e','#ffc4b0']];
  for(let j=-1;j<rows;j++)for(let i=-1;i<=cols;i++){const q=(i*7+j*5+40)%4,a=(i+.5+(j%2)*.5)*s,b=(j+.35)*s*.9,r=s*.44,n=q==2?8:10,[k,l]=pal[q];if((i*3+j*4+30)%7==2){rond(x,a,b,r*.98,k);x.fillStyle='#0d7a43';x.beginPath();x.ellipse(a+r*.05,b-r*.9,r*.34,r*.13,-.5,0,7);x.fill();continue}
   rond(x,a,b,r,k);rond(x,a,b,r*.88,l);for(let g=0;g<n;g++){const t=g/n*2*PI+i+j,d=PI/n*.84;x.fillStyle=k;x.beginPath();x.moveTo(a+Math.cos(t)*r*.09,b+Math.sin(t)*r*.09);x.arc(a,b,r*.80,t-d,t+d);x.closePath();x.fill()}}
  const y=h*(p?.36:.34),H=h*(p?.24:.34);x.fillStyle=C;x.save();x.translate(w/2,y+H/2);x.rotate(p?-.05:-.035);x.fillRect(-w*.6,-H/2,w*1.2,H);if(p){fit(x,'MARCHÉ AUX','Exile',-w*.44,-H*.41,w*.88,H*.33,'#0b5c33');fit(x,'AGRUMES','Exile',-w*.44,-H*.01,w*.88,H*.42,RG)}else{fit(x,'MARCHÉ AUX','Exile',-w*.45,-H*.40,w*.42,H*.80,'#0b5c33');fit(x,'AGRUMES','Exile',w*.0,-H*.40,w*.45,H*.80,RG)}x.restore()}},
{t:'À vous le mur',d:'Théâtres, festivals, marchés, manifs : écrivez-moi, je réponds avec un croquis.',a:'2027',dir:-.7,f(x,w,h,p){x.fillStyle=C;x.fillRect(-w,-h,3*w,3*h);const m=w*.035,u=Math.min(w,h);
  if(p){fit(x,'À','Boldonse',m,h*.10,w*.30,h*.17,B);fit(x,'VOUS','Boldonse',w*.38,h*.13,w*.62-m,h*.14,B);fit(x,'LE','Boldonse',m,h*.31,w-2*m,h*.19,RG);fit(x,'MUR','Boldonse',m,h*.53,w-2*m,h*.22,N)}else{fit(x,'À VOUS','Boldonse',m,h*.11,w-2*m-w*.2,h*.34,B);fit(x,'LE MUR','Boldonse',w*.26,h*.51,w*.74-m,h*.39,RG)}}}];
```

## 5. Paper
- Each poster is a plane the size of the viewport plus 4 %, 150 × 110 segments, drawn twice: once as the sheet that leaves, once as the scraps that stay (`colle` = 1). A noise-based tear line near each border decides which pixel belongs to which. The last poster has no tear. Poster i sits at z = −.004 i. Viewport height = 2 units, camera fov 30 at z = 1/tan(15°).
- Vertex shader (cylinder roll), use as is:
```glsl
uniform vec2 dir;uniform float c,r,colle;varying vec2 vUv;varying vec3 vP;varying float vA;
void main(){vUv=uv;vec3 p=position;vA=0.;if(colle<.5){float d=dot(p.xy,dir)-c;if(d>0.){float a=d/r;vA=a;float k,z;if(a<3.14159){k=r*sin(a);z=r*(1.-cos(a));}else{k=-(d-3.14159*r);z=2.*r+(d-3.14159*r)*.10;}p.xy+=dir*(k-d);p.z+=z;}}
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
```
- Fragment shader, use as is (prefix it with the noise functions):
```glsl
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return nn(p)*.5+nn(p*2.1+7.)*.27+nn(p*4.3+3.)*.14+nn(p*9.1)*.09;}
uniform sampler2D t;uniform vec2 taille,dir,dirO;uniform float graine,colle,cO,rO,ombre,arr,fente;varying vec2 vUv;varying vec3 vP;varying float vA;
/* distance au bord déchiré : >0 = la feuille qui part, <0 = le lambeau qui reste collé */
float dechire(vec2 q){vec2 a=q*taille;vec2 b=taille*.5-abs(a-taille*.5);
 float n1=fb(a*1.7+graine*13.),n2=fb(a*6.+graine*5.)*.035+nn(a*46.)*.006;
 float lx=(a.x<taille.x*.5?hh(vec2(graine,1.)):hh(vec2(graine,2.))),ly=(a.y<taille.y*.5?hh(vec2(graine,3.)):hh(vec2(graine,4.)));
 float M=min(taille.x,taille.y);float w1=M*mix(-.05,.05,lx)+n1*M*.12-M*.045,w2=M*mix(-.05,.05,ly)+n1*M*.11-M*.045;return min(b.x-w1,b.y-w2)-n2;}
void main(){float e=dechire(vUv);float fibre=.012+.02*nn(vUv*taille*9.+graine);
 if(arr>.5){if(colle>.5){if(e>fibre*.55)discard;}else if(e<0.)discard;}
 vec3 c=texture2D(t,vUv).rgb;vec2 a=vUv*taille;
 /* papier mouillé puis séché : cloques, plis de pliage, grain */
 float q=.004;float h=fb(a*2.6+graine)+fb(a*vec2(9.,1.6)+graine)*.35;float gx=fb((a+vec2(q,0.))*2.6+graine)+fb((a+vec2(q,0.))*vec2(9.,1.6)+graine)*.35-h;float gy=fb((a+vec2(0.,q))*2.6+graine)-fb(a*2.6+graine);
 float rel=1.+(gx*.8+gy)*9.;c*=clamp(rel,.86,1.12);
 vec2 pl=abs(fract(vUv*vec2(4.,3.)+.5)-.5)/vec2(4.,3.)*taille;float li=min(pl.x,pl.y);c*=1.-.10*smoothstep(.007,0.,li);c+=.05*smoothstep(.004,.0,abs(li-.006));
 c*=.965+.07*hh(floor(gl_FragCoord.xy*.7));
 bool dos=!gl_FrontFacing;
 if(dos){vec3 v=c;c=mix(vec3(.83,.81,.77),v,.13)*(.90+.18*fb(a*4.));c*=1.-.18*smoothstep(.45,.62,fb(a*1.4+9.));}
 /* tranche blanche de la déchirure */
 if(arr>.5&&fente>0.){vec3 c0=c;if(colle>.5)c=mix(c,vec3(.93,.92,.89)*(.92+.12*nn(a*60.)),smoothstep(-.001,.001,e));else c=mix(vec3(.95,.94,.91),c,smoothstep(fibre*.7,fibre*.75,e));c=mix(c0,c,fente);}
 if(colle<.5){float an=min(vA,3.14159);vec3 nr=vec3(-dir*sin(an),cos(an));if(dos)nr=-nr;float l=dot(nr,normalize(vec3(-.35,.55,.85)));c*=mix(1.,.42+.72*max(l,0.),smoothstep(0.,.12,vA));c+=pow(max(dot(nr,normalize(vec3(-.2,.4,1.))),0.),40.)*.10*smoothstep(0.,.3,vA);}
 /* ombre du rouleau sur la feuille du dessous */
 if(ombre>.0){float d=dot(vP.xy,dirO)-cO;float s=smoothstep(-rO*2.4,-.0,d)*smoothstep(rO*4.2,rO*.3,d);c*=1.-s*.52*ombre;}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}
```
- `c` is the roll line along `dir`: from D − .34 (a corner is always slightly lifted, breathing ±.02) to −D − 3.6 r, with D the half-extent of the sheet along `dir`. Roll radius r grows from .07 to .19 in the first third. `fente` = clamp(progress × 14): the white tear only shows once the sheet starts to move. The poster just below receives `ombre` = 1 and the roll line of the one above.

## 6. Scroll and hands
- Each poster takes 1.5 viewport heights, native scroll, damped `1 − exp(−9 dt)`.
- Mouse drag pulls the sheet along its own direction by driving the scroll position; on release above 24 % it finishes, below it falls back (1100 ms, ease-in-out cubic). On touch, normal scrolling peels.

## 7. Interface
- One white paper label, bottom left, 300px wide, rotated −1.2°, thin shadow: title 30px / 800, sentence 19px, year, black button "Arracher" ("Tout recoller" on the last poster, which scrolls back to the top). It updates when a poster is 55 % off.
- Top right: mail link `rita@sauvage.example` on a black tag rotated 1°. Hover on both: red.
- Label texts are the `d` fields in the code above.
- Nothing else: no menu, no logo, no footer.

## 8. Mobile (max-width 700px)
Label full width at the bottom, 12px margins; portrait compositions. Rebuild the canvases when the width changes, not when the address bar moves.

## 9. Reduced motion
The corner does not breathe, no damping, buttons jump to the next poster.

## 10. Acceptance checklist
1. First screen: RITA in black and SAUVAGE in red fill the viewport on yellow, bottom right corner slightly lifted, no tear line visible.
2. Half-way through a peel, the back of the paper is pale grey with the reversed print faintly visible.
3. The roll is smoothly shaded, with no visible facets, and casts a shadow on the next poster.
4. Torn borders are irregular, with a white fibre edge.
5. On poster 7, pieces of at least four earlier posters are visible around the edges.
6. Every title is fully legible on 390 × 844 and on 1440 × 900.
7. Peeling back up by scrolling the other way works exactly in reverse. No console error.
