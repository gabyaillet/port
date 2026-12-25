// Haute Saison : la partie, la caméra, le maire et ce qui relie le tout.
import { creerMonde } from './monde/monde.js';
import * as M from './jeu/moteur.js';
import { ACHATS, PROJETS, REGLES, REPERES, EVENEMENTS, PAR_ID, PROJET_ID, SAISONS, LIEUX, NOMS_LIEUX, DUREE_SAISON } from './jeu/donnees.js';
import { BUTS } from './jeu/buts.js';
import { creerUI, $, eur, ent, ICO } from './ui.js';
import { sons, ambiance, reveiller, couper } from './son.js';

const Q = new URLSearchParams(location.search), CLE = 'haute-saison', calme = matchMedia('(prefers-reduced-motion:reduce)').matches, tactile = matchMedia('(pointer:coarse)').matches, essai = Q.has('essai');
let jeu = null, s = null, R = null, monde = null, enJeu = false, pause = false, vite = 1, muet = false;
const lire = () => { try { const j = JSON.parse(localStorage.getItem(CLE)); return j?.v === 1 && j.s?.n ? j : null; } catch { return null; } };
function garder() { if (!jeu || !enJeu) return; jeu.quand = Date.now(); try { localStorage.setItem(CLE, JSON.stringify(jeu)); } catch { try { localStorage.setItem(CLE, JSON.stringify({ ...jeu, photos: [] })); } catch { /* mémoire pleine : on joue sans sauvegarde */ } } }
const copie = x => JSON.parse(JSON.stringify(x));
function partie(sexe, village) { const e = M.nouvelle(); e.vus = {}; return { v: 1, s: e, sexe, village, but: 0, photos: [], debut: copie(e), quand: Date.now(), repere: 0 }; }

// ---------- actions
const maire = { sexe: 'elle', x: 222, z: 112, r: -.5, salut: 0, marche: 0, pas: 0, but: null };
const VUES = { village: [205, 100, 320, .62, .4], montagne: [170, -60, 560, .85, .3], lac: [-70, 50, 350, 1.12, .2] };
const relire = () => { R = M.calc(s); };
const UI = creerUI({
  s: () => s, jeu: () => jeu, R: () => R, prix: v => { s.prix = v; relire(); }, quota: v => { s.quota = v; relire(); },
  regle: id => { if (id === 'quota') s.quotaOn = !s.quotaOn; else s.regles[id] = s.regles[id] ? 0 : 1; relire(); sons.projet(); },
  acheter(id) { const i = s.n[id], a = PAR_ID[id]; if (!M.acheter(s, id)) { sons.non(); return false; } sons.achat(); relire(); if (monde) { monde.synchroniser(s.n, !calme); const o = monde.ouEst(id, i); if (o && !marcheur) { const e = monde.ecran(o[0], monde.H(o[0], o[1]) + 3, o[1]), z = libreEcran(); if (i === 0 || !e || e[0] < z.x + 40 || e[0] > z.x + z.w - 40 || e[1] < z.y + 40 || e[1] > z.y + z.h - 40 || e[2] > 520) monde.viser(o[0], o[1], Math.max(o[2] * 1.3, 130), undefined, .46); } if (o) pop(o, a.nom); } return true; },
  lancer(id) { if (!M.lancer(s, id)) { sons.non(); return false; } sons.projet(); relire(); UI.dire(PROJET_ID[id].nom + ' : c’est fait.', 'bien', 3200); if (PROJET_ID[id].quota) UI.dire('Tu peux maintenant fixer un quota dans les règles.', '', 6000); return true; },
  onglet(o, clic) { if (clic && monde && VUES[o] && !marcheur) monde.viser(...VUES[o]); }, cadrer, reprise: () => { tAvant = 0; },
  repondre(c) { const e = EVENEMENTS.find(x => x.id === s.evt?.id); if (!e) return; M.repondre(s, c); relire(); UI.evenement(null); sons.achat(); },
});
function pop(o, t) { const e = monde.ecran(o[0], monde.H(o[0], o[1]) + 12, o[1]); if (e) UI.gain(e[0] - 20, e[1], t); }
function clicAccueil(ev) {
  if (!enJeu || gele()) return; const x = M.accueillir(s, R); sons.piece(s.elan); if (maire.salut <= .35) maire.salut = 1;
  const b = $('#bAccueil').getBoundingClientRect(), d = ev?.clientX ? [ev.clientX, ev.clientY] : [b.left + b.width * .6, b.top + 10]; UI.gain(d[0] + Math.random() * 30 - 15, d[1] - 18, '+' + eur(x)); $('#argent').classList.remove('bond'); void $('#argent').offsetWidth; $('#argent').classList.add('bond');
}
const gele = () => pause || $('#fenetre').open;

