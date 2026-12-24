/* Neurones Obtura : le plan du réseau, une grande boucle qui part du logo et y revient. */
import * as G from './geo.js?v=4';
const { add, mul, norm, cross, sub, rr, ball, sphere, R } = G;

export const PROJETS = 16;
const RAD = 60;
const ring = (a, dr = 0, y = 0) => [Math.sin(a) * (RAD + dr), y, -RAD + Math.cos(a) * (RAD + dr)];
const C = [G.L3(43.2, 58.6), [1.9, -4.2, -.6], [6.5, -5, -2.5], ring(.24, 0, -3.6), ring(.42, 2, -1), ring(.62, 3, 1.6), ring(.9, -2, .5), ring(1.2, 2, -2.5), ring(1.5, -1, -1), ring(1.8, 2, 2.5), ring(2.1, -2, 2), ring(2.4, 2, -1.5), ring(2.7, 0, -3), ring(3.0, 3, 0), ring(3.3, -1, 3), ring(3.6, 2, 2), ring(3.9, -1, -1), ring(4.2, 1, -2), ring(4.5, 0, 0), ring(4.75, 2, 2), ring(5.0, -1, 2), ring(5.3, 2, 0), ring(5.6, 4, -1), [-26, -.5, 5], [-15, 1, 9], [-7, 1.2, 5.5], G.L3(3.4, 38)];
export const cv = G.curve(C);
export const A = { intro: 31, p0: 46, gap: 9.2 };
A.p = i => A.p0 + i * A.gap; A.svc = A.p(15) + 19; A.s = i => A.svc + 13 + i * 25; A.team = A.s(3) + 34;

