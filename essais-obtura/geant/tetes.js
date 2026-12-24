/* Les deux visages : le relief vient de gabriel.bin et arthur.bin, tout le reste est fait de fibres. */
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

