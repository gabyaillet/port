// Trace de la souris : une petite image qui garde la force et le sens du geste, et s'efface en 1,5 s.
import * as THREE from 'three';
import { pass } from './clouds.js';
export function createTrail(renderer, w, h) {
  const o = { depthBuffer: false, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  let a = new THREE.WebGLRenderTarget(w, h, o), b = new THREE.WebGLRenderTarget(w, h, o), still = 9;
  const tex = { value: a.texture };
  const P = pass(/* glsl */`varying vec2 vUv; uniform sampler2D tOld; uniform vec2 uA, uB, uS; uniform float uR, uK, uDt; uniform vec4 uRect;
    void main(){ vec4 o = texture2D(tOld, vUv); float f = max(o.r - uDt / 1.5, 0.0);
      vec2 p = uRect.xy + vUv * uRect.zw, ab = uB - uA; float t = clamp(dot(p - uA, ab) / max(dot(ab, ab), 1e-5), 0.0, 1.0); vec2 d = p - uA - ab * t;
      float n = exp(-dot(d, d) / (uR * uR)) * uK; vec2 g = d / (length(d) + uR * 0.35) + (length(ab) > 1e-4 ? normalize(ab) * 0.8 : vec2(0.0));
      vec2 dir = mix(o.gb * 2.0 - 1.0, g, smoothstep(0.0, 0.5, n) * step(0.001, n)); float l = length(dir); if (l > 1.0) dir /= l;
      vec2 e = smoothstep(vec2(0.0), vec2(0.04), vUv) * smoothstep(vec2(1.0), vec2(0.96), vUv);
      gl_FragColor = vec4(max(f, n) * e.x * e.y, dir * 0.5 + 0.5, 1.0); }`,
    { tOld: { value: null }, uA: { value: new THREE.Vector2() }, uB: { value: new THREE.Vector2() }, uS: { value: new THREE.Vector2() }, uR: { value: 0.5 }, uK: { value: 0 }, uDt: { value: 0 }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) } });
  let prev = null; const u = P.uniforms;
  return {
    uniform: tex, get texture() { return tex.value; }, uTexel: { value: new THREE.Vector2(1 / w, 1 / h) }, rect: u.uRect.value,
    update(dt, pt, radius, strength, jump) {
      if (pt) still = 0; else still += dt; if (still > 1.8) { prev = null; return; } // plus rien à effacer : on ne dessine pas
      u.tOld.value = a.texture; u.uDt.value = dt; u.uK.value = pt ? strength : 0;
      if (pt) { u.uB.value.copy(pt); u.uA.value.copy(prev && prev.distanceTo(pt) < jump ? prev : pt); u.uR.value = radius; prev = (prev || new THREE.Vector2()).copy(pt); } else prev = null;
      P.render(renderer, b); [a, b] = [b, a]; tex.value = a.texture;
    },
  };
}
