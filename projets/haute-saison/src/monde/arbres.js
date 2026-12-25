// La forêt : des épicéas calculés à l'avance sous 24 angles, posés par milliers.
import * as THREE from 'three';
import { U, T, matiere, image, hasard, lisse } from './commun.js';
const DIM = [[7.4256, 16.9728], [6.9283, 20.1552], [7.6079, 14.3208], [7.3261, 18.0336]];
export async function creerForet(relief, qualite, densite, aniso) {
  const [a, b] = await Promise.all([image('a/arbres.webp'), image('a/arbresn.webp')]);
  const tx = im => { const t = new THREE.Texture(im); t.flipY = false; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso; t.needsUpdate = true; return t; };
  const max = [5200, 10500, 19000][qualite], al = hasard(77), P = [], R = [];
  let essais = 0; while (P.length < max && essais++ < max * 14) {
    const loin = al() < .52, x = loin ? (al() - .5) * T * .97 : -620 + al() * 1300, z = loin ? (al() - .5) * T * .97 : -330 + al() * 800, d = densite(x, z);
    if (al() > d.d) { if (d.reserve && al() < .30) R.push([x, z, d.y]); continue; } P.push([x, z, d.y]);
  }
  const res = Math.min(R.length, [500, 900, 1500][qualite]), n = P.length + res, A = new Float32Array(n * 4), B = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const [x, z, y] = i < P.length ? P[i] : R[i - P.length], h = lisse(330, 120, y), mel = al() < .16 + lisse(120, 300, y) * .5, s = (.62 + al() * .5) * (.55 + .5 * h);
    A.set([x, y - .25, z, s], i * 4); B.set([mel ? 3 : al() * 3 | 0, al(), al(), i < P.length ? 1 : 0], i * 4);
  }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const iA = new THREE.InstancedBufferAttribute(A, 4), iB = new THREE.InstancedBufferAttribute(B, 4); g.setAttribute('iA', iA); g.setAttribute('iB', iB); g.instanceCount = n;
  const uOeil = { value: new THREE.Vector3() }, uPres = { value: 0 };
  const m = matiere({ side: THREE.DoubleSide, a2c: true, uniforms: { uOeil, uPres, uA: { value: tx(a) }, uAn: { value: tx(b) }, uTaille: { value: 1 } },
    vs: /* glsl */`in vec4 iA,iB; uniform vec3 uOeil; uniform float uPres; out vec4 vU; out vec2 vL; out vec3 vP; flat out vec4 vI; out float vO; out float vH; 
const vec2 D[4]=vec2[4](${DIM.map(d => `vec2(${d[0]},${d[1]})`).join(',')});
void main(){ if(iB.w<.5){ gl_Position=vec4(2,2,2,1); return; }
  float pres=distance(uOeil,iA.xyz); if(pres<uPres&&uPasse==0){ gl_Position=vec4(2,2,2,1); return; } int k=int(iB.x+.5); vec2 d=D[k]*iA.w; vec3 c=iA.xyz+vec3(0,d.y*.4903,0); vec3 v=normalize(cameraPosition-c); if(uPasse==1) v=uSoleil;
  float el=asin(clamp(v.y,-1.,1.)), az=atan(-v.z,v.x)+iB.y*6.2832; float f=mod(az/6.283185*8.,8.); float a0=floor(f), a1=mod(a0+1.,8.), t=f-a0;
  float r=el>.75+(iB.z-.5)*.2?2.:el>.31+(iB.z-.5)*.16?1.:0.; vec3 dr=normalize(cross(vec3(0,1,0),v)), dh=normalize(cross(v,dr));
  vec3 p=c+dr*position.x*d.x+dh*position.y*d.y; p+=vec3(1,0,.4)*sin(uTemps*1.3+iA.x*.05+iA.z*.07)*.012*d.y*max(position.y+.5,0.); if(uPasse!=1) p+=v*1.2;
  vec2 u=vec2(position.x+.5,.5-position.y); float cy=float(k/2)*3.+r, cx=float(k%2)*8.; vU=vec4((cx+a0+clamp(u.x,.01,.99))/16.,(cy+u.y)/6.,(cx+a1+clamp(u.x,.01,.99))/16.,(cy+u.y)/6.); vL=vec2(t,iB.y*6.2832); vI=vec4(iB.x,iB.y,iB.z,iA.w); vP=p; vH=position.y+.5; vO=plafond(c)*(uPasse==0?ombrePres(iA.xyz+vec3(0,d.y*.8,0)+uSoleil*4.,vec3(0,1,0)):1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fs: /* glsl */`in vec4 vU; in vec2 vL; in vec3 vP; flat in vec4 vI; in float vO; in float vH; uniform sampler2D uA,uAn;
void main(){ float t=smoothstep(.25,.75,vL.x); vec4 c0=texture(uA,vU.xy), c1=texture(uA,vU.zw); float a=mix(c0.a,c1.a,t); 
  vec2 fw=fwidth(vU.xy*vec2(2048.,1920.)); float mip=log2(max(max(fw.x,fw.y),1.)); a=clamp(a*(1.+mip*.34),0.,1.);
  if(uPasse==1){ if(a<.5) discard; sort=vec4(1); return; } if(a<.22) discard;
  vec3 c=mix(c0.rgb*c0.a,c1.rgb*c1.a,t)/max(mix(c0.a,c1.a,t),.02); float flou=1.5*smoothstep(uNeige-30.,uNeige+20.,vP.y); vec3 n=mix(texture(uAn,vU.xy,flou).xyz,texture(uAn,vU.zw,flou).xyz,t)*2.-1.; float bord=smoothstep(.35,.9,length(n)); n=normalize(mix(vec3(0,.35,0),n,bord)); c*=mix(.22,1.,bord); float s=sin(vL.y),k=cos(vL.y); n=vec3(k*n.x-s*n.z,n.y,s*n.x+k*n.z);
  c=pow(c,vec3(2.2))/2.2*1.55; float teinte=vI.z; c*=mix(vec3(.80,.92,.86),vec3(1.22,1.12,.80),teinte);
  if(vI.x>2.5){ vec3 or=vec3(1.0,.60,.12)*dot(c,vec3(1.1))*2.6, bois=vec3(.42,.33,.25)*dot(c,vec3(1.2)); c=mix(c*vec3(1.35,1.4,.85),or,uSaison.z); c=mix(c,bois,uSaison.w); c=mix(c,c*vec3(1.3,1.5,.9),uSaison.x); if(uSaison.w>.5&&a<.22+uSaison.w*.42) discard; }
  float mort=smoothstep(.0,.09,(vP.x>-60.&&vP.y<70.?uP.x:uP.y)*1.05-.30-vI.y*.72); c=mix(c,vec3(.23,.135,.07)*(dot(c,vec3(3.))+.12),mort*.85); if(mort>.6&&a<.62) discard;
  float ns=smoothstep(uNeige-30.,uNeige+20.,vP.y+vI.z*20.)*smoothstep(-.1,.75,n.y+(vI.z-.5)*.5)*(.55+.35*vI.y); c=mix(c,vec3(.70,.76,.84),ns*.8); if(ns>.0) n=normalize(n+vec3(0,ns*.5,0));
  vec3 l=eclaire(c,normalize(n+vec3(0,.25,0)),vO*mix(.55,1.,vH),mix(.45,1.,vH),.55); sort=sortie(brume(l,vP)); sort.a=clamp((a-.22)/.4+.2,0.,1.); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = 2;
  const base = P.length, tombe = new Uint8Array(n);
  return { mesh, nombre: n, uOeil, uPres,
    couper(x, z, r) { for (let i = 0; i < n; i++) if (Math.hypot(A[i * 4] - x, A[i * 4 + 2] - z) < r) { tombe[i] = 1; B[i * 4 + 3] = 0; } iB.needsUpdate = true; },
    replanter(part) { const k = Math.round(res * part); for (let i = base; i < n; i++) B[i * 4 + 3] = i - base < k && !tombe[i] ? 1 : 0; iB.needsUpdate = true; } };
}
