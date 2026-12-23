// La colline : sol, herbe en trois finesses, fleurs, dalles de verre. Le vent, la souris, l'ombre du logo
// et la neige sont calculés dans les shaders ; rien n'est recalculé par le processeur à chaque image.
import * as THREE from 'three';
import { NOISE } from './glsl.js';
import { rng, clamp01 } from './util.js';

export const HILL = { R: 30, cz: -5, cy: -30 };
const bump = (x, z) => 0.13 * Math.sin(x * 0.55 + 1.3) * Math.cos(z * 0.42 - 0.4) + 0.06 * Math.sin(x * 1.3 - z * 0.9);
export const groundY = (x, z) => HILL.cy + Math.sqrt(Math.max(HILL.R * HILL.R - x * x - (z - HILL.cz) ** 2, 0)) + bump(x, z);
export const CREST = new THREE.Vector3(0, groundY(0, HILL.cz), HILL.cz);
export const EYE = new THREE.Vector3(0, groundY(0, 3.4) + 1.62, 3.4);
export const FIELD = { x0: -15, x1: 15, z0: -11.5, z1: 6 };

export const BEND = /* glsl */`
uniform float uTime; uniform vec2 uWind; uniform sampler2D uField; uniform vec4 uFieldB, uImpact, uLogo;
${NOISE}
vec2 bendAt(vec2 p, float rnd){
  float g = vn(p * 0.16 + uTime * vec2(0.42, -0.18)), g2 = vn(p * 0.8 + uTime * vec2(1.1, -0.5));
  vec2 b = uWind * (0.22 + 1.15 * g * g) + uWind * 0.35 * (g2 - 0.5);
  b += vec2(sin(uTime * 2.1 + rnd * 31.0), cos(uTime * 1.7 + rnd * 17.0)) * 0.03;
  vec2 fuv = (p - uFieldB.xy) * uFieldB.zw;
  vec3 f = texture2D(uField, fuv).rgb;               // r = force, gb = sens du geste
  float k = f.r * f.r * (3.0 - 2.0 * f.r);
  b += (f.gb * 2.0 - 1.0) * k * 1.9;
  vec2 di = p - uImpact.xy; float ri = length(di), a = uImpact.z;
  b += di / (ri + 0.01) * (exp(-pow((ri - a * 6.0) * 1.3, 2.0) - a) * 1.5 + exp(-ri * ri * 0.7 - a * 1.4) * 1.4) * uImpact.w;
  vec2 dl = p - uLogo.xy, q = vec2(dl.x, dl.y / 0.5);
  b += normalize(vec2(dl.x * 0.4, dl.y) + 1e-4) * exp(-dot(q, q) * 1.5) * uLogo.w * 1.5;
  return b;
}
float cloudShade(vec2 p){ float n = vn(p * 0.06 + uTime * vec2(0.05, -0.02)) * 0.65 + vn(p * 0.15 + uTime * vec2(0.08, -0.03)) * 0.35; return smoothstep(0.5, 0.8, n) * 0.5; }
`;
const SHADOW = /* glsl */`
float logoShadow(vec3 wp){
  vec2 c = uLogo.xy - uSun.xz / max(uSun.y, 0.45) * (uLogo.z + 0.8);
  vec2 d = (wp.xz - c) / vec2(1.0 + uLogo.z * 0.15, 0.6 + uLogo.z * 0.12);
  vec2 e = (wp.xz - uLogo.xy) / vec2(1.0, 0.42);                       // contact : l'herbe est sombre au pied
  return clamp(exp(-dot(d, d) * 1.5) * smoothstep(7.0, 0.0, uLogo.z) * 0.8 + exp(-dot(e, e) * 1.6) * smoothstep(1.2, 0.0, uLogo.z) * 0.6, 0.0, 0.92);
}`;

