import { Moteur } from './moteur.js?v=1';
import { Ecran } from './ecran.js?v=1';

const $ = s => document.querySelector(s), corps = document.body, racine = document.documentElement;
const mix = (a, b, t) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x)*t) : a + (b - a)*t;
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = t => { t = borne(t); return t*t*(3 - 2*t); };
const lin = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16)/255, 2.2));
const fr = x => x.toFixed(2).replace('.', ',');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COULEURS = [
  { id: 'capucine', nom: 'Capucine', b: '#ff4f14', f: '#b9c7ea', j: '#ffffff' },
  { id: 'cobalt', nom: 'Cobalt', b: '#1f3ddb', f: '#f2b9b2', j: '#ffffff', sombre: 1 },
  { id: 'citron', nom: 'Citron', b: '#ffd21f', f: '#a3c9b6', j: '#ffffff' },
  { id: 'craie', nom: 'Craie', b: '#f4f2ec', f: '#e0693a', j: '#e0693a' },
];
const CONTENANCE = .6, PRIX = 69;
const SEMAINE = [1.75, 2.1, 1.4, 2.25, 1.6, 2.4, 1.9], JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

// ---------- une journée, acte par acte ----------
// h : heure ; bu : litres ; cam : cadrage ordinateur, puis ce qui change en portrait
const ACTES = [
  { id: 'matin', h: 7, bu: 0, ecl: 0, cam: { cadre: 3.6, az: 0, el: 21, vise: [0, 1.05, .35], dx: .40, dy: -.07, y: -16, voile: 0 }, p: { cadre: 5.4, dx: .16, dy: .26 } },
  { id: 'bouchon', h: 9, bu: .24, ecl: 0, cam: { cadre: 1.5, az: 4, el: 36, vise: [0, 2.03, 0], dx: .42, dy: 0, y: -9, voile: 0 }, p: { cadre: 2.3, dx: 0, dy: .34, voile: 1 } },
  { id: 'boire', h: 12.5, bu: .36, ecl: 0, cam: { cadre: 3.9, az: -6, el: 24, vise: [0, 1.05, .2], dx: .38, dy: 0, y: -24, voile: 0 }, p: { cadre: 5.6, dx: 0, dy: .28 } },
  { id: 'dedans', h: 15, bu: .95, ecl: 1, cam: { cadre: 2.7, az: 0, el: 15, vise: [0, 2.28, 0], dx: .22, dy: 0, y: -28, voile: 0 }, p: { cadre: 3.9, dx: -.28, dy: .24, voile: 1 } },
  { id: 'objectif', h: 17.5, bu: 1.15, ecl: 0, mode: 'but', cam: { cadre: 1.75, az: -8, el: 30, vise: [0, 1.95, 0], dx: -.42, dy: 0, y: 11, voile: 0 }, p: { cadre: 2.6, dx: 0, dy: .36, voile: 1 } },
  { id: 'semaine', h: 22, bu: 1.9, ecl: 0, mode: 'semaine', cam: { cadre: 2.95, az: 5, el: 25, vise: [0, 1.32, .2], dx: .42, dy: 0, y: -10, voile: 0 }, p: { cadre: 4.7, dx: 0, dy: .25 } },
  { id: 'commander', h: 31, bu: 0, ecl: 0, mode: 'nom', cam: { cadre: 3.6, az: 0, el: 20, vise: [0, 1.1, .3], dx: -.40, dy: -.06, y: 16, voile: 0 }, p: { cadre: 6.6, dx: 0, dy: .37 } },
];
// le soleil tourne derrière la gourde : son ombre balaie la table
const CIEL = [
  [7, { az: -150, el: 25, sol: [1.05, .92, .80], ciel: [.27, .29, .34], fen: 1, nuit: 0 }],
  [9, { az: -146, el: 36, sol: [1.05, .97, .88], ciel: [.27, .29, .33], fen: 1, nuit: 0 }],
  [12.5, { az: -163, el: 56, sol: [1.08, 1.03, .97], ciel: [.27, .29, .32], fen: 1, nuit: 0 }],
  [15, { az: -190, el: 46, sol: [1.08, 1.0, .90], ciel: [.27, .28, .32], fen: 1, nuit: 0 }],
  [17.5, { az: -218, el: 24, sol: [1.16, .82, .52], ciel: [.24, .24, .33], fen: .9, nuit: 0 }],
  [19.5, { az: -224, el: 20, sol: [.62, .34, .30], ciel: [.13, .13, .24], fen: .55, nuit: .5 }],
  [22, { az: -205, el: 40, sol: [.075, .095, .17], ciel: [.022, .028, .062], fen: .22, nuit: 1 }],
  [28, { az: -170, el: 24, sol: [.30, .26, .34], ciel: [.10, .12, .20], fen: .4, nuit: .5 }],
  [31, { az: -150, el: 25, sol: [1.05, .92, .80], ciel: [.27, .29, .34], fen: 1, nuit: 0 }],
];
function ciel(h) {
  let i = 0; while (i < CIEL.length - 2 && h > CIEL[i + 1][0]) i++;
  const [a, A] = CIEL[i], [b, B] = CIEL[i + 1], t = borne((h - a)/(b - a)), r = {};
  for (const k in A) r[k] = mix(A[k], B[k], t);
  const az = r.az*Math.PI/180, el = r.el*Math.PI/180;
  r.soleil = [Math.sin(az)*Math.cos(el), Math.sin(el), Math.cos(az)*Math.cos(el)];
  return r;
}

