/* Neurones Obtura : le défilement devient un voyage le long de l'axone. */
import * as G from './geo.js?v=4';
import { createScene } from './scene.js?v=4';
import { build, cv, A, PROJETS } from './monde.js?v=4';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const { add, sub, mix, len, norm } = G, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
const canvas = $('#c'), veil = $('#veil'), run = $('#run');

/* ---- textes : une étincelle par lettre (titres) ou par mot ---- */
for (const p of $$('.p')) {
  const cut = (el, by) => { const t = el.textContent; el.setAttribute('aria-label', t); if (!/^H/.test(el.tagName)) { el.setAttribute('role', 'text'); } el.innerHTML = t.split(' ').map(w => `<span aria-hidden="true" style="display:inline-block">${(by ? [...w] : [w]).map(c => `<span class="x" style="--t:${(Math.random() * (by ? .5 : .55) + (by ? 0 : .15)).toFixed(2)}s">${c}</span>`).join('')}</span>`).join(' '); };
  p.querySelectorAll('h1,h2,h3').forEach(e => cut(e, true)); p.querySelectorAll(':scope > p:not(.row):not(.foot), li').forEach(e => cut(e, false)); p.querySelectorAll('.row, form, .foot').forEach(e => e.classList.add('z'));
}
const panels = Object.fromEntries($$('.p').map(e => [e.dataset.p, e]));

/* ---- les étapes : position, cible, longueur de défilement jusqu'à la suivante ---- */
let ST = [], names = {}, starts = [], total = 0, vh = innerHeight, vert = false;
function plan(W) {
  vert = innerWidth / innerHeight < 1; const P = cv.pos, X = vert ? 0 : -.3, Y = vert ? .34 : .1, k = vert ? 1.12 : 1; ST = [];
  const st = (name, vhs, o) => { names[name] = ST.length; ST.push({ name, L: vhs, sx: X, sy: Y, text: 1, sig: (o.a ?? 0) + 8, ...o, focus: o.focus ?? len(sub(o.look, o.pos)) }); };
  const fly = (a, vhs, u = 1.25, s = .7) => ST.push({ L: vhs, a, pos: P(a, u, s), look: P(a + 8, .2, 0), sx: 0, sy: 0, text: 0, focus: 7, sig: a + 8 });
  st('home', 1, { pos: [0, 0, vert ? 13.5 : 14.5], look: [0, 0, 0], sx: 0, sy: vert ? .12 : 0, a: -30, text: vert ? .85 : .85 });
  ST.push({ L: .8, a: -4, pos: [2.6, -2.6, 5.2], look: [1.7, -3.2, 0], sx: 0, sy: 0, text: 0, focus: 5, sig: 3 });
  fly(9, .8, 1.3, -.6);
  st('projets', 1.2, { a: A.intro, pos: P(A.intro - 12.5 * k, 2.8, -1), look: W.nProj });
  for (let i = 0; i < PROJETS; i++) { const m = W.images[i]; st('p' + i, i === PROJETS - 1 ? 1 : .72, { a: A.p(i) - 4, img: i, pos: add(m.c, m.z, 6.1 * (vert ? 1.08 : 1)), look: m.c, sy: vert ? .3 : .12 }); }
  st('services', 1.1, { a: A.svc, pos: P(A.svc - 12 * k, 2.4, .5), look: W.nSvc });
  let s = A.s(0), f = cv.frame(s); st('s0', 1.1, { a: s, pos: P(s - (vert ? 9.8 : 13.5), 4.6, 0), look: add(add(W.g0, f.u, 4.3), f.s, -3.2) });
  s = A.s(1); f = cv.frame(s); st('s1', 1.1, { a: s, pos: add(add(W.d0, f.t, -14.5 * k), f.u, 3.6), look: add(W.d0, f.u, 3.6) });
  s = A.s(2); st('s2', 1.1, { a: s, pos: P(s - 8.5, 1.9, 3.3), look: P(s + 1, 0, 0), focus: 9 });
  s = A.s(3); st('s3', 1, { a: s, pos: P(s - 11.5 * k, 3.6, 0), look: W.astro });
  s = A.team; f = W.teamF; const side = (c, d, u, t = 0) => add(add(add(c, f.s, d), f.u, u), f.t, t);
  st('equipe', 1, { a: s, sy: vert ? .34 : .16, sx: vert ? 0 : -.24, pos: side(W.syn, vert ? 21 : 18.5, .6), look: side(W.syn, 0, .35) });
  st('gabriel', .9, { a: s - 6, sy: vert ? .34 : .14, pos: side(W.gab, 7.6 * k, .35, 6.4 * k), look: side(W.gab, 0, .1) });
  st('arthur', .9, { a: s + 6, sy: vert ? .34 : .14, sx: vert ? 0 : -.24, pos: side(W.art, 7.6 * k, .35, -6.4 * k), look: side(W.art, 0, .1) });
  const a0 = s + 24, a1 = cv.L - 22; fly(a0, .8); fly((a0 + a1) / 2, .8, 1.4, -.7); fly(a1, .9, 1.6, .8);
  st('contact', .35, { a: cv.L - 4, pos: vert ? [-2.6, .6, 16.5] : [-4.4, 1, 11.6], look: [0, 0, 0], sx: vert ? 0 : -.36, sy: vert ? .6 : .04, sig: cv.L + 14 });
  starts = []; total = 0; for (const x of ST) { starts.push(total); total += x.L; } run.style.height = (total * vh + 0) + 'px';
}
const yOf = i => Math.round(starts[i] * vh * total / total * ((total * vh - vh) / ((total - ST[ST.length - 1].L) * vh)));
const pOf = y => { const last = ST.length - 1, T = clamp(y / Math.max(1, total * vh - vh)) * starts[last]; let i = 0; while (i < last - 1 && starts[i + 1] <= T) i++; return i + clamp((T - starts[i]) / (starts[i + 1] - starts[i])); };

