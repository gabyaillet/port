/* Fibres Obtura : toute la matière est filée ici, au chargement.
   Deux éléments : la nappe (une surface dont la lumière dessine des milliers de fils parallèles)
   et la fibre libre, qui s'en échappe. */
import LOGO from './logo.js?v=1';

/* ---------- hasard reproductible et vecteurs ---------- */
let _s = 1;
export const seed = n => { _s = (n * 2654435761) >>> 0 || 1; };
export const R = () => { _s = (_s + 0x6D2B79F5) >>> 0; let t = _s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rr = (a, b) => a + (b - a) * R();
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => Math.hypot(a[0], a[1], a[2]);
export const norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const ball = () => { for (;;) { const v = [rr(-1, 1), rr(-1, 1), rr(-1, 1)]; if (dot(v, v) < 1) return v; } };
const sphere = () => norm(ball());

/* ---------- réserves de données, découpées en morceaux ---------- */
export const LS = 28, PS = 24;                       // octets par point de fibre / par point lumineux
class Pool {
  constructor(stride, n) { this.stride = stride; this.n = 0; this.alloc(n); }
  alloc(n) { const b = new ArrayBuffer(n * this.stride); if (this.buf) new Uint8Array(b).set(new Uint8Array(this.buf)); this.buf = b; this.cap = n; this.f = new Float32Array(b); this.i8 = new Int8Array(b); this.u8 = new Uint8Array(b); }
  need(k) { if (this.n + k > this.cap) this.alloc(Math.max(this.cap * 1.6 | 0, this.n + k)); }
}
export const lines = new Pool(LS, 420000), dots = new Pool(PS, 60000), verts = new Pool(24, 160000), tris = { n: 0, a: new Uint32Array(700000) }, chunks = [];
let cur = null;
export function begin(name, d0 = 0) { cur = { name, d0, l0: lines.n, p0: dots.n, t0: tris.n, min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9], grow: 1e4, gain: 1 }; chunks.push(cur); return cur; }
export function end() { cur.ln = lines.n - cur.l0; cur.pn = dots.n - cur.p0; cur.tn = tris.n - cur.t0; cur.c = mix(cur.min, cur.max, .5); cur.r = len(sub(cur.max, cur.c)) + .4; return cur; }
const box = p => { for (let k = 0; k < 3; k++) { if (p[k] < cur.min[k]) cur.min[k] = p[k]; if (p[k] > cur.max[k]) cur.max[k] = p[k]; } };

/* o : w0,w1 épaisseurs, b0,b1 clartés, sway, type (0 fibre, 1 arc électrique), d0 distance de départ, s graine */
export function strand(P, o) {
  const n = P.length; if (n < 2) return 0;
  lines.need(n);
  const { f, i8, u8 } = lines, sd = o.s ?? R(); let d = o.d0 || 0;
  for (let i = 0; i < n; i++) {
    const p = P[i], a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], t = i / (n - 1);
    if (i) d += len(sub(p, P[i - 1]));
    const T = norm(sub(b, a)), k = lines.n++, q = k * 7, c = k * 28;
    f[q] = p[0]; f[q + 1] = p[1]; f[q + 2] = p[2]; f[q + 3] = o.w0 + (o.w1 - o.w0) * Math.pow(t, .7);
    i8[c + 16] = T[0] * 127; i8[c + 17] = T[1] * 127; i8[c + 18] = T[2] * 127; i8[c + 19] = i === n - 1 ? 127 : 0;
    f[q + 5] = d;
    u8[c + 24] = Math.min(255, (o.bs ? o.bs[i] * o.bk : o.b0 + (o.b1 - o.b0) * t) * 255); u8[c + 25] = sd * 255;
    u8[c + 26] = Math.min(255, (o.swayAt ? o.swayAt(p) : (o.sway || 0) * (o.swayFix ? 1 : t * t)) * 255); u8[c + 27] = (o.type || 0) * 255;
    box(p);
  }
  return d;
}
export function dot3(p, size, o = {}) {
  dots.need(1); const { f, u8 } = dots, k = dots.n++, q = k * 6, c = k * 24;
  f[q] = p[0]; f[q + 1] = p[1]; f[q + 2] = p[2]; f[q + 3] = size; f[q + 4] = o.d || 0;
  u8[c + 20] = Math.min(255, (o.b ?? .8) * 255); u8[c + 21] = (o.s ?? R()) * 255; u8[c + 22] = Math.min(255, (o.sway || 0) * 255); u8[c + 23] = (o.type || 0) * 255; box(p);
}