// ---------- état ----------
const S = { teinte: COULEURS[0], but: 2, jour: 6, prenom: '', bois: false, extra: 0, gorgee: 0 };
const V = { bu: 0, h: 7, ecl: 0, cam: null, fond: lin(COULEURS[0].f), bouchon: lin(COULEURS[0].b), joint: lin(COULEURS[0].j), pen: 0, vx: 0, vz: 0, px: 0, pz: 0, tourne: 0, onde: 0, yaw: 0, souris: 0 };
let actes = [], portrait = false, acte = 0;

function mesurer() {
  portrait = innerWidth <= 800 || innerWidth < innerHeight;
  actes = ACTES.map(a => { const e = document.getElementById(a.id), y = e.offsetTop; return { ...a, e, t: e.querySelector('.texte'), haut: y, centre: y + (e.offsetHeight - innerHeight)/2, cam: portrait ? { ...a.cam, ...a.p } : a.cam }; });
  actes[0].centre = 0;
  if (portrait && innerHeight/innerWidth < 1.95 && innerWidth < 600) for (const [i, k, dy] of [[0, 1.3, .37], [2, 1.2, .37], [6, 1.38, .49]]) { actes[i].cam.cadre *= k; actes[i].cam.dy = dy; }
}
// où en est-on ? palier au milieu de chaque acte, passage entre deux
function lire() {
  const y = scrollY; let i = 0;
  while (i < actes.length - 2 && y > actes[i + 1].centre) i++;
  const a = actes[i], b = actes[i + 1], k = borne((y - a.centre)/(b.centre - a.centre));
  const t = doux((k - .20)/.60);
  acte = t > .5 ? i + 1 : i;
  const cam = {}; for (const c in a.cam) cam[c] = mix(a.cam[c], b.cam[c], t);
  const der = b.id === 'commander';
  return { cam, h: mix(a.h, b.h, doux((k - .1)/.8)), ecl: mix(a.ecl, b.ecl, t), bu: der ? (t > .55 ? 0 : a.bu + S.extra) : mix(a.bu, b.bu, t) + S.extra };
}

