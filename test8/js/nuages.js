// Les nuages, en volume mais au rendu « jeu 3D » : des bouffées bien rondes, blanches au soleil, bleutées à l'ombre.
// 1. la mer de nuages : un champ de bouffées parcouru par rayons sur une petite image, lissé dans le temps, puis posé
//    derrière les objets (fond) et devant eux (brume proche, seulement quand la caméra la traverse) ;
// 2. les petits nuages autour de la colline : le même champ, dessiné une seule fois au chargement dans quatre images.
import * as THREE from 'three';

const QUAD = new THREE.PlaneGeometry(2, 2), CAM = new THREE.Camera();
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function pass(fragmentShader, uniforms, extra = {}) {
  const m = new THREE.Mesh(QUAD, new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra }));
  m.frustumCulled = false; const s = new THREE.Scene(); s.add(m);
  return { scene: s, material: m.material, render(r, target, layer) { r.setRenderTarget(target, layer); r.render(s, CAM); } };
}

const TILE = /* glsl */`
vec3 h3(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.0; }
// boules serrées les unes contre les autres : 1 au sommet d'une boule, 0 dans le pli entre deux
float balls(vec3 p, float per){ p *= per; vec3 i = floor(p), f = p - i; float d = 1.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){ vec3 o = vec3(x, y, z), c = mod(i + o, per); vec3 r = o + 0.15 + 0.7 * h3(c + per) - f; d = min(d, dot(r, r)); }
  return 1.0 - d; }
float value(vec3 p, float per){ p *= per; vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f);
  #define H(a, b, c) h3(mod(i + vec3(a, b, c), per) + per * 3.0).x
  return mix(mix(mix(H(0,0,0), H(1,0,0), f.x), mix(H(0,1,0), H(1,1,0), f.x), f.y), mix(mix(H(0,0,1), H(1,0,1), f.x), mix(H(0,1,1), H(1,1,1), f.x), f.y), f.z); }
`;

export const SEA = { lo: 41.5, bot: 45.5, top: 49.5, hi: 59 }; // hauteurs de la nappe : bas des bouffées, cœur plein, sommets

