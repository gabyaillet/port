/* Le géant : un seul corps immense, sculpté dans un champ de distances, puis couvert de fibres qui suivent ses muscles. */
import AXE from './logo.js?v=1';
let _s = 7;
export const seed = n => { _s = (n * 2654435761) >>> 0 || 1; };
export const R = () => { _s = (_s + 0x6D2B79F5) >>> 0; let t = _s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + (b - a) * R(), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1)), mix = (a, b, t) => add(mul(a, 1 - t), b, t);
const ball = () => { for (;;) { const v = [rr(-1, 1), rr(-1, 1), rr(-1, 1)]; if (dot(v, v) < 1) return v; } };
const spline = K => t => { const n = K.length - 1, x = cl(t, 0, .99999) * n, i = x | 0, f = x - i, g = j => K[cl(j, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return a.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); };
/* bruit doux en 3D */
const hs = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 ^ 91127); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const noise = (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let u = x - X, v = y - Y, w = z - Z; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); const l = (a, b, t) => a + (b - a) * t; return l(l(l(hs(X, Y, Z), hs(X + 1, Y, Z), u), l(hs(X, Y + 1, Z), hs(X + 1, Y + 1, Z), u), v), l(l(hs(X, Y, Z + 1), hs(X + 1, Y, Z + 1), u), l(hs(X, Y + 1, Z + 1), hs(X + 1, Y + 1, Z + 1), u), v), w); };

/* ---------- l'anatomie : des bras [points clés x,y,z,rayon], des racines, et des muscles qui vont de l'un à l'autre ---------- */
export const BRAS = [
{ m: 9, tw: 1.3, fr: .74, K: [[-2, -.4, -1, 1.9], [-5, 1.8, -2.2, 1.1], [-8.4, 4.6, -2.8, .84], [-10, 8.8, -2.6, .68], [-11.6, 11.9, -1.8, .52], [-13.8, 12.3, -.6, .4], [-15.2, 10.4, .4, .3], [-15, 8, .8, .2]] },
  { m: 10, tw: .9, fr: .6, K: [[1.8, .6, .2, 2.1], [4.6, 3, 0, 1.4], [7.6, 5.5, -.6, 1.05], [10.6, 8.4, -1.6, .85], [13, 12, -3, .55], [14.6, 16.4, -4.6, .3]] },
  { m: 7, tw: -1, fr: .58, K: [[-2.4, -1.6, 1.4, 2], [-5.4, -1.3, 3, .95], [-8.6, -.4, 3.6, .72], [-11.4, 2.2, 2.8, .58], [-12.6, 6, 1, .4], [-15, 9.4, -.6, .22]] },
  { m: 6, tw: 1.3, fr: .6, K: [[1.4, 1.6, -1.8, 2], [2.8, 5, -3.6, 1.05], [2.7, 8.6, -5.2, .72], [4.4, 12, -6.4, .5], [3.8, 16.6, -7.4, .26]] },
  { m: 6, tw: -1.2, fr: .56, K: [[2.6, -2.4, 2.4, 1.7], [5.6, -2, 4.6, .9], [8.4, -.6, 5.6, .62], [10, 2.4, 5.4, .42], [12.6, 4.6, 4.6, .22]] },
  { m: 6, tw: 1, fr: .6, K: [[-1.8, 1, -1.8, 1.9], [-4.4, 3.6, -4.4, 1.05], [-6.6, 7.4, -6.2, .7], [-6.8, 11.6, -7.6, .45], [-9, 16, -8.4, .24]] }];
/* le logo : un membre du géant. Son axe vient du vrai logo, il pousse au sommet de la montagne. */
export const LC = [-.4, 9.3, 1.4], LK = .192;
export const LOGO = Array.from({ length: 90 }, (_, i) => [(AXE[i * 3] - 32) * LK + LC[0], (32 - AXE[i * 3 + 1]) * LK + LC[1], LC[2], AXE[i * 3 + 2] * LK]);
export const auLogo = p => { if (Math.abs(p[2] - LC[2]) > 1.9) return 9; let m = 9; for (let i = 0; i < 90; i++) { const q = LOGO[i], d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - q[3]; if (d < m) m = d; } return m; };
/* la montagne sur laquelle tout repose : rayon selon la hauteur */
const mont = y => 1.9 + 8.6 * Math.pow(cl((2 - y) / 11.5), 1.35);

export const VISAGES = [{ c: [-3.5, .9, -10.2], f: [1, 0, 0], k: 1.75, cou: 0 }, { c: [3.5, .9, -10.2], f: [-1, 0, 0], k: 1.75, cou: 0 }];

