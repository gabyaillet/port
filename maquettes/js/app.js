import { Scene, T, ss, clamp, INK, RED } from './scene.js?v=4';
const $ = i => document.getElementById(i), html = document.documentElement, body = document.body;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, mob = () => innerWidth < 760 || innerWidth / innerHeight < .8;
const ici = u => { const i = (u || '').indexOf('/maquettes/'); return i < 0 ? u : u.slice(i + 11); }; // mêmes fichiers, chemin relatif
const sleep = ms => new Promise(r => setTimeout(r, ms));
let V = 0, items = [], S = null, cur = -1, envers = false, dernier = null;

/* ---------- données ---------- */
async function lire() {
  const J = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw Error(u); return r.json(); }), L = await J('portfolios.json'), M = {};
  await Promise.all(L.map(p => p.pret === false ? 0 : J(`tissus/${p.slug}.json`).then(m => M[p.slug] = m).catch(() => 0)));
  items = L.map((p, i) => ({ ...p, i, url: ici(p.url), prompt: ici(p.prompt), apercu: ici(p.apercu), pret: p.pret !== false, tissu: M[p.slug], w: M[p.slug]?.l || 1.25, h: M[p.slug]?.h || 1.5, lining: doublure(p.couleurs) }));
}
// la doublure : la couleur la plus vive de la pièce
function doublure(c = []) { let b = '#e9e4d8', m = .25; for (const h of c) { const n = parseInt(h.slice(1), 16), v = [n >> 16, n >> 8 & 255, n & 255], s = (Math.max(...v) - Math.min(...v)) / 255; if (s > m) m = s, b = h; } return b; }
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const image = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
function lum(c) { const n = parseInt(c.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; }
function ecru(p) { // pièce pas encore prête : une toile unie bâtie à la craie
  const [c, x] = canvas(800, Math.round(800 * p.h / p.w)), H = c.height, k = p.couleurs || ['#ede9de', INK, RED], enc = Math.abs(lum(k[0]) - lum(k[1])) > .3 ? k[1] : lum(k[0]) > .5 ? INK : '#ede9de';
  x.fillStyle = k[0]; x.fillRect(0, 0, 800, H); x.strokeStyle = x.fillStyle = enc; x.lineWidth = 4; x.globalAlpha = .8; x.setLineDash([22, 14]);
  x.strokeRect(56, 56, 688, H - 112); x.beginPath(); x.moveTo(56, H * .62); x.lineTo(744, H * .62); x.moveTo(400, H * .62); x.lineTo(400, H - 56); x.stroke(); x.setLineDash([]); x.globalAlpha = 1;
  let s = 150; do x.font = `${s -= 4}px Kumar`; while (x.measureText(p.nom).width > 620); x.fillText(p.nom, 86, H * .44); x.font = '500 34px Familjen'; x.fillText('En confection', 90, H * .44 + 62); return c;
}
function uni(c) { const [k, x] = canvas(64, 64); x.fillStyle = c; x.fillRect(0, 0, 64, 64); return k; }
function ticket(i) {
  const [c, x] = canvas(100, 170); x.fillStyle = RED; x.fillRect(0, 0, 100, 170); x.fillStyle = '#7d1c06'; x.beginPath(); x.arc(50, 18, 7, 0, 7); x.fill();
  x.fillStyle = '#fff3e6'; x.font = '62px Kumar'; x.textAlign = 'center'; x.fillText(i + 1, 50, 118); return c;
}
function lignes(x, txt, w, max) { const out = []; for (const par of txt.split('\n')) { let l = ''; for (const m of par.replace(/(\S{44})(?=\S)/g, '$1 ').split(/\s+/)) { const t = l ? l + ' ' + m : m; if (x.measureText(t).width > w && l) { out.push(l); l = m; } else l = t; if (out.length >= max) return out; } if (l) out.push(l); } return out; }
const net = t => t.replace(/^#+\s*/gm, '').replace(/[*`>_]/g, '').replace(/\n{2,}/g, '\n');
function dos(p, txt) { // l'envers : le patron tracé à la craie et le prompt écrit dessus
  const W = 1024, H = Math.round(W * p.h / p.w), [c, x] = canvas(W, H); x.fillStyle = '#e9e4d8'; x.fillRect(0, 0, W, H);
  if (p.img) { x.save(); x.globalAlpha = .05; x.translate(W, 0); x.scale(-1, 1); x.drawImage(p.img, 0, 0, W, H); x.restore(); }
  x.strokeStyle = RED; x.lineWidth = 3; x.setLineDash([18, 12]); x.strokeRect(58, 58, W - 116, H - 116); x.setLineDash([]); x.lineWidth = 2;
  for (let y = 58; y < H - 58; y += 64) { x.beginPath(); x.moveTo(44, y); x.lineTo(58, y); x.moveTo(W - 58, y); x.lineTo(W - 44, y); x.stroke(); }
  x.fillStyle = INK; let s = 190; do x.font = `${s -= 4}px Kumar`; while (x.measureText(p.nom).width > W - 200); x.fillText(p.nom, 96, 96 + s * .95);
  const y0 = 96 + s * 1.45, fs = p.w < 1 ? 34 : 23, lh = fs * 1.42; x.font = `500 ${fs}px Familjen`; const n = Math.floor((H - y0 - 90) / lh); lignes(x, net(txt || 'Prompt en cours d’écriture.'), W - 200, n).slice(0, n).forEach((l, i) => x.fillText(l, 96, y0 + i * lh)); return c;
}
function feuille(txt) { // la grande toile : le prompt en gros
  const W = 1600, H = 1000, [c, x] = canvas(W, H); x.fillStyle = '#ede9de'; x.fillRect(0, 0, W, H); x.fillStyle = INK; x.font = '500 26px Familjen'; const lh = 33.34;
  lignes(x, net(txt), W - 150, 27).slice(0, 27).forEach((l, i) => x.fillText(l, 75, lh * (i + 1.75))); return c;
}
async function promptDe(p) { if (p.txt == null) { try { const r = await fetch(p.prompt); p.txt = r.ok ? await r.text() : ''; } catch { p.txt = ''; } } return p.txt; }

/* ---------- avis et copie ---------- */
let tAvis; const avis = m => { $('avis').textContent = m; $('avis').classList.add('la'); clearTimeout(tAvis); tAvis = setTimeout(() => $('avis').classList.remove('la'), 2600); };
async function copier(p) {
  const t = await promptDe(p); if (!t) return avis('Ce prompt n’est pas encore prêt.');
  try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); if (!ok) return avis('Copie bloquée. Sélectionnez le texte à la main.'); }
  avis(`Prompt de ${p.nom} copié. Collez-le dans votre IA.`);
}

