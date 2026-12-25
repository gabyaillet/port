// Les bâtiments, dessinés pièce par pièce : pierre, bois, bardeaux, volets, balcons, fenêtres.
import * as THREE from 'three';
import { matiere, jumelle } from './commun.js';
// matières : 0 pierre, 1 planches grises, 2 madriers sombres, 3 enduit, 4 bardeaux, 5 tôle, 6 béton, 7 planches de volet, 8 vitre, 9 uni, 10 eau, 11 toile
export const M = { pierre: 0, planche: 1, bois: 2, enduit: 3, bardeau: 4, tole: 5, beton: 6, volet: 7, vitre: 8, uni: 9, eau: 10, toile: 11 };
const ECH = [3.2, 3, 2.6, 4, 4.2, 5, 6, 1.6, 1, 1, 1, 1];

export class Bati {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, mat, col, uv, em = 0) {
    const k = this.p.length / 3, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1, e = ECH[mat], w = Math.hypot(ux, uy, uz) / e, h = Math.hypot(vx, vy, vz) / e;
    this.p.push(...a, ...b, ...c, ...d); for (let q = 0; q < 4; q++) { this.n.push(nx / l, ny / l, nz / l); this.c.push(col[0], col[1], col[2], mat + em * .5); }
    const o = uv || [a[0] * .37 + a[2] * .21, a[1] / e]; this.u.push(o[0], o[1], o[0] + w, o[1], o[0] + w, o[1] + h, o[0], o[1] + h); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); return this;
  }
  tri(a, b, c, mat, col) { const k = this.p.length / 3; this.quad(a, b, c, c, mat, col); this.i.length -= 3; const e = ECH[mat]; [a, b, c].forEach((p, q) => { const d = Math.abs(b[0] - a[0]) > Math.abs(b[2] - a[2]) ? p[0] : p[2]; this.u[(k + q) * 2] = d / e; this.u[(k + q) * 2 + 1] = p[1] / e; }); return this; }
  boite(x0, y0, z0, x1, y1, z1, mat, col, o = {}) {
    const A = [x0, y0, z1], B = [x1, y0, z1], C = [x1, y1, z1], D = [x0, y1, z1], E = [x0, y0, z0], F = [x1, y0, z0], G = [x1, y1, z0], H = [x0, y1, z0];
    if (!o.sansZ) { this.quad(A, B, C, D, mat, col); this.quad(F, E, H, G, mat, col); } if (!o.sansX) { this.quad(B, F, G, C, mat, col); this.quad(E, A, D, H, mat, col); }
    if (!o.sansHaut) this.quad(D, C, G, H, o.haut ?? mat, o.colHaut ?? col); if (o.bas) this.quad(E, F, B, A, mat, col); return this;
  }
  // toit à deux pans, faîte le long de z ; deb : débord
  toit(x0, z0, x1, z1, y, pente, deb, mat, col, ep = .28, rive = [.30, .20, .13]) {
    const cx = (x0 + x1) / 2, dem = (x1 - x0) / 2, h = dem * pente, X0 = x0 - deb, X1 = x1 + deb, y0 = y - deb * pente, Z0 = z0 - deb * 1.1, Z1 = z1 + deb * 1.1, f = y + h, e = ep;
    this.quad([X1, y0 + e, Z1], [X1, y0 + e, Z0], [cx, f + e, Z0], [cx, f + e, Z1], mat, col); this.quad([X0, y0 + e, Z0], [X0, y0 + e, Z1], [cx, f + e, Z1], [cx, f + e, Z0], mat, col);
    this.quad([X1, y0, Z0], [X1, y0, Z1], [cx, f, Z1], [cx, f, Z0], M.planche, [.42, .30, .20]); this.quad([X0, y0, Z1], [X0, y0, Z0], [cx, f, Z0], [cx, f, Z1], M.planche, [.42, .30, .20]);
    this.quad([X1, y0, Z1], [X1, y0, Z0], [X1, y0 + e, Z0], [X1, y0 + e, Z1], M.uni, rive); this.quad([X0, y0, Z0], [X0, y0, Z1], [X0, y0 + e, Z1], [X0, y0 + e, Z0], M.uni, rive);
    for (const [z, s] of [[Z1, 1], [Z0, -1]]) { const a = s > 0 ? [[X0, y0, z], [cx, f, z], [cx, f + e, z], [X0, y0 + e, z]] : [[cx, f, z], [X0, y0, z], [X0, y0 + e, z], [cx, f + e, z]], b = s > 0 ? [[cx, f, z], [X1, y0, z], [X1, y0 + e, z], [cx, f + e, z]] : [[X1, y0, z], [cx, f, z], [cx, f + e, z], [X1, y0 + e, z]]; this.quad(...a, M.uni, rive); this.quad(...b, M.uni, rive); }
    return f;
  }
  pignons(x0, z0, x1, z1, y, pente, mat, col) { const cx = (x0 + x1) / 2, f = y + (x1 - x0) / 2 * pente; this.tri([x0, y, z1], [x1, y, z1], [cx, f, z1], mat, col); this.tri([x1, y, z0], [x0, y, z0], [cx, f, z0], mat, col); }
  // fenêtre sur une façade : face 'z+','z-','x+','x-'
  fenetre(face, t, y, prof, w, h, o = {}) {
    const s = face[1] === '+' ? 1 : -1, z = face[0] === 'z', P = (a, b, d) => z ? [t + a * s, y + b, prof + d * s] : [prof + d * s, y + b, t - a * s], cad = o.cadre || [.90, .88, .83], q = (a0, b0, a1, b1, d, m, c, e) => this.quad(P(a0, b0, d), P(a1, b0, d), P(a1, b1, d), P(a0, b1, d), m, c, [0, 0], e);
    const W = w / 2, c = .11; q(-W - c, -c, W + c, h + c, .035, M.uni, cad); q(-W, 0, W, h, .05, M.vitre, [Math.abs(t * 7.3 + y * 3.1 + prof) % 1, .5, .5], 0);
    if (!o.nu) { q(-.035, 0, .035, h, .065, M.uni, cad); if (h > 1.3) q(-W, h * .62, W, h * .62 + .06, .065, M.uni, cad); }
    if (o.volet) for (const g of [-1, 1]) { const a = g < 0 ? -W - c - W * .95 : W + c, b = a + W * .95; q(a, -.05, b, h + .05, .09, M.volet, o.volet); this.quad(P(b, -.05, .0), P(b, h + .05, .0), P(b, h + .05, .09), P(b, -.05, .09), M.volet, o.volet); }
    if (o.jardi) { const a = P(-W, -.32, 0), b = P(W, -.02, .3); this.boite(Math.min(a[0], b[0]), a[1], Math.min(a[2], b[2]), Math.max(a[0], b[0]), b[1], Math.max(a[2], b[2]), M.volet, [.35, .22, .14]); const n = 5; for (let i = 0; i < n; i++) { const m = P(-W + w * (i + .5) / n, 0, .17), r = .15; this.boite(m[0] - r, m[1] - .06, m[2] - r, m[0] + r, m[1] + .17, m[2] + r, M.uni, i % 2 ? [.72, .10, .12] : [.28, .38, .14]); } }
    return this;
  }
  balcon(face, a, b, y, prof, sail, o = {}) {
    const s = face[1] === '+' ? 1 : -1, z = face[0] === 'z', bx = (a0, y0, d0, a1, y1, d1, m, c) => { const p0 = prof + d0 * s, p1 = prof + d1 * s; z ? this.boite(a0, y0, Math.min(p0, p1), a1, y1, Math.max(p0, p1), m, c, { bas: 1 }) : this.boite(Math.min(p0, p1), y0, a0, Math.max(p0, p1), y1, a1, m, c, { bas: 1 }); };
    const c = o.col || [.40, .26, .16], m = o.mat ?? M.volet; bx(a, y - .18, 0, b, y, sail, o.dalle ?? M.planche, o.colDalle || c);
    if (o.plein) { bx(a, y, sail - .12, b, y + 1, sail, m, c); if (!o.sansCotes) { bx(a, y, 0, a + .1, y + 1, sail, m, c); bx(b - .1, y, 0, b, y + 1, sail, m, c); } }
    else { bx(a, y + .92, sail - .12, b, y + 1.04, sail, M.uni, c); const n = Math.max(3, Math.round((b - a) / .42)); for (let i = 0; i <= n; i++) { const x = a + (b - a - .16) * i / n; bx(x, y, sail - .08, x + .16, y + .94, sail - .02, m, c); } for (const e of [a, b - .08]) bx(e, y + .1, 0, e + .08, y + 1.04, sail, m, c); }
    return this;
  }
  cylindre(x, y0, z, r0, r1, h, seg, mat, col, haut = true) { for (let i = 0; i < seg; i++) { const a = i / seg * 6.2832, b = (i + 1) / seg * 6.2832, A = [x + Math.cos(a) * r0, y0, z + Math.sin(a) * r0], B = [x + Math.cos(b) * r0, y0, z + Math.sin(b) * r0], C = [x + Math.cos(b) * r1, y0 + h, z + Math.sin(b) * r1], D = [x + Math.cos(a) * r1, y0 + h, z + Math.sin(a) * r1]; this.quad(B, A, D, C, mat, col); if (haut && r1 > .01) { this.tri(C, D, [x, y0 + h, z], mat, col); } } return this; }
  tube(a, b, r, mat, col) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), h = Math.abs(d.y) > .9 * d.length() ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), u = d.clone().cross(h).setLength(r), v = d.clone().cross(u).setLength(r), P = (o, x, y) => [o[0] + u.x * x + v.x * y, o[1] + u.y * x + v.y * y, o[2] + u.z * x + v.z * y], S = [[1, 1], [-1, 1], [-1, -1], [1, -1]]; for (let i = 0; i < 4; i++) { const p = S[i], q = S[(i + 1) % 4]; this.quad(P(a, ...p), P(a, ...q), P(b, ...q), P(b, ...p), mat, col); } return this; }
  geo() {
    const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.BufferAttribute(new Float32Array(a), k);
    g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('coul', F(this.c, 4)); g.setIndex(this.i); return g;
  }
}