// ---------- repères dans la vallée : déchets et visiteurs à aider
const marques = []; let tVisiteur = 25;
function marque(type, x, z, fait, vie = 1e9, dir) { const b = document.createElement('button'); b.className = 'r ' + type; b.innerHTML = `<span>${type === 'd' ? ICO.sac : ICO.main}</span>`; b.ariaLabel = type === 'd' ? 'Ramasser un déchet' : 'Aider un visiteur'; const m = { b, x, z, y: monde.H(x, z) + 2.4, vie, type, ...dir, fin() { b.remove(); const i = marques.indexOf(m); if (i >= 0) marques.splice(i, 1); }, prendre() { const e = monde.ecran(x, m.y, z), v = fait(); m.fin(); if (v && e) UI.gain(e[0] - 20, e[1] - 40, '+' + eur(v)); } }; b.onclick = m.prendre; $('#reperes').append(b); marques.push(m); return m; }
function ramasse(i) { const c = monde.SACS[i]; if (!monde.prendre(i)) return 0; sons.balai(); const v = M.ramasser(s, LIEUX[c.l]); relire(); return v; }
let tSacs = 0;
function repererTout(dt) {
  if ((tSacs -= dt) < 0) { tSacs = .7; const nbM = Math.min(tactile ? 4 : 6, 2 + (R.pollution / 11 | 0)), z = libreEcran(); let n = marques.filter(m => m.type === 'd').length;
    for (const m of [...marques]) if (m.type === 'd' && !monde.SACS[m.i].vu) m.fin();
    if (n < nbM && s.stats.clics > 3) { const C = []; monde.SACS.forEach((c, i) => { if (!c.vu || marques.some(m => m.i === i || Math.hypot(m.x - c.x, m.z - c.z) < 14)) return; const e = monde.ecran(c.x, monde.H(c.x, c.z) + 2, c.z); if (e && e[0] > z.x + 30 && e[0] < z.x + z.w - 30 && e[1] > z.y + 70 && e[1] < z.y + z.h - 20 && e[2] < 620) C.push([i, c]); }); if (C.length) { const [i, c] = C[Math.random() * C.length | 0]; marque('d', c.x, c.z, () => ramasse(i), 1e9, { i }); } } }
  if (s.projets.office && (tVisiteur -= dt) < 0) { tVisiteur = 22 + Math.random() * 25; const t = monde.plan.RUES[1 + Math.random() * 4 | 0].t.a(20 + Math.random() * 120); marque('v', t[0], t[1], () => { const x = Math.max(40, R.recette * 9); M.gagner(s, x); s.hum = Math.min(100, s.hum + .8); sons.projet(); return x; }, 14); }
  for (const m of [...marques]) { if ((m.vie -= dt) < 0) { m.fin(); continue; } const e = monde.ecran(m.x, m.y, m.z); if (!e || e[0] < 0 || e[1] < 60 || e[0] > innerWidth || e[1] > innerHeight + 40) { m.b.style.visibility = 'hidden'; if (m.type === 'd' && (m.hors = (m.hors || 0) + dt) > 2) m.fin(); continue; } m.hors = 0; m.b.style.visibility = ''; m.b.style.transform = `translate(${e[0].toFixed(1)}px,${e[1].toFixed(1)}px)`; if (marcheur && Math.hypot(m.x - maire.x, m.z - maire.z) < 4.5) m.prendre(); }
}