/* ---------- fiche ---------- */
function remplir(p) {
  $('fNom').textContent = p.nom; $('fStyle').textContent = p.metier ? `${p.style}, ${p.metier.charAt(0).toLowerCase() + p.metier.slice(1)}` : p.style; $('fDesc').textContent = p.description;
  for (const b of ['fEssayer', 'fRetourner']) $(b).disabled = !p.pret; $('fEtat').hidden = p.pret; ecrireNom($('fNom'));
}
function ecrireNom(el) { el.style.fontSize = ''; const w = el.clientWidth; if (el.scrollWidth > w + 1 || el.textContent.length > 9) { const r = document.createRange(); r.selectNodeContents(el); el.style.whiteSpace = 'nowrap'; const m = r.getBoundingClientRect().width; if (m > w) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * w / m * .98 + 'px'; el.style.whiteSpace = ''; } }
async function ouvrir(i, garde) {
  const p = items[i]; if (!p) return; if (cur < 0) dernier = document.activeElement; cur = i; tourner(false); history.replaceState(null, '', '#/' + p.slug);
  html.classList.add('fige'); $('legende').classList.remove('la'); const f = $('fiche'); f.hidden = false; remplir(p); requestAnimationFrame(() => f.classList.add('la'));
  if (S) {
    const st = S.st; const go = () => { st.sel = i; S.selG = S.frontSlot(i); st.openT = 1; let d = S.slotS(S.selG); kFige = st.k + d; if (Math.abs(d) > 6) st.k = kFige - Math.sign(d) * 6; };
    if (st.open > .02 && S.selG && S.selG.item !== i) { st.openT = 0; st.flipT = 0; await sleep(calm ? 50 : 620); if (cur !== i) return; } go();
  }
  if (!garde) $('fNom').focus({ preventScroll: true });
  if (p.pret) { const t = await promptDe(p); if (cur === i) $('fPrompt').textContent = t || 'Le prompt n’a pas pu être chargé. Rechargez la page.'; if (S && !p.dos) { p.dos = tex(dos(p, t)); const u = S.mats[i].userData.u; u.uBack.value = p.dos; u.uHas.value = 1; } }
}
let kFige = null;
function fermer() {
  if (cur < 0) return; tourner(false); const i = cur; cur = -1; $('fiche').classList.remove('la'); setTimeout(() => { if (cur < 0) $('fiche').hidden = true; }, 350); html.classList.remove('fige'); history.replaceState(null, '', location.pathname + location.search);
  if (S) { S.st.openT = 0; kFige = null; const c = $('convoyeur'), r = c.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > innerHeight * .5) scrollTo(0, scrollY + r.top + (rang(i) + .5) * pas()); }
  dernier?.focus?.({ preventScroll: true });
}
function tourner(v) { envers = v; $('verso').hidden = !v; $('fiche').classList.toggle('envers', v); ecrireNom($('fNom')); if (S) S.st.flipT = v ? 1 : 0; if (v) $('fPrompt').scrollTop = 0; }

