// Réglages, uniformes et lumière partagés par tout le décor.
import * as THREE from 'three';
export const T = 2400;                                  // côté du terrain, en mètres de jeu
export const LOCAL = { x: -640, z: -380, l: 1440 };     // zone peinte finement : village, lac, pistes
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

export const U = {
  uTemps: { value: 0 }, uPasse: { value: 0 },             // 0 image, 1 ombre, 2 reflet
  uSoleil: { value: v3(.4, .6, .7) }, uCoulSoleil: { value: v3(3, 2.8, 2.5) }, uCiel: { value: v3(.4, .55, .8) }, uSolAmb: { value: v3(.12, .11, .08) },
  uBrume: { value: v3(.6, .7, .85) }, uBrumeS: { value: v3(1, .85, .6) }, uBrumeK: { value: .00042 },
  uSmog: { value: 0 }, uSmogC: { value: v3(.45, .38, .28) }, uNuit: { value: 0 }, uExpo: { value: 1 },
  uNeige: { value: 400 }, uSaison: { value: new THREE.Vector4(0, 1, 0, 0) },      // poids printemps, été, automne, hiver
  uP: { value: v3(0, 0, 0) },                              // pollution village, montagne, lac (0..1)
  uPlafond: { value: null }, uOmbreT: { value: null }, uOmbreM: { value: new THREE.Matrix4() }, uOmbreOn: { value: 0 },
  uLieuCam: { value: v3(0, 0, 1) }, uGel: { value: 0 },
};

export const COMMUN = /* glsl */`
precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform float uTemps, uBrumeK, uSmog, uNuit, uExpo, uNeige, uOmbreOn, uGel; uniform int uPasse;
uniform vec3 uSoleil, uCoulSoleil, uCiel, uSolAmb, uBrume, uBrumeS, uSmogC, uP; uniform vec4 uSaison;
uniform sampler2D uPlafond; uniform sampler2DShadow uOmbreT; uniform mat4 uOmbreM;
#define T ${T.toFixed(1)}
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
float plafond(vec3 p){ return smoothstep(-5.,2.5, p.y-texture(uPlafond,p.xz/T+.5).r); }
float ombrePres(vec3 p, vec3 n){
  if(uOmbreOn<.5||uPasse==2) return 1.;
  vec4 q=uOmbreM*vec4(p+n*.35,1.); vec3 c=q.xyz*.5+.5; vec2 b=abs(c.xy-.5); float d=max(b.x,b.y); if(d>.495||c.z>1.) return 1.;
  float s=0.; const float e=1./2048.;
  for(int i=0;i<4;i++){ vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*1.5*e; s+=texture(uOmbreT,vec3(c.xy+o,c.z-.0006)); }
  return mix(s*.25,1.,smoothstep(.42,.495,d));
}
vec3 eclaire(vec3 alb, vec3 n, float om, float ao, float trans){
  float l=dot(n,uSoleil), d=max(l,0.)*(1.-trans*.4)+trans*max(.5+.5*l,0.)*.45;
  vec3 amb=mix(uSolAmb,uCiel,.5+.5*n.y)*ao;
  return alb*(uCoulSoleil*d*om+amb);
}
vec3 brume(vec3 c, vec3 p){
  vec3 v=p-cameraPosition; float d=length(v); v/=d; float s=pow(max(dot(v,uSoleil),0.),6.);
  float k=1.-exp(-d*uBrumeK*(1.+uP.x*.8)*exp(-max(p.y,0.)*.0011)); c=mix(c,mix(uBrume,uBrumeS,s*.75),clamp(k,0.,.94));
  // nappe de pollution posée au fond de la vallée
  float y0=cameraPosition.y, y1=p.y, H=46.; float e=abs(y1-y0)<1.?exp(-max(y0,0.)/H):H*(exp(-max(min(y0,y1),0.)/H)-exp(-max(max(y0,y1),0.)/H))/abs(y1-y0);
  float g=1.-exp(-d*e*uSmog*.0042); return mix(c,uSmogC*(.35+.65*dot(uBrume,vec3(.33)))*1.15,g*.82);
}
vec4 sortie(vec3 c){
  if(uPasse==2) return vec4(c,1.);
  c*=uExpo; c=c*(2.51*c*.62+.03)/(c*(2.43*c*.62+.59)+.14);
  float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.09); return vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}
`;
export function matiere(o) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: o.side ?? THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, alphaToCoverage: !!o.a2c,
    uniforms: { ...U, ...(o.uniforms || {}) }, defines: o.defines || {}, vertexShader: COMMUN + o.vs, fragmentShader: COMMUN + 'layout(location=0) out vec4 sort;\n' + o.fs });
}

export async function image(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url);
  return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}
export function pixels(im, w = im.width, h = im.height) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(im, 0, 0, w, h); return g.getImageData(0, 0, w, h).data;
}
// Plusieurs images carrées dans une seule texture : tout le décor se dessine sans changer de texture.
export async function couches(base, noms, cote, aniso) {
  const n = noms.length, d = new Uint8Array(cote * cote * 4 * n);
  await Promise.all(noms.map(async (k, i) => { const im = await image(`${base}${k}.webp`); d.set(pixels(im, cote, cote), i * cote * cote * 4); im.close(); }));
  const t = new THREE.DataArrayTexture(d, cote, cote, n); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; t.needsUpdate = true; return t;
}
export function hasard(g) { let a = g >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const lisse = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const mel = (a, b, t) => a + (b - a) * t;
// Même programme, autres réglages : sans recopier les textures.
export function jumelle(m, uniforms = {}, defines = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: m.side, transparent: m.transparent, depthWrite: m.depthWrite, alphaToCoverage: m.alphaToCoverage, uniforms: { ...m.uniforms, ...uniforms }, defines: { ...m.defines, ...defines }, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader });
}