// ---------- caméra
function libreEcran() { const w = innerWidth, h = innerHeight; if (!enJeu) return { x: 0, y: 0, w, h }; if (UI.mobile()) return { x: 0, y: 175, w, h: h - 175 - (UI.plie() ? 60 : h * .46 + 60) }; return { x: 0, y: 90, w: w - 372 * grand(), h: h - 90 }; }
const grand = () => innerWidth >= 1800 ? 1.15 : 1; let dx = 0, dy = 0; function cadrer() { if (!enJeu) { dx = innerWidth > 860 ? -innerWidth * .1 : innerWidth * .3; dy = 0; } else if (UI.mobile()) { dx = 0; dy = UI.plie() ? 0 : innerHeight * .17; } else { dx = 186 * grand(); dy = 0; } }
const dprMax = () => Math.min(devicePixelRatio || 1, tactile ? 1.35 : 1.75); let dpr = tactile ? 1.2 : 1.25;
function taille() { cadrer(); monde?.dimension(innerWidth, innerHeight, Math.min(dpr, dprMax())); }
let marcheur = false; const touches = new Set(), doigts = new Map(); let bouge = 0, ecart = 0, angle = 0;
function marcher(v) { marcheur = v; $('#bMarche').textContent = v ? 'Revenir à la vue d’ensemble' : 'Marcher dans le village'; maire.but = null; if (!monde) return; if (v) { UI.mobile() && UI.plier(true); monde.viser(maire.x, maire.z, 17, monde.C.A, .2); UI.dire(tactile ? 'Touche un endroit pour y aller. Tu ramasses les déchets en passant.' : 'Flèches ou ZQSD pour marcher. Tu ramasses les déchets en passant.', '', 6000); } else monde.viser(maire.x, maire.z, 300, monde.C.A, .36); }
{ const c = $('#vue');
  c.addEventListener('contextmenu', e => e.preventDefault());
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); doigts.set(e.pointerId, [e.clientX, e.clientY]); if (doigts.size === 1) bouge = 0; else { bouge = 99; mesure(); } c.classList.add('tient'); reveiller(); });
  const mesure = () => { const [a, b] = [...doigts.values()]; ecart = Math.hypot(a[0] - b[0], a[1] - b[1]); angle = Math.atan2(b[1] - a[1], b[0] - a[0]); };
  c.addEventListener('pointermove', e => { const p = doigts.get(e.pointerId); if (!p || !monde || !enJeu) return; const x = e.clientX - p[0], y = e.clientY - p[1], C = monde.C; p[0] = e.clientX; p[1] = e.clientY; bouge += Math.abs(x) + Math.abs(y);
    if (doigts.size === 2) { const e0 = ecart, a0 = angle; mesure(); C.D *= e0 / Math.max(20, ecart); let da = angle - a0; if (da > 3) da -= 6.283; if (da < -3) da += 6.283; C.A -= da; C.P += y * .002; return; }
    if (bouge < 6) return; if (marcheur || e.buttons & 2 || e.shiftKey) { C.A += x * .005; C.P += y * .004; return; }
    const k = C.D * .00135 * (monde.cam.fov / 38) * (820 / innerHeight), f = -y * k / Math.max(.32, Math.sin(C.P)) * .75, g = -x * k; C.X += Math.cos(C.A) * g - Math.sin(C.A) * f; C.Z += Math.sin(C.A) * g + Math.cos(C.A) * f; });
  const fin = e => { if (!doigts.delete(e.pointerId)) return; if (!doigts.size) c.classList.remove('tient'); if (e.type === 'pointerup' && bouge < 6 && marcheur && monde) { const p = monde.sol(e.clientX, e.clientY); if (p) maire.but = p; } else if (doigts.size === 1) bouge = 99; };
  c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin);
  c.addEventListener('wheel', e => { e.preventDefault(); if (!monde || !enJeu) return; const C = monde.C, k = Math.exp(Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .0022), p = !marcheur && k < 1 && monde.sol(e.clientX, e.clientY); C.D *= k; if (p && C.D > 40) { C.X += (p[0] - C.X) * (1 - k); C.Z += (p[1] - C.Z) * (1 - k); } }, { passive: false }); }