/* ---------- les nappes de soie ---------- */
export function vert(p, n, o) { // o : d distance, c creux/bosse, sway, kind (0 tissu, 1 visage)
  verts.need(1); const k = verts.n++, q = k * 6, c = k * 24, { f, i8, u8 } = verts;
  f[q] = p[0]; f[q + 1] = p[1]; f[q + 2] = p[2]; f[q + 3] = o.d || 0; i8[c + 16] = n[0] * 127; i8[c + 17] = n[1] * 127; i8[c + 18] = n[2] * 127; i8[c + 19] = (o.kind || 0) * 127;
  u8[c + 20] = clamp01(o.c ?? .5) * 255; u8[c + 21] = (o.s || 0) * 255; u8[c + 22] = clamp01(o.sway || 0) * 255; u8[c + 23] = clamp01(o.al ?? 1) * 255; box(p); return k;
}
const clamp01 = x => Math.max(0, Math.min(1, x));
export function tri(a, b, c) { if (tris.n + 3 > tris.a.length) { const t = new Uint32Array(tris.a.length * 1.6 | 0); t.set(tris.a); tris.a = t; } tris.a[tris.n++] = a; tris.a[tris.n++] = b; tris.a[tris.n++] = c; }
/* fn(u, v) donne un point : u le long des fils, v en travers. o : th nombre de fils, fade(u) densité, d0, sway */
export function sheet(fn, nu, nv, o = {}) {
  const base = verts.n; let row = [], d = o.d0 || 0, prev = null;
  for (let i = 0; i <= nu; i++) { const u = i / nu, m = fn(u, .5); if (prev && !o.dAt) d += len(sub(m, prev)); prev = m; const dd = o.dAt ? o.dAt(u) : d;
    for (let j = 0; j <= nv; j++) { const v = j / nv, p = fn(u, v), a = fn(Math.max(0, u - .002), v), b = fn(Math.min(1, u + .002), v); vert(p, norm(sub(b, a)), { d: dd, c: v, s: (o.th || 200) / 1000, sway: o.sway || 0, al: (o.fade ? o.fade(u, v) : 1) }); } }
  const W = nv + 1; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = base + i * W + j; tri(a, a + 1, a + W); tri(a + 1, a + W + 1, a + W); }
}
/* fibres libres posées sur la même fonction, un peu décollées */
export function flyaway(fn, n, m, o = {}) { for (let k = 0; k < n; k++) { const v = o.edge && R() < .6 ? (R() < .5 ? rr(-.02, .05) : rr(.95, 1.02)) : R(), a = o.full ? 0 : rr(0, .7), b = o.full ? 1 : Math.min(1, a + rr(.2, .6)), l = ball(), P = [], ph = R() * 6; for (let i = 0; i <= m; i++) { const t = i / m, u = a + (b - a) * t, e = Math.sin(t * 3.1416); P.push(add(fn(u, v), add(l, ball(), .02), (o.lift || .12) * e * (.6 + .4 * Math.sin(t * 7 + ph)))); } strand(P, { w0: .011, w1: .009, b0: rr(.25, .9), b1: rr(.25, .9), d0: (o.d0 || 0) + (o.dl || 0) * a, sway: o.sway ?? .25 }); } }
/* lisse une suite de points clés en courbe */
export const spline = K => { const n = K.length - 1; return t => { const x = Math.max(0, Math.min(.99999, t)) * n, i = x | 0, f = x - i, g = j => K[Math.max(0, Math.min(n, j))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); }; };

