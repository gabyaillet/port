# NOA ELLSWORTH, a portrait in 66,000 dots: exact recreation prompt

Build a one-screen portfolio for a fictional artist, **Noa Ellsworth**, who "grows quiet things with AI". The idea that drives everything: **the page is a single portrait made of 66,000 points of light, and your mouse is the lamp**. The dots first form a loading ring, then fly into place and become a bust wearing a visor, with leaves in the hair. Move the light and the face turns to look at it.

Nothing else competes with the portrait: name on the left, one line on the right, a hint at the bottom.

## Deliverable
- One `index.html`, CSS and JS inline. Three.js 0.170 through an import map, with `GLTFLoader` and `MeshSurfaceSampler`.
- Must work inside a same-origin iframe, with zero console errors, and at 844 x 390.

## How it is built
1. **Dots.** Sample five times too many points on the mesh, then keep an even density with a voxel cap (0.022 units). The visor is drawn by hand on a height map of the face. Leaves are separated by position and get their own share of dots.
2. **Relief.** For each dot, compare it with its neighbours within 0.03 units: ridges get brighter, hollows darker, thin parts let light through. This is what makes the face readable without any surface.
3. **Assembly.** Each dot leaves a ring that matches the loader exactly, with its own delay, and eases into place.
4. **Light.** One moving lamp, a faint key light, a thin rim, additive blending, soft round dots of uneven size. A band of light crosses the portrait from time to time.
5. **Loader.** 96 dots in a circle with a three-digit count that follows the real download.

## Look
Night `#0f110d`, paper `#f0e5c8`, dots `#c9d4b8`, visor `#7fa8a3`, muted `#7f8a6a`. Geist, Geist Mono for the count and the hint, Instrument Serif for the logo: put the three woff2 files in `fonts/`.

## Assets
`MODEL_URL` is a bust from the original demo. **Use your own GLB**: one single mesh, head and shoulders, facing +Z, about one unit high, and adjust the visor numbers to its eyes.

## Reference code
This is the working source. Rebuild from it exactly, then adapt the content to the person the site is for.