// ---------- scène ----------
const ecran = new Ecran();
let M = null;
function pose(dt, instant) {
  const c = lire(), k = instant || calme ? 1 : 1 - Math.exp(-dt*5.5), lent = instant ? 1 : 1 - Math.exp(-dt*3.2);
  V.cam ??= c.cam;
  for (const x in c.cam) V.cam[x] = mix(V.cam[x], c.cam[x], k);
  V.h = mix(V.h, c.h, k); V.ecl = mix(V.ecl, c.ecl, k); if (V.ecl < .002) V.ecl = 0;
  const col = lin(S.teinte.f), bo = lin(S.teinte.b), jo = lin(S.teinte.j);
  V.fond = mix(V.fond, col, lent); V.bouchon = mix(V.bouchon, bo, lent); V.joint = mix(V.joint, jo, lent);

  // boire
  const peut = S.bois && ACTES[acte].id === 'boire';
  const av = V.pen; V.pen = mix(V.pen, peut ? 1 : 0, instant ? 1 : 1 - Math.exp(-dt*(peut ? 3.4 : 2.8))); if (V.pen < 1e-4) V.pen = 0;
  if (peut && V.pen > .72) { const q = .075*dt; S.extra += q; S.gorgee += q; }
  const avBu = V.bu; V.bu = Math.abs(c.bu - V.bu) < 5e-4 || peut ? c.bu : mix(V.bu, c.bu, instant ? 1 : 1 - Math.exp(-dt*4));
  const flux = Math.abs(V.bu - avBu);
  V.onde = Math.max(V.onde*Math.exp(-dt*1.6), Math.min(1, flux/Math.max(dt, .001)*4)); if (V.onde < .02) V.onde = 0;
  if (V.onde || V.ecl > .3) V.tourne = (V.tourne + dt*(V.ecl > .3 ? 1.6*V.ecl : 0) + V.onde*dt*4) % 6.2831853;
  if (calme) V.tourne = 0;
  let reste = 1 - ((V.bu + 1e-6)/CONTENANCE % 1); if (V.bu < .003) reste = 1;
  // le niveau suit en douceur : on voit la gourde se remplir
  V.niv = V.niv === undefined || instant ? reste : reste > V.niv + .02 ? Math.min(reste, V.niv + dt*1.1) : reste;

  // pencher : le bec descend à mesure que l'eau baisse
  V.yaw = mix(V.yaw, V.souris*7, k); if (Math.abs(V.yaw - V.souris*7) < .01) V.yaw = V.souris*7;
  const p = V.pen, ang = -(64 + 34*(1 - V.niv))*Math.PI/180*doux(p), y = (V.cam.y + V.yaw - 34*doux(p))*Math.PI/180;
  const C = Math.cos(ang), Z = Math.sin(ang), cy = Math.cos(y), sy = Math.sin(y);
  const R = [C*cy, Z*cy, -sy, -Z, C, 0, C*sy, Z*sy, cy];
  const ce = [0, 1.1 + .42*doux(p), 0], T = [ce[0] - R[3]*1.1, ce[1] - R[4]*1.1, ce[2] - R[5]*1.1];
  // l'eau est un pendule amorti
  if (!calme && !instant) {
    const fx = (V.pen - av)/Math.max(dt, .004)*1.5, fz = V.secousse || 0; V.secousse = 0;
    for (let i = 0; i < 4; i++) { const d = dt/4; V.vx += (-90*V.px - 2.6*V.vx + fx*6)*d; V.vz += (-90*V.pz - 2.6*V.vz + fz)*d; V.px += V.vx*d; V.pz += V.vz*d; }
    V.px = borne(V.px, -.3, .3); V.pz = borne(V.pz, -.2, .2);
    if (Math.abs(V.px) + Math.abs(V.pz) + (Math.abs(V.vx) + Math.abs(V.vz))*.1 < .0012) V.px = V.pz = V.vx = V.vz = 0;
  }
  const ci = ciel(V.h), mode = ACTES[acte].mode || 'jour', nom = mode === 'nom' && S.prenom.trim();
  ecran.dessiner({ mode: mode === 'nom' ? (nom ? 'nom' : 'jour') : mode, nom, litres: V.bu, but: S.but, jours: SEMAINE, jour: S.jour, onde: calme ? 0 : V.onde });
  return { R, T, soleil: ci.soleil, vague: [V.px, 1, V.pz], plein: V.niv, eclate: V.ecl, tourne: V.tourne, penche: p, fond: V.fond, bouchon: V.bouchon, joint: V.joint,
    sol: ci.sol, ciel: ci.ciel, fen: ci.fen, nuit: ci.nuit, lueur: 1, ecranE: 1.25 + ci.nuit*.6, expo: 1, cam: { champ: 20, ...V.cam } };
}

