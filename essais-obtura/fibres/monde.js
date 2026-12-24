/* Fibres Obtura : le plan du parcours, un seul fil qui part du logo et y revient. */
import * as G from './geo.js?v=1';
const { add, mul, norm, cross, sub, mix, rr, ball, sphere, R } = G;
export const PROJETS = 16;
const RAD = 60, ring = (a, dr = 0, y = 0) => [Math.sin(a) * (RAD + dr), y, -RAD + Math.cos(a) * (RAD + dr)];
const C = [G.L3(44, 58), [1.9, -3.7, -.8], [6.5, -5, -2.5], ring(.24, 0, -3.6), ring(.42, 2, -1), ring(.62, 3, 1.6), ring(.9, -2, .5), ring(1.2, 2, -2.5), ring(1.5, -1, -1), ring(1.8, 2, 2.5), ring(2.1, -2, 2), ring(2.4, 2, -1.5), ring(2.7, 0, -3), ring(3.0, 3, 0), ring(3.3, -1, 3), ring(3.6, 2, 2), ring(3.9, -1, -1), ring(4.2, 1, -2), ring(4.5, 0, 0), ring(4.75, 2, 2), ring(5.0, -1, 2), ring(5.3, 2, 0), ring(5.6, 4, -1), [-26, -.5, 3], [-15, 1, 5], [-7.5, 1.2, 2.5], G.L3(5, 38, -.6)];
export const cv = G.curve(C);
export const A = { intro: 31, p0: 46, gap: 9.2 };
A.p = i => A.p0 + i * A.gap; A.svc = A.p(15) + 21; A.s = i => A.svc + 14 + i * 25; A.team = A.s(3) + 36;
const ss = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, bump = (s, a, b, m) => ss((s - a) / m) * ss((b - s) / m);
const tick = () => new Promise(r => setTimeout(r, 0));
/* le profil du ruban à chaque endroit : demi-largeur, enroulement, creux, bascule, hauteur */
const T0 = A.s(2) - 13, T1 = A.s(2) + 6;
const prof = s => { const k = bump(s, T0 - 9, T1 + 6, 10), ends = Math.min(1, .1 + Math.min(s, cv.L - s) * .055), team = bump(s, A.team - 16, A.team + 16, 9), pr = bump(s, A.p0 - 8, A.p(15) + 6, 8); return { e: ends, w: (2.5 * ends) * (1 - k) + 8.2 * k, k: 6.24 * k, a: .9 * (1 - k) * ends, r: (.45 * Math.sin(s * .09) + .25 * Math.sin(s * .041)) * (1 - pr * .5), y: -.9 * ends * (1 - k) - 2.4 * k - team * 3.4 - pr * .5 }; };
export async function build(q, say) {
  const [HG, HA] = await Promise.all(['gabriel', 'arthur'].map(n => fetch(`./${n}.bin?v=1`).then(r => r.arrayBuffer())));
  const images = [], W = { images };
  G.seed(7); G.begin('logo'); G.logo(q); G.dust([0, 0, -2], 12, 120 * q | 0); G.end(); await tick();
  /* le ruban principal et deux voiles plus fins qui s'y croisent */
  G.seed(11); for (let s = 0; s < cv.L - .1; s += 14) { const b = Math.min(cv.L, s + 14); G.begin('ruban'); G.ribbon(cv, s, b, prof, q, { th: 460, fly: 34 });
    const inT = b > T0 - 10 && s < T1 + 10; if (!inT) for (const [ph, w, y] of [[1.7, .34, .7], [4.1, .22, 1]]) G.ribbon(cv, s, b, x => { const p = prof(x); return { ...p, w: p.w * w, r: p.r + .5 * Math.sin(x * .12 + ph), a: p.a * .6 }; }, q, { ph, x: 1.9, y, th: 150, nv: 6, fly: 8 });
    G.dust(cv.at((s + b) / 2), 8, 26 * q | 0); G.end(); if (s % 56 < 14) await tick(); }
  /* projets : chaque image est un tissage, ses fils repartent vers le ruban */
  for (let i = 0; i < PROJETS; i++) { const s = A.p(i), f = cv.frame(s), side = i % 2 ? -1 : 1, z = norm(add(add(mul(f.t, -1), f.s, -side * .16), f.u, -.03)), x = norm(cross([0, 1, 0], z)), y = cross(z, x), m = { c: cv.pos(s, 2.1 + (i % 3) * .25, side * 3), x, y, z, w: 2.4, h: 1.5, s, src: `../neurones/img/${String(i + 1).padStart(2, '0')}.webp` }; images.push(m);
    G.begin('projet'); const N = Math.round(92 * Math.max(.5, q)); for (const e of [-1, 1]) for (let j = 0; j < N; j++) { const v = (j + .5) / N * 2 - 1, r = R(), E = add(add(m.c, x, e * m.w), y, v * m.h), lng = rr(.9, 1.5), a = s + 5 + r * 5, P1 = add(add(E, x, e * lng), z, -.05 - .2 * r), P2 = add(add(add(E, x, e * (2.1 + .35 * v)), z, -2.1), y, -.7), P3 = add(cv.pos(a, prof(a).y + .15, v * 1.5), f.t, 0), K = G.spline([E, add(E, x, e * lng * .5), P1, P2, mix(P2, P3, .55), P3]), P = []; for (let k = 0; k <= 34; k++) P.push(K(k / 34)); G.strand(P, { w0: .013, w1: .009, b0: rr(.35, 1), b1: .1, d0: 0, sway: .08 }); } G.end(); }
  await tick();
  /* ouverture des projets : une grosse bobine, tout le fil du parcours */
  G.seed(33); let p = cv.pos(A.intro, 3.6, -5.6), f = cv.frame(A.intro); W.nProj = p; G.begin('bobine', A.intro);
  { const RB = 2.5, ax = []; for (let k = 0; k < 20; k++) ax.push(sphere()); G.sheet((u, v) => { const a = u * 6.2832, b = (v - .5) * 3.1; return add(p, [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)], RB * .97); }, 48, 24, { th: 300, fade: () => .999 });
    ax.forEach((n, k) => { const e1 = norm(cross(n, [.3, 1, .2])), e2 = cross(n, e1), wd = rr(.5, 1.1), rad = RB * (1 + k * .006); G.sheet((u, v) => { const a = u * 6.2832, h = (v - .5) * wd + .12 * Math.sin(a * 2 + k), c = Math.sqrt(1 - Math.min(.9, h * h)); return add(p, add(add(mul(e1, Math.cos(a) * c), e2, Math.sin(a) * c), n, h), rad); }, 72, 8, { th: 130, dAt: u => Math.min(u, 1 - u) * 16 }); });
    for (let i = 0; i < 260 * q; i++) { const n = norm(add(ax[i % 20], ball(), .5)), e1 = norm(cross(n, sphere())), e2 = cross(n, e1), h = rr(-.5, .5), c = Math.sqrt(1 - h * h), a0 = R() * 6.3, L = rr(2, 6), rad = RB * rr(1.1, 1.15), P = []; for (let j = 0; j <= 50; j++) { const a = a0 + L * j / 50; P.push(add(p, add(add(mul(e1, Math.cos(a) * c), e2, Math.sin(a) * c), n, h), rad)); } G.strand(P, { w0: .013, w1: .01, b0: rr(.3, 1), b1: rr(.2, .7) }); }
    const T = cv.pos(A.intro + 12, prof(A.intro + 12).y + .2, 0), K = (v) => { const o = v - .5, st = add(add(p, f.t, 1.4), [0, -2.1 + o * .6, 0]); return G.spline([add(add(p, f.s, 1.6), [0, -2 + o * .5, 0]), st, add(add(mix(st, T, .35), [0, -1, 0]), f.s, o * 1.4), add(mix(st, T, .7), f.s, o * 2.4), add(T, f.s, o * 3.6)]); }, S = Array.from({ length: 9 }, (_, i) => K(i / 8)); const fn = (u, v) => { const x = Math.min(7.999, v * 8), i = x | 0; return mix(S[i](u), S[i + 1](u), x - i); }; G.sheet(fn, 60, 8, { th: 170, fade: u => Math.min(1, (1 - u) * 4) }); G.flyaway(fn, 40 * q | 0, 30, { lift: .3 }); }
  G.end(); await tick();
  /* ouverture des services : un fuseau de fils droits, tendus */
  p = cv.pos(A.svc, 3.7, -4.4); W.nSvc = p; G.begin('fuseau', A.svc);
  for (const [tw, r, n, H] of [[2.3, 2.7, 240, 3.6], [-2.3, 2.6, 240, 3.6], [1.5, 1.5, 90, 4]]) for (let i = 0; i < n * Math.max(.5, q); i++) { const a = i / (n * Math.max(.5, q)) * 6.2832, A0 = add(p, [Math.cos(a) * r, -H, Math.sin(a) * r]), B0 = add(p, [Math.cos(a + tw) * r, H, Math.sin(a + tw) * r]), P = []; for (let j = 0; j <= 16; j++) P.push(mix(A0, B0, j / 16)); G.strand(P, { w0: .013, w1: .013, b0: rr(.1, .42), b1: rr(.1, .42), sway: 0 }); }
  for (const y of [-3.6, 3.6]) for (let k = 0; k < 26; k++) { const P = [], r = 2.7 + rr(-.08, .08), h = y + rr(-.09, .09); for (let j = 0; j <= 80; j++) { const a = j / 80 * 6.2832; P.push(add(p, [Math.cos(a) * r, h, Math.sin(a) * r])); } G.strand(P, { w0: .013, w1: .013, b0: .3, b1: .3 }); }
  G.end(); await tick();
  /* 1. Création : un écheveau libre qui devient un tissu */
  G.seed(41); let s = A.s(0); f = cv.frame(s); const g0 = cv.pos(s, -.8, 0); W.g0 = g0; W.grow = G.begin('creation', s); const NC = Math.round(520 * Math.max(.45, q));
  for (let i = 0; i < NC; i++) { const v = i / NC - .5, a = [1, 2, 3].map(() => rr(1.2, 3.4)), b = [1, 2, 3].map(() => R() * 6.28), am = [1, 2, 3].map(() => rr(.8, 3.1)), P = [], n = 74; for (let k = 0; k <= n; k++) { const t = k / n, c = ss((t - .22) / .7), h = t * 9.5, st = add(add(g0, f.u, h * (1 - .14 * t)), f.s, -Math.pow(t, 1.8) * 5.4 + v * 3.6 * (1 - c * .55) ); const w = [0, 1, 2].map(j => Math.sin(t * 6.283 * a[j] + b[j]) * am[j] * c * c); P.push(add(add(add(add(add(st, f.u, -1.1 * (1 - t)), f.t, .5 * Math.sin(v * 5 + t * 3)), f.s, w[0]), f.u, w[1] * .8), f.t, w[2])); } G.strand(P, { w0: .015, w1: .009, b0: rr(.12, .55), b1: rr(.25, .8), d0: 0, sway: .5 }); }
  G.end(); await tick();
  /* 2. Design : un anneau de soie vrillé, sans couture */
  G.seed(47); s = A.s(1); f = cv.frame(s); const d0 = cv.pos(s, 3.4, -.6); W.d0 = d0; G.begin('design', s);
  { const e1 = norm(add(f.s, f.t, .35)), e2 = norm(add(f.u, f.t, -.42)), e3 = cross(e1, e2), Mo = (R0, w, tw, ph, sc) => (u, v) => { const a = u * 6.2832, o = (v - .5) * w, b = a * tw + ph, rd = R0 + o * Math.cos(b); return add(add(add(d0, e1, Math.cos(a) * rd * sc), e2, Math.sin(a) * rd), e3, o * Math.sin(b) + .35 * Math.sin(a * 2)); };
    const M = Mo(3.5, 2.7, 2, .5, 1.12); G.sheet(M, q > .7 ? 260 : 150, 18, { th: 420, dAt: u => Math.min(u, 1 - u) * 26 }); G.flyaway(M, 170 * q | 0, 60, { edge: 1, lift: .1, sway: .05 }); }
  G.end(); await tick();
  /* 4. Maintenance : un noeud sans fin, tressé de trois rubans */
  G.seed(53); s = A.s(3); f = cv.frame(s); p = cv.pos(s, 3.2, -2.2); W.astro = p; G.begin('noeud', s);
  for (let k = 0; k < 3; k++) { const c = u => { const a = u * 6.2832 * 2, r = 2.5 + 1.15 * Math.cos(a * 1.5); return add(add(add(p, f.s, r * Math.cos(a)), f.u, r * Math.sin(a)), f.t, 1.35 * Math.sin(a * 1.5)); }; const fn = (u, v) => { const x = ((u % 1) + 1) % 1, a = c(x), t = norm(sub(c(x + .003), c(x - .003))), h = x * 12.5664, o0 = sub(a, add(add(p, f.s, 2.5 * Math.cos(h)), f.u, 2.5 * Math.sin(h))), n = norm(add(o0, t, -G.dot(o0, t))), b = cross(t, n), g = x * 6.2832 * 3 + k * 2.094, X = add(mul(n, Math.cos(g)), b, Math.sin(g)), Y = add(mul(n, -Math.sin(g)), b, Math.cos(g)), o = (v - .5) * .98; return add(add(a, X, .3), Y, o); }; G.sheet(fn, q > .7 ? 380 : 230, 6, { th: 150, dAt: u => Math.min(u, 1 - u) * 60 }); G.flyaway(fn, 60 * q | 0, 46, { edge: 1, lift: .12, sway: .05 }); }
  G.end(); await tick();
  /* l'équipe : deux visages de fil, reliés par les mêmes fibres */
  G.seed(61); s = A.team; f = cv.frame(s); W.gab = cv.pos(s, 1.6, 0, -4.7); W.art = cv.pos(s, 1.6, 0, 4.7); W.syn = cv.pos(s, 1.6, 0, 0); W.teamF = f;
  G.begin('gabriel', s - 6); const na = G.head(HG, { c: W.gab, f: f.t, k: 2.15, q, d0: 0, cut: -1.0, bk: .95, tuft: 5, fall: .5, dark: .86, hair: { n: 2600, L: 1.05, lift: .14, comb: p => [p[0] * .8 + .18 * Math.sin(p[1] * 6 + p[2] * 5), .1 - Math.max(0, .5 - p[2]) * .8, -.9 + .15 * Math.sin(p[0] * 7)], b: .2 } }); G.end(); await tick();
  G.seed(67); G.begin('arthur', s + 6); const nb = G.head(HA, { c: W.art, f: mul(f.t, -1), k: 2.15, q, d0: 0, cut: -.95, bk: .95, beard: .17, tuft: 3, dark: .6, hair: { n: 2600, L: .2, lift: .35, comb: p => [p[0] * .35, .25 + p[1] * .2, -1], b: .3 } }); G.end(); await tick();
  G.begin('lien', s); const NL = Math.round(1150 * Math.max(.45, q)), sortA = na.map(p => [G.dot(sub(p, W.syn), f.s), p]).sort((a, b) => a[0] - b[0]), sortB = nb.map(p => [G.dot(sub(p, W.syn), f.s), p]).sort((a, b) => a[0] - b[0]);
  for (let i = 0; i < NL; i++) { const r = i / NL, a = sortA[Math.min(na.length - 1, r * na.length | 0)][1], b = sortB[Math.min(nb.length - 1, r * nb.length | 0)][1], j = mul(ball(), .13), y = rr(-1, 1), low = 3.1 + 1.6 * y + .7 * Math.sin(r * 5), mid = add(add(W.syn, f.u, -low - .6), f.s, (r - .5) * 5.4), A1 = add(a, j), B1 = add(b, j); const K = G.spline([add(A1, f.u, .45), A1, add(add(A1, f.u, -1.2), f.t, -.25), add(add(mix(A1, mid, .42), f.u, -1.25), f.s, (r - .5)), mid, add(add(mix(B1, mid, .42), f.u, -1.25), f.s, (r - .5)), add(add(B1, f.u, -1.2), f.t, .25), B1, add(B1, f.u, .45)]), P = []; for (let k = 0; k <= 60; k++) P.push(K(k / 60)); G.strand(P, { w0: .013, w1: .013, b0: rr(.05, .3), b1: rr(.05, .3), sway: .08, swayFix: 1 }); }
  G.end(); await tick();
  return W;
}