### index.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Noa Ellsworth</title>
<meta name="description" content="A point cloud portrait of a botanist, built from 66,000 dots. Move the light.">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<style>
@font-face{font-family:"Geist";src:url(fonts/geist.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:"Geist Mono";src:url(fonts/geist-mono.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url(fonts/instrument-serif.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
:root{
  --color-night:#0f110d;--color-paper:#f0e5c8;--color-dots:#c9d4b8;--color-tech:#7fa8a3;--color-muted:#7f8a6a;
  --color-surface:#fff;--color-ink:#111;--color-line:#1111111a;
  --font-sans:"Geist",ui-sans-serif,system-ui,sans-serif;
  --font-mono:"Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  --font-serif:"Instrument Serif",Georgia,"Times New Roman",serif;
  --ease:cubic-bezier(0.22,1,0.36,1);
}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--color-night)}
body{font-family:var(--font-sans);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}

.page{position:fixed;inset:0;overflow:hidden;background:var(--color-night);color:var(--color-paper);cursor:crosshair;touch-action:none}
.page[data-phase="ready"]{cursor:none}
.page::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.7 -0.6'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  filter:invert(1);opacity:.05}

.stage{position:absolute;inset:0}
.stage canvas{width:100%;height:100%;display:block}

.loader{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;transition:opacity .5s .15s}
.page[data-phase="ready"] .loader{opacity:0}
.loader svg{position:absolute;top:50%;left:50%;width:220px;height:220px;translate:-50% -50%;overflow:visible}
.loader circle{fill:color-mix(in srgb,var(--color-paper) 18%,transparent);r:1.6px;transition:fill .25s,r .25s}
.loader circle[data-on]{fill:var(--color-paper);r:2.2px}
.loader__count{position:absolute;top:50%;left:50%;translate:-50% -60%;font-family:var(--font-mono);font-size:34px;letter-spacing:.02em;font-variant-numeric:tabular-nums;white-space:nowrap}
.loader__label{position:absolute;top:50%;left:50%;translate:-50% 26px;font-family:var(--font-mono);font-size:11px;text-transform:uppercase;letter-spacing:.12em;opacity:.5;white-space:nowrap}

.logo,.name,.tagline,.hint{position:absolute;margin:0;opacity:0;transition:opacity .9s,translate .9s var(--ease)}
.name,.tagline{font-family:var(--font-sans);font-weight:400;font-size:clamp(17px,1.6vw,24px);letter-spacing:-.01em;top:50%;translate:0 calc(10px - 50%)}
.name{left:clamp(20px,4vw,64px)}
.tagline{right:clamp(20px,4vw,64px);color:var(--color-muted);transition-delay:.12s}
.page[data-phase="ready"] .name,.page[data-phase="ready"] .tagline{opacity:1;translate:0 -50%}
.logo{font-family:var(--font-serif);font-size:26px;color:inherit;text-decoration:none;top:20px;left:clamp(20px,4vw,64px)}
.page[data-phase="ready"] .logo{opacity:.9}
.page[data-phase="ready"] .logo:hover,.page[data-phase="ready"] .logo:focus-visible{opacity:1;text-decoration:underline;text-underline-offset:4px}
.hint{font-family:var(--font-mono);font-size:11px;text-transform:uppercase;letter-spacing:.12em;white-space:nowrap;bottom:22px;left:50%;translate:-50% 10px;transition-delay:.5s}
.page[data-phase="ready"] .hint{opacity:.45;translate:-50% 0}

.pill{position:fixed;bottom:20px;left:20px;z-index:7;background:var(--color-surface);color:var(--color-ink);font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;padding:8px 12px;border-radius:6px;text-decoration:none;
  box-shadow:0 0 0 1px var(--color-line),0 10px 24px -12px #0006;animation:pill-in .6s var(--ease) 4s both}
@keyframes pill-in{0%{opacity:0;transform:translateY(8px)}}

@media (max-width:700px){
  .name,.tagline{font-size:16px;top:72px;translate:0 10px}
  .page[data-phase="ready"] .name,.page[data-phase="ready"] .tagline{translate:0 0}
  .hint{bottom:60px}
}
@media (max-width:600px){
  .pill{padding:6px 9px;font-size:11px;bottom:12px;left:auto;right:12px}
}
@media (prefers-reduced-motion:reduce){
  .loader,.logo,.name,.tagline,.hint{transition:none}
  .pill{animation:none}
}
</style>
<script type="importmap">
{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}
</script>
</head>
<body>
<main class="page" data-phase="loading">
  <div class="stage" aria-hidden="true"></div>
  <div class="loader" role="progressbar" aria-label="Loading the dots" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
    <svg viewBox="-110 -110 220 220" aria-hidden="true"></svg>
    <span class="loader__count">000</span>
    <span class="loader__label">66,000 dots</span>
  </div>
  <a class="logo" href="./">Noa.</a>
  <h1 class="name">Noa Ellsworth</h1>
  <p class="tagline">Grows quiet things with AI</p>
  <p class="hint">Move the light</p>
  <a class="pill" href="#">How this page was made →</a>
</main>

<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

const MODEL_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb';
const N = 66000;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAN15 = Math.tan(15 * Math.PI / 180);

const page = document.querySelector('.page');
const stage = page.querySelector('.stage');
const loaderEl = page.querySelector('.loader');
const ringSvg = loaderEl.querySelector('svg');
const countEl = loaderEl.querySelector('.loader__count');
const labelEl = loaderEl.querySelector('.loader__label');

/* ---------- loader ring ---------- */
const SVGNS = 'http://www.w3.org/2000/svg';
const ringDots = [];
for (let i = 0; i < 96; i++) {
  const a = (i / 96) * Math.PI * 2 - Math.PI / 2;
  const c = document.createElementNS(SVGNS, 'circle');
  c.setAttribute('cx', (Math.round(92 * Math.cos(a) * 100) / 100).toString());
  c.setAttribute('cy', (Math.round(92 * Math.sin(a) * 100) / 100).toString());
  c.setAttribute('r', '1.6');
  ringSvg.appendChild(c);
  ringDots.push(c);
}
function setProgress(p) {
  p = Math.max(0, Math.min(1, p));
  const pct = Math.round(p * 100);
  countEl.textContent = String(pct).padStart(3, '0');
  loaderEl.setAttribute('aria-valuenow', String(pct));
  for (let i = 0; i < 96; i++) {
    if (i / 96 < p) ringDots[i].setAttribute('data-on', '');
    else ringDots[i].removeAttribute('data-on');
  }
}

async function download(url) {
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = Number(res.headers.get('content-length')) || 0;
  if (!res.body) { const b = await res.arrayBuffer(); setProgress(0.99); return b; }
  const reader = res.body.getReader();
  const chunks = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value); got += value.length;
    setProgress(total ? Math.min(0.99, got / total) : Math.min(0.95, got / 1.5e6));
  }
  const out = new Uint8Array(got); let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out.buffer;
}

/* ---------- dots from the model ---------- */
function rng() { return Math.random(); }

function buildDots(gltf) {
  let mesh = null;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o => { if (!mesh && o.isMesh) mesh = o; });
  if (!mesh) throw new Error('No mesh');
  const geom = mesh.geometry.clone();
  geom.applyMatrix4(mesh.matrixWorld);
  if (!geom.attributes.normal) geom.computeVertexNormals();
  const sampler = new MeshSurfaceSampler(new THREE.Mesh(geom)).build();

  // candidates
  const M = 5 * N;
  const cp = new Float32Array(M * 3), cn = new Float32Array(M * 3);
  const _p = new THREE.Vector3(), _n = new THREE.Vector3();
  let bx0 = Infinity, by0 = Infinity, bz0 = Infinity, bx1 = -Infinity, by1 = -Infinity, bz1 = -Infinity;
  for (let i = 0; i < M; i++) {
    sampler.sample(_p, _n);
    _n.normalize();
    cp[i * 3] = _p.x; cp[i * 3 + 1] = _p.y; cp[i * 3 + 2] = _p.z;
    cn[i * 3] = _n.x; cn[i * 3 + 1] = _n.y; cn[i * 3 + 2] = _n.z;
    if (_p.x < bx0) bx0 = _p.x; if (_p.x > bx1) bx1 = _p.x;
    if (_p.y < by0) by0 = _p.y; if (_p.y > by1) by1 = _p.y;
    if (_p.z < bz0) bz0 = _p.z; if (_p.z > bz1) bz1 = _p.z;
  }

  // output (model units first)
  const P = new Float32Array(N * 3), Nr = new Float32Array(N * 3), part = new Float32Array(N);
  let k = 0;
  const push = (x, y, z, nx, ny, nz, pt) => {
    P[k * 3] = x; P[k * 3 + 1] = y; P[k * 3 + 2] = z;
    Nr[k * 3] = nx; Nr[k * 3 + 1] = ny; Nr[k * 3 + 2] = nz;
    part[k] = pt; k++;
  };

  /* visor: face height map */
  const HX0 = -0.32, HY0 = 0.2, HC = 0.01, HW = 64, HH = 25;
  const hmap = new Float32Array(HW * HH).fill(-Infinity);
  for (let i = 0; i < M; i++) {
    const x = cp[i * 3], y = cp[i * 3 + 1], z = cp[i * 3 + 2];
    if (cn[i * 3 + 2] < 0.2 || x < -0.32 || x > 0.32 || y < 0.2 || y > 0.45) continue;
    const gx = Math.min(HW - 1, Math.floor((x - HX0) / HC)), gy = Math.min(HH - 1, Math.floor((y - HY0) / HC));
    const id = gy * HW + gx;
    if (z > hmap[id]) hmap[id] = z;
  }
  const faceH = (x, y) => {
    const gx = Math.floor((x - HX0) / HC), gy = Math.floor((y - HY0) / HC);
    let m = -Infinity;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const xx = gx + i, yy = gy + j;
      if (xx < 0 || yy < 0 || xx >= HW || yy >= HH) continue;
      const v = hmap[yy * HW + xx]; if (v > m) m = v;
    }
    return m;
  };
  const W = 0.215, CL = 0.028;
  const top = x => 0.378 - 0.022 * (x / W) ** 2;
  const low = x => 0.282 + 0.032 * Math.exp(-((x / 0.034) ** 2)) + 0.026 * (x / W) ** 4;
  let front = -Infinity;
  for (let x = -0.06; x <= 0.0601; x += 0.01) for (let y = 0.30; y <= 0.3601; y += 0.01) front = Math.max(front, faceH(x, y));
  front += CL;
  let wrap = Infinity;
  for (let x = -W; x <= W + 1e-6; x += 0.01) {
    if (Math.abs(x) < 0.05) continue;
    let need = -Infinity;
    for (let y = low(x); y <= top(x) + 1e-6; y += 0.01) need = Math.max(need, faceH(x, y));
    need = Math.max(need, faceH(x, top(x)));
    if (!isFinite(need)) continue;
    wrap = Math.min(wrap, (front - need - 0.7 * CL) / (x * x));
  }
  if (!isFinite(front) || !(wrap > 0) || !isFinite(wrap)) { wrap = 2.4; if (!isFinite(front)) front = 0.42; }
  const zAt = x => front - wrap * x * x;
  const J = () => (rng() - 0.5) * 0.003;
  const visorDot = (x, y, dz, pt) => {
    const nx = 2 * wrap * x, l = Math.hypot(nx, 1);
    push(x + J(), y + J(), zAt(x) + dz + J(), nx / l, 0, 1 / l, pt);
  };
  for (let i = 0; i < 950; i++) { const x = (rng() * 2 - 1) * W; visorDot(x, top(x) - rng() * rng() * 0.016, 0.004, 3); }
  for (let i = 0; i < 380; i++) { const x = (rng() * 2 - 1) * W; visorDot(x, low(x), 0.002, 3); }
  for (const s of [-1, 1]) for (let i = 0; i < 70; i++) { const x = s * W; visorDot(x, low(x) + rng() * (top(x) - low(x)), 0, 3); }
  for (let i = 0; i < 1500; i++) { const x = (rng() * 2 - 1) * W; visorDot(x, low(x) + rng() * (top(x) - low(x)), 0, 4); }
  for (const s of [-1, 1]) for (let i = 0; i < 70; i++) {
    const t = rng();
    const nx = 2 * wrap * s * W, l = Math.hypot(nx, 1);
    push(s * (W + 0.03 * t) + J(), top(s * W) - 0.008 + J(), zAt(s * W) - 0.15 * t + J(), nx / l, 0, 1 / l, 3);
  }

  /* leaves */
  const isLeaf = i => {
    const x = cp[i * 3], y = cp[i * 3 + 1], z = cp[i * 3 + 2];
    return x > 0.13 && y > 0.6 && (x - 0.02) ** 2 + (z + 0.06) ** 2 > 0.035;
  };
  const leafIdx = [], bustIdx = [];
  for (let i = 0; i < M; i++) (isLeaf(i) ? leafIdx : bustIdx).push(i);
  const leafKeep = Math.min(Math.ceil(leafIdx.length * 0.6), N - k);
  for (let j = 0; j < leafKeep; j++) {
    const i = leafIdx[j];
    push(cp[i * 3], cp[i * 3 + 1], cp[i * 3 + 2], cn[i * 3], cn[i * 3 + 1], cn[i * 3 + 2], 2);
  }

  /* bust: voxel-capped even density */
  const need = N - k;
  const V = 0.022;
  const vx = Math.floor((bx1 - bx0) / V) + 1, vy = Math.floor((by1 - by0) / V) + 1, vz = Math.floor((bz1 - bz0) / V) + 1;
  const vox = i => Math.floor((cp[i * 3] - bx0) / V) + vx * (Math.floor((cp[i * 3 + 1] - by0) / V) + vy * Math.floor((cp[i * 3 + 2] - bz0) / V));
  const counts = new Int32Array(vx * vy * vz);
  const vid = new Int32Array(bustIdx.length);
  let maxC = 0;
  for (let j = 0; j < bustIdx.length; j++) { const v = vox(bustIdx[j]); vid[j] = v; if (++counts[v] > maxC) maxC = counts[v]; }
  const nonzero = counts.filter(c => c > 0);
  const capSum = cap => { let s = 0; for (const c of nonzero) s += Math.min(c, cap); return s; };
  let lo = 1, hi = maxC;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (capSum(mid) >= 1.8 * need) hi = mid; else lo = mid + 1; }
  const cap = lo;
  const used = new Int32Array(counts.length);
  const pool = [];
  for (let j = 0; j < bustIdx.length; j++) if (used[vid[j]]++ < cap) pool.push(bustIdx[j]);
  for (let j = pool.length - 1; j > 0; j--) { const r = Math.floor(rng() * (j + 1)); const t = pool[j]; pool[j] = pool[r]; pool[r] = t; }
  for (let j = 0; j < need && j < pool.length; j++) {
    const i = pool[j];
    push(cp[i * 3], cp[i * 3 + 1], cp[i * 3 + 2], cn[i * 3], cn[i * 3 + 1], cn[i * 3 + 2], 1);
  }
  const count = k;

  /* depth values: ridge + thin (model units) */
  const R = 0.03, H = M >> 1;
  const gx = Math.floor((bx1 - bx0) / R) + 1, gy = Math.floor((by1 - by0) / R) + 1, gz = Math.floor((bz1 - bz0) / R) + 1;
  const cellOf = (x, y, z) => {
    const a = Math.floor((x - bx0) / R), b = Math.floor((y - by0) / R), c = Math.floor((z - bz0) / R);
    return [a, b, c];
  };
  const cstart = new Int32Array(gx * gy * gz + 1);
  const ccell = new Int32Array(H);
  for (let i = 0; i < H; i++) { const [a, b, c] = cellOf(cp[i * 3], cp[i * 3 + 1], cp[i * 3 + 2]); const id = a + gx * (b + gy * c); ccell[i] = id; cstart[id + 1]++; }
  for (let i = 0; i < gx * gy * gz; i++) cstart[i + 1] += cstart[i];
  const fill = cstart.slice(0, -1), sorted = new Int32Array(H);
  for (let i = 0; i < H; i++) sorted[fill[ccell[i]]++] = i;
  const ridge = new Float32Array(count), cnt = new Float32Array(count);
  const R2 = R * R;
  for (let d = 0; d < count; d++) {
    const px = P[d * 3], py = P[d * 3 + 1], pz = P[d * 3 + 2];
    const [a, b, c] = cellOf(px, py, pz);
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (let cc = c - 1; cc <= c + 1; cc++) { if (cc < 0 || cc >= gz) continue;
      for (let bb = b - 1; bb <= b + 1; bb++) { if (bb < 0 || bb >= gy) continue;
        for (let aa = a - 1; aa <= a + 1; aa++) { if (aa < 0 || aa >= gx) continue;
          const id = aa + gx * (bb + gy * cc);
          for (let s = cstart[id], e = cstart[id + 1]; s < e; s++) {
            const i = sorted[s];
            const dx = cp[i * 3] - px, dy = cp[i * 3 + 1] - py, dz = cp[i * 3 + 2] - pz;
            if (dx * dx + dy * dy + dz * dz > R2) continue;
            sx += dx; sy += dy; sz += dz; n++;
          }
        }
      }
    }
    cnt[d] = n;
    ridge[d] = n ? -((sx / n) * Nr[d * 3] + (sy / n) * Nr[d * 3 + 1] + (sz / n) * Nr[d * 3 + 2]) / R : 0;
  }
  const absR = Float32Array.from(ridge, Math.abs).sort();
  const p90 = absR[Math.floor(count * 0.9)] || 1;
  const medC = Float32Array.from(cnt).sort()[count >> 1] || 1;
  const shade = new Float32Array(count * 2);
  for (let d = 0; d < count; d++) {
    shade[d * 2] = Math.max(-1, Math.min(1, ridge[d] / p90));
    shade[d * 2 + 1] = Math.max(0, Math.min(1, 1 - cnt[d] / (0.55 * medC)));
  }

  /* to world */
  let gMin = Infinity, gMax = -Infinity;
  const rand = new Float32Array(count);
  for (let d = 0; d < count; d++) {
    P[d * 3] *= 2.8; P[d * 3 + 1] = P[d * 3 + 1] * 2.8 - 0.68; P[d * 3 + 2] *= 2.8;
    rand[d] = rng();
    if (part[d] > 1) { gMin = Math.min(gMin, P[d * 3]); gMax = Math.max(gMax, P[d * 3]); }
  }
  geom.dispose();
  return { count, P, Nr, part, shade, rand, gMin, gMax };
}