// ---------------------------------------------------------------- les modèles
const VOLETS = [[.52, .13, .10], [.16, .30, .20], [.18, .27, .38], [.40, .24, .13], [.62, .52, .38]];
const BOIS = [[.50, .34, .22], [.40, .26, .17], [.58, .42, .29], [.34, .24, .18]], ENDUIT = [[.93, .90, .83], [.90, .85, .74], [.88, .88, .86]], TOIT = [[.40, .37, .34], [.45, .40, .35], [.35, .34, .34]];

function chalet(o) {
  const b = new Bati(), { w, d, et = 2, pente = .46, deb = 1.5, v = 0 } = o, X = w / 2, Z = d / 2, hE = 2.75, bois = BOIS[v % 4], vol = VOLETS[(v * 3 + 1) % 5], pied = o.pied ?? 1, mP = o.enduit ? M.enduit : M.pierre, cP = o.enduit ? ENDUIT[v % 3] : [.60, .57, .52];
  const hP = .5 + pied * hE, H = .5 + et * hE;
  b.boite(-X - .12, -7, -Z - .12, X + .12, hP, Z + .12, mP, cP, { haut: M.uni, colHaut: [.3, .25, .2] });
  if (o.enduit) b.boite(-X - .2, -7, -Z - .2, X + .2, .9, Z + .2, M.pierre, [.55, .52, .48]);
  if (et > pied) b.boite(-X, hP, -Z, X, H, Z, M.bois, bois, { sansHaut: 1 });
  const mH = et > pied ? M.bois : mP, cH = et > pied ? bois : cP; b.pignons(-X, -Z, X, Z, H, pente, mH, cH); const f = b.toit(-X, -Z, X, Z, H, pente, deb, M.bardeau, TOIT[v % 3]);
  // poutres du pignon
  for (const z of [Z + deb * .9, -Z - deb * .9]) for (const x of [-X, 0, X]) { const y = H + (X - Math.abs(x)) * pente - .3; b.boite(x - .12, y - .12, Math.min(z, Math.sign(z) * Z), x + .12, y + .14, Math.max(z, Math.sign(z) * Z), M.uni, [.28, .18, .11], { bas: 1 }); }
  for (let e = 0; e < et; e++) { const y = .5 + e * hE + .85, pr = e < pied ? .12 : 0, nF = Math.max(2, Math.round(w / 3.1)), nC = Math.max(1, Math.round(d / 4));
    for (let i = 0; i < nF; i++) { const x = -X + w * (i + .5) / nF; if (e === 0 && i === (nF >> 1)) { b.quad([x - .55, .5, Z + pr + .05], [x + .55, .5, Z + pr + .05], [x + .55, 2.65, Z + pr + .05], [x - .55, 2.65, Z + pr + .05], M.volet, vol); b.boite(x - .8, .2, Z, x + .8, .5, Z + 1.1, M.pierre, cP); b.boite(x - .8, -.4, Z, x + .8, .2, Z + 1.5, M.pierre, cP); continue; }
      if (e > 0) b.fenetre('z+', x, y - .85 + .05, Z + pr, 1.15, 2.05, { cadre: e < pied ? undefined : [.86, .80, .70] }); else b.fenetre('z+', x, y, Z + pr, 1, 1.2, { volet: vol, jardi: v % 2 === 0 }); }
    for (let i = 0; i < nF; i++) b.fenetre('z-', X - w * (i + .5) / nF, y, -Z - pr, .95, 1.15, { volet: vol });
    for (let i = 0; i < nC; i++) { const z = -Z + d * (i + .5) / nC; b.fenetre('x+', z, y, X + pr, .95, 1.15, { volet: vol, jardi: e > 0 && v % 3 === 0 }); b.fenetre('x-', z, y, -X - pr, .95, 1.15, { volet: vol }); }
    if (e > 0) b.balcon('z+', -X + .1, X - .1, .5 + e * hE, Z + pr, 1.25, { col: [bois[0] * .82, bois[1] * .8, bois[2] * .78] }); }
  b.fenetre('z+', 0, H + .55, Z, 1.1, 1.05, { cadre: [.86, .80, .70] }); if (w > 11) { b.fenetre('z+', -2.6, H + .4, Z, .9, .95, {}); b.fenetre('z+', 2.6, H + .4, Z, .9, .95, {}); }
  const cx = X * .45; b.boite(cx - .4, H, -Z * .4 - .4, cx + .4, f + 1.1, -Z * .4 + .4, M.pierre, [.6, .56, .5]); b.boite(cx - .55, f + 1.1, -Z * .4 - .55, cx + .55, f + 1.25, -Z * .4 + .55, M.pierre, [.4, .38, .36]);
  if (o.boutique) { const c = [[.62, .12, .10], [.10, .30, .22], [.12, .22, .42], [.72, .50, .14]][v % 4]; b.quad([-X + .3, .5, Z + .2], [X - .3, .5, Z + .2], [X - .3, 2.7, Z + .2], [-X + .3, 2.7, Z + .2], M.vitre, [.2, .9, .5]); for (let x = -X + .3; x < X; x += (w - .6) / 3 - .001) b.boite(x - .07, .4, Z + .12, x + .07, 2.8, Z + .32, M.uni, c); b.boite(-X + .2, 2.7, Z + .1, X - .2, 3.25, Z + .36, M.uni, c); const n = 10; for (let i = 0; i < n; i++) { const a = -X + .2 + (w - .4) * i / n, e = -X + .2 + (w - .4) * (i + 1) / n; b.quad([a, 2.25, Z + 2], [e, 2.25, Z + 2], [e, 2.75, Z + .36], [a, 2.75, Z + .36], M.toile, i % 2 ? c : [.92, .90, .84]); b.quad([e, 2.24, Z + 2], [a, 2.24, Z + 2], [a, 2.74, Z + .36], [e, 2.74, Z + .36], M.toile, [.4, .38, .35]); } }
  if (o.enseigne) { b.boite(X * .2, 3.4, Z + .15, X * .2 + 3.4, 4.15, Z + .3, M.volet, [.30, .19, .12]); }
  return b;
}
function hotel(v) {
  const b = new Bati(), w = 24, d = 13, X = w / 2, Z = d / 2, et = 5, hE = 2.9, H = 3.6 + (et - 1) * hE, bois = BOIS[(v + 1) % 4], end = ENDUIT[v % 3];
  b.boite(-X, -8, -Z, X, 3.6, Z, M.pierre, [.62, .59, .54], { haut: M.uni }); b.boite(-X + .1, 3.6, -Z + .1, X - .1, 3.6 + 2 * hE, Z - .1, M.enduit, end, { sansHaut: 1 }); b.boite(-X, 3.6 + 2 * hE, -Z, X, H, Z, M.bois, bois, { bas: 1, sansHaut: 1 });
  // faîte dans la longueur
  const p = .5, deb = 1.7, h = Z * p, y0 = H - deb * p, x0 = -X - deb, x1 = X + deb, z0 = -Z - deb, z1 = Z + deb, ce = .35, T = TOIT[(v + 1) % 3];
  b.quad([x0, y0 + ce, z1], [x1, y0 + ce, z1], [x1, H + h + ce, 0], [x0, H + h + ce, 0], M.bardeau, T); b.quad([x1, y0 + ce, z0], [x0, y0 + ce, z0], [x0, H + h + ce, 0], [x1, H + h + ce, 0], M.bardeau, T);
  b.quad([x1, y0, z1], [x0, y0, z1], [x0, H + h, 0], [x1, H + h, 0], M.planche, [.4, .29, .2]); b.quad([x0, y0, z0], [x1, y0, z0], [x1, H + h, 0], [x0, H + h, 0], M.planche, [.4, .29, .2]);
  b.quad([x0, y0, z1], [x1, y0, z1], [x1, y0 + ce, z1], [x0, y0 + ce, z1], M.uni, [.28, .19, .12]); b.quad([x1, y0, z0], [x0, y0, z0], [x0, y0 + ce, z0], [x1, y0 + ce, z0], M.uni, [.28, .19, .12]);
  for (const [x, s] of [[X, 1], [-X, -1]]) { s > 0 ? b.tri([x, H, Z], [x, H, -Z], [x, H + h, 0], M.bois, bois) : b.tri([x, H, -Z], [x, H, Z], [x, H + h, 0], M.bois, bois); const q = x + s * deb; for (const g of [1, -1]) { const A = [q, y0, g * z1], B = [q, H + h, 0], C = [q, H + h + ce, 0], D = [q, y0 + ce, g * z1]; (s * g > 0) ? b.quad(A, B, C, D, M.uni, [.28, .19, .12]) : b.quad(B, A, D, C, M.uni, [.28, .19, .12]); } }
  for (let e = 0; e < et; e++) { const y = e ? 3.6 + (e - 1) * hE : .5; const n = 7;
    for (let i = 0; i < n; i++) { const x = -X + w * (i + .5) / n; if (!e) { if (i === 3) { b.quad([x - 1.5, 0, Z + .06], [x + 1.5, 0, Z + .06], [x + 1.5, 2.9, Z + .06], [x - 1.5, 2.9, Z + .06], M.vitre, [.1, .9, .5]); b.boite(x - 2.2, 3, Z, x + 2.2, 3.25, Z + 2.4, M.volet, bois, { bas: 1 }); for (const g of [-2, 2]) b.boite(x + g - .12, -2, Z + 2.1, x + g + .12, 3, Z + 2.3, M.uni, [.3, .2, .13]); } else b.fenetre('z+', x, .9, Z, 1.9, 1.7, {}); } else b.fenetre('z+', x, y + .05, Z - (e < 3 ? .1 : 0), 1.5, 2.1, {}); b.fenetre('z-', x, y + .8, -Z + (e && e < 3 ? .1 : 0), 1.1, 1.3, {}); }
    for (const z of [-3.6, 0, 3.6]) { b.fenetre('x+', z, y + .8, X - (e && e < 3 ? .1 : 0), 1.1, 1.3, {}); b.fenetre('x-', z, y + .8, -X + (e && e < 3 ? .1 : 0), 1.1, 1.3, {}); }
    if (e) b.balcon('z+', -X + .3, X - .3, y, Z - .1, 1.6, { col: bois, plein: e % 2 === v % 2 }); }
  for (const x of [-6, 5]) { b.boite(x - .6, H, -2.6, x + .6, H + h + 1.2, -1.4, M.pierre, [.6, .56, .5]); } b.boite(-3.4, H + h * .15 - 1.4, Z - .3, 3.4, H + h * .15 - .3, Z - .2 + .4, M.uni, [.22, .15, .1], { bas: 1 }); return b;
}
function residence(v) {
  // les grands ensembles des années 70 : béton, bardage, balcons à la chaîne
  const b = new Bati(), hE = 2.7, seg = 5, lw = 8.4, d = 13, gris = [.66, .63, .58], bois = [[.36, .25, .18], [.42, .24, .15], [.30, .24, .20]][v % 3];
  for (let s = 0; s < seg; s++) { const x0 = (s - seg / 2) * lw, x1 = x0 + lw, et = [6, 8, 9, 8, 7][(s + v) % 5], H = et * hE + .6, z1 = d / 2 + ((s + v) % 2 ? .9 : 0), z0 = -d / 2;
    b.boite(x0, -9, z0, x1, H, z1, M.beton, gris, { haut: M.beton, colHaut: [.4, .4, .4] }); b.boite(x0 - .02, H, z0 - .05, x1 + .02, H + .9, z0 + .3, M.beton, gris); b.boite(x0 - .02, H, z1 - .3, x1 + .02, H + .9, z1 + .05, M.volet, bois); b.boite(x0 + 2, H, -1.5, x0 + 4.5, H + 2.2, 1.5, M.beton, [.55, .53, .5]);
    for (let e = 0; e < et; e++) { const y = .6 + e * hE; for (const k of [.27, .73]) { b.fenetre('z+', x0 + lw * k, y + .1, z1, 2.7, 2.1, { nu: 1, cadre: [.3, .25, .2] }); b.fenetre('z-', x0 + lw * k, y + .8, z0, 1.6, 1.2, { nu: 1, cadre: [.5, .48, .45] }); } if (e) { b.balcon('z+', x0 + .25, x1 - .25, y, z1, 1.5, { plein: 1, col: (e + s) % 3 === 0 ? [.62, .42, .22] : bois, dalle: M.beton, colDalle: gris }); } }
    for (let e = 0; e < et; e++) for (const z of [-3, 2.6]) { if (s === seg - 1) b.fenetre('x+', z, .6 + e * hE + .8, x1, 1.4, 1.2, { nu: 1 }); if (s === 0) b.fenetre('x-', z, .6 + e * hE + .8, x0, 1.4, 1.2, { nu: 1 }); } }
  return b;
}
function palace(v) {
  const b = new Bati(), w = 34, d = 16, X = w / 2, Z = d / 2, et = 5, hE = 3.3, H = 4 + (et - 1) * hE, end = [.94, .90, .82], ard = [.30, .32, .36], or = [.62, .50, .28];
  b.boite(-X, -9, -Z, X, 4, Z, M.pierre, [.78, .74, .66]); b.boite(-X + .15, 4, -Z + .15, X - .15, H, Z - .15, M.enduit, end); b.boite(-X - .3, H, -Z - .3, X + .3, H + .5, Z + .3, M.uni, [.86, .82, .74], { bas: 1 });
  const y = H + .5, y1 = y + 4.4, y2 = y1 + 1.8; const A = [[-X, y, Z], [X, y, Z], [X, y, -Z], [-X, y, -Z]], B = [[-X + 2, y1, Z - 2], [X - 2, y1, Z - 2], [X - 2, y1, -Z + 2], [-X + 2, y1, -Z + 2]], C = [[-X + 8, y2, 0], [X - 8, y2, 0]];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(A[i], A[j], B[j], B[i], M.bardeau, ard); } b.quad(B[0], B[1], C[1], C[0], M.bardeau, ard); b.quad(B[2], B[3], C[0], C[1], M.bardeau, ard); b.tri(B[1], B[2], C[1], M.bardeau, ard); b.tri(B[3], B[0], C[0], M.bardeau, ard);
  for (const x of [-X, X]) { b.cylindre(x, -9, Z - .5, 3.3, 3.3, H + 11, 14, M.enduit, end); b.cylindre(x, H + 2, Z - .5, 3.9, .02, 9, 14, M.bardeau, ard, false); for (let e = 1; e < 6; e++) for (const a of [.6, 1.57, 2.5]) { const px = x + Math.cos(a) * 3.32, pz = Z - .5 + Math.sin(a) * 3.32, tx = -Math.sin(a) * .55, tz = Math.cos(a) * .55, yy = 4.6 + (e - 1) * hE; b.quad([px - tx, yy, pz - tz], [px + tx, yy, pz + tz], [px + tx, yy + 1.9, pz + tz], [px - tx, yy + 1.9, pz - tz].map(q => q), M.vitre, [(a + e * .37) % 1, .5, .5]); b.i.push(...b.i.slice(-6).map((q, k, r) => r[5 - k])); } }
  for (let e = 0; e < et; e++) { const yy = e ? 4 + (e - 1) * hE : .3, n = 9; for (let i = 0; i < n; i++) { const x = -X + 4.4 + (w - 8.8) * (i + .5) / n; if (!e) { b.fenetre('z+', x, .5, Z, 2, 2.8, { nu: 0 }); } else { b.fenetre('z+', x, yy + .15, Z - .15, 1.3, 2.3, {}); if (e < 4) b.balcon('z+', x - 1.1, x + 1.1, yy, Z - .15, .9, { col: [.16, .16, .18], mat: M.uni, dalle: M.uni, colDalle: [.85, .81, .74] }); } b.fenetre('z-', x, yy + .6, -Z + (e ? .15 : 0), 1.2, 1.7, {}); } for (const z of [-4.5, 0]) { b.fenetre('x+', z, yy + .6, X - (e ? .15 : 0), 1.2, 1.7, {}); b.fenetre('x-', z, yy + .6, -X + (e ? .15 : 0), 1.2, 1.7, {}); } }
  for (let i = 0; i < 7; i++) { const x = -X + 6 + (w - 12) * i / 6; b.boite(x - .9, y + .7, Z - 2.2, x + .9, y + 2.8, Z - .35, M.enduit, end); b.fenetre('z+', x, y + 1, Z - .35, 1, 1.5, {}); b.quad([x - 1.2, y + 2.7, Z - .1], [x + 1.2, y + 2.7, Z - .1], [x + .9, y + 3.6, Z - 1.6], [x - .9, y + 3.6, Z - 1.6], M.bardeau, ard); }
  b.boite(-4, 3.6, Z, 4, 4, Z + 4.5, M.uni, or, { bas: 1 }); for (const x of [-3.7, 3.7]) b.cylindre(x, -4, Z + 4.1, .28, .28, 7.7, 10, M.uni, [.88, .84, .76]); return b;
}
function parking(v) { const b = new Bati(), X = 17, Z = 10; b.boite(-X, -9, -Z, X, .15, Z, M.beton, [.58, .56, .53], { haut: M.beton, colHaut: [.27, .27, .28] }); for (let i = 0; i <= 12; i++) for (const s of [-1, 1]) { const x = -X + 1 + i * 2.66; b.quad([x - .06, .17, s > 0 ? Z - .4 : -Z + 5.2], [x + .06, .17, s > 0 ? Z - .4 : -Z + 5.2], [x + .06, .17, s > 0 ? Z - 5.2 : -Z + .4], [x - .06, .17, s > 0 ? Z - 5.2 : -Z + .4], M.uni, [.86, .86, .84]); } for (const x of [-X, X - .25]) b.boite(x, .15, -Z, x + .25, .8, Z, M.beton, [.6, .58, .55]); b.boite(-X, .15, -Z, X, .8, -Z + .25, M.beton, [.6, .58, .55]); return b; }
function service(v) {
  const b = new Bati(), w = 17, d = 10, X = w / 2, Z = d / 2, H = 7, end = ENDUIT[(v + 1) % 3], vol = VOLETS[(v + 2) % 5]; b.boite(-X, -7, -Z, X, H, Z, M.enduit, end, { sansHaut: 1 }); b.boite(-X - .1, -7, -Z - .1, X + .1, 1, Z + .1, M.pierre, [.62, .59, .54]);
  const Y = H, p = .55, deb = .9; const h = Z * p; b.quad([-X - deb, Y - deb * p + .2, Z + deb], [X + deb, Y - deb * p + .2, Z + deb], [X + deb - 3, Y + h, 0], [-X - deb + 3, Y + h, 0], M.bardeau, [.42, .39, .36]); b.quad([X + deb, Y - deb * p + .2, -Z - deb], [-X - deb, Y - deb * p + .2, -Z - deb], [-X - deb + 3, Y + h, 0], [X + deb - 3, Y + h, 0], M.bardeau, [.42, .39, .36]); b.tri([X + deb, Y - deb * p + .2, Z + deb], [X + deb, Y - deb * p + .2, -Z - deb], [X + deb - 3, Y + h, 0], M.bardeau, [.42, .39, .36]); b.tri([-X - deb, Y - deb * p + .2, -Z - deb], [-X - deb, Y - deb * p + .2, Z + deb], [-X - deb + 3, Y + h, 0], M.bardeau, [.42, .39, .36]);
  b.boite(-X - deb, Y - deb * p, -Z - deb, X + deb, Y - deb * p + .22, Z + deb, M.uni, [.84, .80, .72], { bas: 1 }); for (let e = 0; e < 2; e++) for (let i = 0; i < 6; i++) { const x = -X + w * (i + .5) / 6; b.fenetre('z+', x, 1.2 + e * 3.1, Z, 1.2, 1.7, { volet: e ? vol : null }); b.fenetre('z-', x, 1.2 + e * 3.1, -Z, 1.2, 1.7, {}); }
  b.boite(-1.3, Y + h - 1, -1.3, 1.3, Y + h + 2.2, 1.3, M.enduit, end); b.quad([-.8, Y + h + .3, 1.34], [.8, Y + h + .3, 1.34], [.8, Y + h + 1.8, 1.34], [-.8, Y + h + 1.8, 1.34], M.uni, [.95, .94, .9]); b.boite(-.04, Y + h + 1, 1.35, .04, Y + h + 1.65, 1.38, M.uni, [.1, .1, .1]); b.boite(0, Y + h + 1, 1.35, .45, Y + h + 1.08, 1.38, M.uni, [.1, .1, .1]);
  const A = [[-1.6, 0, 1.6], [1.6, 0, 1.6], [1.6, 0, -1.6], [-1.6, 0, -1.6]].map(q => [q[0], Y + h + 2.2, q[2]]); for (let i = 0; i < 4; i++) b.tri(A[i], A[(i + 1) % 4], [0, Y + h + 4.6, 0], M.bardeau, [.4, .37, .35]); return b;
}
function eglise() {
  const b = new Bati(), end = [.94, .91, .84]; b.boite(-5, -7, -10, 5, 7, 8, M.enduit, end, { sansHaut: 1 }); b.boite(-5.15, -7, -10.15, 5.15, .9, 8.15, M.pierre, [.6, .57, .52]); b.pignons(-5, -10, 5, 8, 7, .85, M.enduit, end); b.toit(-5, -10, 5, 8, 7, .85, .8, M.bardeau, [.38, .36, .35]);
  for (const s of ['x+', 'x-']) for (const z of [-7, -3, 1, 5]) b.fenetre(s, z, 2.4, s === 'x+' ? 5 : -5, .9, 3, { nu: 1 }); b.boite(-2.3, -7, 7.2, 2.3, 17, 11.8, M.enduit, end); b.boite(-2.45, -7, 7.05, 2.45, 1.4, 11.95, M.pierre, [.6, .57, .52]); b.boite(-2.55, 13, 6.95, 2.55, 13.35, 12.05, M.uni, [.85, .8, .72], { bas: 1 }); b.boite(-2.6, 17, 6.9, 2.6, 17.4, 12.1, M.uni, [.85, .8, .72], { bas: 1 });
  b.quad([-.85, .3, 11.98], [.85, .3, 11.98], [.85, 3, 11.98], [-.85, 3, 11.98], M.volet, [.36, .20, .12]); for (const f of [['z+', 0, 11.8], ['x+', 9.5, 2.3], ['x-', 9.5, -2.3]]) { b.fenetre(f[0], f[1], 14, f[2], 1.1, 2.1, { nu: 1, cadre: [.7, .66, .6] }); }
  // clocher à bulbe savoyard
  const c = [[2.6, 17.4], [2.75, 18], [2.1, 19.2], [1.3, 20], [1.35, 20.6], [1.75, 21.2], [1.65, 22], [.9, 22.9], [.28, 24.2], [.1, 27]]; for (let i = 0; i < c.length - 1; i++) b.cylindre(0, c[i][1], 9.5, c[i][0], c[i + 1][0], c[i + 1][1] - c[i][1], 12, M.tole, [.44, .47, .46], false); b.boite(-.05, 27, 9.45, .05, 28.6, 9.55, M.uni, [.7, .58, .3]); b.boite(-.42, 27.9, 9.45, .42, 28, 9.55, M.uni, [.7, .58, .3]); return b;
}
function mairie() { const b = service(0); b.boite(3.9, 5.2, 5, 4, 5.3, 7, M.uni, [.6, .6, .6]); b.quad([4, 3.9, 5.4], [4, 3.9, 6], [4, 5.2, 6], [4, 5.2, 5.4], M.toile, [.08, .15, .42]); b.quad([4, 3.9, 6], [4, 3.9, 6.6], [4, 5.2, 6.6], [4, 5.2, 6], M.toile, [.92, .92, .9]); b.quad([4, 3.9, 6.6], [4, 3.9, 7.2], [4, 5.2, 7.2], [4, 5.2, 6.6], M.toile, [.75, .08, .12]); const k = b.i.length; b.i.push(...b.i.slice(k - 18).reverse()); return b; }
function refuge(v) { const b = chalet({ w: 11, d: 8, et: 2, pied: 2, pente: .6, deb: .7, v: 0 }); b.boite(-9, -4, 3, 9, .3, 9, M.pierre, [.55, .52, .48]); for (const x of [-6, -2, 6]) b.boite(x - 1, .9, 6.3, x + 1, 1, 7, M.planche, [.6, .45, .3], { bas: 1 }); return b; }
function thermes(v) { const b = new Bati(); b.boite(-16, -5, -7, 10, 4.4, 2, M.planche, [.46, .33, .23], { haut: M.bardeau, colHaut: [.35, .40, .24] }); b.boite(-16.4, 4.4, -7.4, 10.4, 4.8, 3.6, M.uni, [.25, .22, .19], { bas: 1, haut: M.uni, colHaut: [.31, .37, .2] }); for (let i = 0; i < 8; i++) b.fenetre('z+', -14.2 + i * 3.1, .4, 2, 2.6, 3.2, { nu: 1, cadre: [.2, .17, .14] }); b.boite(-18, -5, 2, 14, .2, 13, M.beton, [.62, .59, .54], { haut: M.planche, colHaut: [.62, .47, .33] }); for (const [x, z, w, d] of [[-9, 7.5, 12, 7], [4.5, 7.5, 9, 6]]) { b.boite(x - w / 2 - .3, .2, z - d / 2 - .3, x + w / 2 + .3, .5, z + d / 2 + .3, M.pierre, [.6, .58, .54]); b.quad([x - w / 2, .54, z + d / 2], [x + w / 2, .54, z + d / 2], [x + w / 2, .54, z - d / 2], [x - w / 2, .54, z - d / 2], M.eau, [.25, .62, .62]); } return b; }
function epuration() { const b = new Bati(); for (const [x, z, r] of [[-5, 0, 4], [5, 1, 4]]) { b.cylindre(x, -5, z, r, r, 6.2, 20, M.beton, [.66, .64, .6], false); b.cylindre(x, -5, z, r - .35, r - .35, 6.2, 20, M.beton, [.5, .48, .45], false); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832, c = (i + 1) / 20 * 6.2832; b.tri([x + Math.cos(c) * r, .8, z + Math.sin(c) * r], [x + Math.cos(a) * r, .8, z + Math.sin(a) * r], [x, .8, z], M.eau, [.22, .30, .26]); } b.boite(x - .2, 1.2, z - r, x + .2, 1.35, z + r, M.uni, [.5, .5, .5], { bas: 1 }); } b.boite(-3, -5, -9, 3, 3.4, -5, M.planche, [.46, .36, .27], { haut: M.uni, colHaut: [.33, .38, .24] }); return b; }
function chaufferie() { const b = chalet({ w: 12, d: 9, et: 1, pied: 0, pente: .35, deb: .8, v: 3 }); b.cylindre(4, 0, -2, .5, .42, 12, 12, M.tole, [.55, .55, .55]); for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) { const y = j * .55 + .1, z = -4 + i * .6; b.tube([7, y + .25, z], [10, y + .25, z], .26, M.uni, [.44 + (i % 3) * .04, .32, .21]); } return b; }