export function createClouds(renderer, { uTime, uSun, uHaze, small }) {
  /* bruits calculés une fois par la carte graphique */
  const N3 = 128, vol = new THREE.WebGL3DRenderTarget(N3, N3, N3, { depthBuffer: false, type: THREE.HalfFloatType, generateMipmaps: false });
  Object.assign(vol.texture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const bake3 = pass(`varying vec2 vUv; uniform float uZ; ${TILE}
    void main(){ vec3 p = vec3(vUv, uZ);
      gl_FragColor = vec4(balls(p, 4.0) * 0.7 + balls(p + 0.13, 9.0) * 0.3, balls(p, 6.0) * 0.72 + balls(p + 0.2, 13.0) * 0.28, value(p, 5.0) * 0.6 + value(p, 11.0) * 0.4, 1.0); }`, { uZ: { value: 0 } });
  for (let z = 0; z < N3; z++) { bake3.material.uniforms.uZ.value = (z + 0.5) / N3; bake3.render(renderer, vol, z); }
  const map = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const bake2 = pass(`varying vec2 vUv; ${TILE}
    void main(){ vec3 p = vec3(vUv, 0.37), w = p + vec3(value(p, 5.0) - 0.5, value(p + 0.31, 5.0) - 0.5, 0.0) * 0.08;
      gl_FragColor = vec4(balls(w, 6.0) * 0.7 + balls(w + 0.2, 14.0) * 0.3, value(p + 0.5, 3.0) * 0.6 + value(p, 7.0) * 0.4, balls(w + 0.6, 9.0) * 0.7 + balls(w + 0.1, 20.0) * 0.3, 1.0); }`, {});
  bake2.render(renderer, map); renderer.setRenderTarget(null);
  bake2.material.dispose(); bake3.material.dispose();

  const V = {
    uInvP: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uPrevVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() },
    uMap: { value: map.texture }, uVol: { value: vol.texture }, uFrame: { value: 0 }, uTime, uSun, uHaze,
    uLit: { value: new THREE.Color(1, 1, 1) }, uA: { value: 1 },
  };
  const SEA_GLSL = /* glsl */`
    precision highp sampler3D;
    uniform sampler2D uMap; uniform sampler3D uVol; uniform float uTime; uniform vec3 uSun, uLit, uHaze;
    const float LO = ${SEA.lo.toFixed(1)}, BOT = ${SEA.bot.toFixed(1)}, TOP = ${SEA.top.toFixed(1)}, HI = ${SEA.hi.toFixed(1)};
    // mètres jusqu'au bord du nuage : positif dedans, négatif dehors. hh : 0 dans un creux, 1 sur un sommet
    float shape(vec3 p, float t, out float hh){
      float lod = clamp(log2(t * 0.006), 0.0, 4.0);
      vec2 q = p.xz + uTime * vec2(0.7, 0.2);
      vec4 a = textureLod(uMap, q / 290.0, lod), b = textureLod(uMap, mat2(0.8, 0.6, -0.6, 0.8) * q / 118.0 + 0.3, lod);
      hh = clamp(a.r * 0.62 + b.r * 0.5 - 0.22, 0.0, 1.0);
      float far = smoothstep(90.0, 420.0, t);                         // au loin, quelques sommets plus hauts dessinent l'horizon
      float top = TOP - 1.0 + 7.5 * hh * hh + far * 9.0 * smoothstep(0.45, 0.72, a.g) * (0.35 + hh);
      float bot = BOT + 1.0 - 4.6 * (a.b * 0.5 + b.b * 0.5);
      return min(top - p.y, p.y - bot);
    }
    float field(vec3 p, float t, out float hh){
      float e = shape(p, t, hh); if (e < -7.0) return e + 3.0;
      vec3 w = p + vec3(uTime * 0.7, 0.0, uTime * 0.2);
      e += (texture(uVol, w * 0.0215).r - 0.62) * 7.0;                // grosses bouffées, 12 m
      float k = 1.0 - smoothstep(70.0, 260.0, t); if (k > 0.0) e += (texture(uVol, w * 0.052 + 0.4).g - 0.60) * 3.4 * k;
      k = 1.0 - smoothstep(15.0, 80.0, t); if (k > 0.0) e += (texture(uVol, w * 0.17).g - 0.60) * 1.1 * k;
      return max(e, min(TOP - p.y, p.y - BOT));                       // un cœur plein : jamais de ciel au travers
    }
    // deux tons doux, comme un nuage peint : blanc au soleil, bleu lavande à l'ombre
    vec3 paint(vec3 p, float e, float t, float hh, float above){
      vec3 L = normalize(mix(vec3(uSun.x, 0.25, uSun.z), vec3(uSun.x, max(uSun.y, 0.0) * 0.8 + 0.25, uSun.z), above));
      float k1, k2, r = 1.0 + t * 0.016, r2 = r * 3.2;
      float d1 = (e - field(p + L * r, t, k1)) / r, d2 = (e - shape(p + L * r2, t, k2)) / r2;
      float l = clamp(mix(0.46, 0.36, above) + d1 * 0.46 + d2 * 0.30, 0.0, 1.0);
      float top = clamp((p.y - TOP + 1.0) / 6.0, 0.0, 1.0);
      l *= mix(mix(0.72, 1.0, clamp((BOT + 1.0 - p.y) / 3.5, 0.0, 1.0)), 0.38 + 0.62 * smoothstep(0.0, 0.85, top), above);
      l = smoothstep(0.05, mix(0.8, 1.0, above), l);
      vec3 sh = mix(vec3(0.38, 0.49, 0.78), vec3(0.34, 0.47, 0.80), above), li = mix(vec3(0.90, 0.93, 0.99), vec3(0.975, 0.965, 0.945), above);
      return uLit * mix(sh, li, l);
    }`;

  const march = pass(/* glsl */`
    layout(location = 1) out vec4 oInfo;
    varying vec2 vUv; ${SEA_GLSL}
    uniform mat4 uInvP, uCamW; uniform vec3 uCam; uniform float uFrame;
    void main(){
      gl_FragColor = vec4(0.0); oInfo = vec4(700.0, 0.0, 0.0, 1.0);
      vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
      float iy = 1.0 / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y), ta = (LO - uCam.y) * iy, tb = (HI + 12.0 - uCam.y) * iy, t0 = max(min(ta, tb), 0.0), t1 = min(max(ta, tb), 1200.0);
      if (t0 >= t1) return;
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(uFrame, 32.0), vec2(0.06711056, 0.00583715))));
      float above = smoothstep(BOT, TOP, uCam.y), t = t0 + j * (0.3 + t0 * 0.008), T = 1.0, tm = 0.0, tw = 0.0; vec3 C = vec3(0.0);
      for (int i = 0; i < STEPS; i++){
        if (t > t1 || T < 0.02) break;
        vec3 p = uCam + rd * t; float hh, e = field(p, t, hh), mn = 0.28 + t * 0.008 + max(t - 160.0, 0.0) * 0.014;
        if (e > 0.0){
          float a = 1.0 - exp(-clamp(e * 1.5, 0.0, 1.0) * mn * mix(2.0, 0.6, smoothstep(0.0, 160.0, t)));
          C += T * a * paint(p, e, t, hh, above); tm += T * a * t; tw += T * a; T *= 1.0 - a; t += mn;
        } else t += max(-e * 0.62, mn);
      }
      // rayon rasant arrivé au bout de ses pas : il finit de toute façon dans le cœur de la nappe
      if (T > 0.02 && t < t1) { float tc = ((uCam.y > TOP ? TOP : BOT) - uCam.y) * iy;
        if (tc > 0.0 && tc < t1) { tc = max(tc, t); float hh; shape(uCam + rd * tc, tc, hh); C += T * uLit * mix(vec3(0.60, 0.68, 0.86), mix(vec3(0.44, 0.57, 0.88), vec3(0.97, 0.96, 0.95), smoothstep(0.15, 0.7, hh)), above); tm += T * tc; tw += T; T = 0.0; } }
      float A = 1.0 - T; if (A < 0.004) return;
      A = min(1.0, A * 1.02); C *= A / (1.0 - T); tm /= max(tw, 1e-4);
      C = mix(C, uHaze * A, (1.0 - exp(-max(tm - 90.0, 0.0) / mix(300.0, 560.0, above))) * mix(0.85, 0.5, above));  // l'air entre nous et le lointain
      gl_FragColor = vec4(C, A) * (1.0 - smoothstep(mix(420.0, 760.0, above), 1150.0, tm)); oInfo.x = tm;
    }`, V, { defines: { STEPS: small ? 34 : 52 } });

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
        float D = 0.0, hh; for (int i = 0; i < 6; i++) { float t = 0.5 + float(i) * 0.95; D += clamp(field(uCam + rd * t, 40.0, hh) * 0.35 + 0.1, 0.0, 1.0); }
        float a = (1.0 - exp(-D * 0.85)) * uA; if (a < 0.004) discard;
        gl_FragColor = vec4(uLit * mix(vec3(0.66, 0.74, 0.92), vec3(1.0, 0.99, 0.97), smoothstep(BOT, TOP + 4.0, uCam.y + rd.y * 5.0)), a);
        #include <colorspace_fragment>
      }`,
  });
  const fog = new THREE.Mesh(QUAD, fogMat); fog.frustumCulled = false; fog.renderOrder = 60; fog.visible = false;

  /* petits nuages : quatre images du même genre de bouffées, avec un dessous plat et bleuté */
  function puff(seed) {
    const W = small ? 512 : 768, rt = new THREE.WebGLRenderTarget(W, W / 2, { depthBuffer: false, type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const r = (k => () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x6D2B79F5 | 0; return ((k ^ k >>> 14) >>> 0) / 4294967296; })(seed * 7919 + 3);
    const B = []; // les grosses boules : hautes au milieu, basses sur les bords, posées sur une même base
    for (let i = 0; i < 11; i++) { const x = (i / 10 * 2 - 1) * 0.68 + (r() - 0.5) * 0.12, e = Math.pow(1 - Math.abs(x) / 0.9, 0.8), rad = 0.07 + 0.19 * e * (0.55 + 0.6 * r());
      B.push(new THREE.Vector4(x, -0.24 + rad * 0.55 + e * 0.2 * r(), (r() - 0.5) * 0.2, rad)); }
    const P = pass(/* glsl */`varying vec2 vUv; precision highp sampler3D; uniform sampler3D uVol; uniform vec4 uB[11]; uniform vec3 uO;
      // lecture cubique du bruit : sans elle on voit la grille dans les ombres
      vec4 cub(vec3 q){ const float N = 128.0; vec3 p = q * N - 0.5, i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f;
        vec3 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w3 = f3 / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, u = (i - 0.5 + w1 / a) / N, v = (i + 1.5 + w3 / b) / N;
        #define S(x, y, z) texture(uVol, vec3(x, y, z))
        return ((S(u.x, u.y, u.z) * a.x + S(v.x, u.y, u.z) * b.x) * a.y + (S(u.x, v.y, u.z) * a.x + S(v.x, v.y, u.z) * b.x) * b.y) * a.z
             + ((S(u.x, u.y, v.z) * a.x + S(v.x, u.y, v.z) * b.x) * a.y + (S(u.x, v.y, v.z) * a.x + S(v.x, v.y, v.z) * b.x) * b.y) * b.z; }
      float f(vec3 p){ float d = -1.0; for (int i = 0; i < 11; i++) { float k = uB[i].w - length(p - uB[i].xyz); float h = clamp(0.5 + (k - d) / 0.10, 0.0, 1.0); d = mix(d, k, h) + 0.05 * h * (1.0 - h); }
        if (d < -0.22) return d + 0.12;
        d += (cub(p * 0.8 + uO).r - 0.62) * 0.16 + (cub(p * 1.9 + uO).g - 0.62) * 0.06 + (texture(uVol, p * 5.0 + uO).g - 0.62) * 0.005;
        return min(d, (p.y + 0.27 + (texture(uVol, p * 0.7 + uO).b - 0.5) * 0.09) * 0.9); }
      void main(){ vec3 p = vec3((vUv - 0.5) * vec2(2.0, 1.0), 0.6); float T = 1.0, pe = -1.0, st = 0.0; vec3 C = vec3(0.0); const vec3 L = normalize(vec3(-0.45, 0.78, 0.42));
        for (int i = 0; i < 130 && T > 0.02; i++) { float e = f(p); if (p.z < -0.6) break;
          if (e > 0.0 && pe <= 0.0 && st > 0.0) { float a0 = p.z + st, b0 = p.z; for (int k = 0; k < 5; k++) { float m0 = (a0 + b0) * 0.5; if (f(vec3(p.xy, m0)) > 0.0) b0 = m0; else a0 = m0; } p.z = b0; e = f(p); } // surface trouvée au plus juste
          pe = e;
          if (e > 0.0) { float a = 1.0 - exp(-clamp(0.12 + e * 34.0, 0.0, 1.0) * 0.55);
            float l = 0.34 + (e - f(p + L * 0.05)) / 0.05 * 0.34 + (e - f(p + L * 0.15)) / 0.15 * 0.26; l *= 0.45 + 0.55 * smoothstep(-0.26, 0.06, p.y); l = smoothstep(0.03, 0.9, l);
            C += T * a * mix(vec3(0.33, 0.44, 0.74), vec3(0.98, 0.965, 0.93), l); T *= 1.0 - a; st = 0.007; p.z -= st; }
          else { st = max(-e * 0.6, 0.006); p.z -= st; } }
        float A = 1.0 - T; vec2 q = abs(vUv - 0.5) * 2.0; A *= smoothstep(1.0, 0.9, max(q.x, q.y));
        gl_FragColor = vec4(A > 0.003 ? C / (1.0 - T) : vec3(0.8, 0.87, 1.0), A); }`, { uVol: V.uVol, uB: { value: B }, uO: { value: new THREE.Vector3(r(), r(), r()) } });
    P.render(renderer, rt); renderer.setRenderTarget(null); P.material.dispose(); return rt.texture;
  }

  let cur, A, B, w = 0, h = 0, fresh = 3;
  const opt = { depthBuffer: false, type: THREE.HalfFloatType }, prevVP = new THREE.Matrix4();
  return {
    sea, fog, uniforms: V, puff,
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
