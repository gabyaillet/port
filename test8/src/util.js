import * as THREE from 'three';
export const DEG = Math.PI / 180;
export const clamp01 = t => Math.min(1, Math.max(0, t));
export const ease = t => { t = clamp01(t); return t * t * (3 - 2 * t); };
export const span = (s, a, b) => clamp01((s - a) / (b - a));
export const smooth = (s, a, b) => ease((s - a) / (b - a));
export const mix = (a, b, t) => a + (b - a) * t;
export const damp = (dt, k) => 1 - Math.exp(-dt * k);
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// petite texture de bruit 256×256 qui se répète : sert au vent, aux taches de lumière, à la neige posée
export function noiseTexture() {
  const r = rng(3), d = new Uint8Array(256 * 256 * 4); for (let i = 0; i < d.length; i++) d[i] = r() * 256;
  const t = new THREE.DataTexture(d, 256, 256, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

// courbes de la scène : [position, valeur], cubique monotone (jamais de dépassement ni d'à-coup)
export function track(keys) {
  const n = keys.length, m = keys.map((_, i) => {
    if (i === 0 || i === n - 1) return 0;
    const a = (keys[i][1] - keys[i - 1][1]) / (keys[i][0] - keys[i - 1][0]), b = (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
    return a * b <= 0 ? 0 : 2 / (1 / a + 1 / b);
  });
  return s => {
    if (s <= keys[0][0]) return keys[0][1]; if (s >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0; while (s > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (s - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}