const pieces = [...document.querySelectorAll('#pieces li')], ulP = $('#pieces');
const hex = c => { const m = Math.max(...c); c = c.map(x => Math.pow(borne(m > .76 ? x*(1 - .0576/(m + .24 - .76))/m : x), 1/2.2)*255 | 0); return '#' + c.map(x => x.toString(16).padStart(2, '0')).join(''); };
let page = '';
function habiller(e) {
  corps.classList.toggle('nuit', e.nuit > .5);
  const h = V.h % 24, m = Math.floor((h % 1)*60/5)*5;
  const th = Math.floor(h) + ' h ' + String(m).padStart(2, '0'), tl = fr(V.bu) + ' L';
  if ($('#h').textContent !== th) $('#h').textContent = th;
  if ($('#l').textContent !== tl) $('#l').textContent = tl;
  const c = hex(e.fond.map((f, i) => Math.max(0, f*(e.sol[i] + e.ciel[i]) - .04)).map(x => x + .0)); if (c !== page) { page = c; racine.style.setProperty('--page', c); $('meta[name=theme-color]').content = c; }
  // les textes s'effacent aux bords de leur acte
  const y = scrollY;
  for (const a of actes) {
    const d = (y - a.centre)/innerHeight, lim = a.id === 'matin' ? .25 : .34;
    const o = a.id === 'commander' && d > 0 ? 1 : 1 - doux((Math.abs(d) - lim)/.22);
    const s = o.toFixed(3); if (a.o !== s) { a.o = s; a.t.style.setProperty('--vu', s); a.t.style.visibility = o < .01 ? 'hidden' : ''; }
  }
  racine.style.setProperty('--voile', V.cam.voile.toFixed(3));
  const v = M ? doux((V.ecl - .55)/.4) : 0;
  ulP.style.opacity = v; ulP.style.visibility = v > .01 ? 'visible' : 'hidden';
  if (v > .01) {
    const x = V.ecl, pts = [[0, 2.16 + .62*x + .42*x*.814, .42*x*.581], [0, 1.95 + .62*x, 0], [0, 1.98 + .10*x, 0], [0, 1.82, 0]];
    const larg = [.24, .34, .24, .34];
    const l = M.canvas.clientHeight/V.cam.cadre;
    pts.forEach((q, i) => { const s = M.projeter(q, e); pieces[i].style.transform = `translate(${Math.round(s[0] + larg[i]*l + 14)}px,${Math.round(s[1] - 14 + (i === 3 && !portrait && innerWidth <= 1240 ? 26 : 0))}px)`; });
  }
  racine.classList.toggle('cache', $('.fin').getBoundingClientRect().top < innerHeight - 60);
}

let avant = 0, boucle = 0, dessine = false;
function image(t) {
  boucle = requestAnimationFrame(image);
  const ms = t - avant; avant = t; const dt = Math.min(ms/1000, .05);
  if ($('.fin').getBoundingClientRect().top < 0) return;
  const e = pose(dt); habillerSi(e);
  if (M?.p) { const d = M.dessiner(e); if (d && dessine && M.n < 3 && ms < 400) M.mesurer(ms); dessine = d; }
}
function habillerSi(e) { if (M?.p && !M.vue) M.dessiner(e); habiller(e); }

// ---------- commandes ----------
const bT = $('#tenir'), mes = $('#mesure');
function boire(on) {
  if (on === S.bois) return; S.bois = on;
  if (on) { S.gorgee = 0; bT.textContent = 'Relâchez pour reposer'; mes.textContent = ''; }
  else { bT.textContent = 'Maintenir pour boire'; if (S.gorgee > .001) mes.textContent = `${Math.round(S.gorgee*1000)} ml de plus. Le bouchon l’a noté.`; }
}
bT.addEventListener('pointerdown', e => { if (e.button) return; try { bT.setPointerCapture(e.pointerId); } catch {} boire(true); });
for (const x of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) bT.addEventListener(x, () => boire(false));
bT.addEventListener('contextmenu', e => e.preventDefault());
bT.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); boire(true); } });
bT.addEventListener('keyup', () => boire(false));

$('#but').addEventListener('input', e => { S.but = +e.target.value; $('#vbut').textContent = fr(S.but) + ' L'; });
JOURS.forEach((n, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = n[0]; b.setAttribute('aria-label', `${n}, ${fr(SEMAINE[i])} litres`); b.setAttribute('aria-pressed', i === S.jour);
  b.onclick = () => { S.jour = i; [...$('#jours').children].forEach((x, j) => x.setAttribute('aria-pressed', i === j)); };
  $('#jours').append(b);
});
function teindre(c) {
  S.teinte = c; $('#nomc').textContent = c.nom; racine.style.setProperty('--bouchon', c.b); $('.fin').classList.toggle('sombre', !!c.sombre);
}
COULEURS.forEach((c, i) => {
  const l = document.createElement('label'); l.style.setProperty('--c', c.b); l.title = c.nom;
  l.innerHTML = `<input type="radio" name="couleur" value="${c.id}" aria-label="${c.nom}" ${i ? '' : 'checked'}><i></i>`;
  l.firstChild.onchange = () => teindre(c); $('#couleurs').append(l);
});
$('#prenom').addEventListener('input', e => { S.prenom = e.target.value; });

