import { creerNuit } from './nuit.js?v=1';
import { SITES, DUREE } from './sites.js?v=1';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, eco = navigator.connection?.saveData;
const film = (id, f, ext) => `films/${id}-${f}.${ext}?v=1`;
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), doux = (a, b, x) => { x = borne((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- Prix ---------- */
const euros = n => n == null ? 'Prix à venir' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
let tarifs = { sites: {}, services: {} };
try { tarifs = await (await fetch('prix.json', { cache: 'no-cache' })).json(); } catch {}
const prixSite = s => euros(tarifs.sites?.[s.id]);
{
  const l = SITES.map(s => tarifs.sites?.[s.id]).filter(n => n != null), min = Math.min(...l), max = Math.max(...l);
  for (const td of $$('[data-prix]')) td.textContent = td.dataset.prix == 'site' ? (l.length ? (min == max ? '' : 'Dès ') + euros(min) : euros(null)) : euros(tarifs.services?.[td.dataset.prix]);
}

/* ---------- Films ---------- */
const creeImage = (s, f) => Object.assign(new Image, { src: film(s.id, f, 'jpg'), alt: '', decoding: 'async' });
function creeFilm(s, f) {
  const v = document.createElement('video');
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: film(s.id, f, 'jpg'), src: film(s.id, f, 'mp4'), disablePictureInPicture: true });
  v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
  return v;
}
// un seul film joue à la fois dans toute la page
let enJeu = null;
const joue = v => { if (calme || eco || document.hidden) return; if (enJeu && enJeu != v) enJeu.pause(); enJeu = v; v?.play().catch(() => {}); };
const pause = v => { v?.pause(); if (enJeu == v) enJeu = null; };

/* ---------- La nuit ---------- */
const nuit = $('.nuit'), scene = $('.scene'), vitrine = $('.facade .vitrine'), porte = $('.facade .porte'), heureDom = $('.heure');
const mots = $$('.mot'), veille = SITES.filter(s => s.heure);
const tel = matchMedia('(orientation: portrait), (max-width: 760px)');
for (const m of mots) {
  const s = SITES.find(s => s.id == m.dataset.site); if (!s) continue;
  m.insertAdjacentHTML('beforeend', `<p><a href="#site-${s.id}">Voir ce site</a><br>${prixSite(s)}</p>${s == veille[0] ? '<p class="petit">Commerces et scènes imaginés, sites réels.</p>' : ''}`);
}
const attente = $$('.facade img');
const loges = veille.map(s => {
  const l = { s, vi: creeImage(s, 'ordi'), pi: creeImage(s, 'tel'), vf: creeFilm(s, 'ordi'), pf: creeFilm(s, 'tel') };
  vitrine.append(l.vi, l.vf); porte.append(l.pi, l.pf); return l;
});

// Défilement → minutes. L'aiguille avance toujours, mais ralentit autour des heures racontées.
const P = [[0, 0, 260], [.15, 100, 330], [.31, 195, 330], [.47, 290, 330], [.63, 430, 330], [.79, 630, 420], [.96, 780, 300], [1, 780, 0]];
const minutes = p => {
  let i = 1; while (i < P.length - 1 && p > P[i][0]) i++;
  const [a, x, m] = P[i - 1], [b, y, n] = P[i], d = b - a, t = borne((p - a) / d), t2 = t * t, t3 = t2 * t;
  return borne((2 * t3 - 3 * t2 + 1) * x + (t3 - 2 * t2 + t) * d * m + (3 * t2 - 2 * t3) * y + (t3 - t2) * d * n, 0, DUREE);
};
// Le ciel : couleur du mur et du sol selon la nuit (0 = plein jour, 1 = nuit)
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const MUR = [[0, '#ffffff'], [.22, '#e3e9f0'], [.45, '#9fafc2'], [.62, '#5a6c84'], [.8, '#28364a'], [1, '#12181f']].map(([k, c]) => [k, hex(c)]);
const DALLE = [[0, '#ffffff'], [.22, '#d9e0e8'], [.45, '#8b9aac'], [.62, '#475668'], [.8, '#1c2734'], [1, '#0b0f14']].map(([k, c]) => [k, hex(c)]);
const teinte = (T, n) => { let i = 1; while (i < T.length - 1 && n > T[i][0]) i++; const [a, x] = T[i - 1], [b, y] = T[i], t = borne((n - a) / (b - a)); return x.map((v, j) => v + (y[j] - v) * t); };
const clarte = c => { const [r, g, b] = c.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const css = c => `rgb(${c.map(v => Math.round(v * 255))})`;

let gl = null, H = 0, W = 0, haut = 0, actuel = -1, motLa = $('.mot.la'), lampe = 1, bascule = null, vu = true, sale = true, texte = '', derniere = '';
const progres = () => { const p = borne((scrollY - nuit.offsetTop) / (nuit.offsetHeight - H)); if (!calme) return p; const pas = [0, .15, .31, .47, .63, .79, 1]; return pas.reduce((a, b) => Math.abs(b - p) < Math.abs(a - p) ? b : a); };

function mesure() {
  W = scene.clientWidth; H = scene.clientHeight;
  const st = getComputedStyle(document.documentElement), sol = Math.round(H * +st.getPropertyValue('--sol') / 100), hor = H * +st.getPropertyValue('--horizon') / 100;
  const r = e => { const b = e.getBoundingClientRect(), o = scene.getBoundingClientRect(); return [b.left - o.left, b.top - o.top, b.width, b.height]; };
  // largeur de l'heure au ras de l'écran, puis ramenée à l'échelle du mur
  const s = (sol - hor) / (H - hor), foc = H * (tel.matches ? .34 : .46) / (1 - s), large = tel.matches ? 1.02 : .93, chasse = W * large * s / 4.46;
  const fond = foc * (1 - s);
  scene.style.setProperty('--f', foc + 'px');
  gl?.taille({ W, H, sol, hor, foc, tel: tel.matches, v1: r(vitrine), v2: r(porte), bord: tel.matches ? 7 : 10, chasse, pose: fond * .17, long: fond * (tel.matches ? .9 : .93) });
  sale = true; copie();
}
const pret = v => v.readyState >= 2 && v.currentTime > 0;
const montre = l => [pret(l.vf) ? l.vf : l.vi, pret(l.pf) ? l.pf : l.pi];
const copie = () => { const l = loges[Math.max(0, actuel)]; if (l && gl) gl.copie(montre(l).map(e => e.tagName == 'IMG' && !e.naturalWidth ? null : e)); };

function installe(i) {
  if (actuel >= 0) { const o = loges[actuel]; pause(o.vf); pause(o.pf); for (const e of [o.vi, o.vf, o.pi, o.pf]) e.classList.remove('la'); }
  actuel = i; const l = loges[i];
  l.vi.classList.add('la'); l.pi.classList.add('la');
  const v = tel.matches ? l.pf : l.vf, cote = v;
  if (vu) joue(v);
  const sur = () => { if (actuel == i) cote.classList.add('la'); };
  pret(v) ? sur() : v.addEventListener('timeupdate', sur, { once: true });
  loges[i + 1] && (tel.matches ? loges[i + 1].pf : loges[i + 1].vf).setAttribute('preload', 'auto');
  copie(); sale = true;
}
// Comme un interrupteur : 120 ms pour s'éteindre, 250 ms pour s'allumer.
function change(i, m) {
  if (actuel < 0 || calme) { installe(i); mot(m); return; }
  if (bascule?.vers == i) { bascule.m = m; return; }
  bascule = { vers: i, m, t: performance.now(), fait: false };
  scene.classList.add('eteint'); mot(null);
}
const mot = m => { if (motLa == m) return; motLa?.classList.remove('la'); motLa = m; m?.classList.add('la'); };

function avance(t) {
  if (!bascule) return;
  const e = t - bascule.t;
  if (e < 120) lampe = 1 - e / 120;
  else {
    if (!bascule.fait) { bascule.fait = true; installe(bascule.vers); mot(bascule.m); scene.classList.remove('eteint'); }
    lampe = borne((e - 120) / 250); lampe = 1 - (1 - lampe) ** 2;
    if (e >= 370) { lampe = 1; bascule = null; }
  }
  sale = true;
}

const FIN = [50, 147, 242, 360, 530, 722]; // minutes où l'on change de phrase
function peins() {
  const p = progres(), min = minutes(p), h = Math.floor((19 * 60 + min + .4) / 60) % 24, mn = Math.floor(19 * 60 + min + .4) % 60;
  const heure = String(h).padStart(2, '0') + ':' + String(mn).padStart(2, '0');
  // matin et soir ne vont pas au même rythme
  const n = Math.min(doux(4, 92, min), 1 - doux(672, 779, min));
  const mur = teinte(MUR, n), dalle = teinte(DALLE, n), L = clarte(mur);
  const nuitTexte = L < .179, net = L > .05 && L < .6;
  const T = nuitTexte ? (net ? '#ffffff' : '#e9edf0') : (net ? '#000000' : '#14171a');
  if (T != texte) document.documentElement.style.setProperty('--texte', texte = T);
  const k = FIN.filter(f => min >= f).length, m = mots[k], i = borne(k - 1, 0, loges.length - 1);
  if (!bascule && actuel >= 0 && i == actuel) mot(m);
  else if (i != (bascule ? bascule.vers : actuel)) change(i, m); else if (bascule) bascule.m = m;
  if (gl) {
    const peint = clarte(dalle) < .179 ? hex(net ? '#c9d2da' : '#66717c') : hex('#14171a');
    // la peinture passe du clair franc (crépuscule) au gris de nuit, que la vitrine vient éclairer
    if (clarte(dalle) < .179) { const c = hex('#d5dce3'), g = hex('#5f6a75'), q = doux(.62, 1, n); peint.forEach((_, j) => peint[j] = c[j] + (g[j] - c[j]) * q); }
    gl.dessine({ nuit: doux(.3, 1, n), lampe, mur, dalle, peint, heure });
  } else { scene.style.setProperty('--mur', css(mur)); heureDom.textContent = heure; }
  derniere = heure; $('meta[name=theme-color]').content = css(mur);
}

let dernierFilm = 0;
function boucle(t) {
  requestAnimationFrame(boucle);
  lenis?.raf(t);
  if (document.hidden) return;
  if (scrollY != haut) { haut = scrollY; sale = true; entete(); }
  if (!vu) return;
  avance(t);
  const l = loges[actuel], v = l && (tel.matches ? l.pf : l.vf);
  if (gl && v && !v.paused && t - dernierFilm > 40) { dernierFilm = t; copie(); sale = true; }
  if (sale) { sale = false; peins(); }
}
new IntersectionObserver(([e]) => {
  vu = e.isIntersecting;
  const l = loges[actuel]; if (!l) return; const v = tel.matches ? l.pf : l.vf; vu ? joue(v) : pause(v); sale = true;
}, { rootMargin: '-60px 0px 0px' }).observe(nuit);
// l'en-tête devient plein dès que la scène se met à monter
const entete = () => document.documentElement.classList.toggle('dans-nuit', scrollY <= nuit.offsetTop + nuit.offsetHeight - H + 1);

let lenis = null;
if (!calme && window.Lenis && matchMedia('(hover: hover) and (pointer: fine)').matches) lenis = new Lenis({ lerp: .12, anchors: true, autoRaf: false });

try { gl = await creerNuit($('.rue-nuit')); } catch (e) { console.warn('Sans WebGL :', e.message); }
installe(0); attente.forEach(i => i.remove()); mesure(); entete();
for (const l of loges) for (const i of [l.vi, l.pi]) i.addEventListener('load', () => { if (loges[actuel] == l) { copie(); sale = true; } });
if (gl) { peins(); scene.classList.add('gl'); }
$('.rue-nuit').addEventListener('webglcontextlost', () => { gl = null; scene.classList.remove('gl'); sale = true; });
new ResizeObserver(mesure).observe(scene);
tel.addEventListener('change', () => { const i = actuel; mesure(); installe(i); });
document.addEventListener('visibilitychange', () => { if (document.hidden) enJeu?.pause(); else { const l = loges[actuel]; if (vu && l) joue(tel.matches ? l.pf : l.vf); } });
requestAnimationFrame(boucle);

/* ---------- La rue ---------- */
const rue = $('.rue'), metiers = $('.metiers span');
let ferme = null;
for (const s of SITES) {
  const li = document.createElement('li'); li.className = 'boutique'; li.id = 'rue-' + s.id;
  li.innerHTML = `<button type="button"><span class="devant"><span class="vitrine"><img loading="lazy" alt="" src="${film(s.id, 'ordi', 'jpg')}"></span><span class="porte"><img loading="lazy" alt="" src="${film(s.id, 'tel', 'jpg')}"></span></span><span class="dit"><span><b>${s.nom}</b>, ${s.metier.toLowerCase()}</span><span>${prixSite(s)}</span></span></button>`;
  const b = $('button', li); let f = null;
  const allume = () => { const c = tel.matches ? 'tel' : 'ordi'; f ??= creeFilm(s, c); $(c == 'tel' ? '.porte' : '.vitrine', li).append(f); joue(f); }, eteins = () => { if (f) { pause(f); f.remove(); } };
  if (matchMedia('(hover: hover)').matches && !calme) { b.addEventListener('pointerenter', allume); b.addEventListener('pointerleave', eteins); b.addEventListener('focus', () => b.matches(':focus-visible') && allume()); b.addEventListener('blur', eteins); }
  b.addEventListener('click', () => { eteins(); ouvre(s, li); });
  rue.append(li);
}
SITES.forEach((s, i) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: s.vous }); b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    ferme = ferme == s.id ? null : s.id;
    $$('button', metiers).forEach((x, j) => x.setAttribute('aria-pressed', SITES[j].id == ferme));
    $$('.boutique').forEach((x, j) => x.classList.toggle('ferme', !!ferme && SITES[j].id != ferme));
    if (ferme) { const li = $('#rue-' + s.id); rue.scrollTo({ left: li.offsetLeft - rue.offsetLeft - (rue.clientWidth - li.offsetWidth) / 2, behavior: calme ? 'auto' : 'smooth' }); }
  });
  metiers.append(i ? (i == SITES.length - 1 ? ' ou ' : ', ') : '', b);
});
metiers.append('\u00a0?');