export const MODELES = {
  gite: [0, 1, 2, 3].map(v => () => chalet({ w: [8, 7.4, 8.6, 7.8][v], d: 9, et: 2, v, pente: [.46, .5, .42, .46][v] })),
  logement: [0, 1, 2].map(v => () => chalet({ w: 9.5, d: 8.6, et: [2, 3, 2][v], pied: [1, 2, 2][v], enduit: 1, v: v + 1, deb: 1.1, pente: .5 })),
  auberge: [0, 1].map(v => () => chalet({ w: 14, d: 11, et: 3, pied: 1, enduit: v, v: v + 2, deb: 1.9, pente: .42, enseigne: 1 })),
  commerce: [0, 1, 2, 3].map(v => () => chalet({ w: 9, d: 9, et: 2, pied: 1, enduit: 1, v, deb: 1, boutique: 1 })),
  hotel: [0, 1].map(v => () => hotel(v)), residence: [0, 1].map(v => () => residence(v)), palace: [() => palace(0)], parking: [() => parking(0)],
  service: [0, 1].map(v => () => service(v)), eglise: [eglise], mairie: [mairie], refuge: [() => refuge(0)], thermes: [() => thermes(0)], epuration: [epuration], chaufferie: [chaufferie],
  ferme: [() => chalet({ w: 11, d: 14, et: 2, pied: 1, v: 3, pente: .48, deb: 1.8 })],
};
export const EMPRISE = { gite: 7, logement: 7.5, auberge: 10.5, commerce: 7.5, hotel: 16, residence: 24, palace: 21, parking: 20, service: 11, eglise: 12, mairie: 11, refuge: 9, thermes: 19, epuration: 10, chaufferie: 10, ferme: 10.5 };