/* ---- trajectoire lisse entre les étapes ---- */
const her = (k, i, t) => { const g = j => ST[clamp(j, 0, ST.length - 1)], v = j => g(j)[k], one = (a, b, c, d) => { const m1 = (c - a) * .42, m2 = (d - b) * .42, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c + (t3 - t2) * m2; }; const [a, b, c, d] = [v(i - 1), v(i), v(i + 1), v(i + 2)]; return Array.isArray(b) ? b.map((_, n) => one(a[n], b[n], c[n], d[n])) : one(a, b, c, d); };
const lin = (k, i, t) => ST[i][k] + (ST[Math.min(ST.length - 1, i + 1)][k] - ST[i][k]) * t;

let S, W, cur = 0, goal = 0, active = null, hov = -1, waveT = -1, waveP = [0, 0, 0], t = 0, born = 0, mouse = [0, 0], mt = [0, 0], mOn = 0, mSeen = false, sect = '', par = [0, 0], frozen = null;
function view(p) {
  const i = Math.min(ST.length - 2, Math.floor(p)), u = p - i, e = u * .22 + ss(u) * .78;
  const v = { pos: her('pos', i, e), look: her('look', i, e), sx: lin('sx', i, e), sy: lin('sy', i, e), text: lin('text', i, e), tall: 1 + .3 * ss(1 - Math.abs(p - names.equipe - 1) / 1.8) + .55 * ss((p - names.contact + .7) / .7), focus: Math.max(3, lin('focus', i, e)), sig: lin('sig', i, e) };
  const near = Math.round(p), n = ST[near], d = Math.abs(p - near);
  /* la caméra respire et suit à peine la souris */
  const f = norm(sub(v.look, v.pos)), r = norm(G.cross(f, [0, 1, 0])), up = G.cross(r, f), D = Math.min(1, v.focus / 10);
  if (!calm) { v.pos = add(add(v.pos, r, (par[0] * .7 + Math.sin(t * .31) * .12) * D), up, (par[1] * .45 + Math.sin(t * .23 + 1) * .1) * D); }
  const ahead = ST[Math.min(ST.length - 1, i + 1)], turn = G.cross(norm(sub(ST[i].look, ST[i].pos)), norm(sub(ahead.look, ahead.pos)))[1]; v.roll = calm ? 0 : -turn * .16 * Math.sin(Math.PI * u);
  const x = (((t * 24) % 64) / 24), beat = calm ? 0 : Math.exp(-x * 6.5) + (x > .3 ? .6 * Math.exp(-(x - .3) * 6.5) : 0);
  v.flash = .1 + beat * .55; v.pulse = 1 + beat * .035; v.beat = t * 24;
  if (n.name === 's2' && d < .5 && !calm) v.sig += (((t * 24) % 40) - 22) * ss((.5 - d) * 4); if (n.name === 'equipe' && d < .5 && !calm) v.sig += (((t * 11) % 34) - 25) * ss((.5 - d) * 4);
  v.open = W.images.map((m, k) => { const j = names['p' + k]; return ss(1.45 - Math.abs(p - j) * 1.9); });
  W.grow.grow = 1.2 + 17 * ss((p - names.services - .15) / 1.15);
  return Object.assign(v, { t, mouse, mOn, calm: calm ? 0 : 1, wave: waveT < 0 ? [0, 0, 0, 0] : [...waveP, waveT], hov, solid: ss(born / 1.4), grow: born > 3.4 ? 1e4 : 34 * Math.pow(born / 3.4, 1.7), exp: 1 });
}
function show(p) {
  const n = Math.round(p), s = ST[n], name = s.name && Math.abs(p - n) < .33 && born > 1.1 ? s.name : null;
  if (name !== active) { if (active) panels[active].classList.remove('on'); if (name) panels[name].classList.add('on'); active = name; }
  const k = p < names.projets - .6 ? 'home' : p < names.services - .5 ? 'projets' : p < names.equipe - .5 ? 'services' : p < names.contact - 1.5 ? 'equipe' : 'contact';
  if (k !== sect) { sect = k; $$('nav a').forEach(a => { const on = a.dataset.go === k; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); if (born > 1) history.replaceState(null, '', k === 'home' ? location.pathname : '#' + k); }
}
function go(name) { const i = names[name]; if (i == null) return; const far = Math.abs(cur - i) > 1.2;
  if (!far && !calm) { scrollTo({ top: yOf(i), behavior: 'smooth' }); return; }
  veil.classList.add('jump'); veil.classList.remove('off'); setTimeout(() => { scrollTo({ top: yOf(i), behavior: 'instant' }); cur = goal = i; if (S) veil.classList.add('off'); setTimeout(() => veil.classList.remove('jump'), 400); }, 240); }

/* ---- boucle ---- */
let last = 0, acc = 0, cnt = 0, slow = 0, minS = .62;
function frame(now) {
  requestAnimationFrame(frame); if (frozen !== null || document.hidden) { last = now; return; }
  const raw = now - last, dt = Math.min(.05, raw / 1000); last = now; step(dt);
  if (raw < 200 && born > 4) { cnt++; if (raw > 21) slow++; if (cnt >= 70) { if (slow > 35 && S.scale > minS) S.resize(Math.max(minS, S.scale * .85)); else if (slow > 35 && S.reach > 30) S.reach *= .8; cnt = slow = 0; } }
}
function step(dt) {
  t += dt; born += dt; goal = pOf(scrollY); if (calm) goal = Math.round(goal);
  cur = calm ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 5.2)); if (Math.abs(goal - cur) < 1e-4) cur = goal;
  for (const k of [0, 1]) { mouse[k] += (mt[k] - mouse[k]) * (1 - Math.exp(-dt * 12)); par[k] += (mt[k] - par[k]) * (1 - Math.exp(-dt * 1.8)); } mOn += ((mSeen && !touch ? 1 : 0) - mOn) * (1 - Math.exp(-dt * 4));
  if (waveT >= 0) { waveT += dt * 24; if (waveT > 80) waveT = -1; }
  show(cur); S.render(view(cur)); const i = ST[Math.round(cur)].img; for (const j of [-1, 0, 1, 2]) if (i != null) S.need(i + j);
}
const hit = (x, y) => { const s = ST[Math.round(cur)]; if (!s || s.img == null || Math.abs(cur - Math.round(cur)) > .33) return -1; const m = W.images[s.img], a = S.project(add(add(m.c, m.x, -m.w), m.y, m.h)), b = S.project(add(add(m.c, m.x, m.w), m.y, -m.h)); return x > a[0] && x < b[0] && y < a[1] && y > b[1] ? s.img : -1; };
const ndc = e => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / canvas.clientHeight * 2];
function listen() {
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mt = ndc(e); if (!mSeen) { mouse = [...mt]; mSeen = true; } hov = e.target === canvas ? hit(...mt) : -1; canvas.classList.toggle('hot', hov >= 0); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mSeen = false; hov = -1; });
  canvas.addEventListener('click', e => { const p = ndc(e), h = hit(...p); if (h >= 0) { panels['p' + h].querySelector('a').click(); return; } waveP = S.at(p[0], p[1], Math.min(12, ST[Math.round(cur)].focus)); waveT = .01; });
  let w0 = innerWidth; addEventListener('resize', () => { if (innerWidth === w0 && touch) return; w0 = innerWidth; const p = cur; vh = innerHeight; plan(W); S.resize(); const i = Math.floor(p); scrollTo({ top: yOf(i) + (p - i) * ((yOf(Math.min(ST.length - 1, i + 1))) - yOf(i)), behavior: 'instant' }); });
  document.addEventListener('focusin', e => { const p = e.target.closest?.('.p'); if (p && p.dataset.p !== active && names[p.dataset.p] != null) go(p.dataset.p); });
}
document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a && S) { e.preventDefault(); go(a.dataset.go); } });
$('#f').addEventListener('submit', e => { e.preventDefault(); const d = new FormData(e.target), nom = d.get('nom').trim(), act = d.get('act').trim(); waveP = [0, 0, 0]; waveT = .01;
  const body = `Bonjour,\n\nMon projet : ${d.get('t')}.${act ? `\nMon activité : ${act}` : ''}\n\n${nom || ''}`; setTimeout(() => { location.href = `mailto:contact@obturastudio.fr?subject=${encodeURIComponent(d.get('t') + (nom ? ', ' + nom : ''))}&body=${encodeURIComponent(body)}`; }, calm ? 0 : 650); });

(async () => {
  try {
    history.scrollRestoration = 'manual'; await document.fonts.load('300 40px "Red Rose"').catch(() => 0);
    const small = Math.min(innerWidth, innerHeight) < 640, q = small ? .5 : (navigator.hardwareConcurrency || 8) < 6 ? .72 : 1;
    S = await createScene(canvas, { q, dpr: Math.min(devicePixelRatio || 1, small || touch ? 1.5 : 1.6), build }); W = S.world; plan(W); listen();
    const h = { projets: 'projets', services: 'services', equipe: 'equipe', contact: 'contact' }[location.hash.slice(1)]; if (h) { scrollTo(0, yOf(names[h])); cur = goal = names[h]; }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });
    if (calm) born = 9; requestAnimationFrame(x => { last = x; frame(x); }); veil.classList.add('off', 'done');
    window.__neurones = { S, names, ST, stats: S.stats, freeze: () => { frozen = 1; }, shot: (p, time = 20, m) => { frozen = 1; t = time; born = 20; cur = p; mSeen = false; mOn = m ? 1 : 0; if (m) { mouse = m; } show(p); const v = view(p); v.still = 1; S.render(v); } };
  } catch (e) { console.error(e); document.documentElement.classList.add('plain'); }
})();