/* poussière en suspension */
export function dust(c, r, n, s = .02) { for (let i = 0; i < n; i++) dot3(add(c, ball(), r), s * rr(.5, 1.8), { b: rr(.1, .6), sway: 1, type: 1 }); }

/* ---------- le logo : un noeud de soie, le coeur du fil ---------- */
export const LK = 6.2 / 64;
export const L3 = (x, y, z = 0) => [(x - 32) * LK, -(y - 32) * LK, z];
const RM = LOGO.R / 100, bulge = d => .92 * LK * Math.sqrt(Math.max(0, d * (2 * RM - d)));
let F = null; export const setField = d => { F = d; };
const depth = (x, y) => { const u = Math.max(0, Math.min(510, x * 8)), v = Math.max(0, Math.min(510, y * 8)), i = u | 0, j = v | 0, a = u - i, b = v - j, g = (i, j) => F[(j * 512 + i) * 4]; return ((g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b) / 255 * RM; };
const slope = (x, y) => { const e = .6, gx = depth(x + e, y) - depth(x - e, y), gy = depth(x, y + e) - depth(x, y - e), l = Math.hypot(gx, gy) || 1; return [gx / l, gy / l]; };
const skin = (x, y, z, up = 0) => { const d = depth(x, y); return L3(x, y, z * (bulge(d) + up)); };
export function logo(q) {
  let O = null;
  for (const [lv, a] of LOGO.c) {
    const d = lv / 100, n = a.length / 2, P = []; for (let i = 0; i < n; i++) P.push([a[i * 2] / 100, a[i * 2 + 1] / 100]);
    if (lv === 0 && (!O || P.length > O.length)) O = P;
    const copies = Math.round((lv < 20 ? 9 : 10) * Math.max(.5, q));
    for (let k = 0; k < copies; k++) { const m = Math.round(n * rr(.2, .9)), st = R() * n | 0, off = rr(-.22, .22), ph = R() * 6.3, lift = R() < .15 ? rr(.02, .1) : rr(0, .02), hot = R(), Q = [];
      for (let i = 0; i < m; i++) { const p = P[(st + i) % n], g = slope(p[0], p[1]), t = i / (m - 1), w = off + .1 * Math.sin(i * .05 + ph) + (lv < 20 ? .12 : 0); Q.push(skin(p[0] + g[0] * w, p[1] + g[1] * w, 1, lift * Math.sin(t * 3.14))); }
      if (m > 4) strand(Q, { w0: hot > .94 ? .02 : .01, w1: .008, b0: hot > .94 ? 1 : rr(.25, .8), b1: rr(.2, .6), d0: rr(0, 4) }); }
  }
  /* les nappes : elles arrivent de loin, épousent la forme du logo, puis repartent */
  const n = O.length, near = (x, y) => { let b = 0, m = 1e9; O.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] - y); if (e < m) { m = e; b = i; } }); return b; };
  const flow = (x, y, dirn, span, o) => { // point d'accroche, sens de parcours, longueur en contact
    const j = near(x, y), pt = (k, e, z) => { const p = O[((j + Math.round(k)) % n + n) % n], g = slope(p[0], p[1]); return L3(p[0] + g[0] * e, p[1] + g[1] * e, z); };
    const tan = k => { const a = pt(k - 2, 0, 0), b = pt(k + 2, 0, 0); return mul(norm(sub(b, a)), dirn); }, out = k => { const p = O[((j + Math.round(k)) % n + n) % n], g = slope(p[0], p[1]); return [-g[0], g[1], 0]; };
    const K = v => { const e = o.in0 + v * o.w, zz = o.z, A = pt(0, e, zz), B = pt(dirn * span, e, zz), tA = tan(0), tB = tan(dirn * span), oA = out(0), oB = out(dirn * span), P = [], far = o.far || 1, s = v - .5;
      for (const L of [15, 9, 5, 2.4, .9]) P.push(add(add(add(A, tA, -L * far), oA, L * L * .045 * o.bend + s * L * .32), [0, 0, 1], -L * (o.dz ?? .35) + s * L * .22 * Math.sin(L * .4 + j)));
      for (let i = 0; i <= 6; i++) P.push(pt(dirn * span * i / 6, e, zz));
      for (const L of [.9, 2.4, 5, 9, 15]) P.push(add(add(add(B, tB, L * far), oB, L * L * .045 * (o.bend2 ?? o.bend) + s * L * .32), [0, 0, 1], -L * (o.dz2 ?? .35) + s * L * .22 * Math.cos(L * .4 + j)));
      return spline(P); };
    const NV = 14, S = Array.from({ length: NV + 1 }, (_, i) => K(i / NV)), fn = (u, v) => { const x = Math.max(0, Math.min(NV - .001, v * NV)), i = x | 0; return mix(S[i](u), S[i + 1](u), x - i); };
    const fade = u => Math.min(1, Math.min(u, 1 - u) * 6) * (o.b || 1);
    sheet(fn, q > .7 ? 110 : 70, NV, { th: o.th || 260, fade, dAt: u => Math.abs(u - .5) * 34, sway: .12 }); flyaway(fn, Math.round((o.fly || 60) * q), 40, { edge: 1, lift: .22, d0: 0 });
  };
  const c = Math.round(n / 100);
  flow(20, 8, 1, 14 * c, { in0: .2, w: 4.5, z: -.3, bend: 1 }); flow(3, 30, 1, 12 * c, { in0: 0, w: 5, z: -.34, bend: .8, dz: .1 });
  flow(12, 55, 1, 11 * c, { in0: .1, w: 4.5, z: -.38, bend: 1.1 }); flow(61, 38, 1, 10 * c, { in0: 0, w: 5, z: -.3, bend: .7, dz: .5 });
  flow(40, 5, -1, 13 * c, { in0: .1, w: 5, z: -.45, bend: .6, dz: .6 }); flow(56, 28, -1, 9 * c, { in0: 0, w: 4, z: -.5, bend: 1.2, dz: .2 });
  flow(6, 20, -1, 15 * c, { in0: .3, w: 3.5, z: -.5, bend: .5, dz: .4 });
  return O;
}