const saisie = e => /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range';
addEventListener('keydown', e => { if (!enJeu || saisie(e) || $('#fenetre').open) return; if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) clicAccueil(); return; } if (/^Digit[1-5]$/.test(e.code)) return UI.ouvrir(['village', 'montagne', 'lac', 'regles', 'projets'][e.code[5] - 1], true); if (e.code === 'KeyP') return bascule(); if (e.code === 'Escape' && marcheur) return marcher(false); if (/^(Arrow|Key[WASDQE])/.test(e.code)) { if (e.code.startsWith('Arrow')) e.preventDefault(); touches.add(e.code); } });
addEventListener('keyup', e => { touches.delete(e.code); }); addEventListener('blur', () => touches.clear());
const T = (...c) => c.some(x => touches.has(x)) ? 1 : 0;
function deplacer(dt) {
  const h = T('ArrowRight', 'KeyD') - T('ArrowLeft', 'KeyA'), v = T('ArrowUp', 'KeyW') - T('ArrowDown', 'KeyS'), C = monde.C;
  if (!marcheur) { if (h || v) { const k = C.D * dt * .7; C.X += (Math.cos(C.A) * h + Math.sin(C.A) * v) * k; C.Z += (Math.sin(C.A) * h - Math.cos(C.A) * v) * k; } maire.marche = 0; return; }
  let mx = 0, mz = 0; if (h || v) { maire.but = null; mx = Math.cos(C.a) * h + Math.sin(C.a) * v; mz = Math.sin(C.a) * h - Math.cos(C.a) * v; } else if (maire.but) { mx = maire.but[0] - maire.x; mz = maire.but[1] - maire.z; if (Math.hypot(mx, mz) < .6) { maire.but = null; mx = mz = 0; } }
  const l = Math.hypot(mx, mz); if (l < .01) { maire.marche = 0; return; } mx /= l; mz /= l; const p = 5 * dt; let X = maire.x + mx * p, Z = maire.z + mz * p;
  if (!monde.libre(X, Z) && monde.libre(maire.x, maire.z)) { let ok = 0; for (const a of [.6, -.6, 1.2, -1.2]) { const c = Math.cos(a), n = Math.sin(a), x = maire.x + (mx * c - mz * n) * p, z = maire.z + (mx * n + mz * c) * p; if (monde.libre(x, z)) { X = x; Z = z; ok = 1; break; } } if (!ok) { maire.marche = 0; maire.but = null; return; } }
  const r = Math.atan2(X - maire.x, Z - maire.z); let d = r - maire.r; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; maire.r += d * Math.min(1, dt * 10); maire.x = X; maire.z = Z; maire.marche = 1; maire.salut = 0; maire.pas += p / 2.5 * 16;
  if (!doigts.size && v >= 0) { let a = Math.atan2(mx, -mz) - C.A; while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; if (Math.abs(a) < 2.4) C.A += a * Math.min(1, dt * .9); }
}