/* ---------- cabine d'essayage ---------- */
let anim = null;
function rideau(to, ms) { if (!S || calm) { if (S) S.curtain = to; return Promise.resolve(); } return new Promise(res => { anim = { a: S.curtain, b: to, t: 0, d: ms / 1000, res }; }); }
async function essayer() {
  const p = items[cur]; if (!p?.pret) return; body.classList.add('rideau'); await rideau(1, 1150);
  const fr = document.createElement('iframe'); fr.title = `Maquette ${p.nom}`; fr.allow = 'autoplay; fullscreen; gyroscope; accelerometer'; const pret = new Promise(r => { fr.onload = r; }); fr.src = p.url; $('glace').replaceChildren(fr); $('cNom').textContent = p.nom; $('cLien').href = p.url; $('cabine').hidden = false; html.classList.add('essai');
  if (S) S.pause = true; await Promise.race([Promise.all([pret, sleep(500)]), sleep(5000)]); await rideau(0, 1300); body.classList.remove('rideau'); $('cSortir').focus();
}
async function sortir() {
  if ($('cabine').hidden) return; body.classList.add('rideau'); await rideau(1, 900); $('cabine').hidden = true; html.classList.remove('essai'); $('glace').replaceChildren(); if (S) S.pause = false; await rideau(0, 1000); body.classList.remove('rideau'); $('fEssayer').focus();
}
function taille(tel) { $('cabine').classList.toggle('tel', tel); $('cTel').setAttribute('aria-pressed', tel); $('cOrdi').setAttribute('aria-pressed', !tel); }

/* ---------- défilement ---------- */
const pas = () => innerHeight * (items.length < 7 ? .55 : .72), arrets = () => items.reduce((s, p) => s + (p.vues?.length || 1), 0), rang = i => items.slice(0, i).reduce((s, p) => s + (p.vues?.length || 1), 0); let lgi = -1, vise = 0;
function poser() { $('convoyeur').style.height = arrets() * pas() + 'px'; }
function suivre() {
  const H = innerHeight, y = scrollY, st = S.st, n = arrets(); const top = e => e.getBoundingClientRect().top;
  const h = clamp(y / (H * 1.0)), f = clamp(-top($('convoyeur')) / pas(), 0, n - .0001), q = -top($('toile')) / ($('toile').offsetHeight - H), fin = ss(H * 1.0, H * .15, top($('mesure')));
  $('mesure').classList.toggle('la', top($('mesure')) < H * .22); html.classList.toggle('entre', y > H * .03 && y < H * .62); html.classList.toggle('passe', y >= H * .62);
  // chaque pièce prend le temps de se montrer au centre
  const i = Math.floor(f), g = f - i; let k = i + (g < .5 ? 0 : 1) * 0 + (ss(.68, 1.32, g) + ss(-.32, .32, g) - 1); k = clamp(k, 0, n - 1);
  if (h < 1 && f <= 0) k = -1.3 + 1.3 * ss(.1, 1, h); const parti = ss(-.02, .2, q); if (q > -.02) k = n - 1 + parti * 3; if (fin > 0) k += S.time * .25;
  if (kFige == null) st.kT = k; else st.kT = kFige;
  if (cur < 0) { if (fin > 0) S.setView(items.length < 2 ? 'toile' : 'liste', 'fin', fin); else if (q > 1 && items.length > 1) S.setView('toile', 'liste', ss(H * .95, H * .3, top($('vestiaire')))); else if (q > -.02) S.setView('rail', 'toile', parti); else S.setView('hero', 'rail', ss(.05, 1, h)); }
  const c = S.seq[clamp(Math.round(k), 0, n - 1)].item, la = cur < 0 && h > .82 && q < -.01; $('legende').classList.toggle('la', la);
  if (c !== lgi) { lgi = c; const L = $('legende'), w = items[c]; L.classList.add('saute'); clearTimeout(L.t); L.t = setTimeout(() => { $('lgNom').textContent = w.nom; $('lgStyle').textContent = w.style; L.classList.remove('saute'); }, 170); }
  // la toile : écrire, puis tisser
  const E = document.querySelectorAll('.etape'), A = [[.12, .4], [.41, .63], [.64, .97]]; E.forEach((e, j) => { const [a, b] = A[j], o = Math.min(ss(a, a + .05, q), 1 - ss(b - .03, b + .01, q)); e.style.opacity = o; e.style.visibility = o > .01 && cur < 0 ? 'visible' : 'hidden'; if (!mob()) e.style.transform = `translateY(calc(-50% + ${(1 - ss(a, a + .06, q)) * 50 - ss(b - .03, b + .01, q) * 40}px))`; });
  if (q < 1.02 || (file < 0 && tisse === V)) { st.textT = st.text = clamp((q - .14) / .26); st.weaveT = st.weave = clamp((q - .47) / .38); if (q < 1.02) lien(-1); }
  html.classList.toggle('dansliste', items.length > 1 && top($('vestiaire')) < 60 && top($('mesure')) > 0);
  const s = document.querySelector('.enseigne span'); s.style.transform = `translate3d(0,${-Math.min(1.2, y / H) * 95}vh,0)`; s.style.visibility = y > H * 1.4 ? 'hidden' : 'visible';
}
/* survol de la liste : la toile se retisse avec la pièce choisie */
let tisse = 0, file = -1;
function lien(i) { file = i; }
function retisser(dt) {
  if (!S) return; const st = S.st, u = S.tu; if (file < 0) { if (tisse !== V && scrollY < $('toile').offsetTop + $('toile').offsetHeight - innerHeight * 1.2) { tisse = V; u.uB.value = items[V].tex2 || items[V].tex; u.uText.value = S.feuille; } return; }
  if (st.weave >= 1 && file !== tisse) { u.uA.value = u.uB.value; u.uB.value = items[file].tex2 || items[file].tex; tisse = file; st.text = 2; st.weave = 0; }
  if (st.weave < 1) st.weave = Math.min(1, st.weave + dt / (calm ? .01 : .95));
}

