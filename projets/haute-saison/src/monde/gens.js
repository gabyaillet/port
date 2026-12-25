// Les gens et le maire : vrais personnages animés, dessinés en série.
import * as THREE from 'three';
import { matiere, image } from './commun.js';
async function lire(url) {
  const b = await (await fetch(url)).arrayBuffer(), n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n;
  return H.map(h => {
    const N = h.nv * h.nf, p = new Int16Array(b, o + h.p, N * 3), q = new Int8Array(b, o + h.n, N * 3), P = new Int16Array(N * 4), Q = new Uint8Array(N * 4);
    for (let i = 0; i < N; i++) { P[i * 4] = p[i * 3]; P[i * 4 + 1] = p[i * 3 + 1]; P[i * 4 + 2] = p[i * 3 + 2]; Q[i * 4] = q[i * 3] + 128; Q[i * 4 + 1] = q[i * 3 + 1] + 128; Q[i * 4 + 2] = q[i * 3 + 2] + 128; }
    const tp = new THREE.DataTexture(P, h.nv, h.nf, THREE.RGBAIntegerFormat, THREE.ShortType); tp.internalFormat = 'RGBA16I'; tp.magFilter = tp.minFilter = THREE.NearestFilter; tp.needsUpdate = true;
    const tn = new THREE.DataTexture(Q, h.nv, h.nf); tn.magFilter = tn.minFilter = THREE.NearestFilter; tn.needsUpdate = true;
    return { nv: h.nv, uv: new Uint16Array(b, o + h.uv, h.nv * 2), i: new Uint16Array(b, o + h.i, h.ni), tp, tn };
  });
}
export async function creerGens(nom, max, aniso) {
  const [L, im] = await Promise.all([lire(`a/${nom}.bin`), image(`a/${nom}.webp`)]); const t = new THREE.Texture(im); t.flipY = false; t.premultiplyAlpha = false; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true;
  return L.map(l => {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(l.nv * 3), 3)); const uv = new Float32Array(l.nv * 2); for (let i = 0; i < uv.length; i++) uv[i] = l.uv[i] / 65535; g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(l.i, 1));
    const A = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); g.setAttribute('iA', A); g.setAttribute('iB', B); g.instanceCount = 0;
    const m = matiere({ side: THREE.DoubleSide, uniforms: { uPos: { value: l.tp }, uNo: { value: l.tn }, uT: { value: t } },
      vs: /* glsl */`in vec4 iA,iB; uniform highp isampler2D uPos; uniform sampler2D uNo; out vec3 vP,vN; out vec2 vU; flat out float vK; out float vy;
void main(){ int f0=int(iB.x), f1=int(iB.y); float t=iB.z; vec3 p=mix(vec3(texelFetch(uPos,ivec2(gl_VertexID,f0),0).xyz),vec3(texelFetch(uPos,ivec2(gl_VertexID,f1),0).xyz),t)*(2.5/32767.); vec3 n=mix(texelFetch(uNo,ivec2(gl_VertexID,f0),0).xyz,texelFetch(uNo,ivec2(gl_VertexID,f1),0).xyz,t)*2.-1.;
 float e=floor(iB.w)*.01, s=sin(iA.w), c=cos(iA.w); vK=fract(iB.w); mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vy=p.y; vP=iA.xyz+r*p*e; vN=normalize(r*n); vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fs: /* glsl */`in vec3 vP,vN; in vec2 vU; flat in float vK; in float vy; uniform sampler2D uT;
void main(){ vec4 q=texture(uT,vU); if(q.a<.45) discard; if(uPasse==1){ sort=vec4(1); return; } vec3 c=pow(q.rgb,vec3(2.2)); if(vK>.05&&vU.x<.333&&vy>.75) c=mix(c,c*mix(vec3(.55,.75,1.35),vec3(1.4,.8,.55),vK),.8);
 vec3 n=normalize(vN); if(!gl_FrontFacing) n=n; float om=plafond(vP+vec3(0,1,0))*ombrePres(vP,n); vec3 l=eclaire(c,n,om,mix(.6,1.,smoothstep(0.,1.2,vy)),.18); l+=c*vec3(1.,.6,.3)*uNuit*.35; sort=sortie(brume(l,vP)); }` });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false;
    return { mesh, max, n: 0, debut() { this.n = 0; },
      // f0,f1 : images de l'animation ; k : teinte des habits
      mettre(x, y, z, r, f0, f1, t, taille = 1.25, k = 0) { if (this.n >= max) return; const i = this.n++ * 4; A.array[i] = x; A.array[i + 1] = y; A.array[i + 2] = z; A.array[i + 3] = r; B.array[i] = f0; B.array[i + 1] = f1; B.array[i + 2] = t; B.array[i + 3] = Math.round(taille * 100) + k * .98; },
      fin() { g.instanceCount = this.n; mesh.visible = this.n > 0; A.needsUpdate = B.needsUpdate = true; } };
  });
}
