// Le vrai relief d'une vallée des Alpes, ses matières, et l'ombre des montagnes.
import * as THREE from 'three';
import { T, LOCAL, U, matiere, image, pixels, couches, lisse, jumelle } from './commun.js';
const N = 1024, FN = 384, FT = 12000;

export async function creerRelief(qualite, aniso) {
  const [ih, il] = await Promise.all([image('a/relief.webp'), image('a/loin.webp')]);
  const lire = (im, n, lo, hi) => { const p = pixels(im), a = new Float32Array(n * n); for (let i = 0; i < n * n; i++) a[i] = lo + (p[i * 4] * 256 + p[i * 4 + 1]) / 65535 * (hi - lo); return a; };
  const H = lire(ih, N, -20, 560), F = lire(il, FN, -300, 1000);
  const ech = (A, n, t) => (x, z) => {
    const u = Math.max(0, Math.min(n - 1.001, (x / t + .5) * n - .5)), v = Math.max(0, Math.min(n - 1.001, (z / t + .5) * n - .5)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * n + i;
    return (A[k] * (1 - a) + A[k + 1] * a) * (1 - b) + (A[k + n] * (1 - a) + A[k + n + 1] * a) * b;
  };
  const hauteur = ech(H, N, T), loin = ech(F, FN, FT);
  // normales
  const nor = new Uint8Array(N * N * 4), pas = T / N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, dx = (H[j * N + Math.min(N - 1, i + 1)] - H[j * N + Math.max(0, i - 1)]) / (2 * pas), dz = (H[Math.min(N - 1, j + 1) * N + i] - H[Math.max(0, j - 1) * N + i]) / (2 * pas), l = 1 / Math.hypot(dx, 1, dz);
    // creux et bosses : un peu d'ombre dans les creux
    const m = 5, c = (H[j * N + Math.min(N - 1, i + m)] + H[j * N + Math.max(0, i - m)] + H[Math.min(N - 1, j + m) * N + i] + H[Math.max(0, j - m) * N + i]) / 4 - H[k];
    nor[k * 4] = (-dx * l * .5 + .5) * 255; nor[k * 4 + 1] = l * 255; nor[k * 4 + 2] = (-dz * l * .5 + .5) * 255; nor[k * 4 + 3] = Math.max(0, Math.min(255, 150 - c * 9));
  }
  const tN = new THREE.DataTexture(nor, N, N); tN.magFilter = THREE.LinearFilter; tN.minFilter = THREE.LinearMipmapLinearFilter; tN.generateMipmaps = true; tN.anisotropy = aniso; tN.needsUpdate = true;
  const hf = new Uint16Array(N * N); for (let i = 0; i < N * N; i++) hf[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const tH = new THREE.DataTexture(hf, N, N, THREE.RedFormat, THREE.HalfFloatType); tH.magFilter = tH.minFilter = THREE.LinearFilter; tH.needsUpdate = true;
  const cote = qualite > 1 ? 1024 : 512, i8 = [0, 1, 2, 3, 4, 5, 6, 7];
  const [sol, solN] = await Promise.all([couches('a/s', i8, cote, aniso), couches('a/s', i8.map(i => i + 'n'), cote, aniso)]);

  // masques peints : monde (forêt, pistes) et local (routes, pavés, chemins, sable)
  const toile = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
  const cMonde = toile(1024), cLocal = toile(2048);
  const tex = c => { const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = aniso; t.premultiplyAlpha = false; return t; };
  const tMonde = tex(cMonde), tLocal = tex(cLocal);

  const mat = matiere({
    uniforms: { uNor: { value: tN }, uSol: { value: sol }, uSolN: { value: solN }, uMonde: { value: tMonde }, uLocal: { value: tLocal }, uLoin: { value: 0 } },
    vs: `out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fs: /* glsl */`
in vec3 vP; uniform sampler2D uNor,uMonde,uLocal; uniform sampler2DArray uSol,uSolN; uniform float uLoin;
vec3 sg(vec3 c){ return pow(c,vec3(2.2)); }
void main(){
  if(uPasse==2 && vP.y<-.4) discard;
  vec2 uv=vP.xz/T+.5; vec4 nt; vec3 n;
  if(uLoin>.5){ if(max(abs(vP.x),abs(vP.z))<T*.5-6.) discard; n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.)n=-n; nt=vec4(0,0,0,.6);} 
  else { nt=texture(uNor,uv); n=normalize(vec3(nt.x*2.-1.,max(nt.y,.02),nt.z*2.-1.)); }
  vec4 mo=uLoin>.5?vec4(smoothstep(330.,200.,vP.y)*smoothstep(.62,.8,n.y)*.8,0,0,1):texture(uMonde,uv);
  vec2 lu=(vP.xz-vec2(${LOCAL.x}.,${LOCAL.z}.))/${LOCAL.l}.; vec4 lo=(any(lessThan(lu,vec2(0)))||any(greaterThan(lu,vec2(1)))||uLoin>.5)?vec4(0):texture(uLocal,lu);
  float dist=length(vP-cameraPosition), pres=1.-smoothstep(90.,420.,dist);
  float b1=fbm(vP.xz*.012), b2=vn(vP.xz*.11), b3=vn(vP.xz*.55); float y=vP.y+(b1-.5)*70.;
  float raide=1.-n.y;
  float roche=smoothstep(.27,.43,raide+(b2-.5)*.14+(b1-.5)*.1)*(1.-mo.g), eboulis=smoothstep(255.,345.,y)*(1.-roche)*.85+smoothstep(.2,.3,raide+(b2-.5)*.12)*(1.-roche)*.35;
  eboulis*=1.-mo.g;
  // matières, chacune à deux échelles
  vec2 g=vP.xz; float e1=1./15., e2=1./73.;
  vec3 dH=texture(uSol,vec3(g*e1,0.)).rgb, dA=texture(uSol,vec3(g*e2,1.)).rgb;
  vec2 pr=abs(n.x)>abs(n.z)?vec2(vP.z,vP.y):vec2(vP.x,vP.y);
  vec3 dR=texture(uSol,vec3(pr/46.,2.)).rgb, dR2=texture(uSol,vec3(pr.yx/171.,2.)).rgb, dE=texture(uSol,vec3(g/13.,3.)).rgb;
  float k=1./.4627;
  // herbe selon la saison, jaunie là où l'on piétine trop
  vec3 cPre=uSaison.x*vec3(.375,.435,.215)+uSaison.y*vec3(.335,.395,.195)+uSaison.z*vec3(.47,.405,.235)+uSaison.w*vec3(.42,.385,.27);
  vec3 cAlp=uSaison.x*vec3(.425,.43,.27)+uSaison.y*vec3(.41,.42,.245)+uSaison.z*vec3(.50,.395,.235)+uSaison.w*vec3(.46,.40,.27);
  float fane=clamp(mix(uP.y,uP.x,step(-120.,vP.x)*step(vP.y,60.))*1.35-.25,0.,1.)*smoothstep(.25,.75,b1*.6+b2*.5+.05);
  vec3 herbe=mix(cPre,cAlp,smoothstep(60.,240.,y)); herbe=mix(herbe,vec3(.50,.43,.29),fane*.85); herbe*=.80+.34*b1+.16*b2; herbe=mix(herbe,herbe*vec3(1.12,1.02,.86),smoothstep(.4,.7,vn(vP.xz*.021+40.)));
  vec3 c=herbe*mix(vec3(1.),dH*k,.35+.5*pres)*mix(vec3(1.),dA*k,.55);
  c=mix(c,vec3(.235,.245,.135)*mix(1.,dH.g*k,.8),mo.r*.88*(1.-roche*.7));                         // sous-bois
  c=mix(c,vec3(.55,.535,.50)*dE*k,clamp(eboulis,0.,1.)*(1.-mo.r*.8));
  vec3 cR=vec3(.565,.55,.52)*mix(vec3(1.),dR*k,.85)*mix(vec3(1.),dR2*k,.75); cR*=.80+.4*vn(vec2(vP.y*.07,b1*3.)); cR=mix(cR,vec3(.36,.39,.22),smoothstep(.55,.8,b2+b1*.4-raide*.7)*smoothstep(330.,200.,y)*.7);
  c=mix(c,cR,roche);
  // rives, sable, chemins, routes, pavés
  c=mix(c,vec3(.52,.49,.42)*dE*k,smoothstep(1.1+b3*.7,.1,vP.y)*step(-60.,-vP.x)*(1.-uLoin));
  vec3 grav=texture(uSol,vec3(g/7.,7.)).rgb, asp=texture(uSol,vec3(g/9.,5.)).rgb, pav=texture(uSol,vec3(g/5.5,6.)).rgb;
  float bord=(b3-.5)*.35+(b2-.5)*.25;
  float wC=smoothstep(.3,.62,lo.b+bord), wR=smoothstep(.36,.56,lo.r+bord*.35), wP=smoothstep(.36,.56,lo.g+bord*.3), wS=smoothstep(.3,.6,mo.b+bord*.5);
  c=mix(c,vec3(.62,.57,.48)*grav*k,wC); c=mix(c,vec3(.80,.73,.58)*mix(vec3(1),grav*k,.5),wS); c=mix(c,vec3(.34,.34,.345)*mix(vec3(1.),asp*k,.35),wR); c=mix(c,vec3(.55,.52,.48)*pav*k,wP);
  // relief fin
  vec3 dn=vec3(0.); if(pres>.01){ vec3 a=texture(uSolN,vec3(g*e1,0.)).xyz*(1.-roche); a+=texture(uSolN,vec3(pr/46.,2.)).xyz*roche; float w=max(wR,max(wC,wP));
    a=mix(a,wP>.5?texture(uSolN,vec3(g/5.5,6.)).xyz:wR>.5?texture(uSolN,vec3(g/9.,5.)).xyz:texture(uSolN,vec3(g/7.,7.)).xyz,w); dn=vec3(a.x-.5,0.,a.y-.5); }
  vec3 rn=texture(uSolN,vec3(pr/46.,2.)).xyz-.5; vec3 nf=normalize(n+dn*vec3(1.1,0,-1.1)*pres+roche*(abs(n.x)>abs(n.z)?vec3(0,rn.y,rn.x):vec3(rn.x,rn.y,0))*1.5);
  // neige
  float ns=smoothstep(uNeige-34.,uNeige+34.,y+b2*16.+mo.g*24.); ns*=smoothstep(.60,.36,raide+(b2-.5)*.18-(b3-.5)*.1); ns*=1.-.55*mo.r*(1.-pres*.5);
  float deg=max(max(wR,wP)*.86,wC*.45); ns*=1.-deg*smoothstep(-200.,60.,uNeige+160.); ns=clamp(ns,0.,1.);
  vec3 dN=texture(uSol,vec3(g/21.,4.)).rgb; vec3 cN=vec3(.90,.925,.96)*mix(vec3(1.),dN*k,.35); cN=mix(cN,vec3(.66,.63,.58),clamp(uP.y*1.2-.35,0.,.75)*(.5+.5*b2));
  c=mix(sg(clamp(c,0.,1.)),sg(clamp(cN,0.,1.)),ns); nf=normalize(mix(nf,n+vec3((b3-.5)*.12,0,(b2-.5)*.12),ns*.8));
  float ao=mix(.62,1.,nt.a*1.15)*(1.-.45*mo.r*pres);
  float om=uLoin>.5?1.:plafond(vP)*ombrePres(vP,n); om*=1.-.6*mo.r*(1.-ns*.3)*smoothstep(60.,260.,dist);
  vec3 l=eclaire(c,nf,om,min(ao,1.),ns*.25);
  if(ns>.3&&pres>.1){ float s=pow(max(dot(reflect(normalize(vP-cameraPosition),nf),uSoleil),0.),40.); l+=uCoulSoleil*s*.05*ns*om; }
  sort=sortie(brume(l,vP));
}` });
  // grille plus serrée au centre, là où l'on joue
  const n = qualite > 1 ? 560 : qualite > 0 ? 400 : 280;
  const axe = (a, b) => { const w = []; let s = 0; for (let i = 0; i < n; i++) { const x = -T / 2 + (i + .5) / n * T; const q = 1 + 1.7 * (1 - lisse(a - 260, a, x) * (1 - lisse(b, b + 260, x))); w.push(q); s += q; } const r = [-T / 2]; for (let i = 0; i < n; i++) r.push(r[i] + w[i] / s * T); return r; };
  const ax = axe(-560, 620), az = axe(-160, 420), blocs = new THREE.Group(), nb = 7;
  for (let bj = 0; bj < nb; bj++) for (let bi = 0; bi < nb; bi++) {
    const i0 = Math.round(bi * n / nb), i1 = Math.round((bi + 1) * n / nb), j0 = Math.round(bj * n / nb), j1 = Math.round((bj + 1) * n / nb), w = i1 - i0 + 1, h = j1 - j0 + 1;
    const p = new Float32Array(w * h * 3), id = new Uint16Array((w - 1) * (h - 1) * 6); let q = 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { p[q++] = ax[i]; p[q++] = hauteur(ax[i], az[j]) - (i === 0 || j === 0 || i === n || j === n ? 40 : 0); p[q++] = az[j]; }
    q = 0; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; id[q++] = a; id[q++] = a + w; id[q++] = a + 1; id[q++] = a + 1; id[q++] = a + w; id[q++] = a + w + 1; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(id, 1));
    const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; blocs.add(m);
  }
  // montagnes au loin
  const matL = jumelle(mat, { uLoin: { value: 1 } });
  const m = 170, gp = new Float32Array((m + 1) ** 2 * 3), gi = []; let q = 0;
  for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) { const x = (i / m - .5) * FT * .98, z = (j / m - .5) * FT * .98; gp[q++] = x; gp[q++] = loin(x, z); gp[q++] = z; if (i < m && j < m) { const a = j * (m + 1) + i; gi.push(a, a + m + 1, a + 1, a + 1, a + m + 1, a + m + 2); } }
  const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.BufferAttribute(gp, 3)); gl.setIndex(gi); const horizon = new THREE.Mesh(gl, matL); horizon.matrixAutoUpdate = false;

  // hauteur jusqu'où monte l'ombre des montagnes, recalculée quand le soleil bouge
  const rt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, format: THREE.RedFormat, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter });
  U.uPlafond.value = rt.texture;
  const pm = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { uH: { value: tH }, uS: { value: new THREE.Vector3() } }, depthTest: false,
    vertexShader: 'out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `precision highp float; in vec2 u; uniform sampler2D uH; uniform vec3 uS; out vec4 o; void main(){ vec2 d=normalize(uS.xz); float t=uS.y/length(uS.xz), m=-500., s=7.; for(int i=0;i<60;i++){ vec2 q=u+d*s/${T}.; if(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))) break; m=max(m,textureLod(uH,q,0.).r-s*t); s*=1.075; s+=3.; } o=vec4(m,0,0,1); }` });
  const ps = new THREE.Scene(); ps.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), pm)); const pc = new THREE.Camera(); let der = new THREE.Vector3();
  function ombres(r, force) { if (!force && der.distanceTo(U.uSoleil.value) < .012) return; der.copy(U.uSoleil.value); pm.uniforms.uS.value.copy(der); const a = r.getRenderTarget(); r.setRenderTarget(rt); r.render(ps, pc); r.setRenderTarget(a); }
  return { hauteur, blocs, horizon, ombres, cMonde, cLocal, tMonde, tLocal, tH, tN };
}
