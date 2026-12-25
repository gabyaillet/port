// Tout ce qui s'affiche par-dessus la vallée.
import { ACHATS, PAR_ID, REGLES, PROJETS, PROJET_ID, SAISONS, LIEUX, NOMS_LIEUX, DUREE_SAISON } from './jeu/donnees.js';
import { calc, coutDe, conditions, bati, FORTUNE, BATI } from './jeu/moteur.js';
import { BUTS } from './jeu/buts.js';
export const $ = s => document.querySelector(s);
const nb = (x, d = 0) => x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\s/g, '\u00a0');
export const ent = x => nb(Math.round(x));
export function eur(x) { const a = Math.abs(x); return (a >= 1e9 ? nb(x / 1e9, a < 1e11 ? 2 : 1) + ' Md' : a >= 1e6 ? nb(x / 1e6, a < 1e8 ? 2 : a < 1e9 ? 1 : 0) + ' M' : a < 10 && a % 1 ? nb(x, 1) + ' ' : nb(Math.floor(x)) + ' ').replace(' ', '\u00a0') + '€'; }
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICO = { pause: svg('<path d="M8 5v14M16 5v14"/>'), jouer: svg('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'), son: svg('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/>'), muet: svg('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'), menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'), sac: svg('<path d="M5 7h14l-1.2 13H6.2zM9 7V4.5h6V7"/>'), main: svg('<circle cx="12" cy="7" r="3.4"/><path d="M5 20.5c.4-4.6 3.2-7 7-7s6.6 2.4 7 7"/>') };
const ONG = { village: 'Village', montagne: 'Montagne', lac: 'Lac', regles: 'Règles', projets: 'Projets' }, GR = { accueillir: 'Attirer et loger', vivre: 'Vivre à l’année', proteger: 'Protéger' }, TEINTE = { c: '#ffc51f', p: '#1f6b4a', v: '#1d6f86' };
const teinte = p => p < 30 ? '#1f6b4a' : p < 60 ? '#c98a12' : '#b5411c', mot = p => p < 15 ? 'très propre' : p < 30 ? 'propre' : p < 45 ? 'ça se dégrade' : p < 60 ? 'à surveiller' : p < 85 ? 'critique' : 'au bord de la fermeture';
const mets = (e, t) => { if (e && e.textContent !== t) e.textContent = t; }, k = (e, v) => { const x = v.toFixed(3); if (e.k !== x) { e.k = x; e.style.setProperty('--k', x); } }, cl = (e, c, v) => e.classList.toggle(c, !!v);

export function creerUI(A) {      // A : { s(), jeu(), acheter, lancer, regle, prix, quota, onglet, repondre, recette }
  let ong = 'village', signature = '', lignes = [], argentVu = 0, dernier = 0; const neufs = new Set();
  const liste = $('#liste'), nav = $('#onglets');
  for (const o in ONG) { const b = document.createElement('button'); b.role = 'tab'; b.dataset.o = o; b.innerHTML = ONG[o] + '<i class="p"></i>'; b.onclick = () => ouvrir(o, true); nav.append(b); }
  const mobile = () => matchMedia('(max-width:860px),(max-height:520px) and (pointer:coarse)').matches;
  function plier(v) { cl($('#panneau'), 'plie', v); cl(document.body, 'ouvert', !v && mobile()); A.cadrer?.(); }
  function ouvrir(o, clic) { if (clic && mobile() && o === ong && !$('#panneau').classList.contains('plie')) return plier(true); ong = o; neufs.delete(o); signature = ''; [...nav.children].forEach(b => { b.setAttribute('aria-selected', b.dataset.o === o); cl(b, 'neuf', neufs.has(b.dataset.o)); }); liste.scrollTop = 0; plier(false); A.onglet(o, clic); dernier = 0; panneau(); }
  const nouveau = o => { if (o === ong && !$('#panneau').classList.contains('plie')) return; neufs.add(o); cl(nav.querySelector(`[data-o=${o}]`), 'neuf', 1); };

  const vis = (s, l) => l.filter(x => s.projets[x.id] !== undefined || s.vus[x.id] || !x.si || x.si(s));
  function effets(a, s) {
    const e = []; if (a.lits) e.push(`<span class="plus">+${ent(a.lits)} lits</span>`); if (a.attr) e.push(`<span class="plus">+${ent(a.attr * Math.max(...a.s))} envie de venir</span>`); if (a.panier && !a.lits && a.panier >= .1) e.push(`<span class="plus">+${eur(a.panier)} par visiteur</span>`);
    if (a.hab) e.push(`<span class="plus">+${ent(a.hab * a.habx ** s.n[a.id])} habitants</span>`); if (a.serv) e.push(`<span class="plus">+${a.serv} d’humeur</span>`); if (a.froid) e.push('<span class="plus">+9 % de neige</span>');
    if (a.abs) e.push(`<span class="plus">Nettoie ${ent(a.abs)}</span>`); if (a.pol) e.push(`<span class="moins">Pollue ${ent(a.pol)}</span>`); return e.join('');
  }
  function bouton(l, id) { l.c.onclick = () => { const r = l.projet ? A.lancer(id) : A.acheter(id); if (r) { l.c.animate?.([{ transform: 'scale(.92)' }, { transform: 'scale(1)' }], 220); dernier = 0; panneau(); } }; }
  function ligne(x, projet, fini) {
    const s = A.s(), d = document.createElement('div'); d.className = 'a' + (projet ? ' p' : ''); d.dataset.id = x.id; if (projet) d.style.setProperty('--t', TEINTE[x.t]);
    d.innerHTML = `<div class="n">${x.nom}${projet ? '' : '<small></small>'}</div><div class="d">${x.d}</div><div class="e">${projet ? '' : effets(x, s)}</div><button class="c"><span></span></button>`;
    const l = { x, projet, fini, d, n: d.querySelector('small'), e: d.querySelector('.e'), c: d.querySelector('.c'), t: d.querySelector('.c span') }; bouton(l, x.id); return l;
  }
  function panneau() {
    const s = A.s(); if (!s) return; let sig = ong; const vA = ACHATS.filter(a => a.lieu === ong), visA = vis(s, vA), visP = vis(s, PROJETS);
    if (ong === 'projets') sig += visP.map(p => p.id + (s.projets[p.id] ? 1 : 0)); else if (ong === 'regles') sig += vis(s, REGLES).map(r => r.id + !!s.regles[r.id]) + !!s.projets.reserver + s.quotaOn; else sig += visA.map(a => a.id);
    if (sig !== signature) { const avant = new Set(lignes.map(l => l.x?.id)), meme = signature.startsWith(ong); signature = sig; lignes = []; const y = liste.scrollTop; liste.textContent = ''; const T = h => liste.insertAdjacentHTML('beforeend', h);
      if (PAR_ID[vA[0]?.id]) { T(`<h2>${NOMS_LIEUX[ong]}</h2><p class="etat"></p>`);
        for (const g in GR) { const v = visA.filter(a => a.groupe === g), c = vA.find(a => a.groupe === g && !visA.includes(a)); if (!v.length) continue; T(`<h3>${GR[g]}</h3>`); v.forEach(a => { const l = ligne(a); if (meme && !avant.has(a.id)) l.d.classList.add('entre'); lignes.push(l); liste.append(l.d); }); if (c) T(`<p class="etat" style="margin-top:9px">Ensuite : ${c.nom.toLowerCase()}</p>`); } }
      else if (ong === 'projets') { T('<h2>Les projets</h2><p class="etat">Une seule fois chacun, et pour toujours.</p>'); const f = visP.filter(p => s.projets[p.id]); visP.filter(p => !s.projets[p.id]).sort((a, b) => a.cout - b.cout).forEach(p => { const l = ligne(p, true); if (meme && !avant.has(p.id)) l.d.classList.add('entre'); lignes.push(l); liste.append(l.d); }); if (f.length === visP.length) T('<p class="etat" style="margin-top:14px">Rien à lancer pour l’instant. D’autres idées viendront quand le village grandira.</p>'); if (f.length) { T(`<h3>Réalisés</h3>`); f.forEach(p => { const l = ligne(p, true, true); liste.append(l.d); l.c.className = 'c fini'; l.c.disabled = true; l.t.textContent = 'Fait'; }); } }
      else { T('<h2>Les règles</h2><p class="etat">Gratuites. Tu peux changer d’avis.</p>');
        const cur = (t, d, min, max, v, f, fn) => { const c = document.createElement('div'); c.className = 'curseur'; c.innerHTML = `<div><span>${t}</span><span>${f(v)}</span></div><p>${d}</p><input type="range" aria-label="${t}" min="${min}" max="${max}" step=".05" value="${v}">`; c.lastChild.oninput = e => { fn(+e.target.value); c.firstChild.lastChild.textContent = f(+e.target.value); }; liste.append(c); };
        cur('Prix du séjour', 'Plus cher : moins de monde, mais qui dépense plus.', .8, 2, s.prix, v => '× ' + nb(v, 2), A.prix);
        const bas = (id, on, n, d, e) => { const b = document.createElement('button'); b.className = 'regle'; b.dataset.id = id; b.setAttribute('aria-pressed', !!on); b.innerHTML = `<span class="n">${n}</span><span class="d">${d}</span><span class="e">${e}</span><span class="i"></span>`; b.onclick = () => { A.regle(id); dernier = 0; panneau(); }; liste.append(b); };
        if (s.projets.reserver) { bas('quota', s.quotaOn, 'Quota de visiteurs', 'On ferme les réservations au-delà du chiffre choisi.', ''); if (s.quotaOn) cur('Lits ouverts', 'Limiter le monde, c’est laisser souffler la vallée.', .3, 1, s.quota, v => nb(v * 100) + ' %', A.quota); }
        vis(s, REGLES).forEach(r => bas(r.id, s.regles[r.id], r.nom, r.d, `<span class="plus">${r.plus}</span><span class="moins">${r.moins}</span>`)); if (vis(s, REGLES).length < 7) T('<p class="etat" style="margin-top:12px">D’autres règles arriveront avec les problèmes.</p>'); }
      if (meme) liste.scrollTop = y; }
    const et = liste.querySelector('.etat'); if (PAR_ID[vA[0]?.id] && et) { const p = s.P[ong], R = A.R(); const h = s.ferme[ong] ? '<b>Fermé au public</b>, il faut redescendre sous 55' : `Pollution <b>${Math.round(p)}</b>, ${mot(p)}${R.vers[ong] > p + 4 ? ', en hausse' : R.vers[ong] < p - 4 ? ', en baisse' : ''}`; if (et.h !== h) et.innerHTML = et.h = h; cl(et, 'mal', p >= 60); }
    const but = BUTS[A.jeu().but];
    for (const l of lignes) { const a = l.x; if (l.projet) { const ok = s.argent >= a.cout; l.c.className = 'c' + (ok ? ' ok' : ''); k(l.c, Math.min(1, s.argent / a.cout)); mets(l.t, eur(a.cout)); }
      else { const n = s.n[a.id], c = coutDe(a, n), fin = n >= a.max, ok = !fin && s.argent >= c; l.c.className = 'c' + (fin ? ' fini' : ok ? ' ok' : ''); mets(l.t, fin ? 'Complet' : eur(c)); k(l.c, Math.min(1, s.argent / c)); mets(l.n, `${n}/${a.max}`); if (a.hab && l.nn !== n) { l.nn = n; l.e.innerHTML = effets(a, s); } }
      cl(l.d, 'cible', but?.c === a.id && l.c.classList.contains('ok')); }
  }

  const J = { m: $('#jMonde'), p: $('#jPol'), h: $('#jHum') }, q = (e, s) => e.querySelector(s), course = [...$('#course').children], P3 = [...J.p.querySelectorAll('u')];
  J.p.querySelectorAll('u').forEach((u, i) => u.title = NOMS_LIEUX[LIEUX[i]]);
  function image(t) {
    const s = A.s(), R = A.R(); argentVu += (s.argent - argentVu) * (1 - Math.exp(-Math.min(400, t - (image.t ?? t)) / 70)); image.t = t; if (Math.abs(s.argent - argentVu) < Math.max(.6, s.argent * 1e-4)) argentVu = s.argent; mets($('#argent'), eur(Math.max(0, Math.floor(argentVu))));
    if (t - dernier < 160) return; dernier = t;
    mets($('#debit'), `+${eur(R.recette)} par sec.`); mets($('#saison'), `${SAISONS[s.saison]}, an ${s.an}`); mets($('#village'), A.jeu().village);
    const ordre = [1, 2, 3, 0], i = ordre.indexOf(s.saison); course.forEach((u, j) => k(u, j < i ? 1 : j > i ? 0 : s.tSaison / DUREE_SAISON));
    mets(q(J.m, 'b'), ent(s.V)); k(q(J.m, 'u'), Math.min(1, s.V / Math.max(1, R.accueil))); q(J.m, 's').style.setProperty('--m', s.quotaOn ? Math.min(.985, R.plafond / Math.max(1, R.accueil)) : -9);
    mets(q(J.m, 'em'), s.quotaOn && R.plafond <= R.demande && R.plafond < R.accueil ? 'Quota atteint' : R.demande > R.accueil * 1.04 ? `Il manque ${ent(R.demande - R.accueil)} lits` : `${ent(Math.max(0, R.accueil - s.V))} lits vides`);
    const pire = LIEUX.reduce((a, b) => s.P[a] > s.P[b] ? a : b), pp = s.P[pire]; mets(q(J.p, 'b'), ent(pp)); LIEUX.forEach((l, j) => { k(P3[j], s.P[l] / 100); P3[j].style.setProperty('--c', teinte(s.P[l])); }); mets(q(J.p, 'em'), pp < 30 ? 'Vallée propre' : { village: 'Village', montagne: 'Montagne', lac: 'Lac' }[pire] + ' : ' + (pp >= 85 ? 'presque fermé' : mot(pp))); cl(J.p, 'mal', pp >= 60);
    mets(q(J.h, 'b'), ent(s.H)); k(q(J.h, 'u'), s.hum / 100); q(J.h, 'u').style.setProperty('--c', s.hum >= 60 ? '#1f6b4a' : s.hum >= 45 ? '#c98a12' : '#b5411c'); q(J.h, 's').style.setProperty('--m', .5); mets(q(J.h, 'em'), R.equipe < .93 ? 'Il manque des bras' : s.hum >= 65 ? 'De bonne humeur' : s.hum >= 50 ? 'Partagés' : 'En colère'); cl(J.h, 'mal', s.hum < 50 || R.equipe < .8);
    mets($('#gainMain'), `+${eur(Math.max(3, R.recette * .2) * (1 + 2 * s.elan) * s.prix)}`); $('#elan').style.transform = `scaleX(${s.elan.toFixed(2)})`;
    const b = BUTS[A.jeu().but], B = $('#but'); if (b) { const p = Math.min(1, b.p(s)); if (B.i !== A.jeu().but) { B.i = A.jeu().but; $('#butTexte').innerHTML = b.t + (b.d ? `<small>${b.d}</small>` : '<small></small>'); $('#butVoir').hidden = !b.o; } if (!b.d) { q(B, 'small').textContent = b.max > 1 ? `${ent(Math.floor(p * b.max + .001))} sur ${ent(b.max)}` : ''; q(B, 'small').hidden = !(b.max > 1); } k($('#butBarre u'), p); } B.hidden = !b;
    caler(); if (!document.body.classList.contains('titre')) panneau();
  }

  // Le bandeau du haut passe parfois sur deux lignes : ce qui est dessous suit.
  let bas = 0; function caler() { const z = innerWidth >= 1800 ? 1.15 : 1, b = Math.round($('#haut').getBoundingClientRect().bottom); if (b === bas) return; bas = b; const m = mobile(); $('#but').style.top = m ? b + 6 + 'px' : ''; $('#messages').style.top = (m ? b + 66 : b / z + 9) + 'px'; }
  // ---- messages courts
  function dire(t, c = '', d = 5200, src) { const m = document.createElement('div'), z = $('#messages'); m.className = 'm ' + c; m.textContent = t; if (src) { const e = document.createElement('small'); e.textContent = src; m.append(e); } z.append(m); while (z.children.length > 3) z.firstChild.remove(); setTimeout(() => { m.classList.add('sort'); setTimeout(() => m.remove(), 420); }, d); }
  function evenement(e) { const E = $('#evenement'); if (!e) { E.hidden = true; return; } const r = A.R(), dit = f => { const o = []; if (f.sec) o.push((f.sec > 0 ? '+' : '−') + eur(Math.abs(f.sec) * Math.max(6, r.recette))); for (const l in f.P || {}) o.push(`${{ village: 'village', montagne: 'montagne', lac: 'lac' }[l]} plus ${f.P[l] < 0 ? 'propre' : l === 'montagne' ? 'polluée' : 'pollué'}`); if (f.hum) o.push(f.hum > 0 ? 'habitants contents' : 'habitants fâchés'); if (f.dem) o.push(f.dem > 1 ? 'plus de monde' : 'moins de monde'); const t = o.join(', '); return t ? t[0].toUpperCase() + t.slice(1) : 'Rien ne change'; };
    E.innerHTML = `<i></i><h3>${e.titre}</h3><p>${e.d}</p>`; for (const c of ['a', 'b']) { const b = document.createElement('button'); b.innerHTML = `${e[c][0]}<small>${dit(e[c][1])}</small>`; b.onclick = () => A.repondre(c); E.append(b); } E.hidden = false; }
  const chrono = t => { $('#evenement i').style.transform = `scaleX(${t})`; };
  function gain(x, y, t) { const g = document.createElement('div'); g.className = 'gain'; g.textContent = t; g.style.left = x + 'px'; g.style.top = y + 'px'; $('#reperes').append(g); setTimeout(() => g.remove(), 1050); if ($('#reperes').querySelectorAll('.gain').length > 9) $('#reperes .gain').remove(); }

  // ---- fenêtres
  const D = $('#fenetre'); let suite = null; D.addEventListener('close', () => { const f = suite; suite = null; f?.(); A.reprise?.(); }); D.addEventListener('cancel', e => { if (D.dataset.ferme) e.preventDefault(); });
  function fenetre(h, actions, ferme) { suite = null; D.dataset.ferme = ferme ? 1 : ''; D.innerHTML = h; const z = document.createElement('div'); z.className = 'actions'; actions.forEach(([t, f, c]) => { const b = document.createElement('button'); b.className = 'b ' + (c || ''); b.textContent = t; b.onclick = () => { suite = f; D.close(); }; z.append(b); }); D.append(z); const c = D.querySelector('.avap'); if (c) { const m = e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)) + '%'); }; c.onpointerdown = e => { c.setPointerCapture(e.pointerId); m(e); c.onpointermove = m; }; c.onpointerup = () => c.onpointermove = null; } if (!D.open) D.showModal(); D.scrollTop = 0; }
  const avap = p => p[0] && p[1] ? `<div class="avap"><img src="${p[0]}" alt="La vallée la première année"><img src="${p[1]}" alt="La vallée aujourd’hui"><span>An 1</span><span>Aujourd’hui</span></div>` : '';
  const bilan = s => { const c = conditions(s); return `<ul><li class="${c.fortune ? 'ok' : ''}">Argent gagné<b>${eur(s.gagne)} sur ${eur(FORTUNE)}</b></li><li class="${c.village ? 'ok' : ''}">Bâtiments du village<b>${bati(s)} sur ${BATI}</b></li><li class="${s.vert >= 4 ? 'ok' : ''}">Saisons de suite avec une vallée propre<b>${Math.min(4, s.vert)} sur 4</b></li></ul>`; };
  return { image, panneau, ouvrir, plier, nouveau, dire, evenement, chrono, gain, fenetre, avap, bilan, mobile, get ong() { return ong; }, caler: () => { bas = 0; }, plie: () => $('#panneau').classList.contains('plie') };
}