/* ---------- lancement ---------- */
function liste() {
  $('liste').innerHTML = ''; $('vestiaire').hidden = items.length < 2; items.forEach((p, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; const s = document.createElement('strong'), t = document.createElement('span'); s.textContent = p.nom; t.textContent = p.pret ? p.style : `${p.style} (en confection)`; b.append(s, t); b.onclick = () => ouvrir(i); b.onpointerenter = b.onfocus = () => lien(i); li.append(b); $('liste').append(li); });
}
function enseigne() { const s = document.querySelector('.enseigne span'); s.style.setProperty('--t', '100px'); const w = s.getBoundingClientRect().width; s.style.setProperty('--t', 100 * (innerWidth - 2 * parseFloat(getComputedStyle(document.querySelector('.haut')).paddingLeft)) / w + 'px'); }
function evenements() {
  $('fEssayer').onclick = essayer; $('fRetourner').onclick = () => { tourner(true); $('fCopier').focus({ preventScroll: true }); }; $('fEndroit').onclick = () => { tourner(false); $('fRetourner').focus({ preventScroll: true }); };
  $('fCopier').onclick = () => copier(items[cur]); $('fFermer').onclick = fermer; const n = d => () => ouvrir((cur + d + items.length) % items.length, true); $('fPrec').onclick = n(-1); $('fSuiv').onclick = n(1);
  if (items.length < 2) { $('fPrec').hidden = $('fSuiv').hidden = true; document.querySelector('.haut nav a').href = '#convoyeur'; }
  $('lgOuvrir').onclick = () => ouvrir(lgi); $('cSortir').onclick = sortir; $('cOrdi').onclick = () => taille(false); $('cTel').onclick = () => taille(true); $('cCopier').onclick = () => copier(items[cur]);
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('cabine').hidden) sortir(); else if (envers) tourner(false); else fermer(); } if (cur >= 0 && $('cabine').hidden && document.activeElement !== $('fPrompt')) { if (e.key === 'ArrowRight') $('fSuiv').click(); if (e.key === 'ArrowLeft') $('fPrec').click(); }
    if (e.key === 'Tab' && cur >= 0) { const box = $('cabine').hidden ? $('fiche') : $('cabine'), F = [...box.querySelectorAll('button,a[href],pre')].filter(x => !x.disabled && x.offsetParent), a = F[0], z = F[F.length - 1]; if (e.shiftKey && (document.activeElement === a || document.activeElement === $('fNom'))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
  let rl = innerWidth; addEventListener('resize', () => { S?.resize(); enseigne(); if (innerWidth !== rl || !mob()) { rl = innerWidth; poser(); } });
  if (!S) return; const gl = $('gl'); addEventListener('pointermove', e => { S.pointer(e.clientX, e.clientY, e.pointerType !== 'touch' || S.ptr.on); vise = 2; }, { passive: true }); addEventListener('pointerdown', e => { S.ptr.on = false; S.pointer(e.clientX, e.clientY); }, { passive: true });
  gl.addEventListener('click', e => { S.pointer(e.clientX, e.clientY); const g = S.pick(); if (cur >= 0) { if (g && g === S.selG) { if (items[cur].pret) tourner(!envers); } else fermer(); } else if (g && scrollY > innerHeight * .1 && scrollY < $('toile').offsetTop) ouvrir(g.item); else if (g && scrollY <= innerHeight * .1) ouvrir(g.item); });
}
async function demarrer() {
  try { await lire(); } catch { $('liste').innerHTML = '<li>La liste n’a pas pu être chargée. Rechargez la page.</li>'; body.classList.remove('charge'); return; }
  liste(); await Promise.all([document.fonts.load('60px Kumar'), document.fonts.load('500 30px Familjen')]); enseigne(); poser();
  await Promise.all(items.map(async (p, i) => { let c = null; if (p.pret) c = await image(p.tissu ? p.tissu.f : p.apercu); p.img = c; if (!c) c = ecru(p); p.tex = tex(c); p.tag = tex(ticket(i)); p.vues = [{ w: p.w, h: p.h, tex: p.tex }];
    if (c === p.img && items.length < 7) for (const [v, im] of await Promise.all((p.tissu?.vues || []).map(async v => [v, await image(v.f)]))) if (im) p.vues.push({ w: v.l, h: v.h, tex: tex(im) }); }));
  // peu de pièces : des coupons unis, teints à leurs couleurs, remplissent le portant
  if (items.reduce((s, p) => s + p.vues.length, 0) < 5) for (const p of items) for (const [j, c] of (p.couleurs || ['#ede9de', INK, RED]).slice(0, 2).entries()) p.vues.push({ w: j ? 1.1 : .9, h: j ? 1.2 : 1.5, tex: tex(uni(c)) });
  poser();
  try {
    S = new Scene($('gl'), items); S.calm = calm; window.__S = S; S.setView('hero', 'hero', 0);
    V = Math.max(0, items.findIndex(p => p.slug === 'arrache' && p.pret)); if (!items[V].pret) V = Math.max(0, items.findIndex(p => p.pret)); tisse = V; const p0 = items[V], t0 = p0.pret ? await promptDe(p0) : ''; S.feuille = tex(feuille(t0 || 'Crée un portfolio sur une seule page. ' + items.map(p => p.nom + '. ' + p.description).join(' '))); S.tu.uText.value = S.feuille;
    // la grande toile est au format écran : on y met l'aperçu entier
    Promise.all(items.map(async p => { if (!p.pret) return; const im = await image(p.apercu); if (im) { p.tex2 = tex(im); if (p === items[V]) S.tu.uB.value = p.tex2; } })); S.tu.uA.value = S.tu.uB.value = items[V].tex;
    S.updateCamera(.016); S.place(.016); await S.r.compileAsync(S.sc, S.cam);
  } catch (e) { console.warn('Pas de 3D :', e); S = null; html.classList.add('plat'); }
  evenements(); body.classList.remove('charge');
  if (S) {
    S.kRate = 1.9; setTimeout(() => S.kRate = 5.5, 2600); if (calm) S.st.k = -1.3; let last = performance.now();
    const tour = now => { requestAnimationFrame(tour); if (window.__stop || document.hidden) { last = now; return; } const ms = now - last; last = now; pasTemps(ms / 1000); if (ms < 200) S.govern(ms); }; requestAnimationFrame(tour);
  }
  const m = location.hash.match(/^#\/(.+)/); if (m) { const i = items.findIndex(p => p.slug === m[1]); if (i >= 0) ouvrir(i); }
  if (S) (window.requestIdleCallback || setTimeout)(() => S.drawCurtain($('voile'))); window.__pret = true;
}
function pasTemps(dt) {
  dt = Math.min(dt, .05); if (anim) { anim.t = Math.min(1, anim.t + dt / anim.d); const e = anim.t; S.curtain = anim.a + (anim.b - anim.a) * (e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2); if (anim.t >= 1) { const r = anim.res; anim = null; r(); } }
  if (body.classList.contains('rideau')) S.drawCurtain($('voile')); if (S.pause) return;
  suivre(); retisser(dt); S.frame(dt); if (vise && --vise === 0) $('gl').classList.toggle('main', !!S.pick());
}
window.__pas = pasTemps;
demarrer();
