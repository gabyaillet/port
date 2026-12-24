/* Le géant : tout est calculé ici, au chargement, dans un fil à part pour que la page reste fluide. */
import * as C from './corps.js?v=1';
import * as T from './tetes.js?v=1';
const add = T.add, mul = T.mul, norm = T.norm, cross = T.cross;
export const PROJETS = 16;

/* seize places pour les images : un tour complet du corps, au ras de la peau */
function places(b) {
  const L = []; let pr = null;
  for (let i = 0; i < PROJETS; i++) { const a = 1.2 - i / PROJETS * 6.05, dir = [Math.cos(a), 0, Math.sin(a)]; let best = null, bc = 1e9;
    for (let y = -4.6; y <= 8.4; y += .4) for (let r = 2; r < 11.5; r += .25) { const c = [dir[0] * r, y, dir[2] * r], d = b.sd(c); if (d < .75 || d > 1.45) continue; let ok = 1, open = 9; for (let k = 0; k <= 8; k++) { const q = b.sd(add(c, dir, k * .5)); open = Math.min(open, q); if (q < .72) ok = 0; } if (!ok) continue; for (const [u, v] of [[-1.25, 0], [1.25, 0], [0, .8], [0, -.8]]) if (b.sd([c[0] - dir[2] * u, y + v, c[2] + dir[0] * u]) < .5) ok = 0; if (!ok) continue;
      const w = pr ? Math.hypot(c[0] - pr[0], (c[1] - pr[1]) * 1.1, c[2] - pr[2]) : 0, wave = 1.6 + 2.6 * Math.sin(i * .9), cost = Math.max(0, w - 4.2) * 1.6 + Math.abs(y - wave) * .8 + Math.abs(d - 1) * .5 + (i > 6 && i < 11 && Math.abs(c[0]) < 6 && y < 3.2 ? 6 : 0); if (cost < bc) { bc = cost; best = c; } }
    const c = best || add(pr, [0, .6, 0]); pr = c; const z = norm(add(add(dir, [-dir[2], 0, dir[0]], (i % 2 ? .2 : -.2)), [0, 1, 0], .05)), x = norm(cross([0, 1, 0], z)); L.push({ c, z, x, y: cross(z, x), w: 1.2, h: .75, src: `../neurones/img/${String(i + 1).padStart(2, '0')}.webp` }); }
  return L;
}
export async function build(q, base) {
  const bins = await Promise.all(['gabriel', 'arthur'].map(n => fetch(new URL(`./${n}.bin?v=1`, base)).then(r => r.arrayBuffer())));
  const K = await fetch(new URL('./champ.bin?v=1', base)).then(r => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(b => C.lit(new Uint8Array(b))).catch(() => undefined);
  const b = C.sculpte(K), images = places(b), f = C.fibres(b, { n: 46000 * q | 0, images });
  /* visages */
  T.begin('t'); const [g, a] = C.VISAGES, side = [0, 0, -1];
  T.seed(61); T.head(bins[0], { c: g.c, f: g.f, side, k: g.k, q: Math.max(.6, q), cut: -.95, skin: .8, hair: { zone: (a, b, c) => b > -.38 + .86 * Math.max(0, Math.min(1, (c + .35) / 1.1)) && !(Math.abs(a) > .56 && b < .32 && c > -.4), n: 1700, L: 1.15, lift: .2, fall: .5, tuft: 5, open: 1, dot: .12, b: .3, comb: p => [p[0] * .8 + .18 * Math.sin(p[1] * 6 + p[2] * 5), .1 - Math.max(0, .5 - p[2]) * .8, -.9 + .15 * Math.sin(p[0] * 7)] } });
  T.seed(67); T.head(bins[1], { c: a.c, f: a.f, side, k: a.k, q: Math.max(.6, q), cut: -.92, skin: .8, hair: { zone: () => false, n: 1700, L: .3, lift: .4, tuft: 4, open: .5, dot: .2, b: .3, comb: p => [p[0] * .35, .25 + p[1] * .2, -1] }, beard: { L: .3, lift: .7, tuft: 2, open: .4, dot: .15, b: .4, comb: p => [p[0] * .5, -1, .35] } });
  T.end();
  /* ---- les brins, rangés par région pour ne dessiner que ce qui est visible ---- */
  const S = 5.5, bins2 = new Map(), key = (x, y, z) => ((x + 60) / S | 0) * 10000 + ((y + 60) / S | 0) * 100 + ((z + 60) / S | 0), src = f.L, n1 = src.length / 12, n2 = T.lines.n, tf = T.lines.f, ti = T.lines.i8, tu = T.lines.u8;
  const strands = []; let s0 = 0; for (let i = 0; i < n1; i++) if (src[i * 12 + 10] > .5) { strands.push([s0, i - s0 + 1, 0]); s0 = i + 1; } s0 = 0; for (let i = 0; i < n2; i++) if (ti[i * 28 + 19] > 60) { strands.push([s0, i - s0 + 1, 1]); s0 = i + 1; }
  for (const s of strands) { const m = s[0] + (s[1] >> 1), k = s[2] ? key(tf[m * 7], tf[m * 7 + 1], tf[m * 7 + 2]) + .5 : key(src[m * 12], src[m * 12 + 1], src[m * 12 + 2]); if (!bins2.has(k)) bins2.set(k, []); bins2.get(k).push(s); }
  const N = n1 + n2, B = new ArrayBuffer((N + 1) * 20), F = new Float32Array(B), I8 = new Int8Array(B), U8 = new Uint8Array(B), chunks = []; let o = 0; T.seed(9);
  for (const [k, L] of bins2) { for (let i = L.length - 1; i > 0; i--) { const j = T.R() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } const c = { a: o, tete: k % 1 > .2 }, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const [st, n, t] of L) { const sd = T.R() * 255; for (let i = 0; i < n; i++, o++) { const y = o * 20, z = o * 5; let w, br, kd; if (t) { const m = (st + i) * 7, u = (st + i) * 28; F[z] = tf[m]; F[z + 1] = tf[m + 1]; F[z + 2] = tf[m + 2]; w = tf[m + 3] * .8; br = tu[u + 24] / 255 * .85; kd = 3; } else { const m = (st + i) * 12; F[z] = src[m]; F[z + 1] = src[m + 1]; F[z + 2] = src[m + 2]; w = src[m + 3]; br = src[m + 7]; kd = src[m + 11]; for (let e = 0; e < 3; e++) I8[y + 12 + e] = src[m + 4 + e] * 127; }
      for (let e = 0; e < 3; e++) { lo[e] = Math.min(lo[e], F[z + e]); hi[e] = Math.max(hi[e], F[z + e]); }
      I8[y + 15] = Math.min(127, i); U8[y + 16] = Math.min(255, w / .04 * 255); U8[y + 17] = Math.min(255, Math.sqrt(br / 4) * 255); U8[y + 18] = sd; U8[y + 19] = kd * 40 + (i === n - 1 ? 128 : 0); } }
    c.n = o - c.a; c.c = T.mix(lo, hi, .5); c.r = Math.hypot(hi[0] - c.c[0], hi[1] - c.c[1], hi[2] - c.c[2]); chunks.push(c); }
  /* points */
  const np = T.dots.n, P = new Float32Array(f.P.length + np * 7); P.set(f.P); for (let i = 0, d = T.dots; i < np; i++) { const j = f.P.length + i * 7, q6 = i * 6; P[j] = d.f[q6]; P[j + 1] = d.f[q6 + 1]; P[j + 2] = d.f[q6 + 2]; P[j + 3] = d.f[q6 + 3] * .5; P[j + 4] = d.u8[i * 24 + 20] / 255 * .7; P[j + 5] = d.u8[i * 24 + 21] / 255; P[j + 6] = 0; }
  /* peau : corps puis visages, dans les mêmes tampons */
  const nv = b.V.length / 3, hv = T.verts, M = new ArrayBuffer((nv + hv.n) * 16), MF = new Float32Array(M), MI = new Int8Array(M), I = new Uint32Array(b.I.length + T.tris.n); I.set(b.I);
  for (let i = 0; i < nv; i++) { for (let e = 0; e < 3; e++) { MF[i * 4 + e] = b.V[i * 3 + e]; MI[i * 16 + 12 + e] = b.N[i * 3 + e] * 127; } MI[i * 16 + 15] = b.AO[i] * 127; }
  for (let i = 0; i < hv.n; i++) { const j = nv + i; for (let e = 0; e < 3; e++) { MF[j * 4 + e] = hv.f[i * 6 + e]; MI[j * 16 + 12 + e] = hv.i8[i * 24 + 16 + e]; } MI[j * 16 + 15] = -1 - 126 * (hv.u8[i * 24 + 20] / 255) * (1 - hv.u8[i * 24 + 21] / 255); }
  for (let i = 0; i < T.tris.n; i++) I[b.I.length + i] = T.tris.a[i] + nv;
  /* un champ de distances allégé : la caméra s'en sert pour ne jamais entrer dans le corps */
  const st = 3, [nx, ny, nz] = b.D, X = Math.floor(nx / st), Y = Math.floor(ny / st), Z = Math.floor(nz / st), G = new Float32Array(X * Y * Z); for (let z = 0; z < Z; z++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) G[x + X * (y + Y * z)] = b.F[x * st + nx * (y * st + ny * z * st)];
  return { B, N: o, chunks, P, M, I, images, champ: { G, D: [X, Y, Z], O: b.O, h: b.h * st } };
}