// ---------- la partie avance
let tRepere = 0, gagneSaison = 0, tVu = 0, tGarde = 0;
function suivreEvenements(l) {
  for (const e of l) switch (e.t) {
    case 'ferme': UI.dire(`${NOMS_LIEUX[e.lieu]} est fermé au public : trop pollué. Nettoie pour rouvrir.`, 'alerte', 9000); sons.alerte(); break;
    case 'alerte': UI.dire(`${NOMS_LIEUX[e.lieu]} : pollution critique. À 100, on ferme.`, 'alerte', 7000); sons.alerte(); UI.nouveau(e.lieu); break;
    case 'rouvre': UI.dire(`${NOMS_LIEUX[e.lieu]} rouvre. Les visiteurs reviennent.`, 'bien'); break;
    case 'evenement': UI.evenement(e.e); sons.balai(); if (UI.mobile()) UI.plier(true); break;
    case 'expire': UI.evenement(null); break;
    case 'saison': { UI.dire(`${SAISONS[e.saison]}. La saison a rapporté ${eur(s.gagne - gagneSaison)}.${s.vert ? ` Vallée propre depuis ${s.vert} saison${s.vert > 1 ? 's' : ''}.` : ''}`, '', 7000); gagneSaison = s.gagne; const r = REPERES[jeu.repere++ % REPERES.length]; setTimeout(() => UI.dire(r.t, '', 12000, r.src), 9000); if (e.saison === 3 && s.neige < .55 && s.n.teleski) UI.dire('Hiver doux, peu de neige : les skieurs hésitent.', '', 8000); garder(); break; }
    case 'election': election(e); break;
    case 'victoire': sons.victoire(); UI.fenetre(`<h2>La vallée tient debout.</h2><p>${jeu.village} reçoit le label « Haute Saison » : une fortune, un vrai village, et une année entière sans abîmer la montagne ni le lac. Peu de maires y arrivent.</p>${UI.avap(jeu.photos)}${UI.bilan({ ...s, vert: 4 })}<p>La partie continue si tu veux voir jusqu’où monte la caisse.</p>`, [['Continuer', garder]]); break;
  }
}
function election(e) {
  sons.cloche(); garder(); const h = `<h2>${e.ok ? 'Réélu' + (jeu.sexe === 'elle' ? 'e.' : '.') : 'Battu' + (jeu.sexe === 'elle' ? 'e.' : '.')}</h2><div class="gros">${e.score} %</div><p>${e.ok ? `Le village te fait confiance pour six ans de plus.` : s.P.village > 55 || s.P.lac > 55 ? 'Trop de monde, trop de déchets. Les habitants ne reconnaissent plus leur vallée.' : 'Les habitants ne se sentent plus chez eux.'}</p>${UI.avap(jeu.photos)}`;
  if (e.ok) { jeu.debut = copie(s); UI.fenetre(h + UI.bilan(s), [['Nouveau mandat', garder]], true); } else UI.fenetre(h + `<p>Moins de foule, plus de logements, une vallée plus propre : c’est ce qui fait voter pour toi.</p>`, [['Rejouer ce mandat', () => { const p = jeu.photos; jeu.s = copie(jeu.debut); jeu.photos = p; rebatir(); }], ['Nouvelle partie', recommencer, 's']], true);
}
function rebatir() { garderForce(jeu); location.reload(); }     // la vallée se redessine depuis la sauvegarde
function garderForce(j) { try { j ? localStorage.setItem(CLE, JSON.stringify(j)) : localStorage.removeItem(CLE); if (j) sessionStorage.setItem('hs-reprendre', 1); } catch { /* rien */ } enJeu = false; }
function recommencer() { garderForce(null); location.reload(); }