const tick = () => new Promise(r => setTimeout(r, 0));
export async function build(q, say) {
  const [HG, HA] = await Promise.all(['gabriel', 'arthur'].map(n => fetch(`./${n}.bin?v=4`).then(r => r.arrayBuffer())));
  const images = [], somas = [], W = { images, somas };
  G.seed(7);
  let c = G.begin('coeur'); const outs = G.logo(q); G.end(); say?.(.12); await tick();
  G.begin('dendrites'); G.logoDendrites(outs, q); G.end(); say?.(.3); await tick();
  /* l'axone, coupé à la synapse entre Gabriel et Arthur */
  const cuts = []; for (let s = 0; s < cv.L; s += 14) cuts.push(s); const TA = A.team - 1.5, TB = A.team + 1.5;
  for (const s of cuts) { let a = s, b = Math.min(cv.L, s + 14); if (b > TA - 4 && a < TB + 4) { if (a < TA - 4) b = Math.min(b, TA - 4); else if (b > TB + 4) a = Math.max(a, TB + 4); else continue; } if (b - a < 1) continue; G.begin('axone'); G.axon(cv, a, b, q); G.dust(cv.at((a + b) / 2), 9, Math.round(90 * q));
    for (let k = 0; k < 9 * q; k++) { const p = cv.pos(rr(a, b), rr(-1.4, 1.6), rr(-1.6, 1.6)); G.arc(p, add(p, sphere(), rr(.4, 1.5)), .2); } G.end(); }
  say?.(.42); await tick();
  /* collatérales : de petites pousses tout du long */
  G.seed(21); for (let s = 16; s < cv.L - 14; s += 6.5 / Math.max(.6, q)) { if (Math.abs(s - A.team) < 14) continue; const f = cv.frame(s), inP = s > A.p0 - 8 && s < A.p(15) + 3, a = inP ? rr(3.6, 5.8) : rr(0, 6.28), d = add(add(mul(f.s, Math.cos(a)), f.u, Math.sin(a) - .25), f.t, rr(.2, .9)); G.begin('pousse', s); G.tree({ root: f.p, dir: d, len: rr(3, 7), leaves: Math.round(rr(8, 34) * Math.max(.6, q)), spread: .6, wig: .2, rad: .03, step: .24, b0: .4, b1: .45 }); G.end(); }
  /* projets : une image par terminaison */
  for (let i = 0; i < PROJETS; i++) { const s = A.p(i), f = cv.frame(s), side = i % 2 ? -1 : 1, z = norm(add(add(mul(f.t, -1), f.s, -side * .16), f.u, -.03)), x = norm(cross([0, 1, 0], z)), y = cross(z, x), m = { c: cv.pos(s, 2.1 + (i % 3) * .25, side * 3), x, y, z, w: 2.4, h: 1.5, s, src: `./img/${String(i + 1).padStart(2, '0')}.webp` }; images.push(m); G.begin('projet', 0); G.clutch(cv, s, m, q); G.end(); }
  say?.(.55); await tick();
  const cell = (o, d) => { somas.push({ c: o.c, r: o.r, d }); const k = G.begin(o.name || 'neurone', d); G.neuron({ q, ...o }); G.end(); return k; };
  const toward = (p, c) => norm(sub(p, c));
  /* grands neurones d'ouverture */
  G.seed(33); let p = cv.pos(A.intro, 3.8, -6.2); W.nProj = p; cell({ c: p, r: 1.5, trees: 13, leaves: 85, len: 8, dirs: [toward(cv.at(A.intro + 4), p)], rad: .055, spines: 2, lod: 4 }, A.intro); await tick();
  G.seed(35); p = cv.pos(A.svc, 2.6, -4.4); W.nSvc = p; cell({ c: p, r: 1.35, trees: 11, leaves: 85, len: 8, dirs: [toward(cv.at(A.svc + 4), p)], rad: .055, spines: 2, lod: 4 }, A.svc); say?.(.68); await tick();
  /* 1. Création : un cône de croissance, qui pousse avec le défilement */
  G.seed(41); let s = A.s(0), f = cv.frame(s); W.grow = G.begin('creation', s); const g0 = cv.pos(s, 0, 0);
  G.tree({ root: g0, dir: add(add(mul(f.u, 1), f.s, -.55), f.t, .1), len: 11, leaves: Math.round(620 * q), trunk: .9, spread: .42, wig: .13, rad: .05, sink: 0, fray: 2.6, maxR: .62, flare: 0, solid: 4, spines: q > .7 ? 1 : 0, step: .24, tips: .05, b0: .22, b1: .42 }); G.dust(add(g0, f.u, 4), 7, 200 * q | 0); G.sparks(add(add(g0, f.u, 6), f.s, -3), 2, 5, 20 * q | 0); G.end(); W.g0 = g0; await tick();
  /* 2. Design : une cellule de Purkinje, un éventail parfaitement plat */
  G.seed(47); s = A.s(1); f = cv.frame(s); G.begin('design', s); const d0 = cv.pos(s, 1.1, -1.6); W.d0 = d0; const flat = f.t;
  const pd = [[-.62, 520], [.12, 420], [.74, 480]].map(([e, n]) => [norm(add(f.u, f.s, e)), n]), sh = G.bodyShape(.85, [...pd.map(x => x[0]), norm(sub(cv.pos(s - 3, 0, 0), d0))], 1.2), pc = add(d0, f.u, .2); G.body(pc, sh, 4);
  for (const [v, n] of pd) G.tree({ root: add(pc, v, sh(v) * .95), dir: v, flat, len: 8.2, leaves: Math.round(n * q), trunk: .75, spread: .56, wig: .12, rad: .034, step: .18, tips: .04, b0: .2, b1: .46, sway: .3, solid: 3, sink: .5, maxR: .33, flare: 0, preLen: .8, spines: q > .7 ? 2 : 1,
    pre: () => { const a = norm(add(v, sphere(), 1.2)), P = []; for (let i = 0; i < 8; i++) { const t = i / 8, w = norm(G.mix(a, v, t * t * (3 - 2 * t) * .97)); P.push(add(pc, w, sh(w) * 1.012)); } return P; } });
  for (let k = 0; k < 40; k++) { const P = [], o = mul(ball(), .12), e = mul(ball(), .5); for (let i = 0; i <= 14; i++) { const t = i / 14; P.push(add(G.mix(cv.pos(s - 3 * (1 - t), 0, 0), add(d0, f.u, .4), t * t), add(o, e, Math.sin(t * 3.14)))); } G.strand(P, { w0: .013, w1: .013, b0: .35, b1: .35 }); }
  G.sparks(add(d0, f.u, 4), 3, 6, 18 * q | 0); G.dust(add(d0, f.u, 4), 7, 160 * q | 0); G.end(); await tick();
  /* 3. Développement : l'axone gainé, où le signal saute de noeud en noeud */
  s = A.s(2); G.begin('developpement'); G.myelin(cv, s - 9, s + 13, q); G.end(); say?.(.8); await tick();
  /* 4. Maintenance : un astrocyte, la cellule qui nourrit et répare les autres */
  G.seed(53); s = A.s(3); p = cv.pos(s, 3, -2.6); W.astro = p; cell({ c: p, r: .8, trees: 30, leaves: 26, len: 5.6, rad: .03, wig: .24, spread: .75, shell: 90, tips: .075, spines: 1, solid: 4, dirs: [toward(cv.at(s), p), toward(cv.at(s + 3), p), toward(cv.at(s - 3), p)] }, s); await tick();
  /* l'équipe : deux neurones face à face, une seule synapse */
  G.seed(61); s = A.team; f = cv.frame(s); W.gab = cv.pos(s, 1.6, 0, -5.1); W.art = cv.pos(s, 1.6, 0, 5.1); W.syn = cv.pos(s, 1.2, 0, 0); W.teamF = f;
  const back = p => [p[0] * .35, .25 + p[1] * .2, -1];
  let k = G.begin('gabriel', s - 6); G.head(HG, { c: W.gab, f: f.t, k: 2.15, q, d0: 0, trees: 15, cut: -1.0, bk: .3, tuft: 5, fall: .2, dark: .86, hair: { n: 2600, L: .8, lift: .36, comb: p => [p[0] * .7 + .35 * Math.sin(p[1] * 6 + p[2] * 5), .42 - Math.max(0, -p[2]) * .9, -.8 + .35 * Math.sin(p[0] * 7)], b: .23 } }); G.end(); await tick();
  G.seed(67); k = G.begin('arthur', s + 6); G.head(HA, { c: W.art, f: G.mul(f.t, -1), k: 2.15, q, d0: 0, trees: 12, cut: -.95, bk: .3, beard: .17, tuft: 3, dark: .6, hair: { n: 2600, L: .2, lift: .35, comb: back, b: .34 } }); G.end(); await tick();
  G.begin('synapse', s); for (let i = 0; i < 120 * Math.max(.6, q); i++) { const y = rr(.1, 1.7), a = i % 2 ? add(add(add(W.syn, f.t, -3.05 + Math.abs(y - .7) * .35), f.u, y), f.s, rr(-.8, .8)) : add(add(add(W.syn, f.t, rr(-2, .5)), f.u, y), f.s, rr(-1, 1)), b = i % 2 ? add(add(add(W.syn, f.t, 3.05 - Math.abs(y - .7) * .35), f.u, y + rr(-.4, .4)), f.s, rr(-.8, .8)) : add(add(a, f.t, rr(1, 2.6)), ball(), .5); G.arc(a, b, .3); } for (let i = 0; i < 260 * q; i++) G.dot3(add(W.syn, mul(ball(), 1), 2.1), .03 * rr(.5, 2), { b: rr(.3, .9), sway: .4 });
  for (const [w, T] of [[-1, TA], [1, TB]]) for (let k = 0; k < 40; k++) { const P = [], o = mul(ball(), .15), e = mul(ball(), 1); for (let i = 0; i <= 16; i++) { const t = i / 16, b = w < 0 ? W.gab : W.art; P.push(add(G.mix(cv.at(T + w * 5 + w * 3 * (1 - t)), add(b, f.u, -3.3), t * t * (3 - 2 * t)), add(o, e, Math.sin(t * 3.14) * .5))); } G.strand(P, { w0: .013, w1: .013, b0: .34, b1: .34 }); }
  G.end(); say?.(.9); await tick();
  /* la forêt au loin */
  G.seed(71); const nF = Math.round(26 * Math.max(.6, q)); for (let i = 0; i < nF; i++) { const s = 8 + (cv.L - 16) * (i + rr(-.3, .3)) / nF, a = rr(-.6, 3.6), d = rr(15, 27); cell({ c: cv.pos(s, Math.sin(a) * d * .7, Math.cos(a) * d), r: rr(.9, 2), trees: 8, leaves: 30, len: rr(7, 11), q: q * .75, shell: 60, arcs: 8, w0: .02, w1: .011, tips: .08, solid: 6, sides: 5, lod: 2 }, s); if (i % 6 === 5) await tick(); }
  /* le retour vers le coeur : un couloir de cellules proches */
  for (let i = 0; i < 6; i++) { const s = A.team + 26 + i * (cv.L - A.team - 52) / 5, w = i % 2 ? 1 : -1; cell({ c: cv.pos(s, rr(1, 5), w * rr(6, 9)), r: rr(.8, 1.3), trees: 10, leaves: 46, len: rr(7, 9), q, shell: 90, dirs: [norm(sub(cv.at(s + 4), cv.pos(s, 3, w * 7)))] }, s); await tick(); }
  say?.(1); return W;
}