/* le champ de distances est long à calculer : il est livré tout prêt (champ.bin), et recalculé seulement s'il manque */
export function champ(o = {}) {
  seed(3); const T = []; // muscles : listes de [x,y,z,r]
  for (const b of BRAS) { const S = spline(b.K), F = []; let u = [0, 0, 1];
    for (let i = 0; i <= 40; i++) { const t = i / 40, p = S(t), q = norm(sub(S(Math.min(1, t + .02)).slice(0, 3), S(Math.max(0, t - .02)).slice(0, 3))); u = norm(add(u, q, -dot(u, q))); F.push({ p, q, u, v: cross(q, u) }); }
    for (let k = 0; k < b.m; k++) { const a0 = k / b.m * 6.283 + rr(-.25, .25), fr = rr(.3, .46), P = [], end = rr(.86, 1), dv = rr(-1, 1);
      const f0 = F[5], o0 = add(mul(f0.u, Math.cos(a0)), f0.v, Math.sin(a0)), base = add(f0.p.slice(0, 3), o0, f0.p[3] * 1.05), th = Math.atan2(base[2], base[0]), tw = rr(-.5, .5), sw = rr(.98, 1.26), r1 = rr(.5, 1.15);
      const D = []; for (let j = 0; j < 5; j++) { const y = -11 + (base[1] - .8 + 11) * j / 4.6, a = th + tw * (1 - j / 4.6) + .12 * Math.sin(j * 2 + k), r = mont(y) * (1 + (sw - 1) * Math.sin(j / 4.6 * 3.14)); D.push([Math.cos(a) * r, y, Math.sin(a) * r, r1 * (1.15 - .13 * j)]); }
      const Q = spline([...D, [...base, fr * f0.p[3]]]);
      for (let i = 0; i < 34; i++) P.push(Q(i / 34));
      for (let i = 5; i <= 40 * end; i++) { const { p, u, v } = F[i], t = i / 40, a = a0 + b.tw * (t - .1) * 3, of = p[3] * (1.05 - .25 * ss(.1, .4, t) + .14 * Math.sin(t * 9 + k * 2) + 4.2 * (1 + dv * .6) * ss(b.fr, 1.05, t) ** 1.4); P.push([...add(add(p.slice(0, 3), u, Math.cos(a) * of), v, Math.sin(a) * of), Math.max(.075, p[3] * fr * (1.05 - .8 * ss(b.fr - .1, end, t)))]); }
      /* on lisse la jonction entre la montagne et le bras : aucun coude */
      for (let it = 0; it < 26; it++) for (let i = 1, pr = P[0]; i < P.length - 1; i++) { const c = P[i], e = 1 - ss(44, 60, i) * .92; P[i] = c.map((x, j) => x + ((pr[j] + P[i + 1][j]) / 2 - x) * .6 * e); pr = c; }
      T.push({ P, w: 1 }); }
    T.push({ P: F.filter((_, i) => i < 40 * b.fr).map(({ p }, i) => [...p.slice(0, 3), p[3] * .8 * ss(-.02, .16, i / 40) * (.8 - .5 * ss(b.fr - .2, b.fr, i / 40))]), w: 1 }); }
  /* le logo, puis les racines par lesquelles il tient à la montagne */
  T.push({ P: LOGO });
  { const a = LOGO[0], b = LOGO[5], t = norm(sub(a, b)); for (let k = 0; k < 15; k++) { const an = k / 15 * 6.283 + rr(-.2, .2), r = a[3] * rr(.3, .85), side = [Math.cos(an) * r, 0, Math.sin(an) * r], p0 = add(add(b.slice(0, 3), t, .1), side), p1 = add(add(a.slice(0, 3), t, .7), side, 1.5), y = rr(-1.5, 1.2), th = an + rr(-.3, .3), P = [], D = [[...p0, .15], [...p1, .13], [...add(mix(p1, [Math.cos(th) * mont(1.2), 1.6, Math.sin(th) * mont(1.2)], .5), ball(), .5), .14]]; for (let j = 0; j < 5; j++) { const yy = y - j * 2.4, A = th + j * .1; D.push([Math.cos(A) * mont(yy) * 1.02, yy, Math.sin(A) * mont(yy) * 1.02, (.16 + j * .16)]); } const Q = spline(D); for (let i = 0; i <= 46; i++) P.push(Q(i / 46)); T.push({ P: P.reverse() }); } }
  /* deux membres qui sortent du dos et portent les visages */
  for (const v of VISAGES) for (let k = 0; k < 6; k++) { const an = k / 6 * 6.283, sx = Math.sign(v.c[0]), r = .52 * v.k, o0 = [Math.cos(an) * r, 0, Math.sin(an) * r], c = v.c, D = [[sx * 2.2, -7.5, -6.5, 1.1], [sx * 2.6 + o0[0] * 1.5, -4.6, -6.6 + o0[2], .8], [c[0] + o0[0] * 1.5, c[1] - 1.95 * v.k, c[2] + o0[2] * 1.4 + .6, .55], [c[0] + o0[0] * .62, c[1] - 1.12 * v.k, c[2] + o0[2] * .62 + v.cou, .36 * v.k], [c[0] + o0[0] * .5, c[1] - .72 * v.k, c[2] + o0[2] * .5 + v.cou, .2 * v.k]], Q = spline(D); T.push({ P: Array.from({ length: 40 }, (_, i) => Q(i / 39)) }); }
  T.push({ P: Array.from({ length: 24 }, (_, i) => { const y = -13 + i / 23 * 14.5; return [0, y, 0, mont(y) * .86]; }), w: 1 });
  /* ---- le champ ---- */
  const h = o.h || .17, O = [-17, -10, -14], D = [Math.ceil(34 / h), Math.ceil(28 / h), Math.ceil(23 / h)], [nx, ny, nz] = D, N = nx * ny * nz, E = new Float32Array(N), AX = new Float32Array(N), AY = new Float32Array(N), AZ = new Float32Array(N), tmp = new Float32Array(N), ti = new Int32Array(N), k = o.k || .2;
  for (const { P } of T) { const cells = []; tmp.fill(9);
    for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], rm = Math.max(a[3], b[3]) + 1.7, lo = [], hi = []; for (let c = 0; c < 3; c++) { lo[c] = Math.max(0, Math.floor((Math.min(a[c], b[c]) - rm - O[c]) / h)); hi[c] = Math.min(D[c] - 1, Math.ceil((Math.max(a[c], b[c]) + rm - O[c]) / h)); }
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy + dz * dz || 1e-6;
      for (let z = lo[2]; z <= hi[2]; z++) for (let y = lo[1]; y <= hi[1]; y++) for (let x = lo[0], q = x + nx * (y + ny * z); x <= hi[0]; x++, q++) { const px = O[0] + x * h - a[0], py = O[1] + y * h - a[1], pz = O[2] + z * h - a[2]; let t = (px * dx + py * dy + pz * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.sqrt((px - dx * t) ** 2 + (py - dy * t) ** 2 + (pz - dz * t) ** 2) - (a[3] + (b[3] - a[3]) * t); if (d < tmp[q]) { if (tmp[q] === 9) cells.push(q); tmp[q] = d; ti[q] = i; } } }
    for (const q of cells) { const d = tmp[q]; if (d > 1.7) continue; const i = ti[q], a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, e = Math.exp(-Math.max(d, -2.5) / k), g = Math.exp(-Math.max(d, -1) / .22) / l; E[q] += e; AX[q] += (b[0] - a[0]) * g; AY[q] += (b[1] - a[1]) * g; AZ[q] += (b[2] - a[2]) * g; } }
  const F = new Float32Array(N); for (let q = 0; q < N; q++) F[q] = E[q] > 0 ? Math.min(1.7, -k * Math.log(E[q])) : 1.7;
  return { F, AX, AY, AZ, D, O, h };
}
/* champ.bin : distances en écarts successifs (octet bas, octet haut), puis directions des muscles près de la peau */
export function lit(u8) {
  const v = new DataView(u8.buffer, u8.byteOffset), D = [0, 1, 2].map(i => v.getInt32(i * 4, true)), O = [3, 4, 5].map(i => v.getFloat32(i * 4, true)), h = v.getFloat32(24, true), near = v.getInt32(28, true), N = D[0] * D[1] * D[2], F = new Float32Array(N), AX = new Float32Array(N), AY = new Float32Array(N), AZ = new Float32Array(N), a = 32, b = a + N, c = b + N; let p = 0, k = 0, x = 0, y = 0, z = 0;
  const X = new Int8Array(near), Y = new Int8Array(near), Z = new Int8Array(near); for (let i = 0; i < near; i++) { X[i] = x += u8[c + i]; Y[i] = y += u8[c + near + i]; Z[i] = z += u8[c + near * 2 + i]; x = X[i]; y = Y[i]; z = Z[i]; }
  for (let q = 0; q < N; q++) { const e = u8[a + q] | u8[b + q] << 8; p += e >> 1 ^ -(e & 1); F[q] = p * .004; if (Math.abs(p) < PRES) { AX[q] = X[k]; AY[q] = Y[k]; AZ[q] = Z[k]; k++; } }
  return { F, AX, AY, AZ, D, O, h };
}
export const PRES = 110; // en pas de 4 millièmes
export function sculpte(K = champ()) {
  const { F, AX, AY, AZ, D, O, h } = K, [nx, ny, nz] = D, N = nx * ny * nz;
  const loc = p => { const x = cl((p[0] - O[0]) / h, 0, nx - 1.01), y = cl((p[1] - O[1]) / h, 0, ny - 1.01), z = cl((p[2] - O[2]) / h, 0, nz - 1.01); return [x | 0, y | 0, z | 0, x % 1, y % 1, z % 1]; };
  const tl = (A, p) => { const [i, j, l, u, v, w] = loc(p), q = i + nx * (j + ny * l), a = A[q] + (A[q + 1] - A[q]) * u, b = A[q + nx] + (A[q + nx + 1] - A[q + nx]) * u, s = q + nx * ny, c = A[s] + (A[s + 1] - A[s]) * u, d = A[s + nx] + (A[s + nx + 1] - A[s + nx]) * u, e = a + (b - a) * v, f = c + (d - c) * v; return e + (f - e) * w; };
  const sd = p => tl(F, p), grad = p => { const e = h * .9; return norm([sd([p[0] + e, p[1], p[2]]) - sd([p[0] - e, p[1], p[2]]), sd([p[0], p[1] + e, p[2]]) - sd([p[0], p[1] - e, p[2]]), sd([p[0], p[1], p[2] + e]) - sd([p[0], p[1], p[2] - e])]); }, axe = p => norm([tl(AX, p), tl(AY, p), tl(AZ, p)]);
  /* ---- la peau : un maillage lisse posé juste sous les fibres ---- */
  const V = [], NN = [], AO = [], I = [], id = new Int32Array(N).fill(-1), iso = -.035;
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) { const q = x + nx * (y + ny * z); let m = 0, X = 0, Y = 0, Z = 0, c = 0; const g = []; for (let j = 0; j < 8; j++) { const v = F[q + (j & 1) + (j >> 1 & 1) * nx + (j >> 2) * nx * ny] - iso; g.push(v); if (v < 0) m |= 1 << j; } if (!m || m === 255) continue;
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const u = g[a], v = g[a | b]; if (u < 0 !== v < 0) { const t = u / (u - v); X += (a & 1) + (b === 1 ? t : 0); Y += (a >> 1 & 1) + (b === 2 ? t : 0); Z += (a >> 2) + (b === 4 ? t : 0); c++; } }
    id[q] = V.length / 3; const p = [O[0] + (x + X / c) * h, O[1] + (y + Y / c) * h, O[2] + (z + Z / c) * h]; V.push(...p); NN.push(...grad(p)); }
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const q = x + nx * (y + ny * z), a = F[q] < iso; for (const [s, u, v] of [[1, nx, nx * ny], [nx, nx * ny, 1], [nx * ny, 1, nx]]) if (F[q + s] < iso !== a) { const A = id[q], B = id[q - u], C = id[q - u - v], G = id[q - v]; if (A < 0 || B < 0 || C < 0 || G < 0) continue; a ? I.push(A, B, C, A, C, G) : I.push(A, C, B, A, G, C); } }
  const occ = (p, n) => { let s = 0; for (const [r, w] of [[.25, 1], [.6, 1], [1.2, 1], [1.7, .8]]) s += w * cl(sd(add(p, n, r)) / r); return cl(s / 3.8); };
  for (let i = 0; i < V.length; i += 3) AO.push(occ(V.slice(i, i + 3), NN.slice(i, i + 3)));
  return { V, N: NN, AO, I, sd, grad, axe, occ, F, D, O, h };
}

