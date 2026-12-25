// Le plan de la vallée : rues, sentiers, pistes, emplacements. Calculé une fois, toujours pareil.
import { hasard, lisse, LOCAL, T } from './commun.js';
import { EMPRISE } from './batir.js';
export class Trace {
  constructor(pts, pas = 3) {           // courbe lissée, repérée par sa longueur
    const P = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], n = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / pas)); for (let k = 0; k < n; k++) { const t = k / n, q = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); P.push([q(0), q(1)]); } }
    P.push(pts[pts.length - 1].slice()); this.p = P; this.s = [0]; for (let i = 1; i < P.length; i++) this.s.push(this.s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); this.l = this.s[P.length - 1];
  }
  a(s, o = [0, 0, 0, 0]) { s = Math.max(0, Math.min(this.l - .001, s)); let lo = 0, hi = this.s.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; this.s[m] <= s ? lo = m : hi = m; } const t = (s - this.s[lo]) / (this.s[hi] - this.s[lo] || 1), A = this.p[lo], B = this.p[hi], dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz) || 1; o[0] = A[0] + dx * t; o[1] = A[1] + dz * t; o[2] = dx / l; o[3] = dz / l; return o; }
}
export function dresserPlan(hauteur) {
  const RUES = [
    { t: new Trace([[1090, 700], [960, 560], [800, 420], [700, 325], [640, 262], [560, 215], [430, 190], [300, 172], [180, 163], [90, 140], [22, 100], [-8, 45], [-12, -20], [-34, -72]]), l: 6.4, m: 'r' },
    { t: new Trace([[180, 163], [196, 140], [222, 118], [300, 108], [390, 120], [470, 150], [560, 215]]), l: 5.4, m: 'p' },
    { t: new Trace([[222, 118], [180, 84], [196, 52], [260, 42], [340, 52], [430, 78], [470, 150]]), l: 5, m: 'p' },
    { t: new Trace([[90, 140], [104, 104], [140, 84], [180, 84]]), l: 4.6, m: 'p' },
    { t: new Trace([[196, 52], [150, 24], [92, 20], [40, 46], [-8, 45]]), l: 4.6, m: 'r' },
    { t: new Trace([[340, 52], [352, 14], [310, -8], [250, 2], [196, 52]]), l: 4.4, m: 'r' },
    { t: new Trace([[90, 140], [70, 176], [40, 196], [-60, 194], [-150, 196]]), l: 4.4, m: 'r' },
  ];
  const place = [222, 118];
  const pRues = []; for (const r of RUES) for (const p of r.t.p) pRues.push([p[0], p[1], r.l / 2]);
  const dRue = (x, z) => { let m = 1e9; for (const p of pRues) { const d = Math.hypot(p[0] - x, p[1] - z) - p[2]; if (d < m) m = d; } return m; };

  // remontées : [bas, haut]
  const LIFTS = { teleski: [[[64, 214], [44, 322]], [[-22, 212], [-44, 330]], [[-96, 214], [-122, 334]], [[-168, 214], [-196, 326]]], telesiege: [[[16, 208], [-4, 520]], [[-70, 206], [-86, 540]], [[-140, 206], [-168, 520]], [[118, 226], [196, 470]]], telecabine: [[[112, 196], [-50, 660]], [[392, -34], [640, -300]]] };
  const PISTES = []; const R = hasard(5);
  for (const type in LIFTS) LIFTS[type].forEach((L, i) => { if (type === 'telecabine' && i === 1) return; const [b, h] = L, dx = h[0] - b[0], dz = h[1] - b[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l, s = (type === 'telecabine' ? -1 : i % 2 ? 1 : -1), e = type === 'teleski' ? 13 : type === 'telesiege' ? 24 : 46, n = Math.max(3, Math.round(l / 75)), P = [[h[0], h[1] + 4]]; for (let k = 1; k < n; k++) { const t = 1 - k / n, o = s * e * (.8 + .55 * Math.sin(k * 2.4 + i)) * Math.min(1, k * .8); P.push([b[0] + dx * t + nx * o, b[1] + dz * t + nz * o]); } P.push([b[0] + nx * s * 7, b[1] - 6]); PISTES.push({ type, i, t: new Trace(P, 6), l: type === 'teleski' ? 15 : type === 'telesiege' ? 20 : 25 }); });

  // sentiers : le chemin le moins raide vers chaque but
  const pas = 14, gx = -640, gz = -700, nx = 130, nz = 130, hg = new Float32Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) hg[j * nx + i] = hauteur(gx + i * pas, gz + j * pas);
  const V = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 1], [1, 2], [-1, 2], [-2, 1], [-2, -1], [-1, -2], [1, -2], [2, -1]];
  function chemin(a, b) {
    const D = new Float32Array(nx * nz).fill(1e9), Q = new Int32Array(nx * nz).fill(-1), fait = new Uint8Array(nx * nz), id = p => Math.round((p[1] - gz) / pas) * nx + Math.round((p[0] - gx) / pas), s = id(a), f = id(b); D[s] = 0; const tas = [[0, s]];
    const push = e => { tas.push(e); let i = tas.length - 1; while (i) { const p = (i - 1) >> 1; if (tas[p][0] <= tas[i][0]) break;[tas[p], tas[i]] = [tas[i], tas[p]]; i = p; } }, pop = () => { const r = tas[0], e = tas.pop(); if (tas.length) { tas[0] = e; let i = 0; for (; ;) { let c = i * 2 + 1; if (c >= tas.length) break; if (c + 1 < tas.length && tas[c + 1][0] < tas[c][0]) c++; if (tas[i][0] <= tas[c][0]) break;[tas[c], tas[i]] = [tas[i], tas[c]]; i = c; } } return r; };
    while (tas.length) { const [d, k] = pop(); if (fait[k]) continue; fait[k] = 1; if (k === f) break; const i = k % nx, j = k / nx | 0; for (const [u, v] of V) { const I = i + u, J = j + v; if (I < 0 || J < 0 || I >= nx || J >= nz) continue; const q = J * nx + I; if (hg[q] < 1.4) continue; const l = Math.hypot(u, v) * pas, p = Math.abs(hg[q] - hg[k]) / l, c = d + l * (1 + (p / .26) ** 3 * 2.2); if (c < D[q]) { D[q] = c; Q[q] = k; push([c, q]); } } }
    const P = []; let k = f; while (k >= 0) { P.push([gx + (k % nx) * pas, gz + (k / nx | 0) * pas]); k = Q[k]; } P.reverse(); if (P.length < 2) return null; const S = P.filter((p, i) => i === 0 || i === P.length - 1 || i % 2 === 0); return new Trace(S, 5);
  }
  const BUTS = [[[250, 2], [330, -170]], [[-34, -72], [-250, -150]], [[40, 196], [150, 380]], [[352, 14], [560, -130]], [[-150, 196], [-420, 330]], [[330, -170], [470, -330]], [[-250, -150], [-120, -330]], [[150, 380], [60, 640]]];
  const SENTIERS = BUTS.map(b => chemin(...b)).filter(Boolean);
  const REFUGES = [[338, -182], [156, 396], [-430, 345], [482, -338]];

  // emplacements des bâtiments
  const pris = [], pente = (x, z) => Math.hypot(hauteur(x + 5, z) - hauteur(x - 5, z), hauteur(x, z + 5) - hauteur(x, z - 5)) / 10, seg = [];
  for (const k in LIFTS) for (const L of LIFTS[k]) seg.push(L);
  const dSeg = (x, z) => { let m = 1e9; for (const [a, b] of seg) { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z)); } return m; };
  const cand = []; for (let x = -30; x < 660; x += 7) for (let z = -75; z < 262; z += 7) { const X = x + (R() - .5) * 5, Z = z + (R() - .5) * 5, h = hauteur(X, Z), p = pente(X, Z); if (h < 1.6 || p > .42) continue; cand.push({ x: X, z: Z, h, p, r: dRue(X, Z), d: Math.hypot(X - place[0], Z - place[1]), s: dSeg(X, Z) }); }
  const angle = (x, z) => { let gx1 = hauteur(x - 8, z) - hauteur(x + 8, z), gz1 = hauteur(x, z - 8) - hauteur(x, z + 8); gx1 += -.35; gz1 += .9; return Math.atan2(gx1, gz1) + (R() - .5) * .16; };
  function placer(type, cible, larg = 60, rueMax = 16) {
    const e = EMPRISE[type]; let b = null, bs = 1e9; for (const c of cand) { if (c.r < e * .62 + 1 || c.s < e + 7) continue; let ok = 1; for (const q of pris) if (Math.hypot(q.x - c.x, q.z - c.z) < (q.e + e) * .92) { ok = 0; break; } if (!ok) continue; const s = Math.abs(c.d - cible) / larg + Math.max(0, c.r - e - rueMax) / 26 + c.p * 1.2 + (c.z < -30 ? .5 : 0); if (s < bs) { bs = s; b = c; } }
    if (!b) return null; const o = { x: b.x, z: b.z, e, y: hauteur(b.x, b.z), r: angle(b.x, b.z), type }; if (type === 'parking') { const c = Math.cos(o.r), n = Math.sin(o.r); for (const u of [-17, -8, 0, 8, 17]) for (const v of [-10, 0, 10]) o.y = Math.max(o.y, hauteur(b.x + u * c + v * n, b.z - u * n + v * c)); } pris.push(o); return o;
  }
  const LOTS = {}; for (const k of ['gite', 'logement', 'auberge', 'commerce', 'hotel', 'residence', 'palace', 'parking', 'service', 'epuration', 'chaufferie']) LOTS[k] = [];
  const mets = (k, n, c, l, r) => { for (let i = 0; i < n; i++) { const o = placer(k, c, l, r); if (o) LOTS[k].push(o); } };
  const fixes = { eglise: placer('eglise', 12), mairie: placer('mairie', 20) }; fixes.fermes = [placer('ferme', 40), placer('ferme', 62), placer('ferme', 90)].filter(Boolean);
  mets('commerce', 5, 25, 30); mets('gite', 5, 60, 50); mets('logement', 5, 55, 50); mets('service', 2, 50, 40); mets('auberge', 5, 70, 60); mets('hotel', 4, 100, 60); mets('commerce', 3, 70, 60); mets('parking', 2, 150, 60); mets('service', 3, 110, 70); mets('palace', 1, 120, 60, 40); mets('gite', 9, 130, 70, 30); mets('logement', 9, 150, 80, 30); mets('auberge', 5, 140, 80, 24); mets('hotel', 4, 180, 80, 30); mets('residence', 8, 230, 90, 46); mets('parking', 4, 240, 100, 40); mets('palace', 2, 180, 90, 60); mets('epuration', 1, 380, 80, 60); mets('chaufferie', 1, 280, 90, 60);
  const boise = (x, z) => { for (const q of pris) if (Math.hypot(q.x - x, q.z - z) < q.e + 2) return false; return true; };
  return { RUES, LIFTS, PISTES, SENTIERS, REFUGES, LOTS, fixes, place, dRue, dSeg, pente, boise, pris };
}