export function matiereBati(tex, texN) {
  return matiere({ uniforms: { uTex: { value: tex }, uTexN: { value: texN }, uDensite: { value: 1 } },
    vs: /* glsl */`in vec4 coul;
#ifdef INST
in mat4 iM; in vec4 iV;
#endif
out vec3 vP,vN,vL; out vec2 vU; flat out vec4 vC; out vec3 vTg; flat out float vG;
void main(){ vec3 p=position,n=normal; float g=0.; 
#ifdef INST
  float k=iV.x>=1.?1.:iV.x; g=iV.y; if(k<=0.){ gl_Position=vec4(2,2,2,1); return; } float e=k>=1.?1.:1.+2.2*pow(k-1.,3.)+1.2*pow(k-1.,2.); p.y=p.y*e; p.xz*=mix(.9,1.,min(k*2.,1.)); mat4 mm=iM;
#else
  mat4 mm=modelMatrix;
#endif
  vL=position; vec4 w=mm*vec4(p,1.); vP=w.xyz; mat3 r=mat3(mm); vN=normalize(r*n); vec3 t=abs(n.y)>.9?vec3(1,0,0):normalize(cross(vec3(0,1,0),n)); vTg=normalize(r*t); vU=uv; vC=coul;
#ifdef INST
  if(coul.r<0.){ int q=int(iV.z+.5); vC.rgb=q==0?vec3(.86,.87,.88):q==1?vec3(.12,.13,.15):q==2?vec3(.55,.57,.60):q==3?vec3(.52,.09,.09):q==4?vec3(.13,.24,.42):q==5?vec3(.80,.62,.20):q==6?vec3(.20,.38,.30):vec3(.83,.40,.18); vC.rgb*=-coul.r; }
#endif
  vG=g; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fs: /* glsl */`in vec3 vP,vN,vL; in vec2 vU; flat in vec4 vC; in vec3 vTg; flat in float vG; uniform sampler2DArray uTex,uTexN;
void main(){ if(uPasse==1){ sort=vec4(1); return; } int m=int(vC.w+.01); vec3 n=normalize(vN), V=normalize(cameraPosition-vP); vec3 c=vC.rgb; float dist=length(cameraPosition-vP); vec3 em=vec3(0); float spec=0., pu=30.;
  if(m<8){ vec3 d=texture(uTex,vec3(vU,float(m))).rgb/.4627; c*=mix(vec3(1.),d,m==5?.6:.92); vec3 q=texture(uTexN,vec3(vU,float(m))).xyz; vec3 B=cross(n,vTg); float f=1.-smoothstep(120.,320.,dist); n=normalize(n+(vTg*(q.x*2.-1.)+B*(q.y*2.-1.))*.75*f); if(m==5){spec=.25;} }
  c*=.94+.12*h1(vec2(vG*7.1,float(m))); c=pow(clamp(c,0.,1.),vec3(2.2));
  float om=plafond(vP)*ombrePres(vP,normalize(vN)); float ao=mix(.55,1.,smoothstep(-1.,3.,vL.y));
  if(m==8){ // vitres : le ciel dedans le jour, une lampe la nuit
    float id=h1(vec2(floor(vC.r*97.)+vG*13.7,floor(vL.y*.36)+floor(vL.x*.33)*7.+floor(vL.z*.33)*3.)); vec3 R=reflect(-V,n); float fr=.10+.75*pow(1.-max(dot(n,V),0.),4.); vec3 rc=mix(uBrume,uCiel*1.7,smoothstep(0.,.6,R.y)); rc=mix(uSolAmb*1.4,rc,smoothstep(-.12,.08,R.y)); c=vec3(.018,.021,.026); vec3 l=eclaire(c,n,om,1.,0.)+rc*fr+uCoulSoleil*pow(max(dot(R,uSoleil),0.),260.)*2.5*om;
    float al=step(id,.62)*smoothstep(.25,.85,uNuit+h1(vec2(id,vG))*.25-.1); vec3 lampe=mix(vec3(1.,.56,.24),vec3(1.,.76,.46),fract(id*17.)); l+=lampe*al*(.55+.5*fract(id*31.))*(.75+.25*fract(vU.y*1.)); sort=sortie(brume(l,vP)); return; }
  if(m==10){ float t=uTemps; vec2 w=vec2(vn(vP.xz*1.5+t*.8),vn(vP.zx*1.5-t*.7))-.5; n=normalize(vec3(w.x*.3,1.,w.y*.3)); float fr=.04+.9*pow(1.-max(dot(n,V),0.),5.); vec3 l=eclaire(c,n,om,1.,0.)+uBrume*fr*.8+uCoulSoleil*pow(max(dot(reflect(-V,n),uSoleil),0.),200.)*om; l+=vec3(.1,.5,.55)*uNuit*.5; sort=sortie(brume(l,vP)); return; }
  float ns=smoothstep(uNeige-20.,uNeige+20.,vP.y+30.)*smoothstep(.45,.8,normalize(vN).y)*(m==9?.55:1.); c=mix(c,vec3(.80,.85,.92),ns*.94); if(ns>.4) n=normalize(vN);
  vec3 l=eclaire(c,n,om,ao,m==11?.6:0.); if(spec>0.) l+=uCoulSoleil*pow(max(dot(reflect(-V,n),uSoleil),0.),pu)*spec*om;
  l+=c*vec3(1.,.55,.25)*uNuit*.32*smoothstep(7.,0.,vL.y)*step(abs(vN.y),.5); if(fract(vC.w)>.3) l+=vC.rgb*(uNuit*3.+.15); sort=sortie(brume(l,vP)); }`, defines: {} });
}
// Un modèle répété : une seule commande de dessin par variante.
export class Serie {
  constructor(geo, mat, max) {
    const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    this.M = new THREE.InstancedBufferAttribute(new Float32Array(max * 16), 16); this.V = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); g.setAttribute('iM', this.M); g.setAttribute('iV', this.V); g.instanceCount = 0; this.max = max; this.n = 0; this.g = g;
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false;
  }
  poser(m, k = 0, graine = Math.random()) { if (this.n >= this.max) return -1; const i = this.n++; m.toArray(this.M.array, i * 16); this.V.array[i * 4] = k; this.V.array[i * 4 + 1] = graine; this.g.instanceCount = this.n; this.M.needsUpdate = this.V.needsUpdate = true; return i; }
  bouger(i, m) { m.toArray(this.M.array, i * 16); this.M.needsUpdate = true; }
  pousse(i, k) { this.V.array[i * 4] = k; this.V.needsUpdate = true; }
}
export function instancier(mat) { return jumelle(mat, {}, { INST: 1 }); }
