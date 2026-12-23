// La neige : un volume de flocons qui suit la caméra, et les flocons qui écrivent les quatre services
// puis se posent un par un sur de vrais brins d'herbe.
import * as THREE from 'three';
import { BEND, EYE } from './hill.js';
import { rng, clamp01 } from './util.js';

const FRAG = /* glsl */`
  uniform sampler2D uDepth; uniform vec2 uRes; varying float vA, vS; varying vec3 vC;
  void main(){
    if (gl_FragCoord.z > texture2D(uDepth, gl_FragCoord.xy / uRes).r) discard;
    vec2 q = gl_PointCoord - .5; float d = length(q) * (1. + .08 * sin(atan(q.y, q.x) * 6. + vS * 40.) * step(6., vS));
    float a = smoothstep(.5, mix(.28, .02, clamp(vS / 26., 0., 1.)), d) * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
  }`;

export function buildSnow(U, trail, services, small) {
  const u = { uPx: { value: 1 }, uAlpha: { value: 0 }, uForm: { value: 0 }, uRel: { value: 0 }, uLand: { value: 0 }, uFall: { value: 0 }, uSea: { value: 38 }, uWarm: { value: 0 },
    uCam: { value: new THREE.Vector3() }, uR: { value: new THREE.Vector3(1, 0, 0) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uF: { value: new THREE.Vector3(0, 0, -1) },
    uW: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uWide: { value: 1 }, uZoom: { value: 0 }, tTrail: trail.uniform, uTexel: trail.uTexel, uDepth: { value: null }, uRes: { value: new THREE.Vector2() } };
  const mk = (N, attrs, vs, order) => { const g = new THREE.BufferGeometry(); for (const k in attrs) g.setAttribute(k, new THREE.BufferAttribute(attrs[k], attrs[k].length / N));
    const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, vertexShader: vs, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); p.frustumCulled = false; p.renderOrder = order; p.visible = false; return p; };

  /* 1. flocons de l'air (et, de jour sur la colline, un peu de pollen doré) */
  const AN = small ? 8000 : 22000, ap = new Float32Array(AN * 3), ar = new Float32Array(AN * 3), r = rng(21); for (let i = 0; i < AN * 3; i++) { ap[i] = r(); ar[i] = r(); }
  const air = mk(AN, { position: ap, aR: ar }, /* glsl */`
    attribute vec3 aR; uniform float uPx, uAlpha, uTime, uFall, uSea, uWarm; uniform vec3 uCam; varying float vA, vS; varying vec3 vC;
    const vec3 B = vec3(22., 13., 22.);
    void main(){
      float slow = mix(1., .12, uWarm); vec3 q = position * B;
      q.y -= uTime * (.7 + .7 * aR.x) * slow + uFall; q.x += uTime * .22 + sin(uTime * (.5 + aR.y) + aR.z * 30.) * .35; q.z += cos(uTime * (.4 + aR.z * .8) + aR.y * 30.) * .3;
      vec3 c = vec3(uCam.x, 0., uCam.z - 7.); q = mod(q - c, B) - B * .5;
      vec3 e = smoothstep(vec3(.5), vec3(.38), abs(q) / B), wp = q + vec3(uCam.x, uCam.y, uCam.z - 7.);
      vec4 mv = viewMatrix * vec4(wp, 1.); gl_Position = projectionMatrix * mv;
      float sz = (.020 + .032 * aR.x * aR.x) * uPx / max(-mv.z, .1) * mix(1., .5, uWarm); vS = min(sz, 34.);
      vA = uAlpha * smoothstep(uSea - 1., uSea - 5., wp.y) * e.x * e.y * e.z * smoothstep(.35, 1.2, -mv.z) * mix(.92, .3, clamp((sz - 6.) / 20., 0., 1.)) * min(1., sz / 1.6) * mix(1., step(aR.z, .07) * .8, uWarm);
      gl_PointSize = max(vS, 1.6); vC = mix(mix(vec3(.84, .83, .98), vec3(1., .97, .95), aR.y), vec3(1., .93, .62), uWarm);
    }`, 3);

  /* 2. les flocons des mots */
  const N = small ? 26000 : 72000, FS = 200, PAD = 28, wd = [], ratios = []; let area = 0;
  for (const S of services) {
    const cv = document.createElement('canvas'), x = cv.getContext('2d', { willReadFrequently: true }), font = () => { x.font = `400 ${FS}px "Bagel Fat One", sans-serif`; x.letterSpacing = `${FS * 0.02}px`; x.fillStyle = '#fff'; };
    font(); const M = x.measureText(S.name), ch = x.measureText('H').actualBoundingBoxAscent, base = Math.ceil(FS * 0.95) + PAD, W = cv.width = Math.ceil(M.width) + PAD * 2, H = cv.height = base + Math.ceil(FS * 0.3) + PAD;
    font(); x.fillText(S.name, PAD, base); const D = x.getImageData(0, 0, W, H).data, inside = [], at = (a, b) => a >= 0 && b >= 0 && a < W && b < H && D[(b * W + a) * 4 + 3] > 127;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (at(i, j)) { inside.push(i, j, 0); if (!at(i, j - 7)) inside.push(i, j, 1, i, j, 1); }
    wd.push({ W, inside, at, ch, base }); ratios.push((W - PAD * 2) / ch); area += inside.length;
  }
  const P = new Float32Array(N * 3), aW = new Float32Array(N * 4), aG = new Float32Array(N * 4), aB = new Float32Array(N * 4), aC = new Float32Array(N * 3), list = [], rr = rng(77);
  wd.forEach((o, k) => { const c = k === 3 ? N - list.length : Math.round(N * o.inside.length / area);
    for (let i = 0; i < c; i++) { const j = Math.floor(rr() * o.inside.length / 3) * 3, top = o.inside[j + 2], px = o.inside[j] + rr() - 0.5, py = o.inside[j + 1] - (top ? Math.pow(rr(), 1.6) * 12 : 0) + rr() - 0.5, z = (rr() - 0.5) * (top ? 0.12 : 0.2), gx = Math.round(px), gy = Math.round(py), E = 8;
      const l = (o.at(gx - E, gy) ? 0 : 0.5) + (o.at(gx, gy - E) ? 0 : 0.9) - (o.at(gx + E, gy) ? 0 : 0.5) - (o.at(gx, gy + E) ? 0 : 0.9);
      list.push([(px - o.W / 2) / o.ch, (o.base - o.ch / 2 - py) / o.ch, z, k, l]); } });
  list.sort((a, b) => a[2] - b[2]);
  return { u, air, ratios, setBlades(bp, bd) {
    const nb = bp.length / 3;
    for (let i = 0; i < N; i++) { const [x, y, z, k, l] = list[i]; P.set([x, y, z], i * 3); aW.set([k, rr(), rr(), rr()], i * 4); aC.set([clamp01(0.62 + l * 0.3 + z * 1.6 + (rr() - 0.5) * 0.16), rr(), rr()], i * 3);
      let b = 0; for (let q = 0; q < 10; q++) { b = Math.floor(rr() * nb); const d = EYE.z - bp[b * 3 + 2]; if (d > 0.7 && Math.abs(bp[b * 3]) < d * 0.75 + 0.3 && rr() < 3.2 / d) break; }
      aG.set([bp[b * 3], bp[b * 3 + 1], bp[b * 3 + 2], bd[b * 4 + 1]], i * 4); aB.set([bd[b * 4 + 3], 0.55 + 0.45 * Math.sqrt(rr()), rr(), rr()], i * 4); }
    this.words = mk(N, { position: P, aW, aG, aB, aC }, /* glsl */`
      ${BEND}
      attribute vec4 aW, aG, aB; attribute vec3 aC; uniform float uPx, uForm, uRel, uLand, uWide, uZoom; uniform vec3 uCam, uR, uUp, uF; uniform vec4 uW[4]; uniform sampler2D tTrail; uniform vec2 uTexel;
      varying float vA, vS; varying vec3 vC; float tr(vec2 q){ return texture2D(tTrail, q).r; }
      vec3 onBlade(){ float rnd = aB.x, h = aG.w, t = aB.y; vec2 b = bendAt(aG.xz, rnd) + vec2(cos(rnd * 40.), sin(rnd * 40.)) * .34; float L = length(b), th = clamp(L, .001, 1.5); vec2 dir = b / max(L, 1e-4);
        return aG.xyz + vec3(dir.x * (1. - cos(th * t)) / th * h, sin(th * t) / th * h, dir.y * (1. - cos(th * t)) / th * h); }
      void main(){
        vec4 w = uW[int(aW.x + .5)];
        // 1. des flocons de tout autour dérivent jusqu'à leur place
        float f = clamp((uForm * 1.95 - aW.y) / .95, 0., 1.), fe = f * f * (3. - 2. * f), sway = sin(uTime * (.7 + aW.z) + aW.w * 40.);
        vec2 lp = w.xy + position.xy * w.z; float an = aW.z * 6.2832 + (1. - fe) * 1.4, far = (.25 + 1.9 * aW.w * aW.w) * (1. - fe);
        lp += vec2(cos(an) * 1.5, sin(an)) * far + vec2(sway * .1, .12 * sway) * (1. - fe);
        vec3 word = uCam + uR * lp.x + uUp * lp.y + uF * (7. - position.z * w.z + (aC.y - .5) * 2.5 * (1. - fe));
        // 2. la lettre se défait, le flocon flotte autour de nous
        float rl = clamp(uRel * 1.7 - aW.z * .45 - (1. - aW.y) * .25, 0., 1.); rl = rl * rl * (3. - 2. * rl);
        vec3 drift = uCam + vec3((aB.z - .5) * 15. * uWide, (aB.w - .38) * 9., -2.4 - 12. * aW.w) + vec3(sway * .4, sin(uTime * .5 + aW.w * 20.) * .2, cos(uTime * .6 + aB.z * 30.) * .3);
        vec3 p = mix(word, drift, rl); p.y -= sin(3.14159 * rl) * (.8 + aW.w);
        // 3. il se pose sur son brin ; la souris soulève la poudre
        float ld = clamp(uLand * 1.6 - aB.z * .6, 0., 1.), le = 1. - pow(1. - ld, 2.2);
        if (ld > 0.) { p = mix(p, onBlade(), le); p.x += sin(ld * 9. + aW.w * 30.) * .25 * (1. - ld) * ld * 3.;
          p += vec3((aW.z - .5) * .5, .18 + .5 * aW.w, (aB.w - .5) * .5) * smoothstep(.1, .8, texture2D(uField, (aG.xz - uFieldB.xy) * uFieldB.zw).r) * le; }
        vec4 mv = viewMatrix * vec4(p, 1.); float held = fe * (1. - rl) * (1. - uZoom);
        if (held > .01) { vec4 cp = projectionMatrix * mv; vec2 q = cp.xy / cp.w * .5 + .5; vec2 gr = vec2(tr(q + vec2(uTexel.x * 1.5, 0.)) - tr(q - vec2(uTexel.x * 1.5, 0.)), tr(q + vec2(0., uTexel.y * 1.5)) - tr(q - vec2(0., uTexel.y * 1.5)));
          float st = smoothstep(.05, .7, tr(q)) * held, gn = length(gr); vec2 dir = gn > 1e-4 ? -gr / gn : vec2(0.);
          mv.xy += (dir * (.3 + .9 * aW.z * aW.z) + (vec2(aC.y, aC.z) - .5) * .6) * st * .42; mv.z += st * (aW.w - .3) * .6; }
        gl_Position = projectionMatrix * mv;
        float sz = mix(mix(.015 + .012 * aC.y, 0.011 + .015 * aC.y * aC.y, max(rl, 1. - fe)), .009 + .010 * aC.y, le), spx = sz * uPx / max(-mv.z, .1); vS = min(spx, 26.);
        vA = mix(smoothstep(.08, .75, f) * w.w, .62, rl * (1. - le)) * smoothstep(.3, 1., -mv.z) * mix(1., .4, clamp((spx - 9.) / 16., 0., 1.)) * min(1., spx / 1.5);
        float lit = mix(aC.x, .8 + .2 * aC.z, max(rl, 1. - fe)); vC = mix(vec3(.55, .50, .76), vec3(1., .975, .95), lit); vC = mix(vC, mix(vec3(.70, .66, .84), vec3(1., .93, .88), aC.z), le);
        gl_PointSize = max(vS, 1.5);
      }`, 4);
    return this.words; } };
}
