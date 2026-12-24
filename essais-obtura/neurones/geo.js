/* Neurones Obtura : toute la géométrie est cultivée ici, au chargement (rien à télécharger).
   Une fibre = une suite de points de la racine à la pointe. Les fibres d'un même arbre partagent
   leurs branches, c'est ce qui donne les troncs lumineux puis les gerbes de fils fins. */
import LOGO from './logo.js?v=4';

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

/* ---------- la chair : corps et grosses branches en volume ---------- */
export function vert(p, n, o) { // o : d distance, c creux/bosse, sway, kind (0 tissu, 1 visage)
  verts.need(1); const k = verts.n++, q = k * 6, c = k * 24, { f, i8, u8 } = verts;
  f[q] = p[0]; f[q + 1] = p[1]; f[q + 2] = p[2]; f[q + 3] = o.d || 0; i8[c + 16] = n[0] * 127; i8[c + 17] = n[1] * 127; i8[c + 18] = n[2] * 127; i8[c + 19] = (o.kind || 0) * 127;
  u8[c + 20] = clamp01(o.c ?? .5) * 255; u8[c + 21] = (o.s || 0) * 255; u8[c + 22] = clamp01(o.sway || 0) * 255; u8[c + 23] = clamp01(o.al ?? 1) * 255; box(p); return k;
}
const clamp01 = x => Math.max(0, Math.min(1, x));
export function tri(a, b, c) { if (tris.n + 3 > tris.a.length) { const t = new Uint32Array(tris.a.length * 1.6 | 0); t.set(tris.a); tris.a = t; } tris.a[tris.n++] = a; tris.a[tris.n++] = b; tris.a[tris.n++] = c; }
/* un tube organique : P = [x, y, z, rayon], bosselé, effilé */
export function tube(P, o = {}) {
  const n = P.length; if (n < 2) return; const S = o.sides || 9, sd = R() * 9; let t0 = norm(sub(P[1], P[0])), u = norm(cross(t0, Math.abs(t0[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), d = o.d0 || 0, prev = -1;
  for (let i = 0; i < n; i++) {
    const p = P[i], t = norm(sub(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)])); u = norm(add(u, t, -dot(u, t))); const v = cross(t, u); if (i) d += len(sub(p, P[i - 1]));
    const base = verts.n, sl = i < n - 1 ? (p[3] - P[i + 1][3]) / (len(sub(P[i + 1], p)) || 1) : 0;
    for (let k = 0; k < S; k++) { const a = k / S * 6.2832, m = add(mul(u, Math.cos(a)), v, Math.sin(a)), w = 1 + .1 * Math.sin(a * 2 + d * 3.1 + sd) + .07 * Math.sin(a * 3 - d * 5 + sd * 2); vert(add(p, m, p[3] * w), norm(add(m, t, clamp01(sl) * .9)), { d, c: .5 + (w - 1) * 2.4, sway: o.sway ? o.sway(p) : 0, s: o.fray ? clamp01(1.05 - (d - (o.d0 || 0)) / o.fray) : 0 }); }
    if (prev >= 0) for (let k = 0; k < S; k++) { const k2 = (k + 1) % S; tri(prev + k, prev + k2, base + k); tri(prev + k2, base + k2, base + k); }
    prev = base;
  }
}
/* le corps d'une cellule : une masse molle, tirée vers chacune de ses branches */
const ICO = (() => { const t = 1.618, V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm); let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]; const out = []; for (let s = 0; s < 5; s++) { out.push({ V: V.slice(), F }); const M = {}, mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; return M[k] ??= V.push(norm(add(V[a], V[b]))) - 1; }, G = []; for (const [a, b, c] of F) { const x = mid(a, b), y = mid(b, c), z = mid(c, a); G.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); } F = G; } return out; })();
export function bodyShape(r, dirs, k = 1) { const ph = R() * 9, W = dirs.map(() => rr(.7, 1.25)); return v => { let e = 1 + .07 * Math.sin(v[0] * 3.1 + ph) + .06 * Math.sin(v[1] * 4.3 + v[2] * 2 + ph * 2) + .025 * Math.sin(v[2] * 11 + v[0] * 9); for (let i = 0; i < dirs.length; i++) { const c = dot(v, dirs[i]); if (c > .4) e += W[i] * k * (.3 * Math.exp((c - 1) * 11) + .42 * Math.exp((c - 1) * 60)); } return r * e * .9; }; }
export function body(c, shape, lod, d0 = 0) {
  const { V, F } = ICO[lod], base = verts.n, e = .03;
  for (const v of V) { const a = norm(cross(v, Math.abs(v[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), b = cross(v, a), p = mul(v, shape(v)), va = norm(add(v, a, e)), vb = norm(add(v, b, e)), n = norm(cross(sub(mul(va, shape(va)), p), sub(mul(vb, shape(vb)), p))); vert(add(c, p), dot(n, v) < 0 ? mul(n, -1) : n, { d: d0, c: .5 + .3 * Math.sin(v[0] * 7 + v[1] * 9) * Math.sin(v[2] * 8) }); }
  for (const [a, b, c2] of F) tri(base + a, base + b, base + c2);
}

/* ---------- un arbre de dendrites ---------- */
export function tree(o) {
  const out = [], limbs = [], step = o.step || .3, wig = o.wig ?? .16;
  const grow = (p, d, L, n, acc, depth) => {
    // chaque segment : une marche un peu nerveuse, comme un vrai prolongement
    const target = n === 1 ? L * rr(.35, 1.15) : L * rr(.16, .34) * (depth ? 1 : o.trunk ?? 1), k = Math.max(2, Math.round(target / step));
    let drift = mul(ball(), wig * .5); const from = acc.length - 1;
    for (let i = 0; i < k; i++) {
      if (R() < .2) drift = mul(ball(), wig * .7);
      d = add(add(d, drift), ball(), wig * .55);
      if (o.pull) d = add(d, o.pull, .03);
      if (o.flat) d = add(d, o.flat, -dot(d, o.flat) * .8);
      d = norm(d); p = add(p, d, step);
      acc = acc.concat([[p[0], p[1], p[2], Math.sqrt(n)]]);
    }
    if (n >= (o.solid ?? 5)) limbs.push([acc.slice(Math.max(0, from - 1)), from > 0 ? acc[Math.max(0, from - 1)][3] : 0]);
    if (n === 1) { out.push(acc); return; }
    const m = n > 40 && R() < .5 ? 3 : 2, left = L - target; let rest = n, ax = o.flat ? norm(cross(d, o.flat)) : norm(cross(d, sphere()));
    for (let j = 0; j < m; j++) {
      const c = j === m - 1 ? rest : Math.max(1, Math.min(rest - (m - 1 - j), Math.round(n / m * rr(.45, 1.5)))); rest -= c;
      const sp = (o.spread ?? .55) * rr(.6, 1.35) * (n < 6 ? 1.25 : 1), side = m === 2 ? (j ? 1 : -1) : j - 1;
      grow(p, norm(add(d, add(mul(ax, side * sp), ball(), sp * .3))), Math.max(left, step * 3), c, acc, depth + 1);
    }
  };
  grow(o.root, norm(o.dir), o.len, o.leaves, [[...o.root, Math.sqrt(o.leaves)]], 0);
  const rad = o.rad ?? .035, swMax = o.sway ?? .7, sw = p => { const e = Math.min(1, len(sub(p, o.root)) / o.len); return swMax * e * e; };
  /* la branche en volume, sous les fibres */
  if (o.solid !== 0) for (const [L] of limbs) {
    let S = L.map(p => [p[0], p[1], p[2], p[3]]); const first = S[0] === L[0]; for (let it = 0; it < 2; it++) { const Z = S.map(p => p.slice()); for (let i = 1; i < S.length - 1; i++) for (let k = 0; k < 4; k++) Z[i][k] = (S[i - 1][k] + S[i][k] * 2 + S[i + 1][k]) / 4; S = Z; }
    const root = L[0][0] === o.root[0] && L[0][1] === o.root[1]; if (root && o.sink) S.unshift([...add(o.root, norm(o.dir), -o.sink), S[0][3]]);
    let dd = 0; S = S.map((p, i) => { if (i) dd += step; return [p[0], p[1], p[2], Math.min(o.maxR || 9, rad * (o.fat ?? .78) * p[3]) * (root ? 1 + (o.flare ?? 1.1) * Math.exp(-dd * 1.6) : 1) * (i === S.length - 1 && L[L.length - 1][3] < 2.7 ? .4 : 1)]; });
    tube(S, { sway: sw, d0: (o.d0 || 0) + (o.preLen || 0) + len(sub(L[0], o.root)), sides: o.sides || (L[0][3] > 5 ? 10 : 7), fray: root ? o.fray : 0 });
    /* épines dendritiques */
    if (o.spines) for (let i = 1; i < S.length; i++) for (let k = 0; k < o.spines; k++) { const v = sphere(), t = norm(sub(S[i], S[i - 1])), m = norm(add(v, t, -dot(v, t))), a = add(S[i], m, S[i][3]), h = rr(.05, .14), b = add(a, add(m, ball(), .4), h), dq = (o.d0 || 0) + len(sub(a, o.root)); strand([a, mix(a, b, .5), b], { w0: .012, w1: .016, b0: .35, b1: .7, sway: sw(a), swayFix: 1, d0: dq }); dot3(b, .032 * rr(.7, 1.3), { b: .6, sway: sw(a), d: dq }); }
  }
  for (const path of out) {
    const off = ball(), ok = rr(.8, 1.25) / (len(off) || 1), s = R(), pre = o.pre ? o.pre() : null;
    let Q = path.map((p, i) => { const r = Math.min(o.maxR ? o.maxR * 1.25 : 9, rad * p[3]) * (p[3] > 2.3 ? ok : 1); return [p[0] + off[0] * r + rr(-1, 1) * .012, p[1] + off[1] * r + rr(-1, 1) * .012, p[2] + off[2] * r + rr(-1, 1) * .012]; });
    if (pre) { // base évasée : la fibre rejoint le tronc un peu après la sortie du corps
      const g = 4 + R() * 4 | 0, a = pre[pre.length - 1], b = Q[Math.min(Q.length - 1, g)], h = pre[pre.length - 2], v = sub(a, h), n = 4, J = [];
      for (let i = 1; i < n; i++) { const t = i / n; J.push(mix(add(a, v, t * 1.2), b, t * t * (3 - 2 * t))); }
      Q = pre.concat(J, Q.slice(g));
    }
    for (let it = 0; it < (pre ? 5 : 2); it++) { const S = Q.slice(); for (let i = 1; i < Q.length - 1; i++) for (let k = 0; k < 3; k++) S[i][k] = (Q[i - 1][k] + Q[i][k] * 2 + Q[i + 1][k]) / 4; Q = S; }
    const D = strand(Q, { w0: o.w0 ?? .016, w1: o.w1 ?? .007, b0: o.b0 ?? .17, b1: o.b1 ?? .5, swayAt: sw, d0: o.d0 || 0, s });
    if (o.tips !== 0) dot3(Q[Q.length - 1], (o.tips ?? .055) * rr(.6, 1.5), { d: D, b: rr(.45, 1), s, sway: sw(Q[Q.length - 1]) });
  }
}

/* petits éclairs en ligne brisée, comme les éclats de la photo d'exemple */
export function arc(a, b, jag = .25, o = {}) {
  const L = len(sub(b, a)), n = Math.max(4, Math.min(26, Math.round(L / .22))), P = [];
  for (let i = 0; i <= n; i++) { const t = i / n, e = Math.sin(t * Math.PI); P.push(add(mix(a, b, t), ball(), jag * (.25 + e) * Math.min(1, L * .4))); }
  strand(P, { w0: .02, w1: .012, b0: .9, b1: .7, type: 1, ...o });
}
export function sparks(c, r0, r1, n) { for (let i = 0; i < n; i++) { const p = add(c, sphere(), rr(r0, r1)); arc(p, add(p, sphere(), rr(.4, 1.7)), .22); } }
export function dust(c, r, n, s = .02) { for (let i = 0; i < n; i++) dot3(add(c, ball(), r), s * rr(.5, 1.8), { b: rr(.1, .6), sway: 1, type: 1 }); }

/* ---------- un neurone : corps, noyau, gerbes ---------- */
export function neuron(o) {
  const { c, r } = o, q = o.q ?? 1;
  const dirs = o.dirs || []; while (dirs.length < o.trees) { let best = null, bd = -9; for (let i = 0; i < 12; i++) { const v = sphere(); let m = 9; for (const e of dirs) m = Math.min(m, 1 - dot(v, e)); if (m > bd) { bd = m; best = v; } } dirs.push(best); }
  const shape = bodyShape(r, dirs), lod = o.lod ?? 3; if (o.head) { /* pas de corps : le visage le remplace */ } else body(c, shape, lod, 0);
  if (!o.head) for (const dir of dirs) {
    const ex = add(c, dir, shape(dir) * .97);
    tree({ ...o, sink: r * .35, preLen: 1.2, root: ex, dir, len: o.len * rr(.65, 1.2), leaves: Math.max(3, Math.round(o.leaves * q * rr(.5, 1.5))), rad: o.rad ?? .04,
      pre: () => { // la fibre glisse sur le corps avant de partir
        let v = norm(add(dir, sphere(), rr(.7, 1.7))), P = []; const n = 9;
        for (let i = 0; i < n; i++) { const t = i / n, e = t * t * (3 - 2 * t); const w = norm(mix(v, dir, e * .97)); P.push(add(c, w, shape(w) * 1.012)); }
        return P;
      } });
  }
  const m = Math.round((o.shell ?? 90) * q); // membrane
  for (let i = 0; i < m; i++) { let v = sphere(), d = norm(cross(v, sphere())), P = []; const n = 5 + R() * 13 | 0, rj = rr(1.005, 1.03); for (let k = 0; k < n; k++) { P.push(add(c, v, shape(v) * rj)); d = norm(add(d, ball(), .35)); v = norm(add(v, d, .16)); } strand(P, { w0: .012, w1: .006, b0: .32, b1: .1 }); }
  sparks(c, r * 1.2, r + o.len * .55, Math.round((o.arcs ?? 22) * q));
  dust(c, r + o.len * .8, Math.round(120 * q));
}

/* ---------- le logo, coeur du réseau ---------- */
export const LK = 6.2 / 64;                          // une unité du logo en unités du monde
export const L3 = (x, y, z = 0) => [(x - 32) * LK, -(y - 32) * LK, z];
const RM = LOGO.R / 100, bulge = d => .92 * LK * Math.sqrt(Math.max(0, d * (2 * RM - d)));
/* relief du logo, lu dans logo-relief.png : profondeur sous la peau en chaque point */
let F = null; export const setField = d => { F = d; };
const depth = (x, y) => { const u = Math.max(0, Math.min(510, x * 8)), v = Math.max(0, Math.min(510, y * 8)), i = u | 0, j = v | 0, a = u - i, b = v - j, g = (i, j) => F[(j * 512 + i) * 4]; return ((g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b) / 255 * RM; };
const slope = (x, y) => { const e = .6, gx = depth(x + e, y) - depth(x - e, y), gy = depth(x, y + e) - depth(x, y - e), l = Math.hypot(gx, gy) || 1; return [gx / l, gy / l]; };
const skin = (x, y, z, up = 0) => { const d = depth(x, y); return L3(x, y, z * (bulge(d) + up)); };
export function logo(q) {
  const outs = [];
  /* la chair : des nappes de fibres qui suivent le geste du logo, se croisent et se soulèvent */
  for (const [lv, a] of LOGO.c) {
    const d = lv / 100, n = a.length / 2, P = [];
    for (let i = 0; i < n; i++) P.push([a[i * 2] / 100, a[i * 2 + 1] / 100]);
    if (lv === 0) outs.push(P);
    const copies = Math.round((lv < 20 ? 7 : 8) * Math.max(.55, q));
    for (let side = 1; side >= (q > .7 ? -1 : 1); side -= 2) for (let k = 0; k < copies; k++) {
      const m = Math.round(n * rr(.12, .6)), st = R() * n | 0, ph = R() * 6.3, fr = rr(.04, .12), amp = rr(.15, .75), lift = R() < .22 ? rr(.03, .16) : rr(0, .03), Q = [], hot = R();
      for (let i = 0; i < m; i++) { const p = P[(st + i) % n], g = slope(p[0], p[1]), t = i / (m - 1), w = amp * (Math.sin(i * fr + ph) + .4 * Math.sin(i * fr * 2.7 + ph * 2)) + (lv < 20 ? .25 : 0); const x = p[0] + g[0] * w, y = p[1] + g[1] * w; Q.push(skin(x, y, side, lift * Math.sin(t * 3.14))); }
      if (m > 4) strand(Q, { w0: hot > .93 ? .026 : .011, w1: .008, b0: hot > .93 ? 1 : rr(.4, .95), b1: rr(.25, .7), d0: rr(0, 6) });
    }
  }
  const O = outs.reduce((a, b) => a.length > b.length ? a : b), n = O.length;
  /* les artères : elles entrent par le bord, rampent sur la chair et se divisent */
  const vein = (x, y, ang, w, L, gen, d0, side) => {
    const Q = []; let px = x, py = y, t = 0, wob = 0; const st = .32;
    while (t < L) { ang += (wob = wob * .8 + rr(-.05, .05)); let nx = px + Math.cos(ang) * st, ny = py + Math.sin(ang) * st; const dp = depth(nx, ny); if (dp < 1.1 && t > 1.2) { const g = slope(nx, ny); const want = Math.atan2(g[1], g[0]); let da = want - ang; da = Math.atan2(Math.sin(da), Math.cos(da)); ang += da * .35; nx = px + Math.cos(ang) * st; ny = py + Math.sin(ang) * st; }
      px = nx; py = ny; t += st; Q.push([px, py]); if (gen < 3 && t > 1 && R() < (gen ? .1 : .14)) vein(px, py, ang + (R() < .5 ? -1 : 1) * rr(.5, 1), w * .6, L * rr(.35, .6), gen + 1, d0 + t * LK, side); }
    const c = Math.max(2, Math.round(w * 190)); for (let k = 0; k < c; k++) { const o = (k / c - .5) * w * 9, o2 = rr(0, w * .9); strand(Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, f = 1 - i / Q.length * .7; return skin(p[0] - (b[1] - a[1]) / l * o * f, p[1] + (b[0] - a[0]) / l * o * f, side, .03 + o2); }), { w0: .017, w1: .008, b0: .8 / (1 + gen * .35), b1: .03, d0 }); }
  };
  for (let i = 0; i < 30; i++) { const j = Math.floor((i + R()) / 30 * n) % n, p = O[j], g = slope(p[0], p[1]); vein(p[0], p[1], Math.atan2(g[1], g[0]) + rr(-.9, .9), rr(.03, .06), rr(9, 20), 0, 0, i % 4 === 3 ? -1 : 1); }
  /* le duvet : des milliers de filaments courts qui effacent le contour dans le décor */
  for (let i = 0; i < 2600 * q; i++) { const p = O[R() * n | 0], g = slope(p[0], p[1]), e = rr(0, 1.8), side = R() < .7 ? 1 : -1, x = p[0] + g[0] * e, y = p[1] + g[1] * e; let P = skin(x, y, side), v = norm([-g[0] + g[1] * rr(-1, 1), g[1] + g[0] * rr(-1, 1), side * rr(.1, .8)]); const Q = [P], inner = Math.hypot(p[0] - 32, p[1] - 32) < 24, m = inner ? 4 + R() * 3 | 0 : 5 + R() * R() * 14 | 0; for (let k = 0; k < m; k++) { v = norm(add(v, ball(), .3)); P = add(P, v, .085); Q.push(P); } strand(Q, { w0: .012, w1: .005, b0: rr(.3, .7), b1: .1, sway: .12 }); if (R() < .1) dot3(P, .03, { b: .8, sway: .12, d: m * .085 }); }
  /* les cordages, comme dans un vrai coeur : tendus dans les creux du logo */
  for (let i = 0; i < 90 * q; i++) { const a = O[R() * n | 0], b = O[R() * n | 0], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(a[0] - b[0], a[1] - b[1]); if (l < 5 || l > 27 || depth(mx, my) > .2 || depth(mx * .5 + a[0] * .5, my * .5 + a[1] * .5) > .4 || depth(mx * .5 + b[0] * .5, my * .5 + b[1] * .5) > .4 || Math.hypot(mx - 32, my - 32) > 21) continue;
    const Q = [], sag = ball(), z0 = rr(-.5, .3); for (let k = 0; k <= 18; k++) { const t = k / 18, e = Math.sin(t * 3.14); Q.push(add(L3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z0 * e), sag, .22 * e)); } strand(Q, { w0: .011, w1: .011, b0: .4, b1: .4 }); if (R() < .5) dot3(Q[9], .045, { b: .7, d: 1 }); }
  return outs;
}
/* les racines : elles coulent dans la chair, la quittent en glissant, puis se ramifient */
export function logoDendrites(outs, q) {
  const O = outs.reduce((a, b) => a.length > b.length ? a : b), n = O.length;
  let area = 0; for (let i = 0; i < n; i++) { const a = O[i], b = O[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; } const sg = area > 0 ? 1 : -1;
  const roots = 58;
  for (let r = 0; r < roots; r++) {
    const j = Math.floor((r + rr(-.35, .35) + roots) / roots * n) % n, p = O[j], a = O[(j - 3 + n) % n], b = O[(j + 3) % n];
    const tx = (b[0] - a[0]), ty = (b[1] - a[1]), tl = Math.hypot(tx, ty), nx = sg * ty / tl, ny = -sg * tx / tl;
    const away = [p[0] - 32, p[1] - 32], open = (nx * away[0] + ny * away[1]) / Math.hypot(...away);
    if (open < .4 || (p[0] > 26 && p[0] < 47 && p[1] > 34 && Math.hypot(...away) < 26)) continue; // pas dans les creux
    const way = R() < .5 ? 1 : -1, big = r % 4 === 0, lean = way * rr(.35, .95), dx = nx + tx / tl * lean, dy = ny + ty / tl * lean, front = R() < .5 ? 1 : -1;
    tree({ root: L3(p[0] - nx * .6, p[1] - ny * .6, -.34), dir: norm([dx, -dy, front * rr(.05, .45)]), len: big ? rr(10, 14) : rr(4, 8), leaves: Math.max(6, Math.round((big ? 170 : 50) * q * rr(.7, 1.3))), spread: .5, wig: .17, rad: big ? .058 : .046, step: .26, sink: 0, fat: .42, flare: .25, preLen: 2, solid: 6, sides: q > .7 ? 9 : 6, tips: .06, b0: .5, b1: .42, w0: .017, w1: .008,
      pre: () => { const span = rr(6, 26), dep = Math.pow(R(), .7) * 7, z = R() < .68 ? 1 : -1, je = j + (big ? rr(-5, 5) : rr(-2.5, 2.5)), P = [], m = 14, li = rr(0, .1);
        for (let i = 0; i < m; i++) { const t = i / m, k = ((Math.round(je - way * span * (1 - t))) % n + n) % n, e = dep * Math.pow(1 - t, 1.3), A = O[(k - 2 + n) % n], B = O[(k + 2) % n], X = B[0] - A[0], Y = B[1] - A[1], l = Math.hypot(X, Y) || 1; P.push(skin(O[k][0] - sg * Y / l * e, O[k][1] + sg * X / l * e, z, li + .05 * t)); }
        return P; } });
  }
  sparks([0, 0, -1], 3.6, 9, Math.round(80 * q)); sparks([0, 0, .6], 1.5, 3.8, Math.round(26 * q)); dust([0, 0, 0], 13, Math.round(420 * q));
}

/* ---------- l'axone : la ligne que suit la caméra ---------- */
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
export function axon(cv, s0, s1, q, o = {}) {
  const N = Math.round((o.n ?? 46) * Math.max(.6, q)), st = .55, m = Math.ceil((s1 - s0) / st);
  const F = []; for (let i = 0; i <= m; i++) F.push(cv.frame(s0 + (s1 - s0) * i / m));
  for (let k = 0; k < N; k++) {
    const h = (k * .618) % 1, h2 = (k * .3719 + .13) % 1, h3 = (k * .7548) % 1, P = [], rad = (o.r ?? .3) * Math.sqrt(h) + (h2 > .9 ? .25 : 0);
    for (let i = 0; i <= m; i++) { const s = s0 + (s1 - s0) * i / m, f = F[i], a = h2 * 6.283 + s * (.16 + h3 * .1) * (k % 2 ? 1 : -1), r = rad * (1 + .3 * Math.sin(s * .5 + h * 20)) + .05 * Math.sin(s * 1.7 + h3 * 30); P.push(add(add(f.p, f.s, Math.cos(a) * r), f.u, Math.sin(a) * r)); }
    strand(P, { w0: .013, w1: .013, b0: .42, b1: .42, d0: s0, s: h3 });
  }
}
/* gaines de myéline : des spirales serrées, avec un vide entre deux */
export function myelin(cv, s0, s1, q) {
  const LEN = 3.3, GAP = .75;
  for (let s = s0; s < s1; s += LEN + GAP) {
    for (let k = 0; k < 40 * Math.max(.6, q); k++) { const a0 = R() * 6.283, tw = rr(.5, 1.4) * (k % 2 ? 1 : -1), layer = rr(.82, 1.03), P = [];
      for (let i = 0; i <= 22; i++) { const t = i / 22, f = cv.frame(s + t * LEN), r = .86 * layer * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, .06 + t * .88))), .32), a = a0 + tw * t * 2.2; P.push(add(add(f.p, f.s, Math.cos(a) * r), f.u, Math.sin(a) * r)); }
      strand(P, { w0: .013, w1: .013, b0: .36, b1: .36, d0: s }); }
    for (let k = 0; k < 7; k++) { const f = cv.frame(s + LEN * (.1 + k * .133)), r = .86, P = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.283; P.push(add(add(f.p, f.s, Math.cos(a) * r), f.u, Math.sin(a) * r)); } strand(P, { w0: .008, w1: .008, b0: .3, b1: .3, d0: s }); }
    const g = cv.frame(s + LEN + GAP / 2); for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = add(mul(g.s, Math.cos(a)), g.u, Math.sin(a)); arc(add(g.p, d, .3), add(add(g.p, d, rr(.9, 2)), g.t, rr(-1, 1)), .2); }
    for (let i = 0; i < 16; i++) { const a = R() * 6.28, d = add(mul(g.s, Math.cos(a)), g.u, Math.sin(a)), P = [add(g.p, d, .28)]; let v = d; for (let k = 0; k < 9; k++) { v = norm(add(v, ball(), .35)); P.push(add(P[k], v, .11)); } strand(P, { w0: .014, w1: .007, b0: .7, b1: .5, d0: s + LEN }); dot3(P[9], .05, { b: .8, d: s + LEN + 1 }); }
  }
}
/* les fils qui tiennent une image de projet */
export function clutch(cv, s, img, q) {
  const { c, x, y, w, h } = img;
  for (let i = 0; i < Math.round(54 * Math.max(.55, q)); i++) {
    const e = R(); let u, v; if (e < .5) { u = rr(-1, 1); v = R() < .5 ? 1 : -1; } else { u = R() < .5 ? 1 : -1; v = rr(-1, 1); }
    const E = add(add(c, x, u * w), y, v * h), a = s + rr(.8, 5.5), A = cv.pos(a, rr(-.2, .2), rr(-.2, .2)), f = cv.frame(a), out = norm(sub(E, c));
    const B = add(add(A, f.t, -rr(.4, 1.6)), f.u, rr(-.8, .6)), C = add(E, out, rr(.4, 1.8)), P = [], n = 24;
    for (let k = 0; k <= n; k++) { const t = k / n, m = 1 - t, p = add(add(add(mul(A, m * m * m), B, 3 * m * m * t), C, 3 * m * t * t), E, t * t * t); P.push(add(p, ball(), .05 * Math.sin(t * Math.PI))); }
    for (let it = 0; it < 2; it++) for (let k = 1; k < n; k++) P[k] = mix(P[k], mix(P[k - 1], P[k + 1], .5), .5);
    const D = strand(P, { w0: .014, w1: .008, b0: .22, b1: .55, d0: a, s: R() }); dot3(E, .055 * rr(.7, 1.4), { d: D, b: .95 });
  }
  sparks(c, 2.6, 4.4, Math.round(9 * q));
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
  /* la pensée : des dendrites jaillissent du crâne */
  for (let i = 0; i < o.trees; i++) { const g = seedAt(0, 40 + i * 31), gn = dir(...g.n), away = norm(add(add(gn, f, -.35), [0, .25, 0])); if (g.p[2] > .2) continue;
    tree({ root: W(...add(g.p, g.n, -.02)), dir: away, len: rr(3.6, 6.6), leaves: Math.round(rr(26, 70) * q), rad: .036, spread: .5, wig: .17, step: .24, sink: .1, maxR: .17, flare: .1, fray: 1.5, preLen: .6, tips: .055, b0: .45, b1: .45, spines: q > .7 ? 1 : 0, d0: o.d0,
      pre: () => { const b = seedAt(0, 40 + i * 31), t = norm(add(ball(), b.n, -dot(ball(), b.n))), P = []; for (let j = 7; j > 0; j--) { const e = j / 7; let u = add(b.p, t, e * .5); const l = len(u) || 1, l0 = len(b.p); u = mul(u, (l0 + .015) / l); P.push(W(...u)); } return P; } }); }
  /* le tronc : le cou se défait en racines */
  for (let i = 0; i < 22; i++) { const g = seedAt(2, i * 9 % a2), rt = W(g.p[0] * .72, o.cut - .32, g.p[2] * .72 - .05); tree({ root: rt, dir: add(add([0, -1, 0], x, g.p[0] * .9), f, g.p[2] * .7 - .1), len: rr(4, 7.5), leaves: Math.round(rr(26, 64) * q), rad: .042, spread: .5, wig: .17, step: .25, sink: .5, preLen: .5, tips: .055, b0: .2, b1: .45, spines: q > .7 ? 1 : 0, d0: o.d0 + 4,
      pre: () => { const s = seedAt(2, R() * a2 | 0), P = []; for (let j = 0; j < 6; j++) { const t = j / 6, y = o.cut + .05 - .4 * t, w = 1 - .2 * t; P.push(W((s.p[0] * (1 - t) + g.p[0] * t) * w, y, (s.p[2] * (1 - t) + g.p[2] * t) * w)); } return P; } }); }
  sparks(o.c, 2.6, 5, Math.round(14 * q)); dust(o.c, 6, Math.round(160 * q));
}
export { rr, ball, sphere, LOGO };