function avancer(dt) {
  let t = dt * vite; while (t > 0) { const p = Math.min(.2, t); t -= p; const l = M.pas(s, p); if (l.length) suivreEvenements(l); if (s.fini) break; } relire();
  if (s.evt) UI.chrono(Math.max(0, s.evt.t / 40)); else if (!$('#evenement').hidden) UI.evenement(null);
  if (!monde) s.stats.dechets = 5;
  const b = BUTS[jeu.but]; if (b && b.p(s) >= 1) { const g = Math.max(b.g, 0); M.gagner(s, g); jeu.but++; sons.projet(); UI.dire(`${b.t} : réussi. Prime de ${eur(g)}.`, 'bien', 3600); $('#but').classList.remove('fait'); void $('#but').offsetWidth; $('#but').classList.add('fait'); }
  if ((tVu -= dt) < 0) { tVu = .5; for (const L of [ACHATS, PROJETS, REGLES]) for (const x of L) if (!s.vus[x.id] && (!x.si || x.si(s))) { s.vus[x.id] = 1; if (x.si) UI.nouveau(L === ACHATS ? x.lieu : L === PROJETS ? 'projets' : 'regles'); } if (monde) monde.synchroniser(s.n, true); if (monde && s.saison === 1 && s.tSaison > 20 && s.tSaison < 24 && jeu.photoAn !== s.an) photo(); }
  if ((tGarde -= dt) < 0) { tGarde = 8; garder(); }
}
const etat = f => ({ saison: s.saison, f: f ?? s.tSaison / DUREE_SAISON, P: LIEUX.map(l => s.P[l] / 100), V: s.V, H: s.H, maire, suivi: marcheur, neige: R.neige, gris: s.evt?.id === 'orage' ? 1 : 0, voitures: (s.regles.centre ? .55 : 1) * (s.projets.train ? .5 : 1) * (s.projets.navette ? .8 : 1), sansMoteur: s.regles.rames });
function photo() {   // toujours le même point de vue, chaque été
  jeu.photoAn = s.an; const C = monde.C, g = { ...C }, d = { ...monde.decal }, m = marcheur; Object.assign(C, { x: 190, z: 95, d: 370, a: .62, p: .42, X: 190, Z: 95, D: 370, A: .62, P: .42, y: 18 }); monde.decal.x = monde.decal.y = 0; marcheur = false; monde.image(0, { ...etat(.35), net: 1 });
  const s0 = monde.r.domElement, c = document.createElement('canvas'), k = Math.min(s0.width / 16, s0.height / 9); c.width = 800; c.height = 450; c.getContext('2d').drawImage(s0, (s0.width - k * 16) / 2, (s0.height - k * 9) / 2, k * 16, k * 9, 0, 0, 800, 450); const u = c.toDataURL('image/jpeg', .72); jeu.photos[jeu.photos.length ? 1 : 0] = u; Object.assign(C, g); Object.assign(monde.decal, d); marcheur = m;
}

// ---------- la boucle
let tAvant = 0, lents = [], arret = false, tTitre = 0;
function image(t) {
  const dt = Math.min(.1, tAvant ? (t - tAvant) / 1000 : .016), brut = tAvant ? t - tAvant : 16; tAvant = t;
  if (enJeu && !gele()) avancer(dt); if (!s) return;
  if (monde) {
    if (enJeu) { if (!gele()) deplacer(dt); } else if (!calme) { tTitre += dt; monde.C.A = 1.02 + Math.sin(tTitre * .05) * .1; }
    if (maire.salut > 0) maire.salut = Math.max(0, maire.salut - dt * .85); monde.decal.x += (dx - monde.decal.x) * Math.min(1, dt * 5); monde.decal.y += (dy - monde.decal.y) * Math.min(1, dt * 5);
    monde.image(gele() && enJeu ? dt * .15 : dt, enJeu ? etat() : { ...etat(.2), saison: s.saison }); if (enJeu) repererTout(gele() ? 0 : dt);
    if (!essai) { lents.push(brut); if (lents.length >= 50) { lents.sort((a, b) => a - b); const m = lents[25]; lents = []; if (m > 24 && dpr > .7) { dpr = Math.max(.7, dpr - .15); taille(); } else if (m > 28) monde.eco(1); else if (m < 12 && dpr < dprMax() && !tactile) { dpr = Math.min(dprMax(), dpr + .1); taille(); } } }
  }
  if (enJeu) { UI.image(t); ambiance({ haut: monde ? Math.min(1, monde.C.d / 700) : .5, hiver: s.saison === 3, foule: Math.min(1, s.V / 1500), pol: Math.min(1, R.pollution / 70), nuit: Math.abs(s.tSaison / DUREE_SAISON - .8) < .08 }); }
}
const tour = t => { if (arret) return; image(t); requestAnimationFrame(tour); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { arret = true; garder(); couper(true); } else if (arret) { arret = false; tAvant = 0; couper(muet); if (!essai) requestAnimationFrame(tour); } });
addEventListener('pagehide', garder); addEventListener('resize', () => { UI.caler(); taille(); });