/* ---------- le fil : la ligne que suit la caméra ---------- */
export function curve(C) {
  const pts = [], n = C.length, g = i => C[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 40; k++) { const t = k / 40, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; pts.push([0, 1, 2].map(x => .5 * (2 * b[x] + (c[x] - a[x]) * t + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * t * t + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * t ** 3))); }
  pts.push(C[n - 1]);
  const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + len(sub(pts[i], pts[i - 1])));
  const L = S[S.length - 1], N = Math.ceil(L * 4), T = []; let j = 0;
  for (let i = 0; i <= N; i++) { const s = i / N * L; while (j < S.length - 2 && S[j + 1] < s) j++; T.push(mix(pts[j], pts[j + 1], (s - S[j]) / (S[j + 1] - S[j] || 1))); }
  const at = s => { const x = Math.max(0, Math.min(1, s / L)) * N, i = Math.min(N - 1, x | 0); return mix(T[i], T[i + 1], x - i); };
  const frame = s => { const t = norm(sub(at(s + .8), at(s - .8))), sd = norm(cross(t, [0, 1, 0])); return { p: at(s), t, s: sd, u: cross(sd, t) }; };
  const pos = (s, u = 0, sd = 0, f = 0) => { const F = frame(s); return add(add(add(F.p, F.u, u), F.s, sd), F.t, f); };
  return { L, at, frame, pos };
}
/* le ruban : une nappe plate qui peut s'enrouler jusqu'à former un tunnel */
export function ribbon(cv, s0, s1, prof, q, o = {}) {
  const st = q > .7 ? .5 : .8, nu = Math.max(2, Math.round((s1 - s0) / st)), F = []; for (let i = 0; i <= nu; i++) F.push(cv.frame(s0 + (s1 - s0) * i / nu));
  const at = (s, v) => { const x = Math.max(0, Math.min(.9999, (s - s0) / (s1 - s0))) * nu, i = x | 0, t = x - i, a = F[i], b = F[i + 1], p = mix(a.p, b.p, t), sd = mix(a.s, b.s, t), up = mix(a.u, b.u, t), P = prof(s), y = v * 2 - 1; let X, Y; const ph = o.ph || 0;
    if (P.k < .05) { X = y * P.w; Y = 0; } else { const r = 2 * P.w / P.k, g = y * P.k / 2; X = r * Math.sin(g); Y = r * (1 - Math.cos(g)); }
    const flat = 1 - Math.min(1, P.k / 3); Y += flat * P.a * (Math.sin(y * 2.6 + s * .21 + ph) * .5 + Math.sin(y * 5.1 - s * .13 + ph * 2) * .18); X += (o.x || 0) * (P.e ?? 1) * flat * Math.sin(s * .17 + ph) ; const c = Math.cos(P.r * flat), n = Math.sin(P.r * flat);
    return add(add(p, sd, X * c - Y * n), up, X * n + Y * c + P.y + (o.y || 0) * (P.e ?? 1) * flat * Math.cos(s * .17 + ph)); };
  const fn = (u, v) => at(s0 + (s1 - s0) * u, v), NV = o.nv || (q > .7 ? 18 : 12);
  sheet(fn, nu, NV, { th: o.th || 420, dAt: u => s0 + (s1 - s0) * u, fade: o.fade ? u => o.fade(s0 + (s1 - s0) * u) : null, sway: 0 });
  if (o.fly) for (let k = 0; k < o.fly * q; k++) { const a = rr(0, .75), b = Math.min(1, a + rr(.25, .6)), v = R() < .5 ? (R() < .5 ? rr(-.04, .06) : rr(.94, 1.04)) : R(), P = [], m = 26, l = rr(.03, .3); for (let i = 0; i <= m; i++) { const t = i / m, u = a + (b - a) * t; P.push(add(fn(u, v + .02 * Math.sin(t * 6)), [0, 1, 0], l * Math.sin(t * 3.14))); } strand(P, { w0: .01, w1: .008, b0: rr(.2, .8), b1: rr(.2, .7), d0: s0 + (s1 - s0) * a, sway: .1 }); }
}

