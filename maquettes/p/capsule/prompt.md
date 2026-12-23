# ZOÉ TAMBA, 3D artist portfolio in a capsule machine: exact recreation prompt

Build a single-screen portfolio for a fictional 3D character artist, "Zoé Tamba". A glossy red toy vending machine stands on a pink page next to her name in enormous rounded letters. Turn the crank with the mouse or the finger (or press "Tourner"): the capsules tumble behind the glass, one drops out, bounces, flies to the front and opens. Out springs a vinyl toy, which is a project. The page changes colour, the toy's name fills the screen behind it, and it can be spun around. Six toys to collect.

## 1. Technical constraints
- One `index.html`, CSS and JS inline, Three.js 0.188 (import map to `https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js`) and `RoundedBoxGeometry` from `https://cdn.jsdelivr.net/npm/three@0.188.0/examples/jsm/geometries/RoundedBoxGeometry.js` (map `three` first). Nothing else. No image, no model file.
- French copy exactly as below. The page does not scroll.

## 2. Fonts (Google Fonts, OFL)
`Bagel Fat One` for giant words, letter-spacing −.045em; `Monomaniac One` for the interface, 20px.

## 3. Layers
1. Page background colour (transition .8s).
2. Giant words, HTML, behind the canvas.
3. Transparent canvas with the 3D.
4. Interface.
- Start: "Zoé" / "Tamba", #e6331f on #ff9ec4, 21.5vw, line-height .82, left; machine at the right, shifted by 26.5 % of the width with `setViewOffset`.
- Toy: word on two lines, centred, 30vw, line-height .74; toy in the middle, in front of the letters.
- Word change: lines leave to opposite sides (110vw, .7s cubic-bezier(.5,0,.1,1)), text is replaced, lines come back.
- Interface: "Zoé Tamba, artiste 3D" top left; "Son coupé" and "Écrire" top right; project name (30px) and sentence (22px) bottom left; pill button bottom right (26px, padding 18 30, hover scale 1.05 and −2°); six 34px capsule icons bottom centre: an empty ring until collected, then white top and coloured bottom. Clicking one fetches that toy directly.

## 4. The six toys
| Name | Words | Page | Letters | Ink | Capsule | Sentence |
|---|---|---|---|---|---|---|
| Cactus Timide | Cac / tus | #ffc93c | #0f8a4b | #123c25 | #1fa35c | Mascotte du jeu Serre Chaude. Il rougit quand on le regarde trop longtemps. |
| Sushi Volant | Sus / hi | #7fd0ff | #ff5a36 | #0c2c52 | #ff7a4d | Générique d’une série de recettes. Douze secondes, deux ailes, zéro arête. |
| Monsieur Nuage | Nua / ge | #1c4fd6 | #ffb3d1 | #ffffff | #eef4ff | Présentateur météo de la chaîne Canal Lune. Il pleut quand il a raison. |
| Planète Molle | Mol / le | #ff6b3d | #5b1fa8 | #3a0d2c | #7b3fe0 | Clip pour le groupe Orbite. Tout est animé à la main, même l’anneau. |
| Canard Banane | Ba / nane | #17a398 | #ffe14a | #04302c | #ffd21f | Campagne d’affichage pour un jus de fruits. Oui, le client a validé du premier coup. |
| Gros Bisou | Bi / sou | #ffd9e6 | #e6124f | #541026 | #ff2e63 | Autocollants animés pour une messagerie. Envoyés quatre millions de fois. |

Start text: "Un tour, un projet" / "Six jouets cachés dans la machine. Attrapez la manivelle ou appuyez sur le bouton." Button: "Tourner", then "Encore une".

