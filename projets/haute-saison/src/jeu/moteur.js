// Haute Saison : les comptes de la vallée. Fonctions pures, testables sans navigateur.
import { ACHATS, PAR_ID, REGLES, PROJETS, PROJET_ID, EVENEMENTS, LIEUX, DUREE_SAISON, ANS_MANDAT } from './donnees.js';

const JOURS = 1.2;                    // jours par seconde de jeu
const borne = (x, a, b) => Math.max(a, Math.min(b, x));

export function nouvelle(graine = Math.random()) {
  const n = {}; for (const a of ACHATS) n[a.id] = 0;
  return {
    v: 1, temps: 0, saison: 1, tSaison: 0, an: 1, fini: null, mandat: 1,
    argent: 150, gagne: 0, record: 0,
    n, projets: {}, regles: {}, prix: 1, quota: 1, quotaOn: false,
    V: 3, H: 24, hum: 70, vote: 70, P: { village: 6, montagne: 4, lac: 4 }, ferme: {},
    neige: .9, dem: [], evt: null, tEvt: 70, evtVus: [], vert: 0, label: false, elan: 0,
    alea: Math.floor(graine * 1e9) || 1, stats: { visiteurs: 0, clics: 0, maxV: 0, maxP: 0, fermetures: 0 }, hist: [], bilan: null,
  };
}
function hasard(s) { s.alea = (s.alea * 48271) % 2147483647; return s.alea / 2147483647; }

export const coutDe = (a, n) => arrondi(a.cout * Math.pow(a.k, n));
function arrondi(x) { const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 1)); return Math.round(x / p) * p; }

// Quand la nature souffre, les gens viennent moins.
export const envie = P => P < 30 ? 1 : borne(1 - Math.pow((P - 30) / 70, 1.3) * .85, .12, 1);

// Tout ce qui découle de l'état : un seul endroit pour les formules.
export function calc(s, saison = s.saison) {
  const R = { attr: { village: 14, montagne: 26, lac: 12 }, fixe: { village: 0, montagne: 0, lac: 0 }, abs: { village: 30, montagne: 32, lac: 26 },
    em: { village: 1, montagne: 1, lac: 1 }, lits: 6, panier: 1, pers: 0, hab: 24, serv: 0, humR: 0 };
  const actives = REGLES.filter(r => s.regles[r.id]), faits = PROJETS.filter(p => s.projets[p.id]);
  let dem = 1, panierx = 1, litsx = 1, habm = 1, persx = 1, fixeTout = 1, lisse = 0, froid = 0;
  const attrLieu = { village: 1, montagne: 1, lac: 1 }, absx = { village: 1, montagne: 1, lac: 1 }, attrx = {}, fixex = {};
  for (const m of [...actives, ...faits]) {
    if (m.dem) dem *= m.dem; if (m.panierx) panierx *= m.panierx; if (m.litsx) litsx *= m.litsx; if (m.habm) habm *= m.habm;
    if (m.persx) persx *= m.persx; if (m.fixeTout) fixeTout *= m.fixeTout; if (m.lisse) lisse = m.lisse; if (m.hum) R.humR += m.hum;
    for (const l in m.attrLieu || {}) attrLieu[l] *= m.attrLieu[l];
    for (const l in m.absx || {}) absx[l] *= m.absx[l];
    for (const l in m.em || {}) R.em[l] *= m.em[l];
    for (const i in m.attrx || {}) attrx[i] = (attrx[i] || 1) * m.attrx[i];
    for (const i in m.fixe || {}) fixex[i] = m.fixe[i];
  }
  if (!s.regles.neigevraie) froid = s.n.canons * PAR_ID.canons.froid;
  R.neige = borne(s.neige + froid, .1, 1);
  for (const a of ACHATS) {
    const n = s.n[a.id]; if (!n) continue;
    if (a.lits) R.lits += a.lits * n;
    if (a.panier) R.panier += a.panier * n;
    if (a.pers) R.pers += a.pers * n;
    if (a.serv) R.serv += a.serv * n;
    if (a.hab) for (let i = 0; i < n; i++) R.hab += a.hab * Math.pow(a.habx, i);
    if (a.abs) R.abs[a.lieu] += a.abs * n;
    if (a.absLac) R.abs.lac += a.absLac * n;
    const f = (fixex[a.id] ?? 1) * fixeTout;
    if (a.pol) R.fixe[a.lieu] += a.pol * n * f;
    if (a.polLac) R.fixe.lac += a.polLac * n * f;
    if (a.attr) {
      let w = a.s[saison]; if (lisse) w = Math.max(w, lisse * Math.max(...a.s) * .9);
      if (saison === 3 && a.neige) w *= 1 - a.neige * (1 - R.neige);
      R.attr[a.lieu] += a.attr * n * w * (attrx[a.id] || 1);
    }
  }
  R.lits *= litsx; R.hab *= habm; R.pers *= persx; R.panier *= panierx;
  // Personnel : un habitant sur deux travaille pour l'accueil.
  R.equipe = R.pers > 0 ? borne(s.H * .55 / R.pers, 0, 1) : 1;
  const eff = .35 + .65 * R.equipe;
  for (const { m, t } of s.dem) if (t > 0) dem *= m;
  let tot = 0; R.part = {};
  for (const l of LIEUX) { R.attr[l] *= attrLieu[l] * (s.ferme[l] ? .02 : envie(s.P[l])); tot += R.attr[l]; }
  for (const l of LIEUX) { R.part[l] = R.attr[l] / tot; R.abs[l] *= absx[l]; }
  R.demande = tot * dem * eff * Math.pow(s.prix, -1.45);
  R.accueil = R.lits * eff;
  R.plafond = s.quotaOn ? R.lits * s.quota : Infinity;
  R.cible = Math.min(R.demande, R.accueil, R.plafond);
  R.recette = s.V * R.panier * s.prix * JOURS;                 // € par seconde
  R.E = {}; R.vers = {};
  for (const l of LIEUX) {
    R.E[l] = s.V * R.part[l] * R.em[l] * 1.55 + R.fixe[l] * (.4 + .6 * Math.min(1, s.V / Math.max(1, R.lits))) + (l === 'village' ? s.H * .12 : 0);
    R.vers[l] = Math.min(115, 50 * Math.pow(R.E[l] / R.abs[l], .85));     // niveau vers lequel la pollution tend
  }
  const foule = s.V / Math.max(10, s.H * (2.2 + R.serv * .05));
  R.foule = foule;
  R.humVers = borne(72 + R.serv * .5 + R.humR - 26 * Math.max(0, foule - 1) ** .7 - Math.max(0, s.P.village - 25) * .55 - Math.max(0, (s.P.montagne + s.P.lac) / 2 - 35) * .5 - 12 * (1 - R.equipe), 0, 100);
  R.pollution = (s.P.village + s.P.montagne + s.P.lac) / 3;
  return R;
}