/* ---------- les deux visages : sculptés, puis tissés de fibres ---------- */
export function head(buf, o) { // o : c centre, f regard, k échelle, hair, beard, d0
  const H = new Uint32Array(buf, 0, 8), [nv, nf, ns, np, a0, a1, a2] = H; let p = 32; const S = 4 / 20000;
  const FA = new Uint16Array(buf, p, nf * 3); p += nf * 6; const rd = n => { const a = new Int16Array(buf, p, n * 3); p += n * 6; return a; }, V = rd(nv), HD = rd(ns), sets = [rd(a0), rd(a1), rd(a2)];
  const rn = n => { const a = new Int8Array(buf, p, n * 3); p += n * 3; return a; }, N = rn(nv), CV = new Uint8Array(buf, p, nv); p += nv; const sn = [rn(a0), rn(a1), rn(a2)], LN = new Uint8Array(buf, p, ns); p += ns; const DE = new Int8Array(buf, p, np * 4), DB = new Uint8Array(buf, p, np * 4);
  const f = norm(o.f), up = norm(add([0, 1, 0], f, -f[1])), x = cross(up, f), k = o.k, dir = (a, b, c) => add(add(mul(x, a), up, b), f, c), W = (a, b, c) => add(o.c, dir(a, b, c), k), q = o.q;
  const smo = t => { t = clamp01(t); return t * t * (3 - 2 * t); }, al = (a, b, c) => { const hl = -.38 + .86 * smo((c + .35) / 1.1), ear = Math.abs(a) > .56 && b < .32 && c > -.4; return 1 - (ear ? 0 : o.dark * smo((b - hl + .04) / .16)); };
  const base = verts.n; for (let i = 0; i < nv; i++) vert(W(V[i * 3] * S, V[i * 3 + 1] * S, V[i * 3 + 2] * S), dir(N[i * 3] / 127, N[i * 3 + 1] / 127, N[i * 3 + 2] / 127), { d: o.d0 + 3 - V[i * 3 + 1] * S * 2, c: CV[i] / 255, kind: 1, al: al(V[i * 3] * S, V[i * 3 + 1] * S, V[i * 3 + 2] * S), s: Math.max(0, Math.min(1, (o.cut - V[i * 3 + 1] * S - .3 * Math.max(0, V[i * 3 + 2] * S)) / .38)) }); for (let i = 0; i < nf; i++) tri(base + FA[i * 3], base + FA[i * 3 + 1], base + FA[i * 3 + 2]);
  let at = 0; for (let j = 0; j < ns; j++) { const L = LN[j]; let a = HD[j * 3] * S, b = HD[j * 3 + 1] * S, c = HD[j * 3 + 2] * S; const P = [], B = []; for (let i = 0; i < L; i++) { const z = (at + i) * 4; a += DE[z] / 1800; b += DE[z + 1] / 1800; c += DE[z + 2] / 1800; P.push(W(a, b, c)); B.push(al(a, b, c) * DB[z + 3] / 255 * Math.max(0, Math.min(1, (b + .3 * Math.max(0, c) - o.cut + .12) / .3)) * (c > .25 && b < .45 ? (b < -.3 ? .3 : .6) : 1)); } at += L; if (q < 1 && j % 100 > 62 * q + 30) continue; strand(P, { w0: .011, w1: .011, bs: B, bk: o.bk ?? .55, d0: o.d0 + 3 - b * 2 }); }
  const seedAt = (s, i) => { const A = sets[s], M = sn[s]; return { p: [A[i * 3] * S, A[i * 3 + 1] * S, A[i * 3 + 2] * S], n: [M[i * 3] / 127, M[i * 3 + 1] / 127, M[i * 3 + 2] / 127] }; };
  /* cheveux et barbe : des prolongements courts, peignés */
  const fur = (s, i, L, comb, lift, w, b) => { const g = seedAt(s, i); let P = [W(...g.p)], v = norm(add(mul(g.n, lift), comb(g.p))), pos = g.p; const n = Math.max(4, Math.round(L / .05)); const cv = ball(); for (let j = 0; j < n; j++) { v = norm(add(add(v, cv, .1), [0, -(o.fall || 0) * j / n, 0])); const out = dot(g.n, v); if (out < .05) v = norm(add(v, g.n, .12)); pos = add(pos, v, .05); P.push(W(...pos)); } const m = o.tuft && s === 0 ? Math.round(o.tuft * Math.max(.5, q)) : 1; for (let e = 0; e < m; e++) { const z = ball(), z2 = ball(); strand(e ? P.map((p, j) => add(add(p, z, .045), z2, .09 * (j / n) ** 2)) : P, { w0: w, w1: w * .4, b0: b * rr(.25, .8), b1: b * rr(.5, 1.2), d0: o.d0 + 1, sway: .06 }); } return P; };
  const nh = Math.min(a0, Math.round(o.hair.n * q)); for (let i = 0; i < nh; i++) fur(0, i, o.hair.L * rr(.5, 1.2), o.hair.comb, o.hair.lift, .013, o.hair.b);
  if (o.beard) for (let i = 0; i < a1 * Math.min(1, q + .2); i++) fur(1, i, o.beard * rr(.5, 1.3), p => [p[0] * .5, -1, .35], .7, .012, .6);
  /* départ des fils sous le cou */
  const out = []; for (let i = 0; i < a2; i++) { const s = seedAt(2, i); out.push(W(s.p[0], o.cut + .1, s.p[2])); } return out;
}
export { rr, ball, sphere, LOGO };
