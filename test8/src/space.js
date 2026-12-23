// L'espace : les étoiles viennent dessiner les bustes de Gabriel et d'Arthur, la souris les pousse, le logo les traverse.
// Têtes : gabriel = LeePerrySmith (CC BY 3.0, Infinite-Realities), arthur = Marble Bust 01 (Poly Haven, CC0).
import * as THREE from 'three';
import { rng } from './util.js';

export function buildBusts(trail, small) {
  const N = small ? 20000 : 42000, n = N * 2, r = rng(11);
  const u = { uT: { value: 0 }, uForm: { value: 0 }, uBreak: { value: 0 }, uAlpha: { value: 0 }, uPR: { value: 1 }, uSolo: { value: new THREE.Vector2(0, 0) }, uHead: { value: 0.9 }, uFigA: { value: new THREE.Vector3() }, uFigB: { value: new THREE.Vector3() }, uSpin: { value: new THREE.Vector2(0.32, -0.32) }, uHit: { value: new THREE.Vector3(0, 99, 0) }, tTrail: trail.uniform, uTexel: trail.uTexel };
  const aT = new Float32Array(n * 3), aS = new Float32Array(n * 3), aR = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    if (r() < 0.75) { const z = -14 - Math.pow(r(), 0.8) * 60, d = -z + 6.4, g = (r() + r() + r() + r()) / 2 - 1; aS.set([(r() * 2 - 1) * d * 1.1, (0.2 + g * 1.1) * d * 0.6, z], i * 3); }
    else { const k = r() * 2 - 1, a = r() * 6.2832, sq = Math.sqrt(1 - k * k), rad = 16 + Math.pow(r(), 0.8) * 70; aS.set([sq * Math.cos(a) * rad, k * rad, sq * Math.sin(a) * rad], i * 3); }
    aR.set([r(), 0.5, i < N ? 0 : 1, r()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(aT, 3)); g.setAttribute('aS', new THREE.BufferAttribute(aS, 3)); g.setAttribute('aR', new THREE.BufferAttribute(aR, 4));
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: /* glsl */`
      attribute vec3 aS; attribute vec4 aR; uniform float uT, uForm, uBreak, uAlpha, uPR, uHead; uniform vec3 uFigA, uFigB, uHit; uniform vec2 uSpin, uTexel, uSolo; uniform sampler2D tTrail;
      varying float vA; varying vec3 vC;
      mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
      float tr(vec2 q){ return texture2D(tTrail, q).r; }
      void main(){
        float isB = aR.z, cut = smoothstep(-1.5, -.95, position.y);
        vec3 bp = ry(mix(uSpin.x, uSpin.y, isB) + sin(uT * .23 + isB * 2.) * .1) * (position * uHead) + mix(uFigA, uFigB, isB);
        bp.y += sin(uT * .8 + isB * 2.1) * .025 - (1. - cut) * fract(uT * .04 + aR.w * 3.) * .9 * uHead;
        bp.x += (1. - cut) * (aR.x - .5) * .25 * uHead;
        float b = pow(smoothstep(.08, .9, aR.y), 1.35) * 1.25 * cut;
        float m = clamp(uForm * 1.6 - aR.x * .6, 0., 1.); m = m * m * (3. - 2. * m);
        vec3 swirl = vec3(sin(aR.w * 40. + uT * .6), cos(aR.x * 30. + uT * .5), sin(aR.w * 23. + aR.x * 17.)) * 1.2 * sin(3.14159 * m);
        vec3 p = mix(aS, bp, 1. - pow(1. - m, 3.)) + swirl * (1. - m) * 1.6;
        // le logo passe : chaque point part loin de l'impact, les plus proches d'abord
        vec3 dv = p - uHit; float dl = length(dv); vec3 rj = fract(vec3(aR.x * 91.7, aR.w * 57.3, aR.x * 13.1 + aR.w)) - .5;
        float br = clamp(uBreak * 1.5 - dl * .16, 0., 1.);
        p += (dv / max(dl, .001) + rj * 1.1) * (br * (.9 + 4.5 * aR.w)) + vec3(0., -1.8, 0.) * br * br;
        vec4 mv = modelViewMatrix * vec4(p, 1.), cp = projectionMatrix * mv; vec2 q = cp.xy / cp.w * .5 + .5;
        vec2 gr = vec2(tr(q + vec2(uTexel.x * 1.5, 0.)) - tr(q - vec2(uTexel.x * 1.5, 0.)), tr(q + vec2(0., uTexel.y * 1.5)) - tr(q - vec2(0., uTexel.y * 1.5)));
        float st = smoothstep(.03, .6, tr(q)) * uForm * m * (1. - br), gn = length(gr); vec2 dir = gn > 1e-4 ? -gr / gn : vec2(0.);
        mv.xy += (dir * (.45 + .9 * aR.x * aR.x) + rj.xy * .45) * st * .34; mv.z += st * (aR.w - .3) * .6;
        gl_Position = projectionMatrix * mv;
        float tw = .6 + .4 * sin(uT * (1.3 + aR.x * 2.6) + aR.w * 40.);
        vA = mix((.3 + .7 * aR.w * aR.w) * tw, max(b, .35 * (1. - m)), m) * uAlpha * (1. - br * br) * (1. + st * .5) * (1. - uSolo.x * step(.5, abs(isB - uSolo.y)));
        vC = mix(vec3(1.), mix(vec3(.72, .82, 1.), vec3(1., .86, .74), aR.x), .55 * (1. - .6 * m));
        gl_PointSize = min(4.5 * uPR, max(uPR * 1.4 * (1. - m), 1.75 * uPR * (6.4 / -mv.z) * (.65 + .7 * aR.w) * mix(1., .9, m)));
      }`,
    fragmentShader: 'varying float vA; varying vec3 vC; void main(){ float a = smoothstep(.5, .15, length(gl_PointCoord - .5)) * vA; if (a < .004) discard; gl_FragColor = vec4(vC * a, 1.); }',
  }));
  points.frustumCulled = false; points.visible = false; points.renderOrder = 2;
  return { points, u, k: 0, full: false, async load(url) { // 5 octets par point : 11+11+10 bits pour la place, 8 pour la lumière
    const b = await (await fetch(url)).arrayBuffer(), tot = b.byteLength / 10, P = new Uint32Array(b, 0, tot * 2), S = new Uint8Array(b, tot * 8);
    for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const o = k * tot + Math.floor(i * tot / N), v = P[o], j = k * N + i;
      aT.set([((v & 2047) / 2047 * 2 - 1) * 2.5, ((v >>> 11 & 2047) / 2047 * 2 - 1) * 2.5, ((v >>> 22) / 1023 * 2 - 1) * 2.5], j * 3); aR[j * 4 + 1] = S[o] / 255; }
    g.attributes.position.needsUpdate = g.attributes.aR.needsUpdate = true; this.full = true; } };
}