/* ---------- La fiche ---------- */
const fiche = $('.fiche'); let ouvert = null, retour = null;
function remplis(s) {
  $('#f-nom').textContent = s.nom; $('.f-dit').textContent = s.dit;
  $('dl', fiche).innerHTML = [['Pour', s.metier], ['Dans ce site', s.avec], ['Sur téléphone', 'Une version dessinée à part'], ['Délai', 'On vous le donne avant de commencer'], ['Prix', prixSite(s)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('.f-voir').href = s.lien;
  const f = creeFilm(s, 'ordi'); f.setAttribute('aria-hidden', 'true');
  $('.f-vitrine').replaceChildren(f); $('.f-porte').replaceChildren(creeImage(s, 'tel'));
  return f;
}
const passe = f => document.startViewTransition && !calme ? document.startViewTransition(f) : (f(), { finished: Promise.resolve() });
function ouvre(s, li, histoire = true) {
  if (ouvert == s) return;
  const de = li && $(getComputedStyle($('.vitrine', li)).display == 'none' ? '.porte' : '.vitrine', li), vers = de?.className == 'porte' ? $('.f-porte') : $('.f-vitrine');
  if (de) de.style.viewTransitionName = 'vitrine';
  retour = li ? $('button', li) : document.activeElement; let f;
  const tr = passe(() => { f = remplis(s); if (de) { de.style.viewTransitionName = ''; vers.style.viewTransitionName = 'vitrine'; } fiche.showModal(); fiche.scrollTop = 0; ouvert = s; });
  lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  tr.finished.finally(() => { vers.style.viewTransitionName = ''; if (ouvert == s) joue(f); });
  if (histoire) history.pushState({ fiche: s.id }, '', '#site-' + s.id);
}
function referme() {
  if (!ouvert) return; const s = ouvert; ouvert = null;
  pause($('video', fiche)); fiche.close(); lenis?.start(); document.documentElement.style.overflow = '';
  retour?.focus?.({ preventScroll: true }); if (vu && loges[actuel]) joue(tel.matches ? loges[actuel].pf : loges[actuel].vf);
}
const quitte = () => history.state?.fiche ? history.back() : (history.replaceState(null, '', location.pathname), referme());
$('.fermer').addEventListener('click', quitte);
fiche.addEventListener('cancel', e => { e.preventDefault(); quitte(); });
const selon = () => { const s = SITES.find(s => '#site-' + s.id == location.hash); s ? ouvre(s, null, false) : referme(); };
addEventListener('popstate', selon);
for (const a of $$('.mot a')) a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); a.focus({ preventScroll: true }); ouvre(SITES.find(s => a.hash == '#site-' + s.id)); });
$('.facade').addEventListener('click', () => loges[actuel] && ouvre(loges[actuel].s));
$('.f-choisir').addEventListener('click', e => {
  e.preventDefault(); choisis(ouvert); history.replaceState(null, '', '#ecrire'); referme();
  $('#ecrire').scrollIntoView({ behavior: 'auto' }); $('[name=metier]').focus({ preventScroll: true });
});
if (location.hash.startsWith('#site-')) selon();

