/* Filaments Obtura : toute la géométrie pousse ici, au chargement.
   Une gerbe = des centaines de fils partis d'un même point, qui restent serrés en faisceau,
   se séparent à angle doux et finissent chacun par un point de lumière. */
import AXE from './logo.js?v=1';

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

/* ---------- surfaces (visages) ---------- */
export function vert(p, n, o) { // o : d distance, c creux/bosse, sway, kind (0 tissu, 1 visage)
  verts.need(1); const k = verts.n++, q = k * 6, c = k * 24, { f, i8, u8 } = verts;
  f[q] = p[0]; f[q + 1] = p[1]; f[q + 2] = p[2]; f[q + 3] = o.d || 0; i8[c + 16] = n[0] * 127; i8[c + 17] = n[1] * 127; i8[c + 18] = n[2] * 127; i8[c + 19] = (o.kind || 0) * 127;
  u8[c + 20] = clamp01(o.c ?? .5) * 255; u8[c + 21] = (o.s || 0) * 255; u8[c + 22] = clamp01(o.sway || 0) * 255; u8[c + 23] = clamp01(o.al ?? 1) * 255; box(p); return k;
}
const clamp01 = x => Math.max(0, Math.min(1, x));
export function tri(a, b, c) { if (tris.n + 3 > tris.a.length) { const t = new Uint32Array(tris.a.length * 1.6 | 0); t.set(tris.a); tris.a = t; } tris.a[tris.n++] = a; tris.a[tris.n++] = b; tris.a[tris.n++] = c; }

/* lisse une suite de points clés en courbe */
export const spline = K => { const n = K.length - 1; return t => { const x = Math.max(0, Math.min(.99999, t)) * n, i = x | 0, f = x - i, g = j => K[Math.max(0, Math.min(n, j))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); }; };

/* ---------- la gerbe ---------- */
const curl = (p, s, k) => [Math.sin(p[1] * k + s) + .5 * Math.sin(p[2] * k * 2.1 + s * 2), Math.sin(p[2] * k + s * 1.7) + .5 * Math.sin(p[0] * k * 2.3 + s), Math.sin(p[0] * k + s * 2.3) + .5 * Math.sin(p[1] * k * 1.9 + s * 3)];
export const turn = (v, ax, a) => { const c = Math.cos(a), s = Math.sin(a), d = dot(ax, v) * (1 - c), x = cross(ax, v); return [v[0] * c + x[0] * s + ax[0] * d, v[1] * c + x[1] * s + ax[1] * d, v[2] * c + x[2] * s + ax[2] * d]; };
/* relie des points à une racine : chaque point choisit le parent le plus proche, en tenant compte
   du chemin déjà parcouru (bf). Petit bf : longs détours et branches ; grand bf : éventail direct. */