/* ---------- les fibres ---------- */
export function fibres(C, o = {}) {
  const { sd, grad, axe, occ, V, I } = C, L = [], P = []; // L : x,y,z,w, nx,ny,nz, b, d, graine, fin
  /* rien ne passe entre la caméra et une image */
  const devant = p => { for (const m of o.images || []) { const d = sub(p, m.c), z = dot(d, m.z); if (z > -.15 && z < 4 && Math.abs(dot(d, m.x)) < 1.7 && Math.abs(dot(d, m.y)) < 1.25) return true; } return false; };
  const put = (S, w, b, kind) => { if ((kind === 1 || kind === 2) && S.some((s, i) => i % 2 === 0 && devant(s.p))) return; const s = R(); for (let i = 0; i < S.length; i++) { const t = i / (S.length - 1); L.push(S[i].p[0], S[i].p[1], S[i].p[2], w * (1 - .4 * t), ...(S[i].n), typeof b === 'function' ? b(t, S[i]) : b, i, s, i === S.length - 1 ? 1 : 0, kind); } };
  /* triangles tirés au hasard selon leur surface */
  const ar = new Float32Array(I.length / 3); let tot = 0; for (let i = 0; i < I.length; i += 3) { const g = j => V.slice(I[i + j] * 3, I[i + j] * 3 + 3), a = g(0); tot += len(cross(sub(g(1), a), sub(g(2), a))) / 2; ar[i / 3] = tot; }
  const pick = () => { const r = R() * tot; let a = 0, b = ar.length - 1; while (a < b) { const m = a + b >> 1; ar[m] < r ? a = m + 1 : b = m; } const g = j => V.slice(I[a * 3 + j] * 3, I[a * 3 + j] * 3 + 3); let u = R(), v = R(); if (u + v > 1) { u = 1 - u; v = 1 - v; } return add(add(mul(g(0), 1 - u - v), g(1), u), g(2), v); };
  const snap = (p, off) => { let n = grad(p); p = add(p, n, off - sd(p)); return { p: add(p, n, off - sd(p)), n }; };
  const walk = (p, len_, step, off, dir, lift = 0) => { const S = []; let c = snap(p, off), n = Math.round(len_ / step), v = null; for (let i = 0; i < n; i++) { let t = dir(c); if (!t) { if (!v) break; t = v; } v = v ? norm(add(mul(v, .55), t, .45)) : t; S.push({ ...c, t }); c = snap(add(c.p, v, step), off + lift * Math.pow(i / n, 2)); if (c.p[1] < -9.6) break; } return S; };
  const along = sg => c => { const a = axe(c.p), t = add(a, c.n, -dot(a, c.n)); return len(t) < .05 ? null : mul(norm(t), sg); };
  const N1 = o.n || 26000; C.area = tot;
  /* 1. la peau : longues fibres couchées, regroupées en mèches claires et sombres */
  for (let i = 0; i < N1; i++) { const p = pick(), off = -.02 + .1 * R() ** 2.4, S = walk(p, 1.5 + 8 * R() ** 1.6, .16, off, along(R() < .5 ? 1 : -1)); if (S.length < 5) continue; const m = noise(p[0] * 2.6, p[1] * 2.6, p[2] * 2.6), g = .1 + .42 * R() ** 2 + .75 * ss(.55, .85, m) + (R() < .025 ? 1.4 : 0), q = .3 + 1.5 * ss(.3, .75, noise(p[0] * .42 + 3, p[1] * .42, p[2] * .42 + 8)), lg = auLogo(p) < .15; put(S, R() < .03 ? .02 : rr(.0045, .0085), (t, s) => g * (lg ? 2 : q * .85) * Math.sin(Math.PI * Math.min(1, .08 + t * .92)) ** .6 * (.15 + .85 * occ(s.p, s.n) ** 1.3), 0); }
  /* 2. le duvet : des fils qui se soulèvent */
  for (let i = 0; i < N1 * .22; i++) { const p = pick(), S = walk(p, rr(.6, 2.6), .13, .02, along(1), rr(.2, .9)); if (S.length < 5) continue; const g = rr(.15, .5); put(S, .006, t => g * (1 - t * .6), 1); if (R() < .3) { const e = S[S.length - 1].p; P.push(...e, rr(.007, .018), rr(.4, 1), R(), 0); } }
  /* 3. les anneaux : une trame en travers des bras */
  for (let i = 0; i < N1 * .4; i++) { const p = pick(); if (p[1] < 3.4 || auLogo(p) < .2) continue; const z = noise(p[0] * .45 + 9, p[1] * .45, p[2] * .45); if (z < .42) continue; const sg = R() < .5 ? 1 : -1, sl = rr(-.12, .12); const S = walk(p, rr(.5, 2.4), .1, rr(0, .05), c => { const a = axe(c.p), t = add(a, c.n, -dot(a, c.n)); return len(t) < .05 ? null : norm(add(mul(cross(c.n, norm(t)), sg), t, sl)); }); if (S.length < 5) continue; const g = rr(.1, .55) * ss(.42, .6, z); put(S, .007, t => g * Math.sin(Math.PI * t) ** .5, 0); }
  /* 4. grains de lumière posés sur la peau */
  for (let i = 0; i < N1 * .5; i++) { const c = snap(pick(), rr(0, .08)); P.push(...c.p, .004 + .016 * R() ** 7, (.15 + .75 * R() ** 2) * occ(c.p, c.n), R(), 0); }
  /* 5. les grands fils qui montent tout droit, très fins */
  const fil = (p, v, l, st, wob, w, b, br) => { const S = [], s = R() * 90; let d = norm(v); const n = l / st | 0; for (let i = 0; i < n; i++) { S.push({ p, n: [0, 0, 0] }); const c = [noise(p[0] * .5 + s, p[1] * .5, p[2] * .5) - .5, noise(p[1] * .5 + s, p[2] * .5, p[0] * .5) - .5, noise(p[2] * .5 + s, p[0] * .5, p[1] * .5) - .5]; d = norm(add(d, c, wob)); p = add(p, d, st); if (br && R() < br) fil(p, add(d, ball(), .8), l * rr(.15, .4), st, wob * 1.3, w * .8, b * .8, 0); } put(S, w, t => b * (.35 + .65 * Math.sin(Math.PI * t) ** .5), 2); P.push(...p, rr(.02, .05), rr(.6, 1.4), R(), 0); };
  for (let i = 0; i < 150; i++) { const c = snap(pick(), 0); if (c.n[1] < .1 || c.p[1] < -3) continue; fil(c.p, add([0, 1, 0], c.n, .35), rr(3, 15), .22, .085, rr(.005, .01), rr(.25, .9), .02); }
  for (const b of BRAS) { const S = spline(b.K); for (let i = 0; i < 30; i++) { const t = rr(.5, .97), p = S(t), q = norm(sub(S(Math.min(1, t + .03)).slice(0, 3), S(t - .03).slice(0, 3))); fil(add(p.slice(0, 3), norm(ball()), p[3] * .9), add(q, ball(), .16), rr(2, 9), .2, .08, rr(.005, .009), rr(.3, .9), .02); } }
  /* 6. éclats : lignes brisées, suspendues */
  for (let i = 0; i < 34; i++) { let p = [rr(-16, 16), rr(-4, 16), rr(-9, 7)]; if (sd(p) < .6 || Math.hypot(p[0] - LC[0], p[1] - LC[1]) < 6.5) continue; /* jamais devant le logo */ let d = norm(ball()); const S = [], n = 2 + R() * 4 | 0; for (let j = 0; j <= n; j++) { S.push({ p, n: [0, 0, 0] }); d = norm(add(d, ball(), .8)); d[1] = Math.abs(d[1]) * (R() < .8 ? 1 : -1); p = add(p, d, rr(.25, 1.3)); } const b = rr(.25, 1.2); put(S, rr(.01, .028), b, 2); if (R() < .5) P.push(...S[0].p, rr(.03, .07), 1, R(), 0); }
  /* chaque image est tenue par des fils accrochés à la peau */
  for (const m of o.images || []) for (let i = 0; i < 26; i++) { const a = R() * 6.283, e = add(add(add(m.c, m.x, m.w * cl(Math.cos(a) * 1.5, -1, 1)), m.y, m.h * cl(Math.sin(a) * 1.5, -1, 1)), m.z, -.02), h = snap(add(add(e, m.z, -1.2), ball(), 1.6), 0), l = len(sub(h.p, e)), Q = spline([e, add(mix(e, h.p, .4), ball(), .12 * l), add(h.p, h.n, .12 * l), h.p]), S = [], n = 8 + l * 4 | 0; for (let j = 0; j <= n; j++) S.push({ p: Q(j / n), n: [0, 0, 0] }); put(S, .005, rr(.25, .9), 3); P.push(...e, .012, 1, R(), 0); }
  /* 7. poussière */
  for (let i = 0; i < 2600; i++) P.push(rr(-20, 20), rr(-9, 18), rr(-12, 13), .01 + .035 * R() ** 5, .2 + .8 * R() ** 2, R(), 1);
  if (o.images) for (let i = 0; i < P.length; i += 7) if (P[i + 6] && devant([P[i], P[i + 1], P[i + 2]])) P[i + 4] = 0;
  return { L: new Float32Array(L), P: new Float32Array(P) };
}