/* ---------- Le courriel ---------- */
const form = $('form'), choix = $('.choix'); let voulu = null;
function choisis(s) { voulu = s; choix.hidden = !s; if (s) $('strong', choix).textContent = s.nom; }
$('button', choix).addEventListener('click', () => choisis(null));
const manque = { metier: 'Il manque votre métier.', ville: 'Il manque votre ville.', courriel: 'Il manque votre courriel, ou il est incomplet.' };
form.addEventListener('input', e => { if (e.target.validity.valid) { e.target.removeAttribute('aria-invalid'); $('#e-' + e.target.name).textContent = ''; } });
form.addEventListener('submit', e => {
  e.preventDefault(); const ch = ['metier', 'ville', 'courriel'].map(n => form.elements[n]); let premier = null;
  for (const c of ch) { c.value = c.value.trim(); const ok = c.validity.valid; ok ? c.removeAttribute('aria-invalid') : c.setAttribute('aria-invalid', 'true'); $('#e-' + c.name).textContent = ok ? '' : manque[c.name]; if (!ok) premier ??= c; }
  if (premier) return premier.focus();
  const [m, v, c] = ch.map(x => x.value);
  const corps = `Bonjour,\n\nMon métier : ${m}\nMa ville : ${v}\nMon courriel : ${c}\n${voulu ? `Le site qui me plaît : ${voulu.nom}\n` : ''}\nCe que j'aimerais :\n`;
  location.href = `mailto:contact@obturastudio.fr?subject=${encodeURIComponent(`Un site pour ${m}, ${v}`)}&body=${encodeURIComponent(corps)}`;
  $('.suite').textContent = 'Votre messagerie s’ouvre avec le courriel prêt. Rien n’est envoyé tant que vous n’appuyez pas sur Envoyer. Si rien ne s’ouvre : contact@obturastudio.fr';
});

window.__nuit = { minutes, etat: () => ({ derniere, actuel, texte }) };