export function visibles(s, liste) { return liste.filter(x => (s.projets[x.id] !== undefined) || (s.vus && s.vus[x.id]) || !x.si || x.si(s)); }

export function acheter(s, id) {
  const a = PAR_ID[id], n = s.n[id]; if (n >= a.max || (a.si && !a.si(s))) return false;
  const c = coutDe(a, n); if (s.argent < c) return false;
  s.argent -= c; s.n[id]++; return true;
}
export function lancer(s, id) {
  const p = PROJET_ID[id]; if (s.projets[id] || (p.si && !(s.vus?.[id]) && !p.si(s)) || s.argent < p.cout) return false;
  s.argent -= p.cout; s.projets[id] = 1; return true;
}
export function gagner(s, x) { s.argent += x; if (x > 0) s.gagne += x; s.record = Math.max(s.record, s.argent); }

// Accueillir à la main : un petit geste, plus fort quand on enchaîne.
export function accueillir(s, R = calc(s)) {
  s.elan = Math.min(1, s.elan + .12); s.stats.clics++;
  const x = Math.max(3, R.recette * .2) * (1 + 2 * s.elan) * s.prix; gagner(s, x); return x;
}
export function ramasser(s, lieu) { s.P[lieu] = Math.max(0, s.P[lieu] - 1.2); s.stats.dechets = (s.stats.dechets || 0) + 1; const x = Math.max(5, calc(s).recette * 1.2); gagner(s, x); return x; }

export function repondre(s, choix) {
  const e = EVENEMENTS.find(x => x.id === s.evt?.id); if (!e) return null;
  const f = (choix === 'a' ? e.a : e.b)[1], R = calc(s);
  if (f.sec) { const x = f.sec * Math.max(6, R.recette); f.sec > 0 ? gagner(s, x) : s.argent = Math.max(0, s.argent + x); }
  for (const l in f.P || {}) s.P[l] = borne(s.P[l] + f.P[l], 0, 99);
  if (f.hum) { s.hum = borne(s.hum + f.hum, 0, 100); s.vote = borne(s.vote + f.hum * .3, 0, 100); }
  if (f.dem) s.dem.push({ m: f.dem, t: f.t });
  s.evt = null; s.tEvt = 45 + hasard(s) * 45; return f;
}