// ---------- panier ----------
let panier = []; try { panier = JSON.parse(localStorage.getItem('lampee')) || []; } catch {}
const dlg = $('#panier');
function afficher() {
  try { localStorage.setItem('lampee', JSON.stringify(panier)); } catch {}
  const n = panier.reduce((s, x) => s + x.n, 0);
  $('#nb').textContent = n; $('#ouvre-panier').setAttribute('aria-label', `Panier, ${n} article${n > 1 ? 's' : ''}`);
  $('#vide').hidden = n > 0; $('#bas').hidden = !n; $('#total').textContent = n*PRIX + ' €'; $('#note').textContent = '';
  $('#lignes').replaceChildren(...panier.map(x => {
    const c = COULEURS.find(c => c.id === x.c) || COULEURS[0], li = document.createElement('li');
    li.innerHTML = `<i></i><div>Lampée ${c.nom}<small></small></div><div class="qte"><button type="button" aria-label="Retirer une gourde">−</button><span>${x.n}</span><button type="button" aria-label="Ajouter une gourde">+</button></div>`;
    li.style.setProperty('--c', c.id === 'craie' ? '#dcd8cc' : c.b); li.querySelector('small').textContent = x.p ? `Écran au nom de ${x.p}` : PRIX + ' €';
    const [a, b] = li.querySelectorAll('button');
    a.onclick = () => { if (!--x.n) panier = panier.filter(y => y !== x); afficher(); }; b.onclick = () => { x.n++; afficher(); };
    return li;
  }));
}
$('#forme').addEventListener('submit', e => {
  e.preventDefault(); const p = S.prenom.trim(), x = panier.find(x => x.c === S.teinte.id && x.p === p);
  x ? x.n++ : panier.push({ c: S.teinte.id, p, n: 1 }); afficher(); dlg.showModal();
});
$('#ouvre-panier').onclick = () => dlg.showModal();
$('#ferme').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$('#payer').onclick = () => { $('#note').textContent = 'Site de démonstration : rien n’est facturé, rien n’est envoyé.'; };

// ---------- départ ----------
let yPrec = scrollY;
addEventListener('scroll', () => { const d = scrollY - yPrec; yPrec = scrollY; V.secousse = borne((V.secousse || 0) + d*.12, -22, 22); }, { passive: true });
if (matchMedia('(hover: hover)').matches && !calme) addEventListener('pointermove', e => { V.souris = Math.round((e.clientX/innerWidth*2 - 1)*50)/50; }, { passive: true });
let lpre = innerWidth;
addEventListener('resize', () => { if (innerWidth !== lpre || !matchMedia('(pointer: coarse)').matches) { lpre = innerWidth; mesurer(); } M?.taille(); });
document.addEventListener('visibilitychange', () => { cancelAnimationFrame(boucle); if (!document.hidden) { avant = performance.now(); boucle = requestAnimationFrame(image); } });
document.fonts.ready.then(() => { mesurer(); });
mesurer(); afficher(); pose(0, true);

async function depart() {
  await document.fonts.load('500 40px Livvic').catch(() => {}); ecran.cle = '';
  try {
    const m = new Moteur($('#scene'), ecran); await m.pret; M = m;
    $('#scene').addEventListener('webglcontextlost', e => { e.preventDefault(); M = null; racine.classList.add('sans-gl'); });
  } catch (err) { console.warn('Scène 3D indisponible', err); racine.classList.add('sans-gl'); }
  const e = pose(0, true); if (M) M.dessiner(e); habiller(e); racine.classList.add('pret');
  if (/[?&]fixe/.test(location.search)) { window.lampee = { S, V, M, rendre(n = 8, pen) { mesurer(); if (pen) S.bois = true; let e = pose(0, true); for (let i = 0; i < n; i++) M.dessiner(e); habiller(e); S.bois = false; } }; return; }
  avant = performance.now(); boucle = requestAnimationFrame(image);
}
depart();