function bladeGeo(seg) {
  const pos = [], idx = [];
  for (let i = 0; i < seg; i++) { const t = Math.pow(i / seg, 0.85); pos.push(-1, t, 0, 1, t, 0); }
  pos.push(0, 1, 0);
  for (let i = 0; i < seg - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  idx.push((seg - 1) * 2, (seg - 1) * 2 + 1, seg * 2);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('aBlade', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}

export function buildHill(U, small) {
  const group = new THREE.Group(), R = rng(9), sm = THREE.MathUtils.smoothstep;
  /* brins : ordre au hasard dans chaque tranche, on peut donc en dessiner moins sans laisser de trou */
  const LOD = small ? [[0.55, 4.2, 6000, 4], [4.2, 8, 14000, 3], [8, 13, 16000, 1]] : [[0.4, 4.2, 17000, 5], [4.2, 8, 34000, 3], [8, 13.2, 46000, 1]];
  const grassMat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      uniform vec3 uSun; ${BEND} ${SHADOW}
      attribute vec3 aBlade, iPos; attribute vec4 iData;
      varying float vT, vRand, vShadow, vPatch, vCloud, vSide; varying vec3 vN, vW;
      void main(){
        float ang = iData.x, h = iData.y, w = iData.z, rnd = iData.w, t = aBlade.y;
        vec2 W2 = vec2(cos(ang), sin(ang)), b = bendAt(iPos.xz, rnd) + vec2(cos(rnd * 40.0), sin(rnd * 40.0)) * 0.34;
        float L = length(b), th = clamp(L, 0.001, 1.5); vec2 dir = b / max(L, 1e-4);
        float hz = (1.0 - cos(th * t)) / th * h, vt = sin(th * t) / th * h;
        vec3 Wv = vec3(W2.x, 0.0, W2.y), p = iPos + Wv * aBlade.x * w * 0.5 * (1.0 - pow(t, 1.7)) + vec3(dir.x * hz, vt, dir.y * hz);
        vec3 tg = normalize(vec3(dir.x * sin(th * t), cos(th * t), dir.y * sin(th * t)));
        vN = normalize(cross(Wv, tg) + Wv * aBlade.x * 0.55); vT = t; vW = p; vRand = rnd; vSide = aBlade.x;
        vShadow = logoShadow(p); vCloud = cloudShade(iPos.xz);
        vPatch = vn(iPos.xz * 0.45) * 0.6 + vn(iPos.xz * 1.7) * 0.4;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uSun, uHaze, uSunC, uAmb; uniform float uSnow;
      varying float vT, vRand, vShadow, vPatch, vCloud, vSide; varying vec3 vN, vW;
      void main(){
        vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
        // trois familles de vert, par plaques, plus quelques brins secs
        vec3 low = vec3(0.006, 0.020, 0.005), mid = mix(vec3(0.020, 0.090, 0.018), vec3(0.045, 0.100, 0.010), vPatch), tip = mix(vec3(0.085, 0.250, 0.040), vec3(0.230, 0.330, 0.045), smoothstep(0.35, 0.8, vPatch + (vRand - 0.5) * 0.3));
        vec3 col = mix(low, mid, smoothstep(0.0, 0.42, vT)); col = mix(col, tip, smoothstep(0.3, 1.0, vT));
        col *= 0.74 + 0.5 * vRand; col = mix(col, vec3(0.42, 0.34, 0.12) * (0.3 + vT), step(0.955, vRand) * 0.7);
        col *= 0.92 + 0.16 * smoothstep(0.0, 0.25, abs(vSide));                                  // nervure centrale
        float sn = clamp(uSnow * 1.7 - (1.0 - vPatch) * 0.75, 0.0, 1.0) * smoothstep(0.42, 0.8, vT + (vRand - 0.5) * 0.35);
        float nl = dot(N, uSun), diff = max(nl, 0.0) * 0.72 + 0.28;
        float trans = (pow(max(dot(-V, uSun), 0.0), 3.0) * 1.5 + max(-nl, 0.0) * 0.55) * vT;      // le soleil traverse le brin
        float spec = pow(max(dot(reflect(-uSun, N), V), 0.0), 22.0) * 0.10 * vT;
        float ao = mix(0.16, 1.0, pow(vT, 0.7)), sh = (1.0 - vShadow) * (1.0 - vCloud);
        vec3 c = col * (uSunC * diff * sh + uAmb * (0.6 + 0.4 * vT)) * ao + col * trans * uSunC * vec3(0.55, 0.62, 0.25) * sh + spec * uSunC * sh;
        vec3 snowC = mix(vec3(0.36, 0.38, 0.62), vec3(0.98, 0.88, 0.92), clamp(diff * 0.75 + (vT - 0.5) * 0.5 + (vRand - 0.5) * 0.3, 0.0, 1.0)) * (1.0 - vShadow * 0.55);
        c = mix(c, snowC, sn * 0.95);
        float dist = length(cameraPosition - vW);
        c = mix(c, uHaze, smoothstep(9.0, 34.0, dist) * 0.24);
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const grass = [], bladePos = [], bladeData = [];
  for (const [d0, d1, n, seg] of LOD) {
    const g = bladeGeo(seg), iPos = new Float32Array(n * 3), iData = new Float32Array(n * 4), wide = d => d * 0.86 + 1.2;
    for (let i = 0; i < n;) {
      const d = Math.sqrt(d0 * d0 + (d1 * d1 - d0 * d0) * R()), x = (R() * 2 - 1) * wide(d), z = EYE.z - d;
      if (R() > wide(d) / wide(d1) && d > d0 + 0.3 * (d1 - d0)) { /* densité à l'écran à peu près constante */ }
      const dl = Math.hypot(x / 1.6, (z - HILL.cz - 0.15) / 1.1);
      const tall = (0.26 + R() * 0.34 + 0.12 * Math.sin(x * 0.7) * Math.cos(z * 0.5)) * (0.5 + 0.5 * sm(dl, 0.6, 2.6)) * (0.8 + 0.2 * sm(d, 0.5, 2.5));
      iPos.set([x, groundY(x, z) - 0.02, z], i * 3);
      iData.set([R() * Math.PI, tall, (0.013 + R() * 0.013) * (0.8 + 0.2 * clamp01(d / 3)) * (1 + Math.max(0, d - 3) * 0.13) * (seg === 1 ? 1.2 : 1), R()], i * 4); i++;
    }
    g.setAttribute('iPos', new THREE.InstancedBufferAttribute(iPos, 3)); g.setAttribute('iData', new THREE.InstancedBufferAttribute(iData, 4)); g.instanceCount = n;
    const m = new THREE.Mesh(g, grassMat); m.frustumCulled = false; m.userData.n = n; group.add(m); grass.push(m);
    if (d0 < 8) { bladePos.push(iPos); bladeData.push(iData); }
  }

  /* fleurs et épis : six espèces peintes une fois sur une planche, piquées en touffes dans l'herbe */
  const C = 128, cv = document.createElement('canvas'); cv.width = C * 6; cv.height = C; const c = cv.getContext('2d');
  const at = (k, f) => { c.save(); c.translate(k * C + C / 2, C / 2); f(); c.restore(); };
  const petals = (n, r0, r1, w, col, shade) => { for (let i = 0; i < n; i++) { c.save(); c.rotate(i / n * Math.PI * 2 + (i % 3) * 0.05); const g = c.createLinearGradient(0, -r0, 0, -r1); g.addColorStop(0, shade); g.addColorStop(0.45, col); g.addColorStop(1, col); c.fillStyle = g; c.beginPath(); c.moveTo(-w * 0.35, -r0); c.bezierCurveTo(-w, -r1 * 0.55, -w, -r1, 0, -r1); c.bezierCurveTo(w, -r1, w, -r1 * 0.55, w * 0.35, -r0); c.fill(); c.restore(); } };
  const heart = (r, a, b) => { const g = c.createRadialGradient(-r * 0.3, -r * 0.3, 0, 0, 0, r); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); };
  at(0, () => { petals(17, 9, 58, 8, '#ffffff', '#cfd4e6'); heart(15, '#ffd84a', '#d98a08'); });                       // marguerite
  at(1, () => { petals(5, 4, 54, 27, '#ffd21f', '#e79a00'); heart(11, '#f7b500', '#b97800'); });                        // bouton d'or
  at(2, () => { petals(4, 2, 58, 36, '#f0402a', '#8e120c'); heart(9, '#2c2422', '#0c0808'); });                         // coquelicot
  at(3, () => { petals(12, 10, 57, 9, '#5b72f2', '#3a34b0'); petals(8, 2, 26, 6, '#8f6cf0', '#4b2ea8'); });             // bleuet
  at(4, () => { petals(22, 2, 48, 6, '#f4b3d4', '#c0608f'); petals(14, 0, 28, 5, '#ffd9ea', '#d987b0'); });             // trèfle
  at(5, () => { c.strokeStyle = '#c9b476'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 64); c.quadraticCurveTo(3, 10, -2, -50); c.stroke(); for (let i = 0; i < 26; i++) { const y = -56 + i * 2.7, s = i % 2 ? 1 : -1; c.fillStyle = i % 3 ? '#d9c48a' : '#b39a5c'; c.save(); c.translate(s * (3 + Math.min(i, 9) * 0.5), y); c.rotate(s * 0.55); c.beginPath(); c.ellipse(0, 0, 2.6, 7, 0, 0, 7); c.fill(); c.restore(); } }); // épi
  const atlas = new THREE.CanvasTexture(cv); atlas.colorSpace = THREE.SRGBColorSpace; atlas.anisotropy = 4;
  const FN = small ? 700 : 2100, fg = new THREE.InstancedBufferGeometry(), fPos = new Float32Array(FN * 3), fData = new Float32Array(FN * 4);
  fg.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); fg.setIndex([0, 1, 2, 0, 2, 3]);
  for (let i = 0; i < FN;) {
    const d = 0.9 + Math.pow(R(), 0.7) * 11.5, z = EYE.z - d, x = (R() * 2 - 1) * (d * 0.84 + 1), kd = R();
    const zone = 0.5 + 0.5 * Math.sin(x * 1.1 + Math.sin(z * 1.3) * 2) * Math.cos(z * 1.4 + x * 0.4), k = kd < 0.09 ? 5 : zone > 0.72 ? 0 : zone > 0.5 ? (kd < 0.75 ? 1 : 4) : zone > 0.3 ? (kd < 0.55 ? 1 : 3) : (kd < 0.5 ? 2 : 0);
    if (k !== 5 && R() > 0.25 + 0.75 * Math.abs(zone - 0.5) * 2) continue;
    if (Math.hypot(x, (z - HILL.cz) * 2) < 1.3 || (Math.abs(x) < 1.3 && z < -1.5 && z > HILL.cz && R() < 0.8)) continue; // on laisse voir le logo
    fPos.set([x, groundY(x, z), z], i * 3);
    const sz = [0.034, 0.024, 0.036, 0.028, 0.024, 0.07][k] * (0.75 + R() * 0.5);
    fData.set([k, k === 5 ? 0.5 + R() * 0.2 : 0.34 + R() * 0.24, sz * (1 + Math.max(0, d - 6) * 0.05), R()], i * 4); i++;
  }
  fg.setAttribute('iPos', new THREE.InstancedBufferAttribute(fPos, 3)); fg.setAttribute('iData', new THREE.InstancedBufferAttribute(fData, 4)); fg.instanceCount = FN;
  const flowers = new THREE.Mesh(fg, new THREE.ShaderMaterial({
    uniforms: { ...U, uAtlas: { value: atlas } }, side: THREE.DoubleSide,
    vertexShader: /* glsl */`
      uniform vec3 uSun; ${BEND} ${SHADOW}
      attribute vec3 iPos; attribute vec4 iData; varying vec2 vUv; varying float vK, vS; varying vec3 vW;
      void main(){
        float k = iData.x, h = iData.y, s = iData.z, rnd = iData.w;
        vec2 b = bendAt(iPos.xz, rnd) * 0.8 + vec2(cos(rnd * 40.0), sin(rnd * 40.0)) * 0.15;
        float L = length(b), th = clamp(L, 0.001, 1.4); vec2 dir = b / max(L, 1e-4);
        vec3 head = iPos + vec3(dir.x * (1.0 - cos(th)) / th * h, sin(th) / th * h, dir.y * (1.0 - cos(th)) / th * h);
        vec3 toC = normalize(cameraPosition - head), n = normalize(vec3(dir.x * sin(th), 0.9, dir.y * sin(th)) + toC * 0.75 + vec3(cos(rnd * 60.0), 0.0, sin(rnd * 60.0)) * 0.45);
        vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), n)), u = cross(n, r); float a = rnd * 6.28;
        vec2 q = position.xy; vec3 wp;
        if (k > 4.5) { r = normalize(cross(vec3(0.0, 1.0, 0.0), toC)); u = normalize(vec3(dir.x * sin(th), cos(th), dir.y * sin(th))); wp = head + (r * q.x + u * q.y) * s; }
        else { q = mat2(cos(a), sin(a), -sin(a), cos(a)) * q; wp = head + (r * q.x + u * q.y) * s; }
        vW = wp; vK = k; vUv = vec2((k + position.x * 0.5 + 0.5) / 6.0, position.y * 0.5 + 0.5); vS = logoShadow(head) + cloudShade(iPos.xz) * 0.6;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uAtlas; uniform vec3 uSunC, uAmb; uniform float uSnow; varying vec2 vUv; varying float vK, vS; varying vec3 vW;
      void main(){ vec4 t = texture2D(uAtlas, vUv); if (t.a < 0.42) discard; vec3 c = t.rgb / t.a;
        c = c * (uSunC * 0.36 * (1.0 - clamp(vS, 0.0, 0.9)) + uAmb * 1.1);
        c = mix(c, vec3(0.80, 0.74, 0.86), uSnow * (vK > 4.5 ? 0.7 : 0.5)); gl_FragColor = vec4(c, 1.0); }`,
  })); flowers.frustumCulled = false; group.add(flowers);

  /* sol */
  const sg = new THREE.SphereGeometry(HILL.R, small ? 96 : 144, 56, 0, Math.PI * 2, 0, Math.PI * 0.42), p = sg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) + HILL.cz; p.setXYZ(i, x, groundY(x, z) - 0.03, z); }
  sg.computeVertexNormals();
  group.add(new THREE.Mesh(sg, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: 'varying vec3 vW, vN; void main(){ vW = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`uniform vec3 uSun, uHaze, uSunC, uAmb; uniform float uSnow, uTime; uniform vec4 uLogo; ${NOISE} varying vec3 vW, vN;
      void main(){ float n = vn(vW.xz * 0.45) * 0.5 + vn(vW.xz * 3.0) * 0.3 + vn(vW.xz * 18.0) * 0.2, st = vn(vec2(vW.x * 60.0, vW.z * 9.0));
        vec3 col = mix(vec3(0.006, 0.022, 0.004), vec3(0.045, 0.120, 0.016), n * 0.7 + st * 0.3); float dist = length(cameraPosition - vW);
        col = mix(col, vec3(0.090, 0.205, 0.026) * (0.7 + 0.5 * n), smoothstep(9.0, 16.0, dist));
        float diff = max(dot(normalize(vN), uSun), 0.0) * 0.8 + 0.2; vec3 c = col * (uSunC * 0.9 * diff + uAmb);
        c = mix(c, vec3(0.62, 0.60, 0.80), clamp(uSnow * 1.7 - (1.0 - n) * 0.8, 0.0, 1.0) * 0.8);
        c = mix(c, uHaze, smoothstep(9.0, 46.0, dist) * 0.4); gl_FragColor = vec4(c, 1.0); }`,
  })));
  return { group, grass, flowers, bladePos: concat(bladePos), bladeData: concat(bladeData), setDensity(k) { grass.forEach((m, i) => m.geometry.instanceCount = Math.round(m.userData.n * (i === 2 ? Math.min(1, k * 1.15) : k))); } };
}
function concat(a) { const o = new Float32Array(a.reduce((s, x) => s + x.length, 0)); let k = 0; for (const x of a) { o.set(x, k); k += x.length; } return o; }

/* les carrés de verre au-dessus de la colline */
export function buildTiles(U) {
  const g = new THREE.Group(), sq = (s, r) => { const S = new THREE.Shape(), h = s / 2; S.moveTo(-h + r, -h); S.lineTo(h - r, -h); S.absarc(h - r, -h + r, r, -Math.PI / 2, 0); S.lineTo(h, h - r); S.absarc(h - r, h - r, r, 0, Math.PI / 2); S.lineTo(-h + r, h); S.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI); S.lineTo(-h, -h + r); S.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5); return S; };
  const geo = new THREE.ExtrudeGeometry(sq(1, 0.2), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 8 }); geo.translate(0, 0, -0.06);
  const mat = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vN, vW; varying vec2 vP; void main(){ vP = position.xy; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`uniform vec3 uTop, uMid, uHor, uSun, uSunC; varying vec3 vN, vW; varying vec2 vP;
      void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.0) N = -N; float f = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        vec3 r = reflect(-V, N), env = mix(uHor, uTop, smoothstep(-0.1, 0.8, r.y)); float sp = pow(max(dot(r, uSun), 0.0), 60.0);
        vec2 a = abs(vP); float edge = smoothstep(0.455, 0.53, max(max(a.x, a.y), length(max(a - 0.35, 0.0)) + 0.35));   // tranche qui prend la lumière
        float sheen = smoothstep(0.12, 0.0, abs(vP.x * 0.8 + vP.y - 0.25)) * 0.07;
        vec3 c = env * (0.7 + f) + vec3(0.9, 0.95, 1.0) * (edge * 0.6 + sheen) + uSunC * sp * 0.6;
        gl_FragColor = vec4(c, clamp(0.13 + f * 0.6 + edge * 0.42 + sheen + sp, 0.0, 0.92)); }`,
  });
  [[-2.7, 1.75, -5, 0.72], [-2.15, 3.1, -7.5, 0.46], [3.2, 1.6, -4, 0.62], [2.7, 3.15, -8, 0.5], [-3.6, 0.9, -3, 0.32], [5.1, 2.6, -9.5, 0.95], [1.75, 0.62, -1.8, 0.2]].forEach(([x, y, z, s], i) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.setScalar(s); m.renderOrder = 5 - i * 0.01; m.userData = { y0: y, ph: i * 1.9, rx: 0.2 + (i % 3) * 0.14, ry: -0.5 + (i % 4) * 0.3 }; g.add(m);
  });
  g.userData.frame = t => g.children.forEach(m => { const u = m.userData; m.position.y = u.y0 + Math.sin(t * 0.6 + u.ph) * 0.09; m.rotation.set(u.rx + Math.sin(t * 0.35 + u.ph) * 0.12, u.ry + Math.sin(t * 0.28 + u.ph * 1.3) * 0.2, Math.sin(t * 0.3 + u.ph) * 0.06); });
  return g;
}