const propre = s => LIEUX.every(l => s.P[l] < 30) && s.hum >= 65;
export const FORTUNE = 2e9, BATI = 40;
export const bati = s => ACHATS.reduce((t, a) => t + (a.lieu === 'village' && a.groupe !== 'proteger' ? s.n[a.id] : 0), 0);
export const conditions = s => ({ fortune: s.gagne >= FORTUNE, village: bati(s) >= BATI, vert: s.vert });

// Avance d'un petit pas. Renvoie ce qui vient de se passer.
export function pas(s, dt) {
  const evts = []; if (s.fini === 'battu') return evts;
  const R = calc(s);
  s.temps += dt; s.tSaison += dt;
  s.V += (R.cible - s.V) * (1 - Math.exp(-dt / (R.cible > s.V ? 5 : 3)));
  s.V = Math.max(0, s.V);
  gagner(s, R.recette * dt); s.stats.visiteurs += s.V * dt * JOURS / 4;
  if (s.projets.office) gagner(s, R.recette * .06 * dt + 1.5 * dt);
  s.stats.maxV = Math.max(s.stats.maxV, s.V);
  s.H += (R.hab * borne(.35 + s.hum / 100, .4, 1) - s.H) * (1 - Math.exp(-dt / 14));
  for (const l of LIEUX) {
    const v = R.vers[l], avant = s.P[l], tau = v > avant ? 38 : 62;           // la nature guérit moins vite qu'elle ne s'abîme
    s.P[l] = borne(avant + (v - avant) * (1 - Math.exp(-dt / tau)), 0, 100);
    if (s.P[l] >= 99.5 && !s.ferme[l]) { s.ferme[l] = 1; s.stats.fermetures++; s.hum = Math.max(0, s.hum - 12); evts.push({ t: 'ferme', lieu: l }); }
    else if (s.ferme[l] && s.P[l] < 55) { delete s.ferme[l]; evts.push({ t: 'rouvre', lieu: l }); }
    if (avant < 60 && s.P[l] >= 60) evts.push({ t: 'alerte', lieu: l });
    s.stats.maxP = Math.max(s.stats.maxP, s.P[l]);
  }
  s.hum += (R.humVers - s.hum) * (1 - Math.exp(-dt / 22));
  s.vote += (s.hum - s.vote) * (1 - Math.exp(-dt / 260));
  s.elan = Math.max(0, s.elan - dt * .35);
  s.dem = s.dem.filter(d => (d.t -= dt) > 0);
  if (s.evt) { if ((s.evt.t -= dt) <= 0) { repondre(s, 'b'); evts.push({ t: 'expire' }); } }
  else if ((s.tEvt -= dt) <= 0) {
    const c = EVENEMENTS.filter(e => !s.evtVus.includes(e.id) && (e.saison === undefined || e.saison === s.saison) && e.si(s));
    if (c.length) { const e = c[Math.floor(hasard(s) * c.length)]; s.evt = { id: e.id, t: 40 }; s.evtVus.push(e.id); if (s.evtVus.length > 11) s.evtVus.shift(); evts.push({ t: 'evenement', e }); }
    else s.tEvt = 20;
  }
  if (s.tSaison >= DUREE_SAISON) {
    s.tSaison -= DUREE_SAISON;
    s.vert = propre(s) ? s.vert + 1 : 0;
    s.hist.push([Math.round(s.gagne), Math.round(s.V), Math.round(R.pollution), Math.round(s.hum)]); if (s.hist.length > 200) s.hist.shift();
    s.saison = (s.saison + 1) % 4;
    if (s.saison === 3) s.neige = borne(.98 - .022 * s.an + (hasard(s) - .5) * .4 - R.pollution * .002, .3, 1);
    evts.push({ t: 'saison', saison: s.saison });
    if (s.saison === 1) {
      s.an++; evts.push({ t: 'an', an: s.an });
      if ((s.an - 1) % ANS_MANDAT === 0) {
        const score = borne(Math.round(s.vote * .82 + 8 + (hasard(s) - .5) * 4), 3, 97);
        const ok = score >= 50; evts.push({ t: 'election', score, ok });
        if (ok) s.mandat++; else s.fini = 'battu';
      }
    }
    if (!s.label && s.vert >= 4 && s.gagne >= FORTUNE && bati(s) >= BATI) { s.label = true; s.vert = 0; evts.push({ t: 'victoire' }); }
  }
  return evts;
}