/* ---------- shaders ---------- */
const BUST_VS = /* glsl */`
uniform float uTime, uAssemble, uSize, uGlint, uShine, uRingRadius;
uniform vec2 uHead;
uniform vec3 uLight, uRingCenter;
attribute float aRand, aPart;
attribute vec2 aShade;
varying float vB, vA, vShine, vGlint, vLens;
mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
void main(){
  float head = smoothstep(-1.3, -0.6, position.y);
  mat3 R = rotY(uHead.x * (0.25 + 0.75 * head)) * rotX(uHead.y * head);
  vec3 piv = vec3(0., -1., 0.);
  vec3 home = R * (position - piv) + piv;
  vec3 n = normalize(R * normal);
  vec3 turned = home;
  home += n * sin(uTime * 1.4 + aRand * 60.) * 0.006;

  float r2 = fract(sin(aRand * 91.7) * 43758.5453);
  float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0., 1.);
  float e = t < 0.5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.;
  float ang = aRand * 6.28318530718;
  float rr = uRingRadius * (1. + (r2 - 0.5) * 0.06);
  vec3 start = uRingCenter + vec3(sin(ang) * rr, cos(ang) * rr, 0.);
  vec3 pos = mix(start, home, e)
    + vec3(sin(aRand * 40. + uTime * 0.3), cos(aRand * 31.), 0.9 + r2 * 1.4) * sin(e * 3.14159265) * 0.45;

  vec3 toL = uLight - pos;
  float lit = max(dot(n, normalize(toL)), 0.) / (1. + dot(toL, toL) * 0.32);
  float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.);
  float facing = normalize(normalMatrix * n).z;
  float rim = pow(1. - abs(facing), 3.);

  float b = 0.3 + key * 0.22 + lit * 1.5 + rim * 0.14;
  b *= mix(0.55, 1., smoothstep(-0.3, 0.25, facing));
  float ridge = aShade.x, thin = aShade.y;
  b *= ridge > 0. ? 1. + ridge * 0.7 : 1. + ridge * 0.5;
  b += thin * (0.26 + key * 0.3);

  float leaf = step(1.5, aPart) * step(aPart, 2.5);
  float visor = step(2.5, aPart);
  float lens = step(3.5, aPart);
  b *= mix(1., 0.9, leaf);
  b *= mix(1., 0.78, visor);
  b *= mix(1., 0.7, lens);
  b *= 0.7 + r2 * 0.5;

  float glint = (leaf + visor) * (1. - smoothstep(0., 0.09, abs(position.x - uGlint)));
  b += glint * 1.2;
  float band = turned.y - turned.x * 0.5 - uShine;
  float shine = exp(-band * band * 4.);
  b += shine * 1.3;

  vB = b; vA = mix(0.75, 1., e); vShine = shine; vGlint = glint; vLens = lens;
  vec4 mv = modelViewMatrix * vec4(pos, 1.);
  gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1. + shine * 0.6) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const BUST_FS = /* glsl */`
