// Les nuages, façon jeu 3D : des amas de boules bien rondes, crème au soleil, lavande à l'ombre.
// 1. la mer de nuages : un relief de boules posées les unes sur les autres, parcouru par rayons sur une petite image,
//    lissé dans le temps, puis posé derrière les objets (fond) et devant eux (brume, quand la caméra la traverse) ;
// 2. les petits nuages autour de la colline : des amas de boules dessinés une seule fois au chargement dans quatre images.
import * as THREE from 'three';

const QUAD = new THREE.PlaneGeometry(2, 2), CAM = new THREE.Camera();
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function pass(fragmentShader, uniforms, extra = {}) {
  const m = new THREE.Mesh(QUAD, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra }));
  m.frustumCulled = false; const s = new THREE.Scene(); s.add(m);
  return { scene: s, material: m.material, render(r, target, layer) { r.setRenderTarget(target, layer); r.render(s, CAM); } };
}

const HASH = /* glsl */`
vec3 h3(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.0; }
`;

export const SEA = { lo: 41.5, bot: 45.5, top: 49.5, hi: 59 }; // hauteurs de la nappe : bas des bouffées, cœur plein, sommets

export function createClouds(renderer, { uTime, uSun, uHaze, small }) {
  /* un carré de nappe de 96 m, calculé une fois : de grosses boules, des moyennes posées dessus, puis des petites.
     Chaque point de l'image 3D contient la distance à la surface ; le carré se répète sans couture. */
  const NX = small ? 128 : 192, NY = small ? 40 : 56, SIZE = 96, Y0 = -5, Y1 = 21, balls = [];
  { let k = 11; const r = () => { k = k + 0x6D2B79F5 | 0; let t = Math.imul(k ^ k >>> 15, 1 | k); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const G = 9, cell = SIZE / G;
    for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const w = 4.6 + 3.6 * r() * r() + 1.2 * r(); balls.push([(i + 0.15 + 0.7 * r()) * cell, -2.2 + 5.0 * Math.pow(r(), 1.6), (j + 0.15 + 0.7 * r()) * cell, w]); }
    const on = (a, b, n, k0, k1, low) => { for (let i = a; i < b; i++) for (let m = 0; m < n; m++) { const [x, y, z, w] = balls[i], t = r() * 6.283, u = low + (1 - low) * r(), c = Math.sqrt(1 - u * u);
      balls.push([x + Math.cos(t) * c * w * 0.88, y + u * w * 0.88, z + Math.sin(t) * c * w * 0.88, w * (k0 + (k1 - k0) * r())]); } };
    const n0 = balls.length; on(0, n0, 6, 0.32, 0.6, 0.05); on(n0, balls.length, small ? 2 : 4, 0.34, 0.6, 0.0); }
  const vol = new THREE.WebGL3DRenderTarget(NX, NY, NX, { depthBuffer: false });
  Object.assign(vol.texture, { type: THREE.HalfFloatType, format: THREE.RedFormat, wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, wrapR: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  { const list = new THREE.DataTexture(new Float32Array(1024 * 4), 1024, 1, THREE.RGBAFormat, THREE.FloatType), D = list.image.data;
    const bake = pass(/* glsl */`varying vec2 vUv; uniform highp sampler2D tB; uniform int uN; uniform float uZ;
      void main(){ vec3 p = vec3(vUv.x * ${SIZE.toFixed(1)}, mix(${Y0.toFixed(1)}, ${Y1.toFixed(1)}, vUv.y), uZ); float d = min(p.y + 2.0, 5.0);
        for (int i = 0; i < uN; i++) { vec4 b = texelFetch(tB, ivec2(i, 0), 0); vec3 q = p - b.xyz; q.x -= ${SIZE.toFixed(1)} * floor(q.x / ${SIZE.toFixed(1)} + 0.5);
          float e = length(q) - b.w, k = 0.35, h = max(k - abs(d - e), 0.0) / k; d = min(d, e) - h * h * k * 0.25; }
        gl_FragColor = vec4(d, 0.0, 0.0, 1.0); }`, { tB: { value: list }, uN: { value: 0 }, uZ: { value: 0 } });
    for (let z = 0; z < NX; z++) { const pz = (z + 0.5) / NX * SIZE; let n = 0;
      for (const [x, y, bz, w] of balls) { let dz = pz - bz; dz -= SIZE * Math.round(dz / SIZE); if (Math.abs(dz) < w + 1.6 && n < 1024) D.set([x, y, pz - dz, w], 4 * n++); }
      list.needsUpdate = true; bake.material.uniforms.uN.value = n; bake.material.uniforms.uZ.value = pz; bake.render(renderer, vol, z); }
    renderer.setRenderTarget(null); bake.material.dispose(); list.dispose(); }
  // grandes ondulations de la nappe : 64 valeurs au hasard par côté, lues en douceur
  const wave = new THREE.DataTexture(new Uint8Array(64 * 64 * 4).map((_, i) => (Math.imul(i + 77, 2654435761) >>> 13) & 255), 64, 64);
  Object.assign(wave, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, needsUpdate: true });

  const V = {
    uInvP: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uPrevVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() },
    uWave: { value: wave }, uVol: { value: vol.texture }, uFrame: { value: 0 }, uTime, uSun, uHaze,
    uLit: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(0.5, 0.6, 0.9) }, uA: { value: 1 },
  };
  const SEA_GLSL = /* glsl */`
    precision highp sampler3D;
    uniform sampler2D uWave; uniform sampler3D uVol; uniform float uTime; uniform vec3 uSun, uLit, uShade, uHaze;
    const float LO = ${SEA.lo.toFixed(1)}, BOT = ${SEA.bot.toFixed(1)}, TOP = ${SEA.top.toFixed(1)}, HI = ${SEA.hi.toFixed(1)};
    const vec3 DIM = vec3(${NX}.0, ${NY}.0, ${NX}.0);
    float smoothWave(vec2 q){ q = q * 64.0 - 0.5; vec2 i = floor(q), f = q - i; f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return textureLod(uWave, (i + f + 0.5) / 64.0, 0.0).r; }
    // place le point dans le carré de nappe ; k : agrandissement (les amas du lointain sont plus hauts)
    vec3 place(vec3 p, float t, float above, out float k){
      vec2 q = p.xz + uTime * vec2(0.7, 0.2); float w = smoothWave(q / 2900.0) * 0.65 + smoothWave(q / 1250.0 + 0.37) * 0.35;
      if (above < 0.5) { k = 0.85; return vec3(q.x + 31.0, BOT + 2.5 - p.y + (w - 0.5) * 9.0, q.y + 47.0) / k; }  // dessous : les mêmes boules, à l'envers
      k = 0.78; return vec3(q.x, p.y - TOP + 3.0 - (w - 0.5) * 11.0 - smoothstep(110.0, 420.0, t) * max(w - 0.48, 0.0) * 75.0, q.y) / k; } // au loin, la nappe se soulève en grands amas
    vec3 uvw(vec3 q){ return vec3(q.x / ${SIZE.toFixed(1)}, (q.y - ${Y0.toFixed(1)}) / ${(Y1 - Y0).toFixed(1)}, q.z / ${SIZE.toFixed(1)}); }
    float sd(vec3 q){ return texture(uVol, uvw(q)).r + max(q.y - ${(Y1 - 0.5).toFixed(1)}, 0.0); }
    // lecture cubique : normales lisses, pas de facettes
    float sdS(vec3 q){ vec3 p = uvw(q) * DIM - 0.5, i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f;
      vec3 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, u = (i - 0.5 + w1 / a) / DIM, v = (i + 1.5 + w3 / b) / DIM;
      #define S(x, y, z) texture(uVol, vec3(x, y, z)).r
      return ((S(u.x, u.y, u.z) * a.x + S(v.x, u.y, u.z) * b.x) * a.y + (S(u.x, v.y, u.z) * a.x + S(v.x, v.y, u.z) * b.x) * b.y) * a.z
           + ((S(u.x, u.y, v.z) * a.x + S(v.x, u.y, v.z) * b.x) * a.y + (S(u.x, v.y, v.z) * a.x + S(v.x, v.y, v.z) * b.x) * b.y) * b.z; }
    float field(vec3 p, float t, float above){ float k; vec3 q = place(p, t, above, k); return -sd(q) * k; } // positif dedans
    vec3 paint(vec3 p, float t, float above){
      float k; vec3 q = place(p, t, above, k); vec2 e = vec2(0.45 + t * 0.002, 0.0);
      vec3 n = normalize(vec3(sdS(q + e.xyy) - sdS(q - e.xyy), sdS(q + e.yxy) - sdS(q - e.yxy), sdS(q + e.yyx) - sdS(q - e.yyx)) + 1e-5);
      vec2 side = normalize(uSun.xz + 1e-3); vec3 L = normalize(vec3(side.x, above > 0.5 ? 0.85 : 0.55, side.y)); // par-dessous, une lumière de côté, renvoyée par le sol
      float ao = clamp(sd(q + n * 1.0) / 1.0, 0.0, 1.0) * 0.5 + clamp(sd(q + n * 3.0) / 3.0, 0.0, 1.0) * 0.5, sh = 1.0, s = 0.8;
      for (int i = 0; i < 6; i++) { float d = sd(q + L * s); sh = min(sh, 0.5 + 0.5 * d / (0.4 * s)); s += clamp(d, 0.7, 3.0); }
      float d = dot(n, L) * 0.5 + 0.5, high = smoothstep(-2.0, 10.0, q.y), l = d * d * 0.55 + d * 0.30 + 0.15;
      l *= mix(0.62, 1.0, smoothstep(0.05, 1.0, sh)) * mix(0.45, 1.0, ao) * mix(0.68, 1.0, above > 0.5 ? high : 1.0 - high * 0.6);
      return mix(uShade, uLit, smoothstep(0.08, mix(1.10, 0.96, above), l));
    }`;

  const march = pass(/* glsl */`
    layout(location = 1) out vec4 oInfo;
    varying vec2 vUv; ${SEA_GLSL}
    uniform mat4 uInvP, uCamW; uniform vec3 uCam; uniform float uFrame;
    void main(){
      gl_FragColor = vec4(0.0); oInfo = vec4(700.0, 0.0, 0.0, 1.0);
      vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
      float above = step((BOT + TOP) * 0.5, uCam.y), top = above > 0.5 ? HI + 34.0 : BOT + 9.0, low = above > 0.5 ? TOP - 16.0 : LO - 12.0;
      float iy = 1.0 / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y), ta = (low - uCam.y) * iy, tb = (top - uCam.y) * iy, t0 = max(min(ta, tb), 0.0), t1 = min(max(ta, tb), 1300.0);
      if (t0 >= t1) return;
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(uFrame, 32.0), vec2(0.06711056, 0.00583715))));
      float t = t0 + j * 0.2, tp = t, near = 1.0, tn = t; bool hit = false;
      for (int i = 0; i < STEPS; i++){
        if (t > t1) break;
        float e = field(uCam + rd * t, t, above);
        if (e > 0.0) { hit = true; break; }
        float k = -e / (0.05 + t * 0.006); if (k < near) { near = k; tn = t; }                     // frôle un bord : il sera un peu vaporeux
        tp = t; t += max(-e * 0.8, 0.05 + t * 0.006);
      }
      if (!hit && t < t1 && (rd.y < 0.0) == (above > 0.5)) { hit = true; tp = t; }
      float A = 1.0;
      if (hit) { float a = tp, b = t; for (int i = 0; i < 5; i++) { float m = (a + b) * 0.5; if (field(uCam + rd * m, m, above) > 0.0) b = m; else a = m; } t = b; }
      else { t = tn; A = 1.0 - smoothstep(0.0, 1.0, near); if (A < 0.004) return; }
      vec3 C = paint(uCam + rd * t, t, above);
      C = mix(C, mix(uHaze, uLit, 0.35 * above), (1.0 - exp(-max(t - 60.0, 0.0) / mix(190.0, 420.0, above))) * mix(0.9, 0.62, above));  // l'air entre nous et le lointain
      A *= 1.0 - smoothstep(mix(110.0, 620.0, above), mix(520.0, 1250.0, above), t);
      gl_FragColor = vec4(C * A, A); oInfo.x = t;
    }`, V, { defines: { STEPS: small ? 48 : 80 } });

  const R = { tCur: { value: null }, tInfo: { value: null }, tHist: { value: null }, uTx: { value: new THREE.Vector2() }, uK: { value: 1 }, uInvP: V.uInvP, uCamW: V.uCamW, uPrevVP: V.uPrevVP, uCam: V.uCam };
  const resolve = pass(/* glsl */`
    varying vec2 vUv; uniform sampler2D tCur, tInfo, tHist; uniform vec2 uTx; uniform float uK; uniform mat4 uInvP, uCamW, uPrevVP; uniform vec3 uCam;
    void main(){
      vec4 c = texture2D(tCur, vUv), lo = c, hi = c, m = c; float t = texture2D(tInfo, vUv).x;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){ if (x == 0 && y == 0) continue; vec4 s = texture2D(tCur, vUv + vec2(x, y) * uTx); lo = min(lo, s); hi = max(hi, s); m += s; }
      m /= 9.0;
      vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
      vec4 q = uPrevVP * vec4(uCam + rd * t, 1.0); vec2 pu = q.xy / q.w * 0.5 + 0.5;
      float k = uK; if (q.w <= 0.0 || any(lessThan(pu, vec2(0.0))) || any(greaterThan(pu, vec2(1.0)))) k = 1.0;
      vec4 h = clamp(texture2D(tHist, pu), mix(m, lo, 1.1), mix(m, hi, 1.1));
      gl_FragColor = mix(h, mix(c, m, 0.45), k);
    }`, R);

  /* les deux plans posés dans la scène : la nappe au fond, la brume traversée devant */
  const seaMat = new THREE.ShaderMaterial({
    uniforms: { tC: { value: null }, uA: V.uA, uS: { value: new THREE.Vector2() } }, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.99995, 1.0); }',
    fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D tC; uniform float uA; uniform vec2 uS;
      // agrandissement adouci (B-spline) : pas de carrés visibles
      vec4 soft(vec2 uv){ vec2 p = uv * uS - 0.5, i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f;
        vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3;
        vec2 u0 = (i - 0.5 + w1 / a) / uS + 0.0 / uS, u1 = (i + 1.5 + w3 / b) / uS;
        return (texture2D(tC, vec2(u0.x, u0.y)) * a.x + texture2D(tC, vec2(u1.x, u0.y)) * b.x) * a.y + (texture2D(tC, vec2(u0.x, u1.y)) * a.x + texture2D(tC, vec2(u1.x, u1.y)) * b.x) * b.y; }
      void main(){ vec4 c = soft(vUv); if (c.a < 0.004) discard; gl_FragColor = vec4(c.rgb / c.a, c.a * uA);
        #include <colorspace_fragment>
      }`,
  });
  const sea = new THREE.Mesh(QUAD, seaMat); sea.frustumCulled = false; sea.renderOrder = -5;
  const fogMat = new THREE.ShaderMaterial({
    uniforms: V, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, vertexShader: VS,
    fragmentShader: /* glsl */`varying vec2 vUv; ${SEA_GLSL} uniform mat4 uInvP, uCamW; uniform vec3 uCam; uniform float uA;
      void main(){ vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
        float D = 0.0; for (int i = 0; i < 6; i++) { float t = 0.5 + float(i) * 0.95; vec3 p = uCam + rd * t; D += clamp(min(field(p, 40.0, 1.0), field(p, 40.0, 0.0)) * 0.35 + 0.1, 0.0, 1.0); }
        float a = (1.0 - exp(-D * 0.85)) * uA; if (a < 0.004) discard;
        gl_FragColor = vec4(mix(uShade, uLit, 0.4 + 0.6 * smoothstep(BOT, TOP + 4.0, uCam.y + rd.y * 5.0)), a);
        #include <colorspace_fragment>
      }`,
  });
  const fog = new THREE.Mesh(QUAD, fogMat); fog.frustumCulled = false; fog.renderOrder = 60; fog.visible = false;

  /* petits nuages : quatre amas de boules. r : lumière, g : reflet du ciel par-dessous ; les couleurs sont posées à l'affichage */
  function puff(seed) {
    const W = small ? 512 : 768, rt = new THREE.WebGLRenderTarget(W, W / 2, { depthBuffer: false, type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const r = (k => () => { k = k + 0x6D2B79F5 | 0; let t = Math.imul(k ^ k >>> 15, 1 | k); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(seed * 7919 + 3);
    const B = [], add = (x, y, z, w) => B.push(new THREE.Vector4(x, y, z, w)), peak = (r() - 0.5) * 0.5;
    for (let i = 0; i < 8; i++) { const x = (i / 7 * 2 - 1) * 0.66, e = Math.max(0, 1 - Math.abs(x - peak) / (x > peak ? 0.9 - peak : 0.9 + peak)), w = 0.085 + 0.15 * e * (0.8 + 0.4 * r()); // les grosses, en dôme
      add(x + (r() - 0.5) * 0.06, -0.20 + w * 0.4 + e * e * 0.17, (r() - 0.5) * 0.16, w); }
    const on = (from, n, k0, k1) => { const m = B.length; for (let i = 0; i < n; i++) { const b = B[from + (i % (m - from))], a = r() * 6.283, u = r(), c = Math.sqrt(1 - u * u), w = b.w * (k0 + (k1 - k0) * r()); // les suivantes, posées sur les précédentes
      add(b.x + Math.cos(a) * c * b.w * 0.86, b.y + u * b.w * 0.86, b.z + Math.abs(Math.sin(a)) * c * b.w * 0.86, w); } return m; };
    const m1 = on(0, 24, 0.38, 0.62); on(m1, 32, 0.4, 0.62);
    const P = pass(/* glsl */`varying vec2 vUv; uniform vec4 uB[64]; uniform float uSeed; ${HASH}
      float value(vec3 p){ p += 40.0; vec3 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        #define H(a, b, c) h3(i + vec3(a, b, c)).x
        return mix(mix(mix(H(0,0,0), H(1,0,0), f.x), mix(H(0,1,0), H(1,1,0), f.x), f.y), mix(mix(H(0,0,1), H(1,0,1), f.x), mix(H(0,1,1), H(1,1,1), f.x), f.y), f.z); }
      float balls(vec3 p, int n, float k){ if (p.y < -0.20) p.y = -0.20 + (p.y + 0.20) * 2.4; float d = 9.0; // dessous aplati mais rond
        for (int i = 0; i < n; i++) { float b = length(p - uB[i].xyz) - uB[i].w, h = max(k - abs(d - b), 0.0) / k; d = min(d, b) - h * h * k * 0.25; } return d; }
      float f(vec3 p){ float d = balls(p, 64, 0.018); return d > 0.06 ? d : d + (value(p * 15.0 + uSeed) - 0.5) * 0.016 + (value(p * 34.0 + uSeed) - 0.5) * 0.006; }
      vec4 shade(vec2 uv){
        vec3 p = vec3((uv - 0.5) * vec2(2.0, 1.0), 0.55); float near = 9.0, zn = p.z; bool hit = false;
        for (int i = 0; i < 70; i++) { float d = f(p); if (d < near) { near = d; zn = p.z; } if (d < 0.0012) { hit = true; break; } p.z -= d * 0.62; if (p.z < -0.5) break; }
        float A = hit ? 1.0 : 1.0 - smoothstep(0.0, 0.010, near); if (A <= 0.0) return vec4(0.0); p.z = hit ? p.z : zn;
        const vec2 e = vec2(0.006, 0.0); vec3 n = normalize(vec3(f(p + e.xyy) - f(p - e.xyy), f(p + e.yxy) - f(p - e.yxy), f(p + e.yyx) - f(p - e.yyx)));
        vec3 L = normalize(vec3(-0.5, 0.78, 0.38));
        float big = clamp(dot(normalize(vec3(p.x * 0.6, p.y + 0.16, p.z + 0.25)), L) * 0.5 + 0.5, 0.0, 1.0);          // lumière de l'amas entier
        float ao = clamp(0.35 + balls(p + n * 0.045, 64, 0.018) / 0.045 * 0.65, 0.0, 1.0), sh = 1.0, s = 0.03;
        for (int i = 0; i < 9; i++) { float d = balls(p + L * s, 32, 0.03); sh = min(sh, 0.5 + 0.5 * d / (0.35 * s)); s += clamp(d, 0.02, 0.07); }
        float l = (dot(n, L) * 0.5 + 0.5) * 0.62 + big * 0.38; l *= mix(0.60, 1.0, smoothstep(0.0, 1.0, sh)) * mix(0.62, 1.0, ao) * mix(0.62, 1.0, smoothstep(-0.27, 0.0, p.y));
        return vec4(smoothstep(0.10, 0.88, l), clamp(-n.y, 0.0, 1.0) * ao, 0.0, 1.0) * A; }
      void main(){ vec2 px = vec2(1.0, 2.0) / float(${W}); vec4 c = vec4(0.0); // deux lectures par point : bords bien lisses
        for (int i = 0; i < 2; i++) c += shade(vUv + (vec2(i) - 0.5) * 0.5 * px); c *= 0.5;
        gl_FragColor = vec4(c.rgb / max(c.a, 1e-3), c.a); }`, { uB: { value: B }, uSeed: { value: seed * 3.7 } });
    P.render(renderer, rt); renderer.setRenderTarget(null); P.material.dispose(); return rt.texture;
  }
  // matière des petits nuages : mêmes deux couleurs que la nappe
  function dress(m) {
    m.onBeforeCompile = sh => { sh.uniforms.uLit = V.uLit; sh.uniforms.uShade = V.uShade;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uLit, uShade;')
        .replace('#include <map_fragment>', 'vec4 tx = texture2D(map, vMapUv); diffuseColor.rgb = mix(uShade, uLit, clamp(tx.r + tx.g * 0.10, 0.0, 1.0)); diffuseColor.a *= tx.a;'); };
    return m;
  }

  let cur, A, B, w = 0, h = 0, fresh = 3;
  const opt = { depthBuffer: false, type: THREE.HalfFloatType }, prevVP = new THREE.Matrix4();
  return {
    sea, fog, uniforms: V, puff, dress,
    reset() { fresh = 3; },
    resize(W, H) { W = Math.max(8, W | 0); H = Math.max(8, H | 0); if (W === w && H === h) return; w = W; h = H; [cur, A, B].forEach(x => x && x.dispose());
      cur = new THREE.WebGLRenderTarget(w, h, { ...opt, count: 2 }); A = new THREE.WebGLRenderTarget(w, h, opt); B = new THREE.WebGLRenderTarget(w, h, opt); R.uTx.value.set(1 / w, 1 / h); seaMat.uniforms.uS.value.set(w, h); fresh = 3; },
    render(camera, dt) {
      sea.visible = V.uA.value > 0.003; const y = camera.position.y; fog.visible = sea.visible && y > SEA.lo - 6 && y < SEA.hi + 4;
      if (!sea.visible) { fresh = 3; return; }
      camera.updateMatrixWorld(); V.uInvP.value.copy(camera.projectionMatrixInverse); V.uCamW.value.copy(camera.matrixWorld); V.uCam.value.copy(camera.position); V.uFrame.value++; V.uPrevVP.value.copy(prevVP);
      march.render(renderer, cur);
      R.tCur.value = cur.textures[0]; R.tInfo.value = cur.textures[1]; R.tHist.value = A.texture; R.uK.value = fresh > 0 ? 1 : Math.min(1, 0.1 + dt * 1.6); if (fresh > 0) fresh--;
      resolve.render(renderer, B); [A, B] = [B, A]; renderer.setRenderTarget(null);
      seaMat.uniforms.tC.value = A.texture; prevVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    },
  };
}