Toy builders, use as is (`M` adds a mesh, `sph` a sphere, `cap` a capsule, `Boite` = RoundedBoxGeometry, `vinyle(color)` = MeshPhysicalMaterial roughness .38, clearcoat .8, clearcoatRoughness .12; `noir` #17090f, `creme` #fff3d9, `rouge` #e6331f, `joue` #ff7fa6 matt):
```js
const M=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p?.add(o);return o};
const sph=(r,m,x,y,z,p,sx=1,sy=1,sz=1)=>{const o=M(new T.SphereGeometry(r,40,28),m,x,y,z,p);o.scale.set(sx,sy,sz);return o};
const cap=(r,l,m,x,y,z,p,rz=0)=>{const o=M(new T.CapsuleGeometry(r,l,12,32),m,x,y,z,p);o.rotation.z=rz;return o};
const oeil=(p,x,y,z,r=.09)=>{sph(r,noir,x,y,z,p,1,1.25,.6);sph(r*.32,creme,x+r*.3,y+r*.45,z+r*.52,p,1,1,.5)};
const visage=(p,x,y,z,e=.3,r=.09)=>{oeil(p,x-e,y,z,r);oeil(p,x+e,y,z,r);sph(r*1.05,joue,x-e*1.55,y-r*1.7,z-.06,p,1.3,.8,.4);sph(r*1.05,joue,x+e*1.55,y-r*1.7,z-.06,p,1.3,.8,.4);const b=new T.Mesh(new T.TorusGeometry(r*.9,r*.26,10,24,PI),noir);b.position.set(x,y-r*.9,z+.03);b.rotation.z=PI;p.add(b)};
const FAB=[
g=>{const v=vinyle('#1fa35c'),c=vinyle('#8be0a8',{roughness:.6});cap(.72,1.15,v,0,.35,0,g);for(let i=0;i<10;i++){const a=i/10*2*PI;if(Math.abs(Math.sin(a/2))<.55&&0)continue;const o=cap(.035,1.25,c,Math.sin(a)*.715,.35,Math.cos(a)*.715,g)}cap(.25,.35,v,-1.02,.35,0,g,PI/2);cap(.25,.5,v,-1.26,.72,0,g);cap(.22,.3,v,.98,.1,0,g,PI/2);cap(.22,.42,v,1.2,.4,0,g);
 const f=vinyle('#ff5fa2');for(let i=0;i<6;i++){const a=i/6*2*PI;sph(.2,f,Math.cos(a)*.22,1.72,Math.sin(a)*.22,g,1,.55,1)}sph(.15,vinyle('#ffd21f'),0,1.8,0,g);M(new T.CylinderGeometry(.95,.7,.75,48),vinyle('#e0552b'),0,-1.05,0,g);const b=M(new T.TorusGeometry(.95,.11,16,56),vinyle('#e0552b'),0,-.68,0,g);b.rotation.x=PI/2;visage(g,0,.55,.74,.27,.1)},
g=>{const riz=vinyle('#fffaf0',{roughness:.65,clearcoat:.2});const o=M(new Boite(2.3,.95,1.25,8,.44),riz,0,-.2,0,g);let q=9;const al=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<120;i++){const a=al()*2*PI,b=al()*2-1,c=al();const s=M(new T.CapsuleGeometry(.05,.1,5,10),riz,0,0,0,g);s.position.set((al()-.5)*2.1,-.2+(al()-.5)*.8,(al()<.5?-1:1)*(.6+al()*.03));if(c<.25)s.position.set((b<0?-1:1)*(1.12+al()*.03),-.2+(al()-.5)*.6,(al()-.5)*.9);s.rotation.set(al()*6,al()*6,al()*6)}
 const sa=vinyle('#ff7a4d',{roughness:.3}),bl=vinyle('#ffd9c9',{roughness:.4}),d=new T.Group();d.position.y=.42;g.add(d);{const G=new Boite(2.75,.46,1.5,24,.2),P=G.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,P.getY(i)-Math.pow(Math.abs(P.getX(i))/1.38,2.6)*.34);G.computeVertexNormals();M(G,sa,0,0,0,d);for(const x of [-.98,-.62,.6,.92,1.2]){const y=.20-Math.pow(Math.abs(x)/1.38,2.6)*.34,b=cap(.055,1.12,bl,x,y,0,d);b.rotation.set(PI/2,0,.22);b.scale.set(1,1,.6)}}
 const no=M(new Boite(.5,1.62,1.62,6,.12),vinyle('#12351f',{roughness:.5}),0,-.02,0,g);no.scale.y=.86;for(const s of [-1,1]){const w=new T.Group();w.position.set(s*1.05,.35,-.35);w.rotation.set(.1,s*-.5,s*.5);w.name='aile'+(s<0?'g':'d');g.add(w);for(let i=0;i<4;i++)cap(.16-.012*i,.95-.2*i,creme,s*(.55-.06*i),.18-.2*i,0,w,PI/2+s*.12*i)}visage(g,.68,-.12,.66,.17,.075)},
g=>{const n=vinyle('#ffffff',{roughness:.55,clearcoat:.3});[[0,.25,0,.95],[-.85,0,.05,.68],[.88,.02,0,.72],[-.42,.72,-.1,.6],[.45,.8,-.05,.55],[-1.35,-.2,0,.42],[1.42,-.18,0,.42],[0,-.2,.2,.8]].forEach(([x,y,z,r])=>sph(r,n,x,y,z,g));for(const s of [-1,1]){cap(.085,.55,noir,s*.38,-1.12,0,g);sph(.22,vinyle('#ffd21f'),s*.38,-1.5,.1,g,1,.7,1.5)}visage(g,0,.12,1.0,.3,.11);
 M(new T.CylinderGeometry(.44,.44,.5,40),noir,.1,1.62,-.05,g).rotation.z=-.12;const b=M(new T.CylinderGeometry(.72,.72,.08,48),noir,.07,1.38,-.05,g);b.rotation.z=-.12;const r=M(new T.CylinderGeometry(.455,.455,.13,40),rouge,.08,1.46,-.05,g);r.rotation.z=-.12;const bl=vinyle('#3f8cff');for(const [x,y] of [[-1.0,-1.05],[1.1,-1.0],[.0+1.55,-1.35],[-1.5,-1.4]]){const d=sph(.12,bl,x,y,.1,g,.85,1.2,.85);const c=M(new T.ConeGeometry(.1,.22,20),bl,x,y+.17,.1,g)}},
g=>{const v=vinyle('#7b3fe0');sph(1.12,v,0,0,0,g);const t=vinyle('#a87bff');[[.5,.62,.72,.24],[-.72,-.42,.68,.17],[-.35,.86,.55,.12],[.75,-.55,.55,.2],[-.95,.4,.3,.15]].forEach(([x,y,z,r])=>{const o=sph(r,t,0,0,0,g,1,1,.25);o.position.set(x,y,z).normalize().multiplyScalar(1.1);o.lookAt(o.position.clone().multiplyScalar(2))});
 const a=new T.Group();a.name='anneau';a.rotation.set(1.25,.28,0);g.add(a);[['#ffd21f',1.72,.13],['#ff5fa2',2.02,.10],['#ffd21f',2.24,.05]].forEach(([c,r,e])=>{const o=M(new T.TorusGeometry(r,e,18,96),vinyle(c),0,0,0,a);o.scale.z=.55});sph(.26,vinyle('#ffb03b'),1.75,1.15,-.2,g);visage(g,0,.12,1.13,.3,.11)},
g=>{const j=vinyle('#ffd21f'),P=new T.CatmullRomCurve3([[-.25,1.75,0],[-.55,1.1,0],[-.55,.2,0],[-.2,-.7,0],[.55,-1.25,0],[1.15,-1.3,0]].map(a=>new T.Vector3(...a))),gt=new T.TubeGeometry(P,90,.66,36),po=gt.attributes.position,uv=gt.attributes.uv,c=new T.Vector3();for(let i=0;i<po.count;i++){const u=uv.getX(i);P.getPointAt(u,c);const k=Math.pow(Math.sin(PI*clamp(u*.92+.05)),.52);po.setXYZ(i,c.x+(po.getX(i)-c.x)*k,c.y+(po.getY(i)-c.y)*k,(po.getZ(i))*k)}gt.computeVertexNormals();M(gt,j,0,0,0,g);
 cap(.13,.26,vinyle('#6b4a1c'),-.2,1.86,0,g,-.3);sph(.13,vinyle('#4a3212'),1.2,-1.3,0,g);const be=vinyle('#ff7a1f');sph(.34,be,-.62,.52,.72,g,1.15,.32,1.1);sph(.28,be,-.62,.42,.66,g,1.05,.3,1);oeil(g,-.88,.92,.58,.1);oeil(g,-.32,.92,.6,.1);for(const s of [-1,1]){const w=sph(.42,vinyle('#ffb81f'),-.18+s*.55,-.1,s>0?.1:.0,g,.4,1,.8);w.rotation.z=s*.5}for(const x of [-.25,.28]){cap(.07,.4,be,x,-1.62,.1,g);sph(.22,be,x,-1.88,.24,g,1,.4,1.5)}g.position.y=.2},
g=>{const v=vinyle('#ff2e63',{roughness:.2,clearcoat:1}),h=new T.Shape();h.moveTo(-1.6,0);h.bezierCurveTo(-1.1,.75,-.7,1.02,-.36,.98);h.bezierCurveTo(-.15,.95,-.05,.82,0,.74);h.bezierCurveTo(.05,.82,.15,.95,.36,.98);h.bezierCurveTo(.7,1.02,1.1,.75,1.6,0);h.bezierCurveTo(1.0,.26,.5,.3,0,.18);h.bezierCurveTo(-.5,.3,-1.0,.26,-1.6,0);const b=new T.Shape();b.moveTo(-1.6,0);b.bezierCurveTo(-1.0,-.02,-.5,-.12,0,-.12);b.bezierCurveTo(.5,-.12,1.0,-.02,1.6,0);b.bezierCurveTo(1.05,-.85,.5,-1.08,0,-1.08);b.bezierCurveTo(-.5,-1.08,-1.05,-.85,-1.6,0);
 for(const s of [h,b]){const e=new T.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelThickness:.3,bevelSize:.2,bevelOffset:-.09,bevelSegments:14,curveSegments:36});M(e,v,0,0,-.17,g)}const d=M(new Boite(1.7,.3,.3,5,.1),creme,0,.05,.05,g);const lj=vinyle('#ffd21f');for(const s of [-1,1]){cap(.09,.6,lj,s*.5,-1.45,0,g);sph(.24,lj,s*.5,-1.86,.14,g,1,.55,1.5)}oeil(g,-.4,1.38,.1,.2);oeil(g,.4,1.38,.1,.2)}];
```

## 5. The machine (units)
- Red rounded body 3.2 × 2.5 × 2.7 (radius .26); cream plinth 3.4 × .3 × 2.9 and cream belts at y 2.7 and 5.5; red lid 2.5 × .42 × 2.1 with a chrome ball; four chrome posts; glass box 2.96 × 2.62 × 2.46, opacity .13, strong reflections.
- Front: cream plate with a chrome dial (radius .5) and a red bar handle at y 1.88; cream frame with a dark chute and a translucent pink flap at y .75; two yellow vertical stickers "UN TOUR" and "UN JEU" in #541026.
- 30 capsules (24 on mobile), radius .37: clear top half (opacity .3), coloured bottom half, coloured ring, small coloured ball inside.

## 6. Light and render
- Transparent renderer, NeutralToneMapping, exposure 1.02, PCF shadows on a ShadowMaterial floor (#541026, .24).
- Environment baked once with PMREM from a small studio: grey room #8c7f86, one large softbox (12 × 8, ×5.5) front left above, two strip lights right and left, pink floor. `environmentIntensity` .62. One warm directional light 2.1 with a 2048 shadow map.
- Camera fov 24; frame 8.4 units high or 5 wide (5.6 on portrait). The camera drifts slightly with the mouse.

## 7. Behaviour
- Physics: 2 substeps, gravity 11, 4 relaxation passes sphere against sphere and against the box, restitution about .1; turning the crank adds a swirl and random kicks; capsules roll according to their speed. It sleeps 1.6 s after the last turn.
- Crank: dragging follows the angle around the dial, clockwise only; after .85 of a turn a capsule falls. A simple click plays the full turn. When idle the crank shivers every few seconds.
- Drop: flap opens, capsule falls to the floor (.5 s, two bounces), rolls forward (.55 s), flies to the centre growing ×2.3 (.75 s). The machine leaves through the bottom, tilting. The two halves fly off up and down in .7 s, the toy scales up with an overshoot spring (1.25 s) while spinning.
- Toy: sways slowly around its front view (±.6 rad), floats ±.07, can be dragged on two axes with inertia. Wings flap, the ring wobbles.
- "Encore une": toy shrinks in .4 s, machine comes back. The next toy is the first one not collected yet.
- Sound off by default. "Son coupé" switches to "Son allumé" and starts the AudioContext: ratchet clicks, a thud, four rising notes when it opens. All synthesised.
- "Écrire": native `dialog`, cream #fff6df, radius 36px. Title "Bonjour, bonjour". Text: "Je modèle, j'anime et je mets en couleur des personnages pour des jeux, des pubs et des génériques. Avant, je fabriquais de vrais jouets en résine : ça se voit encore." / "Libre à partir de mars, à Lyon ou à distance." / `zoe@tamba.example`.

## 8. Mobile (max-width 760px)
"Zoé Tamba" on one line at 19.5vw above the machine; words at 39vw in the upper part; text, then full-width button, then the six capsules at the bottom.

## 9. Reduced motion
No tumbling show: the button opens the toy at once, nothing floats.

## 10. Acceptance checklist
1. First screen: machine and full name both readable, nothing hidden.
2. Vinyl looks glossy with soft reflections, no flat "default 3D" grey.
3. Capsules never pass through each other or the glass.
4. The crank works with a mouse drag, a finger, a click and the keyboard (button).
5. Each toy brings its own page colour, letters and ink; all text stays readable.
6. No sound before a click on the sound button.
7. Works at 390 × 844 without any overlap. No console error.