uniform vec3 uInk, uBlue, uCream;
varying float vB, vA, vShine, vGlint, vLens;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  float a = exp(-16. * r2) * vA;
  vec3 ink = mix(uInk, uCream, vShine * 0.6);
  ink = mix(ink, uBlue, 0.6 * vLens);
  ink = mix(ink, uBlue, vGlint * 0.7);
  gl_FragColor = vec4(ink * vB * a, 1.);
}`;
const LIGHT_VS = /* glsl */`
uniform float uOn, uDpr;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_PointSize = 240. * uDpr * uOn / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const LIGHT_FS = /* glsl */`
uniform float uOn;
void main(){
  float r = length(gl_PointCoord - 0.5) * 2.;
  if (r > 1.) discard;
  float core = 1. - smoothstep(0.08, 0.14, r);
  float glow = exp(-4. * r) * 0.45 + exp(-12. * r) * 0.7;
  gl_FragColor = vec4(vec3(core + glow) * uOn, 1.);
}`;
const DUST_VS = /* glsl */`
uniform float uTime, uDpr, uOn;
attribute float aRand;
varying float vB;
void main(){
  vec3 p = position;
  p.y = mod(p.y + 6. + uTime * (0.03 + aRand * 0.05), 12.) - 6.;
  p.x += sin(uTime * 0.2 + aRand * 40.) * 0.15;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_PointSize = 22. * uDpr * (0.5 + aRand) / -mv.z;
  gl_Position = projectionMatrix * mv;
  vB = (0.1 + aRand * 0.18) * uOn;
}`;
const DUST_FS = /* glsl */`
uniform vec3 uInk;
varying float vB;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  gl_FragColor = vec4(uInk * vB * exp(-16. * r2), 1.);
}`;