export function buildStars(small) {
  const N = small ? 1500 : 3000, pos = new Float32Array(N * 3), rr = new Float32Array(N), r = rng(5);
  for (let i = 0; i < N; i++) { const u = r() * 2 - 1, a = r() * 6.2832, s = Math.sqrt(1 - u * u); pos.set([s * Math.cos(a) * 900, u * 900, s * Math.sin(a) * 900], i * 3); rr[i] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
  const u = { uA: { value: 0 }, uT: { value: 0 }, uPR: { value: 1 } };
  const s = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: `attribute float aR; uniform float uA, uT, uPR; varying float vA; varying float vR;
      void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); vR = fract(aR * 17.); float up = smoothstep(-.12, .15, normalize(position).y);
        vA = uA * up * (.2 + .8 * aR * aR * aR) * (.65 + .35 * sin(uT * (1. + aR * 2.) + aR * 70.)); gl_PointSize = uPR * (1.1 + 2.2 * aR * aR * aR); }`,
    fragmentShader: 'varying float vA, vR; void main(){ float a = smoothstep(.5, .1, length(gl_PointCoord - .5)) * vA; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.75, .84, 1.), vec3(1., .9, .78), vR) * a, 1.); }' }));
  s.frustumCulled = false; s.visible = false; s.renderOrder = -9; return { points: s, u };
}
