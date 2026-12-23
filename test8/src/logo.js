// Le logo d'Obtura, gonflé comme une céramique : la surface est tirée du tracé (distance au bord), pas d'extrusion plate.
import * as THREE from 'three';
export const LOGO_D = 'M44.05,60.02C45.91,59.69 48.38,58.56 51.04,56.82C56.51,53.24 59.91,49.03 61.37,44.05C62.34,40.72 62.28,37.30 61.20,34.38C59.76,30.49 56.86,27.94 52.92,27.11C52.43,27.01 51.94,26.98 50.80,26.98C49.51,26.98 49.20,27.00 48.53,27.15C45.71,27.78 42.74,29.64 40.41,32.24C39.41,33.36 38.41,34.71 36.57,37.47C33.80,41.62 32.93,42.77 31.30,44.40C30.72,44.98 29.95,45.67 29.59,45.94C27.92,47.18 25.94,48.04 23.85,48.44C22.80,48.63 20.15,48.61 19.17,48.39C17.00,47.91 15.41,47.05 14.04,45.63C12.81,44.36 12.07,42.98 11.66,41.23C11.53,40.65 11.50,40.30 11.50,39.26C11.50,37.31 11.80,36.11 12.76,34.20C13.31,33.09 13.87,32.24 14.67,31.27C15.22,30.61 16.62,29.24 17.37,28.62C21.22,25.43 26.52,23.44 32.17,23.06C34.43,22.91 36.33,23.10 39.30,23.77C40.09,23.95 41.01,24.14 41.34,24.19C42.13,24.31 43.68,24.31 44.28,24.19C46.64,23.75 48.40,22.31 49.39,20.03C49.79,19.10 49.95,18.39 49.99,17.26C50.08,15.09 49.52,13.26 48.17,11.23C47.51,10.24 46.06,8.73 45.03,7.95C42.30,5.90 38.86,4.57 34.94,4.04C33.58,3.85 30.19,3.85 28.87,4.04C25.86,4.46 23.29,5.24 20.80,6.51C13.66,10.12 7.60,17.46 4.12,26.70C2.22,31.74 1.57,36.83 2.29,41.05C2.95,44.85 4.64,48.53 7.24,51.80C7.85,52.57 9.79,54.49 10.56,55.09C12.55,56.63 14.51,57.58 16.67,58.07C17.36,58.22 17.63,58.24 19.12,58.24C20.94,58.23 21.48,58.16 22.85,57.76C25.76,56.90 28.25,55.21 30.58,52.51C31.69,51.22 32.58,49.92 34.24,47.19C35.17,45.66 36.54,43.55 37.12,42.77C37.76,41.90 38.86,40.72 39.52,40.18C41.67,38.43 44.18,38.23 45.73,39.68C47.12,40.97 47.31,43.13 46.23,45.36C45.60,46.64 45.10,47.26 42.83,49.53C40.74,51.63 39.93,52.56 39.31,53.64C38.48,55.07 38.21,56.45 38.54,57.62C39.10,59.65 41.14,60.53 44.05,60.02Z';

function outline(steps = 14) { // tracé SVG (M, C, Z seulement) → suite de points centrés, y vers le haut
  const nums = LOGO_D.replace(/[MCZ]/g, ' ').trim().split(/[\s,]+/).map(Number), pts = [[nums[0], nums[1]]];
  for (let i = 2; i + 5 < nums.length + 0; i += 6) {
    const [x0, y0] = pts[pts.length - 1], [x1, y1, x2, y2, x3, y3] = nums.slice(i, i + 6);
    const len = Math.hypot(x3 - x0, y3 - y0), n = Math.max(1, Math.min(steps, Math.ceil(len / 0.6)));
    for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t; pts.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]); }
  }
  return pts.map(([x, y]) => [x - 32, 32 - y]);
}

