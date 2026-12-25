// Ciel, course du soleil, saisons. Une saison de jeu dure une journée de lumière.
import * as THREE from 'three';
import { U, matiere, mel, lisse } from './commun.js';

export function creerCiel() {
  const uCiel1 = { value: new THREE.Vector3() }, uCiel2 = { value: new THREE.Vector3() }, uNuages = { value: .45 }, uCoulN = { value: new THREE.Vector3(1, 1, 1) };
  const m = matiere({ side: THREE.BackSide, depthWrite: false, uniforms: { uCiel1, uCiel2, uNuages, uCoulN },
    vs: 'out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fs: /* glsl */`in vec3 vD; uniform vec3 uCiel1,uCiel2,uCoulN; uniform float uNuages;
void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); float s=max(dot(d,uSoleil),0.);
  vec3 c=mix(uCiel2,uCiel1,1.-exp(-h*3.6)); c=mix(c,uBrume,exp(-h*13.)); c=mix(c,uBrumeS,pow(s,7.)*exp(-h*3.)*.62);
  if(uNuit<.9){ float dq=smoothstep(.99965,.99985,dot(d,uSoleil)); c+=uCoulSoleil*(dq*8.+pow(s,340.)*.55+pow(s,28.)*.05)*(1.-uNuit); }
  if(uNuit>.02&&uPasse==0){ vec3 g=d*210.; vec2 q=floor(g.xz/(.4+d.y)*1.0); float e=h1(q); vec2 f=fract(g.xz/(.4+d.y))-.5; c+=vec3(.8,.88,1.)*step(.985,e)*smoothstep(.22,.0,length(f))*uNuit*h*1.6*(1.-min(uSmog,.95)); float vl=fbm(vec2(d.x*2.+d.z,d.z*2.2-d.x)*2.1); c+=vec3(.10,.11,.16)*smoothstep(.45,.8,vl)*smoothstep(.55,0.,abs(d.x*.6-d.z*.5+.1))*uNuit*(1.-min(uSmog*1.4,1.)); }
  if(d.y>.015){ vec2 p=d.xz/(d.y+.09)*1.15+uTemps*.0035*vec2(1.,.35); float a=fbm(p+fbm(p*1.9)*.6), b=fbm(p+uSoleil.xz*.12+fbm(p*1.9)*.6); float k=smoothstep(1.-uNuages,1.-uNuages+.34,a)*smoothstep(.015,.17,d.y);
    float l=clamp(.72+(a-b)*3.2,0.25,1.25); vec3 cn=mix(uCiel2*.75,uCoulN,l); c=mix(c,cn,k*.9); }
  c=mix(c,uSmogC*(.35+.65*dot(uBrume,vec3(.33)))*1.1,min(uSmog,1.)*exp(-h*5.)*.7);
  sort=sortie(c); }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), m); dome.frustumCulled = false; dome.renderOrder = 10;

  // Teintes selon la hauteur du soleil : nuit, aube rasante, matin, plein jour
  const P = [
    { e: -8, sol: [.10, .15, .30], c1: [.006, .011, .032], c2: [.020, .032, .070], br: [.022, .032, .062], bs: [.03, .04, .07], amb: [.035, .052, .115], n: [.05, .06, .09] },
    { e: -1, sol: [.55, .24, .10], c1: [.045, .075, .19], c2: [.30, .20, .24], br: [.26, .20, .26], bs: [.95, .42, .18], amb: [.13, .15, .26], n: [.55, .33, .30] },
    { e: 6, sol: [3.1, 1.60, .72], c1: [.10, .19, .43], c2: [.55, .47, .46], br: [.55, .47, .48], bs: [1.35, .80, .42], amb: [.24, .29, .43], n: [1.15, .86, .70] },
    { e: 22, sol: [4.1, 3.2, 2.25], c1: [.10, .25, .60], c2: [.44, .57, .76], br: [.52, .61, .74], bs: [1.02, .92, .76], amb: [.25, .35, .55], n: [1.2, 1.14, 1.08] },
    { e: 60, sol: [4.3, 3.85, 3.2], c1: [.085, .23, .62], c2: [.40, .58, .82], br: [.50, .63, .80], bs: [.82, .86, .86], amb: [.27, .39, .62], n: [1.25, 1.25, 1.25] },
  ];
  const mix3 = (a, b, t, v) => v.set(mel(a[0], b[0], t), mel(a[1], b[1], t), mel(a[2], b[2], t));
  const lune = new THREE.Vector3(-.45, .62, .64).normalize(), v = new THREE.Vector3();
  // f : avancée dans la saison (0..1) ; w : poids des saisons ; sm : pollution moyenne 0..1
  function regler(f, w, sm, gris) {
    const max = w.x * 46 + w.y * 58 + w.z * 38 + w.w * 28, jour = .86;
    let el; if (f < jour) { const t = f / jour; el = -3 + (max + 3) * Math.pow(Math.sin(Math.PI * (.035 + .965 * t)), .8); if (t > .5) el = Math.min(el, mel(-4, max * 1.2, (1 - t) * 2)); } else { const t = (f - jour) / (1 - jour); el = -4 - 16 * Math.sin(Math.PI * t); if (t > .5) el = Math.max(el, mel(-20, -3, (t - .5) * 2)); }
    const az = mel(-1.05, 1.45, Math.min(f / jour, 1)), e = el * Math.PI / 180;           // du sud-est au couchant
    v.set(-Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e));
    const nuit = lisse(1, -7, el); U.uNuit.value = nuit;
    if (el > -1.5) U.uSoleil.value.copy(v).setY(Math.max(v.y, .03)).normalize(); else { U.uSoleil.value.copy(v).setY(.03).normalize().lerp(lune, lisse(-1.5, -7, el)).normalize(); }
    let i = 0; while (i < P.length - 2 && el > P[i + 1].e) i++; const a = P[i], b = P[i + 1], t = Math.max(0, Math.min(1, (el - a.e) / (b.e - a.e)));
    mix3(a.sol, b.sol, t, U.uCoulSoleil.value).multiplyScalar(1 - gris * .55); mix3(a.c1, b.c1, t, uCiel1.value); mix3(a.c2, b.c2, t, uCiel2.value); mix3(a.br, b.br, t, U.uBrume.value); mix3(a.bs, b.bs, t, U.uBrumeS.value).lerp(U.uBrume.value, gris * .7);
    mix3(a.amb, b.amb, t, U.uCiel.value).multiplyScalar(1 + w.w * .22); mix3(a.n, b.n, t, uCoulN.value).multiplyScalar(1 - gris * .3);
    U.uSolAmb.value.set(.42, .40, .32).multiplyScalar(U.uCiel.value.y * (1 + w.w * .9));
    U.uExpo.value = mel(.74, 1.75, nuit); uNuages.value = mel(.42, .8, gris) + w.z * .08;
    U.uSmog.value = sm; U.uBrumeK.value = .00036 + gris * .0005 + w.z * .00012 + sm * .0002;
    return nuit;
  }
  return { dome, regler };
}