export function weave(N, bf) {
  const n = N.length, par = new Int32Array(n).fill(-1), best = new Float32Array(n).fill(1e9), pl = new Float32Array(n), done = new Uint8Array(n), order = [0]; done[0] = 1; let c = 0;
  for (let k = 1; k < n; k++) { let m = -1, mv = 1e9; const [x, y, z] = N[c], l = pl[c] * bf; for (let i = 1; i < n; i++) { if (done[i]) continue; const q = N[i], a = q[0] - x, b = q[1] - y, e = q[2] - z, v = Math.sqrt(a * a + b * b + e * e) + l; if (v < best[i]) { best[i] = v; par[i] = c; } if (best[i] < mv) { mv = best[i]; m = i; } } done[m] = 1; pl[m] = pl[par[m]] + len(sub(N[m], N[par[m]])); order.push(m); c = m; }
  const leaves = new Float32Array(n), kids = new Int32Array(n); for (let k = n - 1; k > 0; k--) { const i = order[k]; if (!leaves[i]) leaves[i] = 1; leaves[par[i]] += leaves[i]; kids[par[i]]++; }
  return { par, leaves, kids, order, pl };
}
/* tire les fils : un par extrémité, chacun parcourt tout le chemin depuis la racine */
export function threads(N, T, o) {
  const { par, leaves, kids, order } = T, n = N.length;
  for (let it = 0; it < (o.smooth ?? 4); it++) { const M = N.map(p => [0, 0, 0]), S = N.map(p => p); for (let i = 1; i < n; i++) M[par[i]] = add(M[par[i]], N[i], leaves[i]); for (let i = 1; i < n; i++) if (kids[i]) S[i] = add(mul(N[i], .4), mix(N[par[i]], mul(M[i], 1 / leaves[i]), .5), .6); for (let i = 1; i < n; i++) N[i] = S[i]; }
  const lead = o.lead || [], out = [], pack = o.pack ?? .02, step = o.step || .17;
  for (let i = 1; i < n; i++) {
    if (kids[i] && R() > (o.all ?? .75)) continue; const ch = []; for (let j = i; j >= 0; j = par[j]) ch.push(j); ch.reverse(); const u = ball(), K = [], Rk = [], Lk = [];
    const nl = lead.length, all = leaves[0], sl = nl ? (R() * R() * nl * .8) | 0 : 0;
    if (o.run) for (const [p, l] of o.run()) { K.push(p); Rk.push(0); Lk.push(l); } else for (let j = sl; j < nl; j++) { K.push(lead[j]); Rk.push(pack * Math.sqrt(all) * (o.leadR ?? 1)); Lk.push(all); }
    for (const j of ch) { if ((nl || o.run) && !j) continue; K.push(N[j]); Rk.push(j === i ? 0 : Math.max(pack * Math.sqrt(leaves[j]), (o.rootR || 0) * Math.exp(-len(sub(N[j], N[0])) / 1.5))); Lk.push(leaves[j]); }
    const P = [], B = [], m = K.length, G = x => Math.max(0, Math.min(m - 1, x)), ph = R() * 60, own = o.wob ?? .02, bi = rr(.55, 1.15) * (R() < (o.hot ?? .06) ? 1.9 : 1);
    for (let j = 0; j < m - 1; j++) { const a = K[G(j - 1)], b = K[j], c = K[j + 1], d = K[G(j + 2)], sg = Math.max(1, Math.min(9, Math.round(len(sub(c, b)) / step)));
      for (let e = 0; e < sg + (j === m - 2 ? 1 : 0); e++) { const t = e / sg, t2 = t * t, t3 = t2 * t, r = Rk[j] + (Rk[j + 1] - Rk[j]) * t, l = Lk[j] + (Lk[j + 1] - Lk[j]) * t, w = curl(b, ph, 2.2), wv = own * Math.sin(Math.PI * Math.min(1, (j + t) / 2)) * (j === m - 2 ? 1 - t : 1), p = [0, 1, 2].map(x => .5 * (2 * b[x] + (c[x] - a[x]) * t + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * t2 + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * t3) + u[x] * r + w[x] * wv); P.push(p); B.push(bi * Math.pow(Math.min(1, 3 / l), o.dim ?? .3) * (sl ? Math.min(1, (j + t) / 3) : 1)); } }
    const d = strand(P, { w0: o.w ?? .0075, w1: o.w ?? .0075, bs: B, bk: o.b ?? .55, d0: o.d0 || 0, sway: o.sway ?? .3, s: o.sd ? o.sd(N[i]) : undefined });
    const e = P[P.length - 1], ds = o.dot || [.03, .07]; const far = Math.min(1, .3 + 1.1 * len(sub(N[i], N[0])) / (o.L || 6)); dot3(e, (ds[0] + (ds[1] - ds[0]) * Math.pow(R(), 2.6)) * far, { b: rr(.55, 1) * (o.db || 1), d, sway: o.sway ?? .3 }); out.push(e);
  }
  return out;
}
/* o : root, dir, L longueur, n points, spread ouverture, lobes, fat largeur des lobes, bf, bend [axe, angle] */
export function gerbe(o) {
  const x = norm(o.dir), y0 = norm(cross(x, Math.abs(x[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), z0 = cross(x, y0), L = o.L, K = [], sp = o.spread ?? .6, fz = o.flat ?? 1; let tw = 0;
  for (let j = 0; j < (o.lobes || 7); j++) { const a = j * 2.4 + rr(-.4, .4), r = sp * Math.sqrt((j + .5) / (o.lobes || 7)) * rr(.75, 1.2), k = { d: o.lobe ? norm(o.lobe(j, o.lobes)) : norm(add(add(x, y0, Math.cos(a) * r * fz), z0, Math.sin(a) * r)), l: rr(.5, 1.05), w: rr(.5, 1.6) }; K.push(k); tw += k.w; }
  const N = [[0, 0, 0]], fat = o.fat ?? .3, ax = o.bend ? norm(o.bend[0]) : null, s = R() * 50;
  for (let i = 0; i < o.n; i++) { let w = R() * tw, k = K[0]; for (const c of K) { k = c; if ((w -= c.w) < 0) break; } const far = R() < .035 ? rr(1.05, 1.4) : 1, t = Math.pow(rr(.05, 1), o.pow ?? .62) * far; N.push(add(mul(k.d, L * k.l * t), ball(), L * fat * k.l * Math.pow(t, 1.15))); }
  const T = weave(N, o.bf ?? .35);
  for (let i = 1; i < N.length; i++) { let p = N[i]; const r = len(p) / L; if (ax) p = turn(p, ax, o.bend[1] * Math.pow(r, 1.2)); p = add(p, curl(p, s, 2.6 / L), L * .045 * Math.min(1, r * 1.6)); N[i] = p; }
  for (let i = 0; i < N.length; i++) N[i] = add(N[i], o.root); return threads(N, T, o);
}
export function dust(c, r, n, s = .02) { for (let i = 0; i < n; i++) dot3(add(c, ball(), r), s * rr(.4, 1.8), { b: rr(.1, .7), sway: 1, type: 1 }); }
/* petits éclats : de fines lignes brisées qui flottent, comme des morceaux de fil */
export function eclats(c, r, n) { for (let i = 0; i < n; i++) { let p = add(c, ball(), r), d = sphere(); const P = [p], m = 2 + (R() * 3 | 0); for (let k = 0; k < m; k++) { d = norm(add(d, sphere(), .8)); p = add(p, d, rr(.08, .42)); P.push(p); } strand(P, { w0: .012, w1: .006, b0: rr(.3, 1), b1: .2, d0: 0, sway: .8, swayFix: 1 }); if (R() < .5) dot3(p, rr(.02, .045), { b: 1, sway: .8 }); } }

/* ---------- le logo ---------- */
export const LK = 6.2 / 64;
export const L3 = (x, y, z = 0) => [(x - 32) * LK, -(y - 32) * LK, z];
/* une corde de lumière : l'axe, sa largeur, et une section ronde où courent tous les fils */
const AX = []; for (let i = 0; i < 90; i++) AX.push([(AXE[i * 3] - 32) * LK, -(AXE[i * 3 + 1] - 32) * LK, AXE[i * 3 + 2] * LK]);
{ const e = (a, b) => { const t = norm([a[0] - b[0], a[1] - b[1], 0]), r = a[2], c = []; for (let k = 1; k <= 7; k++) { const h = k / 7; c.push([a[0] + t[0] * r * h * .98, a[1] + t[1] * r * h * .98, r * Math.sqrt(Math.max(0, 1 - h * h))]); } return c; }; const A0 = e(AX[0], AX[2]).reverse(), B0 = e(AX[89], AX[87]); AX.unshift(...A0); AX.push(...B0); }
const NA = AX.length - 1, ax = u => { const x = Math.max(0, Math.min(.99999, u)) * NA, i = x | 0, t = x - i, g = k => AX[Math.max(0, Math.min(NA, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return [0, 1, 2].map(k => k === 2 ? b[k] + (c[k] - b[k]) * t : .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)); };
export const rope = (u, a, r = 1) => { const p = ax(u), A = ax(u - .03), B = ax(u + .03), t = norm([B[0] - A[0], B[1] - A[1], 0]); return { p: [p[0] - t[1] * Math.cos(a) * r * p[2], p[1] + t[0] * Math.cos(a) * r * p[2], Math.sin(a) * r * p[2] * .8], t, n: [-t[1] * Math.cos(a), t[0] * Math.cos(a), Math.sin(a) * .8], w: p[2] }; };
/* un couloir dans le tracé du logo : u le long, v en travers, z en épaisseur */
const lane = (u, v, z) => { const g = rope(u, 0), w = g.w; return { p: add(add(g.p, g.n, (v - 1) * w), [0, 0, 1], z * w * .6), t: g.t, n: g.n, w }; };
/* le logo : des centaines de points de lumière, chacun au bout de son fil. Les fils se rejoignent dans des noeuds
   serrés derrière le logo, puis repartent de l'autre côté en grandes gerbes : les deux faces d'un même réseau */
export function logo(q) {
  const N = Math.round(3400 * Math.max(.5, q)), T = [], cell = new Map(), key = p => ((p[0] * 7 | 0) + 200) * 1000 + (p[1] * 7 | 0);
  while (T.length < N) { let best = null, bd = -1; for (let k = 0; k < 9; k++) { let u, w; do { u = R(); w = ax(u)[2]; } while (R() > w / .85); const v = R() < .2 ? (R() < .5 ? -1 : 1) * rr(.93, 1) : rr(-1, 1), p = lane(u, v, 0).p; let d = 9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const o of cell.get(key(p) + i * 1000 + j) || []) d = Math.min(d, Math.hypot(o[0] - p[0], o[1] - p[1])); if (d > bd) { bd = d; best = { p, u, v }; } } best.p[2] = .55 * Math.sqrt(Math.max(0, 1 - best.v ** 2)) * ax(best.u)[2]; T.push(best); const k = key(best.p); cell.has(k) ? cell.get(k).push(best.p) : cell.set(k, [best.p]); }
  // u, côté, longueur de la gerbe, points, ouverture, écart, bascule
  const H = [[.985, 1, 8.4, 1500, .72, 1.7, -.2], [.925, 1, 4.6, 380, .5, .8, .5], [.865, 1, 7.6, 1150, .62, 1.1, -.35], [.8, 1, 3.6, 260, .5, .6, .3], [.735, 1, 8.2, 1250, .6, .9, -.3], [.675, 1, 4.2, 320, .55, 1, .4], [.62, 1, 7.4, 1500, .85, 1.2, .25], [.56, 1, 3.8, 280, .5, 1, -.4], [.505, 1, 6.6, 900, .62, .9, .35], [.455, 1, 3.4, 200, .5, 1, .3], [.4, 1, 0, 0, 0, 0, 0], [.335, -1, 0, 0, 0, 0, 0], [.27, -1, 0, 0, 0, 0, 0], [.205, -1, 7.8, 1150, .62, 1, -.15], [.14, -1, 8.8, 1500, .68, 1, -.25], [.075, -1, 4, 260, .5, .9, .3], [.012, .1, 6.8, 1000, .66, .1, .5]];
  const G0 = H.map(h => { const [u, sd] = h, c = lane(u, 0, 0), e = Math.abs(sd) < .5; const way = u > .38 ? 1 : -1, o = e ? mul(c.t, way) : mul(c.n, sd); return { h, u, c: add(add(c.p, o, e ? .15 : c.w * .72), [0, 0, 1], -.75), o, t: mul(c.t, way), pts: [] }; });
  for (const a of T) { let b = G0[0], m = 9; for (const g of G0) { const d = Math.abs(g.u - a.u) + rr(0, .018); if (d < m) { m = d; b = g; } } b.pts.push(a.p); }
  for (const g of G0) { const [, , L, n, sp, out, bd] = g.h, back = norm(add(add(mul(g.t, .55), g.o, out), [0, 0, 1], rr(-.55, .1)));
    begin('logo'); threads([g.c, ...g.pts], weave([g.c, ...g.pts], .75), { smooth: 1, pack: .009, b: .5, dim: .55, all: 1, w: .0075, sway: 0, wob: .01, hot: .08, dot: [.02, .07], L: .3, step: .12, db: 1.4 }); end();
    if (!L) continue; begin('gerbe'); gerbe({ root: g.c, dir: back, lead: [.9, .5, .2].map(k => add(g.c, back, -k * .4)), L, n: Math.round(n * q), spread: sp, lobes: 5 + n / 130 | 0, fat: .17, bf: .5, bend: [[0, 0, 1], bd], b: .46, dim: .62, pow: .48, all: .5, pack: .013, step: .2, w: .0075, wob: .035, dot: L > 6 ? [.026, .115] : [.02, .07], db: 1.2, sway: .25 }); end(); }
}

/* ---------- les deux visages : un réseau de fils qui grimpe du cou, un point à chaque arrivée ---------- */
export function head(buf, o) { // c centre, f regard, k échelle, side côté caméra
  const H = new Uint32Array(buf, 0, 8), [nv, nf, ns, np, a0, a1, a2] = H; let p = 32; const S = 4 / 20000;
  const FA = new Uint16Array(buf, p, nf * 3); p += nf * 6; const rd = n => { const a = new Int16Array(buf, p, n * 3); p += n * 6; return a; }, V = rd(nv), HD = rd(ns), sets = [rd(a0), rd(a1), rd(a2)];
  const rn = n => { const a = new Int8Array(buf, p, n * 3); p += n * 3; return a; }, N = rn(nv), CV = new Uint8Array(buf, p, nv); p += nv; const sn = [rn(a0), rn(a1), rn(a2)], LN = new Uint8Array(buf, p, ns); p += ns; const DE = new Int8Array(buf, p, np * 4), DB = new Uint8Array(buf, p, np * 4);
  const f = norm(o.f), up = norm(add([0, 1, 0], f, -f[1])), x = cross(up, f), k = o.k, dir = (a, b, c) => add(add(mul(x, a), up, b), f, c), W = (a, b, c) => add(o.c, dir(a, b, c), k), q = o.q;
  const base = verts.n; for (let i = 0; i < nv; i++) vert(W(V[i * 3] * S, V[i * 3 + 1] * S, V[i * 3 + 2] * S), dir(N[i * 3] / 127, N[i * 3 + 1] / 127, N[i * 3 + 2] / 127), { d: 0, c: CV[i] / 255, kind: 1, al: o.skin ?? 1, s: Math.max(0, Math.min(1, (o.cut - V[i * 3 + 1] * S - .3 * Math.max(0, V[i * 3 + 2] * S)) / .38)) }); for (let i = 0; i < nf; i++) tri(base + FA[i * 3], base + FA[i * 3 + 1], base + FA[i * 3 + 2]);
  /* la peau : des fils courts qui suivent le relief, coupés au hasard, un point à chaque arrêt */
  const L = norm(add(add(mul(up, .75), o.side, .75), f, .35)); let at = 0;
  for (let j = 0; j < ns; j++) { const n = LN[j]; let a = HD[j * 3] * S, b = HD[j * 3 + 1] * S, c = HD[j * 3 + 2] * S; const P = [], B = [], Y = []; for (let i = 0; i < n; i++) { const z = (at + i) * 4; a += DE[z] / 1800; b += DE[z + 1] / 1800; c += DE[z + 2] / 1800; P.push(W(a, b, c)); Y.push(b); B.push(DB[z + 3] / 255 * Math.max(0, Math.min(1, (b + .3 * Math.max(0, c) - o.cut + .12) / .3)) * (o.hair.zone(a, b, c) ? .3 : 1)); } at += n;
    if (q < 1 && j % 100 > 62 * q + 30) continue;
    for (let i = R() * 6 | 0; i < n - 3;) { const l = 4 + (Math.pow(R(), 1.6) * 26 | 0), e = Math.min(n, i + l), Q = P.slice(i, e), bb = B.slice(i, e); if (Q.length > 2) { const z = bb[bb.length - 1], d = strand(Q, { w0: .0085, w1: .0085, bs: bb.map((v, k) => Math.pow(v, 1.35) * Math.min(1, .35 + k / 5)), bk: .95, d0: 0 }); if (z > .1) dot3(Q[Q.length - 1], rr(.013, .013 + .02 * z), { b: Math.min(1, .2 + z * 1.1), d }); } i = e + (R() * 2 | 0); } }
  const seedAt = (s, i) => { const A = sets[s], M = sn[s]; return { p: [A[i * 3] * S, A[i * 3 + 1] * S, A[i * 3 + 2] * S], n: [M[i * 3] / 127, M[i * 3 + 1] / 127, M[i * 3 + 2] / 127] }; };
  /* cheveux et barbe : des mèches qui partent ensemble, puis s'ouvrent, un point au bout */
  const fur = (s, i, l, h) => { const g = seedAt(s, i), P = [W(...g.p)], cv = ball(), n = Math.max(4, Math.round(l / .06)); let v = norm(add(mul(g.n, h.lift), h.comb(g.p))), pos = g.p; for (let j = 0; j < n; j++) { v = norm(add(add(v, cv, .07), [0, -(h.fall || 0) * j / n, 0])); if (dot(g.n, v) < .05) v = norm(add(v, g.n, .1)); pos = add(pos, v, .06); P.push(W(...pos)); }
    for (let e = 0; e < h.tuft; e++) { const z = ball(), z2 = ball(), e1 = e ? R() < .5 ? P.length : Math.max(4, P.length * rr(.55, 1) | 0) : P.length, Q = P.slice(0, e1).map((p, j) => e ? add(add(p, z, .03), z2, .16 * (j / n) ** 1.7 * h.open) : p), li = .3 + .7 * Math.max(0, dot(dir(...g.n), L)); const d = strand(Q, { w0: .009, w1: .008, b0: h.b * rr(.2, .5) * li, b1: h.b * rr(.4, 1) * li, d0: 1, sway: .08 }); if (R() < h.dot) dot3(Q[Q.length - 1], rr(.014, .04), { b: 1, d, sway: .08 }); } };
  const nh = Math.min(a0, Math.round(o.hair.n * q)); for (let i = 0; i < nh; i++) fur(0, i, o.hair.L * rr(.5, 1.25), o.hair); if (o.beard) for (let i = 0; i < a1 * Math.min(1, q + .2); i++) fur(1, i, o.beard.L * rr(.5, 1.3), o.beard);
  return W(0, o.cut - .1, -.12);
}

/* ---------- le chemin de la caméra ---------- */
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
export { rr, ball, sphere };