export function logoGeometry(size = 2.2, cells = 88) {
  const P = outline(), S = 66, h = S / cells, nx = cells + 1, half = S / 2;
  // distance signée au bord, sur une grille
  const D = new Float32Array(nx * nx);
  for (let j = 0; j < nx; j++) for (let i = 0; i < nx; i++) {
    const x = -half + i * h, y = -half + j * h; let best = 1e9, inside = false;
    for (let k = 0, l = P.length - 1; k < P.length; l = k++) {
      const ax = P[l][0], ay = P[l][1], bx = P[k][0], by = P[k][1], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay;
      const L = ex * ex + ey * ey || 1e-9, t = Math.min(1, Math.max(0, (wx * ex + wy * ey) / L)), dx = wx - ex * t, dy = wy - ey * t, d = dx * dx + dy * dy;
      if (d < best) best = d;
      if ((ay > y) !== (by > y) && x < ex * (y - ay) / (by - ay) + ax) inside = !inside;
    }
    D[j * nx + i] = (inside ? 1 : -1) * Math.sqrt(best) + 0.9; // un peu plus charnu que le tracé, comme une matière gonflée
  }
  for (let pass = 0; pass < 2; pass++) { // léger lissage de l'intérieur : pas de pli au milieu des formes
    const B = D.slice();
    for (let j = 1; j < nx - 1; j++) for (let i = 1; i < nx - 1; i++) { const c = j * nx + i; if (B[c] < 2.5) continue;
      D[c] = (B[c] * 2 + B[c - 1] + B[c + 1] + B[c - nx] + B[c + nx] + (B[c - nx - 1] + B[c - nx + 1] + B[c + nx - 1] + B[c + nx + 1]) * 0.5) / 8; }
  }
  const d2 = (x, y) => { const gx = Math.min(cells - 1e-3, Math.max(0, (x + half) / h)), gy = Math.min(cells - 1e-3, Math.max(0, (y + half) / h)), i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j, c = j * nx + i;
    return (D[c] * (1 - fx) + D[c + 1] * fx) * (1 - fy) + (D[c + nx] * (1 - fx) + D[c + nx + 1] * fx) * fy; };
  // f = 0 sur la surface : bord en gros arrondi, dessus légèrement bombé
  const Rb = 7.6, Tz = 7.8;
  const f = (x, y, z) => { const u = Math.max(0, 1 - d2(x, y) / Rb), a = Math.abs(z) / Tz; return 1 - Math.sqrt(u * u + a * a); };
  // surface nets : un sommet par case traversée
  const nz = Math.ceil(Tz * 2.5 / h) + 2, z0 = -(nz - 1) * h / 2, val = new Float32Array(nx * nx * nz);
  for (let k = 0; k < nz; k++) for (let j = 0; j < nx; j++) for (let i = 0; i < nx; i++) val[(k * nx + j) * nx + i] = f(-half + i * h, -half + j * h, z0 + k * h);
  const id = new Int32Array(nx * nx * nz).fill(-1), pos = [], nor = [], idx = [], O = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], q = new Float32Array(8);
  const at = (i, j, k) => (k * nx + j) * nx + i, e = h * 0.7;
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < nx - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0; for (let c = 0; c < 8; c++) { q[c] = val[at(i + O[c][0], j + O[c][1], k + O[c][2])]; if (q[c] > 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) if ((q[a] > 0) !== (q[b] > 0)) { const t = q[a] / (q[a] - q[b]); sx += O[a][0] + (O[b][0] - O[a][0]) * t; sy += O[a][1] + (O[b][1] - O[a][1]) * t; sz += O[a][2] + (O[b][2] - O[a][2]) * t; n++; }
    let x = -half + (i + sx / n) * h, y = -half + (j + sy / n) * h, z = z0 + (k + sz / n) * h, gx, gy, gz, g;
    for (let it = 0; it < 3; it++) { // on colle le sommet à la vraie surface
      gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e); g = Math.hypot(gx, gy, gz) || 1;
      const st = f(x, y, z) / (g / (2 * e)); const lim = Math.max(-h * 0.4, Math.min(h * 0.4, st)); x -= gx / g * lim; y -= gy / g * lim; z -= gz / g * lim;
    }
    id[at(i, j, k)] = pos.length / 3; pos.push(x, y, z); nor.push(-gx / g, -gy / g, -gz / g);
  }
  const face = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < nx - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = val[at(i, j, k)] > 0;
    if (v !== val[at(i + 1, j, k)] > 0) face(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j - 1, k)], id[at(i, j, k)], !v);
    if (v !== val[at(i, j + 1, k)] > 0) face(id[at(i - 1, j, k - 1)], id[at(i, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], v);
    if (v !== val[at(i, j, k + 1)] > 0) face(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i - 1, j, k)], id[at(i, j, k)], !v);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  // normales un peu adoucies : la laque ne montre pas la grille
  const N = g.attributes.normal, A = new Float32Array(pos.length);
  for (let pass = 0; pass < 2; pass++) { A.fill(0);
    for (let t = 0; t < idx.length; t += 3) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) A[idx[t + a] * 3 + c] += N.array[idx[t + b] * 3 + c];
    for (let v = 0; v < A.length; v += 3) { const l = Math.hypot(A[v], A[v + 1], A[v + 2]) || 1; N.array[v] = A[v] / l; N.array[v + 1] = A[v + 1] / l; N.array[v + 2] = A[v + 2] / l; } }
  g.scale(size / 62, size / 62, size / 62); g.computeBoundingBox();
  return g;
}

export function buildLogo(U) {
  const geo = logoGeometry();
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xf6f4f0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1 });
  // la neige se pose aussi sur le logo, à la fin
  mat.onBeforeCompile = s => {
    s.uniforms.uSnow = U.uSnow; s.uniforms.uNoise = U.uNoise;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOW, vOP; uniform float uSnow; uniform sampler2D uNoise;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position; vOW = normalize(mat3(modelMatrix) * normal);\n transformed += vec3(0.0, 0.055, 0.0) * smoothstep(0.40, 0.85, vOW.y + (texture2D(uNoise, position.xz * 0.05 + position.y * 0.02).r - 0.5) * 0.3) * uSnow;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOW, vOP; uniform float uSnow; uniform sampler2D uNoise;\nfloat snowAmt;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float sn1 = texture2D(uNoise, vOP.xz * 0.05 + vOP.y * 0.02).r, sn2 = texture2D(uNoise, vOP.xy * 0.19 + 0.4).g;
        snowAmt = smoothstep(0.34, 0.62, vOW.y + (sn1 - 0.5) * 0.35 + (sn2 - 0.5) * 0.18 - (1.0 - uSnow) * 1.6);
        roughnessFactor = mix(roughnessFactor, 0.95, snowAmt); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.97, 1.0), snowAmt);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.24, 0.22, 0.34) * snowAmt;')
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= 1.0 - snowAmt;');
  };
  const pivot = new THREE.Group(); pivot.add(new THREE.Mesh(geo, mat));
  pivot.userData = { half: (geo.boundingBox.max.y - geo.boundingBox.min.y) / 2, mat };
  return pivot;
}
