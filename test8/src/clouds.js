// Les nuages, en vrai volume : un seul champ de densité parcouru par rayons (raymarching) sur une petite image,
// lissé d'une image à l'autre puis agrandi en respectant les contours. Il sert à tout : cumulus de l'accueil,
// mer de nuages compacte, traversée, dessous de la nappe au coucher.
import * as THREE from 'three';
import { SKY, FULL_VS } from './glsl.js';

const QUAD = new THREE.PlaneGeometry(2, 2), CAM = new THREE.Camera();
export function pass(frag, uniforms, extra = {}) {
  const m = new THREE.Mesh(QUAD, new THREE.ShaderMaterial({ vertexShader: FULL_VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra }));
  m.frustumCulled = false; const s = new THREE.Scene(); s.add(m); s.matrixWorldAutoUpdate = false;
  return { scene: s, material: m.material, uniforms: m.material.uniforms, render(r, target) { r.setRenderTarget(target); r.render(s, CAM); } };
}

const TILE = /* glsl */`
vec3 h3(vec3 p){ uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u); q = (q.x ^ q.y ^ q.z) * uvec3(1597334673u, 3812015801u, 2798796415u); return vec3(q) / 4294967295.0; }
float worley(vec3 p, float per){ p *= per; vec3 i = floor(p), f = p - i; float d = 1.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){ vec3 o = vec3(x, y, z), c = mod(i + o, per); vec3 r = o + h3(c + per) - f; d = min(d, dot(r, r)); }
  return 1.0 - sqrt(d); }
float value(vec3 p, float per){ p *= per; vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f);
  #define H(a, b, c) h3(mod(i + vec3(a, b, c), per) + per * 3.0).x
  return mix(mix(mix(H(0,0,0), H(1,0,0), f.x), mix(H(0,1,0), H(1,1,0), f.x), f.y), mix(mix(H(0,0,1), H(1,0,1), f.x), mix(H(0,1,1), H(1,1,1), f.x), f.y), f.z); }
`;