const hexV = h => new THREE.Vector3(((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255);

/* ---------- start ---------- */
let failed = false;
function fail(err) {
  if (failed) return; failed = true;
  console.warn(err);
  countEl.textContent = 'Could not load';
  labelEl.textContent = 'Refresh to try again';
}

async function main() {
  setProgress(0);
  const buf = await download(MODEL_URL);
  const gltf = await new GLTFLoader().parseAsync(buf, '');
  const D = buildDots(gltf);
  setProgress(1);
  if (!REDUCE) await new Promise(r => setTimeout(r, 380));
  start(D);
}

function start(D) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x0f110d, 1);
  stage.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const target = new THREE.Vector3(0, -0.15, 0);

  const common = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  // bust
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(D.P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(D.Nr, 3));
  g.setAttribute('aRand', new THREE.BufferAttribute(D.rand, 1));
  g.setAttribute('aPart', new THREE.BufferAttribute(D.part, 1));
  g.setAttribute('aShade', new THREE.BufferAttribute(D.shade, 2));
  const U = {
    uTime: { value: 0 }, uAssemble: { value: REDUCE ? 1 : 0 }, uSize: { value: 26 * dpr },
    uGlint: { value: -9 }, uShine: { value: 99 }, uHead: { value: new THREE.Vector2() },
    uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) },
    uRingCenter: { value: new THREE.Vector3(0, -0.15, 0) }, uRingRadius: { value: 1 },
    uInk: { value: hexV(0xc9d4b8) }, uBlue: { value: hexV(0x7fa8a3) }, uCream: { value: hexV(0xf0e5c8) },
  };
  const bust = new THREE.Points(g, new THREE.ShaderMaterial({ ...common, uniforms: U, vertexShader: BUST_VS, fragmentShader: BUST_FS }));
  bust.frustumCulled = false;
  scene.add(bust);

  // light
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3));
  const LU = { uOn: { value: REDUCE ? 1 : 0 }, uDpr: { value: dpr } };
  const light = new THREE.Points(lg, new THREE.ShaderMaterial({ ...common, uniforms: LU, vertexShader: LIGHT_VS, fragmentShader: LIGHT_FS }));
  light.frustumCulled = false;
  light.position.copy(U.uLight.value);
  scene.add(light);

  // dust
  const DN = 900, dp = new Float32Array(DN * 3), dr = new Float32Array(DN);
  for (let i = 0; i < DN; i++) {
    dp[i * 3] = -9 + Math.random() * 18; dp[i * 3 + 1] = -6 + Math.random() * 12; dp[i * 3 + 2] = -6 + Math.random() * 8;
    dr[i] = Math.random();
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  dg.setAttribute('aRand', new THREE.BufferAttribute(dr, 1));
  const DU = { uTime: U.uTime, uDpr: { value: dpr }, uOn: { value: REDUCE ? 1 : 0 }, uInk: U.uInk };
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({ ...common, uniforms: DU, vertexShader: DUST_VS, fragmentShader: DUST_FS }));
  dust.frustumCulled = false;
  scene.add(dust);

  function resize() {
    const w = innerWidth, h = innerHeight, aspect = w / h;
    const dist = Math.max(2.35 / TAN15, 1.7 / (TAN15 * aspect));
    camera.aspect = aspect;
    camera.position.set(0, -0.15, dist);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    U.uRingRadius.value = 92 * (2 * dist * TAN15 / h);
  }
  resize();
  addEventListener('resize', resize);

  // pointer
  const ndc = new THREE.Vector2();
  const hit = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  let pointerOn = false, touchTimer = 0;
  function onPointer(e) {
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    pointerOn = true;
    clearTimeout(touchTimer);
    if (e.pointerType === 'touch') touchTimer = setTimeout(() => { pointerOn = false; }, 1500);
  }
  page.addEventListener('pointermove', onPointer);
  page.addEventListener('pointerdown', onPointer);
  document.documentElement.addEventListener('pointerleave', () => { pointerOn = false; });
  addEventListener('blur', () => { pointerOn = false; });

  const head = new THREE.Vector2();
  const lightTarget = new THREE.Vector3();
  let lightOn = LU.uOn.value, dustOn = DU.uOn.value;
  const clock = new THREE.Clock();
  let t = 0, ready = false;
  const ease = (dt, rate) => 1 - Math.exp(-dt * rate);

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    const asm = REDUCE ? 1 : Math.min(1, t / 2.6);
    U.uAssemble.value = asm;
    U.uTime.value = REDUCE ? 0 : t;
    const tt = U.uTime.value;

    if (!ready && asm > 0.55) { ready = true; page.dataset.phase = 'ready'; }

    if (REDUCE) { lightOn = 1; dustOn = 1; }
    else {
      lightOn += (Math.min(1, 1.6 * asm) - lightOn) * ease(dt, 4);
      dustOn += (1 - dustOn) * ease(dt, 0.8);
    }
    LU.uOn.value = lightOn; DU.uOn.value = dustOn;

    // shine
    if (!REDUCE && t >= 2.34 && t <= 4.54) {
      const s = (t - 2.34) / 2.2;
      U.uShine.value = 2.8 - (1 - (1 - s) * (1 - s)) * 7.4;
    } else U.uShine.value = 99;

    // glint
    if (!REDUCE && t >= 4.6) {
      const kk = (t - 4.6) % 4.2;
      U.uGlint.value = kk < 0.9 ? (D.gMin - 0.15) + (kk / 0.9) * (D.gMax - D.gMin + 0.3) : -9;
    } else U.uGlint.value = -9;

    // light + head
    let hx, hy, hRate;
    if (pointerOn) {
      ray.setFromCamera(ndc, camera);
      const o = ray.ray.origin, d = ray.ray.direction;
      const k2 = (2.6 - o.z) / d.z;
      lightTarget.set(o.x + d.x * k2, o.y + d.y * k2, 2.6);
      hx = 0.5 * ndc.x; hy = 0.18 * ndc.y; hRate = 3;
    } else {
      lightTarget.set(1.9 * Math.sin(0.45 * tt), 0.5 + 0.8 * Math.cos(0.33 * tt), 2.6);
      hx = 0.35 * Math.sin(0.45 * tt); hy = 0.12 * Math.cos(0.33 * tt); hRate = 1.5;
    }
    if (REDUCE) U.uLight.value.copy(lightTarget);
    else {
      U.uLight.value.lerp(lightTarget, ease(dt, 5));
      head.x += (hx - head.x) * ease(dt, hRate);
      head.y += (hy - head.y) * ease(dt, hRate);
    }
    U.uHead.value.set(head.x, -head.y);
    light.position.copy(U.uLight.value);
    light.updateMatrixWorld();

    renderer.render(scene, camera);
  });
}

main().catch(fail);
</script>
</body>
</html>
````

## Check before you finish
- The ring and the loader line up when the dots leave.
- The face can be recognised with the lamp on each side.
- With reduced motion, the portrait is simply there, lit.
- Use your own bust, name and sentence before publishing.