// ---------- menus
function bascule() { pause = !pause; $('#bPause').innerHTML = pause ? ICO.jouer : ICO.pause; $('#bPause').ariaLabel = pause ? 'Reprendre' : 'Pause'; if (pause) UI.dire('La vallée est en pause.', '', 2500); }
const AIDE = { monde: 'Visiteurs présents. La barre montre les lits remplis. Plus de monde rapporte plus, et pollue plus.', pollution: 'Village, montagne, lac. Au-delà de 30, les visiteurs viennent moins. À 100, le lieu ferme. La nature guérit lentement.', humeur: 'Habitants à l’année. Ils travaillent pour l’accueil et votent tous les six ans : il te faut la moitié des voix.' };
function menu() {
  UI.fenetre(`<h2>${esc(jeu.village)}</h2><p>Pour gagner, il faut trois choses en même temps : une fortune, un vrai village, et une vallée propre une année entière (les trois lieux sous 30, habitants contents).</p>${UI.bilan(s)}<p>Trop de monde&nbsp;? Monte les prix, vote des règles, fixe un quota, achète de quoi nettoyer.${tactile ? ' Un doigt pour glisser, deux pour tourner et zoomer.' : ' Espace pour accueillir, clic droit pour tourner, molette pour zoomer, P pour la pause.'}</p>`,
    [['Reprendre', null], ['Sources et crédits', credits, 's'], ['Nouvelle partie', () => UI.fenetre('<h2>Tout effacer ?</h2><p>Le village actuel sera perdu.</p>', [['Garder mon village', null], ['Effacer et recommencer', recommencer, 's']]), 's']]);
}
const esc = t => t.replace(/[<>&"]/g, c => `&#${c.charCodeAt(0)};`), L = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
function credits() { UI.fenetre(`<h2>Sources</h2><p>Les chiffres montrés pendant la partie viennent de ${L('https://www.mountain-riders.org/app/uploads/2022/12/A5_Eco-Guide_2022_HR_compressed-1.pdf', 'l’Éco-guide 2022 de Mountain Riders')} et de ${L('https://greenly.earth/blog/secteurs/bilan-carbone-station-de-ski', 'Greenly')}. L’économie du jeu, elle, est inventée.</p><p>Relief réel du Haldensee, dans le Tyrol : AWS Terrain Tiles, © offene Daten Österreichs. Le village est imaginaire.</p><p>Matières et modèles d’arbres : Poly Haven, CC0. Personnages : Microsoft Rocketbox, licence MIT. Three.js, licence MIT. Lettres : Sofia Sans, licence OFL.</p><p>Un jeu d’Obtura Studio.</p>`, [['Revenir au jeu', null]]); }
$('#bAccueil').addEventListener('click', e => clicAccueil(e.detail ? e : null)); $('#bMarche').onclick = () => marcher(!marcheur); $('#bPause').onclick = bascule; $('#bMenu').onclick = menu;
$('#bPause').innerHTML = ICO.pause; $('#bSon').innerHTML = ICO.son; $('#bMenu').innerHTML = ICO.menu;
$('#bVite').onclick = () => { vite = vite % 3 + 1; $('#bVite').textContent = '×' + vite; }; $('#bSon').onclick = () => { muet = !muet; couper(muet); $('#bSon').innerHTML = muet ? ICO.muet : ICO.son; try { localStorage.setItem('hs-muet', muet ? 1 : ''); } catch { /* rien */ } };
document.querySelectorAll('.j').forEach(b => b.onclick = () => UI.dire(AIDE[b.dataset.aide], '', 8000)); $('#butVoir').onclick = () => { const b = BUTS[jeu.but]; if (!b?.o) return; UI.ouvrir(b.o); if (monde && VUES[b.o] && !marcheur) monde.viser(...VUES[b.o]); requestAnimationFrame(() => $(`#liste [data-id=${b.c}]`)?.scrollIntoView({ block: 'center', behavior: calme ? 'auto' : 'smooth' })); };
try { muet = !!localStorage.getItem('hs-muet'); } catch { /* rien */ } if (muet) { couper(true); $('#bSon').innerHTML = ICO.muet; }

// ---------- départ
const puissant = () => { try { const g = document.createElement('canvas').getContext('webgl2'), n = g.getParameter(g.RENDERER) + (g.getExtension('WEBGL_debug_renderer_info') ? g.getParameter(37446) : ''); g.getExtension('WEBGL_lose_context')?.loseContext(); return /NVIDIA|GeForce|Radeon (RX|Pro)|Apple M\d/i.test(n); } catch { return false; } };
const sauve = lire(); let choisi = sauve;
s = (sauve || partie('elle', '')).s; s.vus ||= {}; relire();
if (sauve) { const b = $('#bReprendre'); b.hidden = false; b.textContent = `Reprendre ${sauve.village}`; $('#depart').classList.add('reprise'); }
const form = $('#depart'); form.addEventListener('change', () => { maire.sexe = form.sexe.value; monde?.maire(form.sexe.value); });
function commencer(j, neuf) {
  jeu = j; s = j.s; s.vus ||= {}; relire(); gagneSaison = s.gagne; maire.sexe = j.sexe; monde?.maire(j.sexe); $('#portrait').src = `a/portrait-${j.sexe}.webp`; enJeu = true; document.body.classList.remove('titre'); document.activeElement?.blur(); reveiller(); UI.ouvrir('village'); if (UI.mobile()) UI.plier(true); cadrer(); tVu = 0;
  if (monde) { monde.synchroniser(s.n, false); monde.viser(...VUES.village); } if (s.evt) UI.evenement(EVENEMENTS.find(e => e.id === s.evt.id));
  if (neuf) { UI.dire(`Bienvenue à la mairie de ${j.village}. Un lac, une montagne, et presque personne.`, '', 8000); garder(); }
  else { const t = Math.min(3600, (Date.now() - j.quand) / 1000); if (t > 120) { const x = R.recette * t * .3; M.gagner(s, x); UI.fenetre(`<h2>Te revoilà.</h2><p>Pendant ton absence, l’adjoint a gardé la mairie ouverte.</p><div class="gros">+${eur(x)}</div>`, [['Au travail', null]]); } }
}
form.addEventListener('submit', e => { e.preventDefault(); const f = () => { if (sauve && monde && Object.values(sauve.s.n).some(Boolean)) { const j = partie(form.sexe.value, form.village.value.trim() || 'Combe-Neuve'); garderForce(j); location.reload(); return; } commencer(partie(form.sexe.value, form.village.value.trim() || 'Combe-Neuve'), true); }; if (sauve) UI.fenetre(`<h2>Repartir de zéro ?</h2><p>${esc(sauve.village)} sera effacé.</p>`, [['Garder', null], ['Nouveau village', f, 's']]); else f(); });
$('#bReprendre').onclick = () => commencer(sauve);
(async () => {
  const pct = v => { $('#charge i').style.transform = `scaleX(${v})`; }; let reprendre; try { reprendre = sessionStorage.getItem('hs-reprendre'); sessionStorage.removeItem('hs-reprendre'); } catch { /* rien */ }
  try {
    if (Q.has('sans3d')) throw 0; const q = Q.has('q') ? +Q.get('q') : tactile || innerWidth < 800 ? 0 : puissant() ? 2 : 1;
    const m = await creerMonde($('#vue'), q, pct, sauve?.sexe || 'elle'); if (sauve) maire.sexe = sauve.sexe; m.synchroniser(s.n, false); monde = m; Object.assign(m.C, { x: -20, z: 60, d: 330, a: 1.02, p: .17, X: -20, Z: 60, D: 330, A: 1.02, P: .17 }); m.dimension(innerWidth, innerHeight, Math.min(dpr, dprMax())); cadrer(); m.decal.x = dx; await m.compiler?.();
  } catch (e) { if (e) console.warn('Vallée en image fixe :', e); document.body.classList.add('plat'); }
  pct(1); $('#bJouer').disabled = false; document.body.classList.add('pret');
  if (essai) window.hs = { get s() { return s; }, get monde() { return monde; }, get jeu() { return jeu; }, image, maire, UI, VUES, avancer, marcher, photo, suivre: suivreEvenements }; else requestAnimationFrame(tour);
  if (reprendre && sauve) commencer(sauve, !sauve.s.temps);
})();