export function createClouds(renderer, U) {
  /* bruits calculés une fois par la carte graphique : rien à télécharger */
  const N3 = 64, vol = new THREE.WebGL3DRenderTarget(N3, N3, N3, { depthBuffer: false, generateMipmaps: false });
  Object.assign(vol.texture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const bake3 = pass(`varying vec2 vUv; uniform float uZ; ${TILE}
    void main(){ vec3 p = vec3(vUv, uZ);
      float a = worley(p, 4.0) * 0.6 + worley(p, 8.0) * 0.28 + worley(p, 16.0) * 0.12;        // choux-fleurs
      float b = worley(p, 7.0) * 0.55 + worley(p, 14.0) * 0.3 + worley(p, 28.0) * 0.15;       // détail
      float c = value(p, 6.0) * 0.6 + value(p, 12.0) * 0.4;
      gl_FragColor = vec4(1.0 - a, 1.0 - b, c, 1.0); }`, { uZ: { value: 0 } });
  for (let z = 0; z < N3; z++) { bake3.uniforms.uZ.value = (z + 0.5) / N3; renderer.setRenderTarget(vol, z); renderer.render(bake3.scene, CAM); }
  const map = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const bake2 = pass(`varying vec2 vUv; ${TILE}
    void main(){ vec3 p = vec3(vUv, 0.37); vec3 w = p + vec3(value(p, 5.0), value(p + 0.31, 5.0), 0.0) * 0.07;
      float big = worley(w, 6.0), mid = worley(w + 0.2, 13.0), sm = worley(w, 29.0);
      float h = clamp(big * 0.72 + mid * 0.34 + sm * 0.14 - 0.12, 0.0, 1.0);
      float cover = value(p + 0.5, 3.0) * 0.6 + value(p, 7.0) * 0.4;
      float under = worley(w + 0.6, 10.0) * 0.65 + worley(w + 0.1, 23.0) * 0.35;
      gl_FragColor = vec4(h, cover, under, 1.0); }`, {});
  bake2.render(renderer, map); renderer.setRenderTarget(null);
  bake2.material.dispose(); bake3.material.dispose();

  const V = {
    uInvP: { value: new THREE.Matrix4() }, uCamW: { value: new THREE.Matrix4() }, uPrevVP: { value: new THREE.Matrix4() },
    uCam: { value: new THREE.Vector3() }, tDepth: { value: null }, uMap: { value: map.texture }, uVol: { value: vol.texture },
    uBase: { value: 26 }, uThick: { value: 50 }, uCover: { value: 0.45 }, uClear: { value: 1 }, uFade: { value: 1 }, uFrame: { value: 0 },
    uCloudSun: { value: new THREE.Color() }, uCloudAmb: { value: new THREE.Color() }, uCloudLow: { value: new THREE.Color() }, uTime: U.uTime,
    uTop: U.uTop, uMid: U.uMid, uHor: U.uHor, uGlow: U.uGlow, uSun: U.uSun, uSet: U.uSet, uSpace: U.uSpace,
  };
  const FIELD = /* glsl */`
    precision highp sampler3D;
    uniform sampler2D uMap; uniform sampler3D uVol; uniform float uBase, uThick, uCover, uClear, uTime;
    const mat2 RT2 = mat2(0.8, 0.6, -0.6, 0.8);
    // e > 0 : dans le nuage (en mètres jusqu'au bord, à peu près) ; e < 0 : distance prudente au nuage
    float shape(vec3 p, float lod, out float hh){
      vec2 q = p.xz + uTime * vec2(0.9, 0.25);
      vec4 a = textureLod(uMap, q / 430.0, lod), b = textureLod(uMap, RT2 * q / 173.0 + 0.3, lod);
      float open = 1.0 - uCover;
      float h = a.r * 0.68 + b.r * 0.32;
      // ciel dégagé : le champ « couverture » creuse de grands trous ; mer de nuages : plus un seul trou
      float c = (h * mix(0.55, 1.0, uCover) + (a.g - 0.5) * 1.5 * open * 1.4 - open * 0.62) / max(uCover, 0.2);
      float sea = smoothstep(0.7, 1.0, uCover);
      c = max(c - uClear * smoothstep(260.0, 110.0, length(p.xz)), -0.6);           // rien juste au-dessus de la colline au départ
      float roll = textureLod(uMap, RT2 * q / 1130.0 + 0.15, 0.0).r;                 // grandes houles : la nappe ne se répète pas
      c = mix(c, 0.22 + 1.05 * c * c + 0.30 * roll * c + 0.12 * roll, sea); hh = c;
      float base = uBase + (0.5 - b.b * 0.6 - a.b * 0.55) * 7.0 * smoothstep(0.6, 1.0, uCover);
      float top = base + uThick * (c > 0.0 ? pow(c, 0.75) : c);
      return min(top - p.y, (p.y - base) * 1.1);
    }
    float field(vec3 p, float t, out float hh){
      float lod = clamp(log2(t * 0.006), 0.0, 4.0);
      float e = shape(p, lod, hh);
      if (e < -9.0) return e + 1.0;
      vec3 w = p + vec3(uTime * 0.9, 0.0, uTime * 0.25);
      float n = texture(uVol, w * 0.021).r;
      e -= (n - 0.12) * mix(11.0, 7.0, smoothstep(0.7, 1.0, uCover));
      float near = 1.0 - smoothstep(90.0, 320.0, t);
      if (near > 0.0) e -= (texture(uVol, w * 0.083).g - 0.3) * 4.2 * near;
      if (t < 60.0) e -= (texture(uVol, w * 0.31).g - 0.35) * 1.1 * (1.0 - t / 60.0);
      // mer de nuages : un cœur plein, on ne voit jamais le ciel au travers
      float core = min(uBase + 6.5 - p.y, p.y - uBase - 2.5) * 0.8; return max(e, mix(-50.0, core, step(0.985, uCover)));
    }`;
  const march = pass(/* glsl */`
    layout(location = 1) out vec4 oInfo;
    varying vec2 vUv; ${SKY} ${FIELD}
    uniform mat4 uInvP, uCamW; uniform vec3 uCam, uCloudSun, uCloudAmb, uCloudLow; uniform sampler2D tDepth; uniform float uFade, uFrame;
    void main(){
      gl_FragColor = vec4(0.0); oInfo = vec4(900.0, 0.0, 0.0, 1.0);
      float z = textureLod(tDepth, vUv, 0.0).r;
      vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); v.xyz /= v.w;
      vec3 rd = normalize(mat3(uCamW) * v.xyz);
      bool solid = z < 0.99999; float tEnd = solid ? length(v.xyz) : 1500.0;
      oInfo.y = solid ? 1.0 : 0.0;
      if (uFade < 0.004) return;
      float lo = uBase - 5.0, hi = uBase + uThick + 5.0, iy = 1.0 / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y);
      float ta = (lo - uCam.y) * iy, tb = (hi - uCam.y) * iy, t0 = max(min(ta, tb), 0.0), t1 = min(max(ta, tb), tEnd);
      if (t0 >= t1) return;
      // grain qui change à chaque image : le lissage temporel l'efface
      float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(uFrame, 32.0), vec2(0.06711056, 0.00583715))));
      float t = t0 + j * (0.6 + t0 * 0.012), T = 1.0, tm = 0.0, tw = 0.0; vec3 L = vec3(0.0); bool done = false;
      float mu = dot(rd, uSun), hg = mix(0.72, 0.72 + 1.5 * pow(max(mu, 0.0), 6.0) + 0.35 * max(mu, 0.0), 1.0);
      vec3 sunL = normalize(vec3(uSun.x, uSun.y * 0.42 + 0.10, uSun.z)); // lumière un peu rasante : c'est elle qui creuse le relief
      for (int i = 0; i < STEPS; i++){
        if (t > t1 || T < 0.02) { done = true; break; }
        vec3 p = uCam + rd * t; float hh, e = field(p, t, hh);
        float mn = 0.45 + t * 0.011 + max(t - 160.0, 0.0) * 0.012;
        if (e > 0.0){
          float d = clamp(e * 0.55, 0.0, 1.0), dt = mn;
          float a = 1.0 - exp(-d * dt * mix(0.95, 0.55, smoothstep(0.0, 200.0, t)));
          // lumière : on regarde combien de nuage il reste vers le soleil
          float k1, k2, l1 = field(p + sunL * 3.2, t + 60.0, k1), l2 = shape(p + sunL * 11.0, 1.0, k2);
          float sh = exp(-max(l1, 0.0) * 0.42 - max(l2, 0.0) * 0.16);
          float up = clamp((p.y - uBase) / max(uThick * clamp(hh, 0.25, 1.0), 4.0), 0.0, 1.0);
          float edge = 1.0 - exp(-max(e, 0.0) * 1.2);                       // liseré plus sombre dans les creux
          vec3 amb = mix(uCloudLow, uCloudAmb, up * (0.45 + 0.55 * edge));
          vec3 c = uCloudSun * sh * hg * mix(0.8, 1.0, edge) + amb;
          L += T * a * c; tm += T * a * t; tw += T * a; T *= 1.0 - a;
          t += dt;
        } else t += max(-e * 0.6, mn);
      }
      // rayon rasant arrivé au bout de ses pas : il touchera de toute façon le cœur de la nappe, on sait où
      if (!done && uCover > 0.95) { bool above = uCam.y > uBase + 5.0 && rd.y < 0.0, below = uCam.y < uBase + 1.0 && rd.y > 0.0;
        float tc = ((above ? uBase + 7.5 : uBase + 1.5) - uCam.y) * iy;
        if ((above || below) && tc < tEnd) { tc = max(tc, t); float hh; shape(uCam + rd * tc, clamp(log2(tc * 0.006), 0.0, 3.0), hh); hh = smoothstep(0.25, 0.95, hh);
          L += T * (uCloudSun * hg * (above ? 0.25 + 0.6 * hh : 0.15) + uCloudAmb * 0.9); tm += T * tc; tw += T; T = 0.0; } }
      float A = (1.0 - T); if (A < 0.004) return;
      A = min(1.0, A * 1.02); L *= A / max(1.0 - T, 1e-4);
      tm /= max(tw, 1e-4);
      vec3 far = mix(skyBase(normalize(vec3(rd.x, 0.03, rd.z))), vec3(0.035, 0.05, 0.17), smoothstep(0.1, 0.8, uSpace));
      float haze = 1.0 - exp(-max(tm - 60.0, 0.0) / 760.0);
      L = mix(L, far * A, haze * 0.86);
      float cut = (1.0 - smoothstep(1050.0, 1450.0, tm)) * uFade;
      gl_FragColor = vec4(L, A) * cut; oInfo.x = tm;
    }`, V, { defines: { STEPS: 56 } });

  // lissage dans le temps : chaque pixel retrouve sa valeur précédente, bornée par ses voisins de même nature
  const R = { tCur: { value: null }, tInfo: { value: null }, tHist: { value: null }, uTx: { value: new THREE.Vector2() }, uK: { value: 1 }, uInvP: V.uInvP, uCamW: V.uCamW, uPrevVP: V.uPrevVP, uCam: V.uCam };
  const resolve = pass(/* glsl */`
    varying vec2 vUv; uniform sampler2D tCur, tInfo, tHist; uniform vec2 uTx; uniform float uK; uniform mat4 uInvP, uCamW, uPrevVP; uniform vec3 uCam;
    void main(){
      vec4 c = texture2D(tCur, vUv), inf = texture2D(tInfo, vUv), lo = c, hi = c, m = c; float n = 1.0, t = inf.x;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){ if (x == 0 && y == 0) continue;
        vec2 u = vUv + vec2(x, y) * uTx; if (abs(texture2D(tInfo, u).y - inf.y) > 0.5) continue;
        vec4 s = texture2D(tCur, u); lo = min(lo, s); hi = max(hi, s); m += s; n += 1.0; }
      m /= n;
      vec4 v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
      vec4 q = uPrevVP * vec4(uCam + rd * t, 1.0); vec2 pu = q.xy / q.w * 0.5 + 0.5;
      float k = uK; if (q.w <= 0.0 || any(lessThan(pu, vec2(0.0))) || any(greaterThan(pu, vec2(1.0)))) k = 1.0;
      vec4 h = clamp(texture2D(tHist, pu), mix(m, lo, 1.15), mix(m, hi, 1.15));
      gl_FragColor = mix(h, mix(c, m, 0.5), k);
    }`, R);

  let cur, histA, histB, w = 0, h = 0, fresh = 3;
  const opt = { depthBuffer: false, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const prevVP = new THREE.Matrix4();
  return {
    uniforms: V, get texture() { return histA.texture; }, get size() { return [w, h]; },
    setQuality(steps) { if (march.material.defines.STEPS !== steps) { march.material.defines.STEPS = steps; march.material.needsUpdate = true; } },
    resize(W, H) { if (W === w && H === h) return; w = W; h = H; [cur, histA, histB].forEach(x => x && x.dispose());
      cur = new THREE.WebGLRenderTarget(w, h, { ...opt, count: 2 }); histA = new THREE.WebGLRenderTarget(w, h, opt); histB = new THREE.WebGLRenderTarget(w, h, opt); R.uTx.value.set(1 / w, 1 / h); fresh = 3; },
    reset() { fresh = 3; },
    render(camera, depth, dt) {
      V.tDepth.value = depth; V.uInvP.value.copy(camera.projectionMatrixInverse); V.uCamW.value.copy(camera.matrixWorld); V.uCam.value.copy(camera.position); V.uFrame.value++;
      V.uPrevVP.value.copy(prevVP);
      march.render(renderer, cur);
      R.tCur.value = cur.textures[0]; R.tInfo.value = cur.textures[1]; R.tHist.value = histA.texture; R.uK.value = fresh > 0 ? 1 : Math.min(1, 0.1 + dt * 1.5); if (fresh > 0) fresh--;
      resolve.render(renderer, histB); [histA, histB] = [histB, histA];
      prevVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    },
  };
}
