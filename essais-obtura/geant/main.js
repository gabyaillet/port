/* Le géant : le défilement fait le tour d'un seul corps immense, au ras de sa peau. */
import { rendu } from './rendu.js?v=1';
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], len = a => Math.hypot(...a), norm = a => mul(a, 1 / (len(a) || 1)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mix = (a, b, t) => add(mul(a, 1 - t), b, t);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, PROJETS = 16;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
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
  const vertical = innerWidth / innerHeight < 1; vert = vertical; const X = vert ? 0 : -.3, Y = vert ? .34 : .08, k = vert ? 1.2 : 1; ST = [];
  const st = (name, vhs, o) => { names[name] = ST.length; ST.push({ name, L: vhs, sx: X, sy: Y, text: .9, ...o, focus: o.focus ?? len(sub(o.look, o.pos)) }); };
  const via = (vhs, pos, look, focus) => ST.push({ L: vhs, pos, look, sx: 0, sy: 0, text: 0, focus: focus ?? len(sub(look, pos)) });
  st('home', 1.1, { pos: vert ? [0, 3.4, 22] : [0, 2.5, 20.4], look: vert ? [-.4, 8.9, 0] : [0, 6.75, 0], sx: vert ? 0 : -.12, sy: vert ? .22 : 0, text: .86, lum: [-3, 14, 10], exp: 1.25 });
  via(.9, [-3.6, 6.2, 6.6], [-2.2, 9.4, 1.2], 5.2);
  st('projets', 1.2, { pos: [4.2, -2.6, 9.4], look: [2, 1.8, 1], sx: vert ? 0 : -.2 });
  for (let i = 0; i < PROJETS; i++) { const m = W.images[i]; st('p' + i, i === PROJETS - 1 ? 1 : .72, { img: i, pos: add(m.c, m.z, 3.05 * (vert ? 1.12 : 1)), look: m.c, sy: vert ? .3 : .12, exp: .8, text: .95, ap: .013 }); }
  via(.8, [-6.5, 2.4, 10], [-3, 4, 0]);
  st('services', 1.1, { pos: mul([-9.5, 1.4, 12.5], k), look: [-4.4, 6, 0] });
  st('s0', 1.1, { pos: [-15.6, 3.6, 8.6 * k], look: [-13.4, 7.4, 0] });
  st('s1', 1.1, { pos: [-11.6, 8.6, 6.4 * k], look: [-12.8, 10.6, -.8] });
  st('s2', 1.1, { pos: [-3.4, 8.2, 5.4 * k], look: [-1.2, 9.4, 1.2] });
  st('s3', 1, { pos: [2.6, -1, 8.4 * k], look: [.4, 1.7, 1] });
  via(.9, [12.5, 3.4, 5.5], [3, 3.5, -3]); via(.9, [12, 4, -9.5], [1, 3, -5]);
  st('equipe', 1, { pos: [0, 1.4, vert ? -23 : -19.6], look: [0, .7, -10], sx: vert ? 0 : -.24, sy: vert ? .3 : .14 });
  st('gabriel', .9, { pos: [-1.7, 1.3, -10.2 - 5.9 * k], look: [-3.3, .8, -10.2], sy: vert ? .34 : .1 });
  st('arthur', .9, { pos: [1.7, 1.3, -10.2 - 5.9 * k], look: [3.3, .8, -10.2], sy: vert ? .34 : .1, sx: vert ? 0 : -.24 });
  via(.8, [10.5, 6.5, -13], [1, 6, -2]); via(.9, [16.5, 8.5, 5], [1, 7, 0]);
  st('contact', .35, { pos: vert ? [1.5, 6, 25] : [3.4, 4.6, 17], look: [-.4, 8.8, 1], sx: vert ? 0 : -.36, sy: vert ? .63 : .02, lum: [-3, 14, 10], exp: 1.2 });
  /* la lumière suit la caméra, haute et un peu de côté, sauf quand une étape choisit la sienne */
  for (const s of ST) { if (/^s\d$/.test(s.name)) s.text = .97; const f = norm(sub(s.look, s.pos)), r = norm(cross(f, [0, 1, 0])), d = len(sub(s.look, s.pos)); s.lum ??= add(add(add(s.look, f, -5 - d * .2), r, -4.5), [0, 1, 0], 7); s.exp ??= 1.1; s.ap ??= .005; }
  starts = []; total = 0; for (const x of ST) { starts.push(total); total += x.L; } run.style.height = (total * vh + 0) + 'px';
}
const yOf = i => Math.round(starts[i] * vh * total / total * ((total * vh - vh) / ((total - ST[ST.length - 1].L) * vh)));
const pOf = y => { const last = ST.length - 1, T = clamp(y / Math.max(1, total * vh - vh)) * starts[last]; let i = 0; while (i < last - 1 && starts[i + 1] <= T) i++; return i + clamp((T - starts[i]) / (starts[i + 1] - starts[i])); };

/* ---- trajectoire lisse entre les étapes ---- */
const her = (k, i, t) => { const g = j => ST[clamp(j, 0, ST.length - 1)], v = j => g(j)[k], one = (a, b, c, d) => { const m1 = (c - a) * .42, m2 = (d - b) * .42, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * c + (t3 - t2) * m2; }; const [a, b, c, d] = [v(i - 1), v(i), v(i + 1), v(i + 2)]; return Array.isArray(b) ? b.map((_, n) => one(a[n], b[n], c[n], d[n])) : one(a, b, c, d); };
const lin = (k, i, t) => ST[i][k] + (ST[Math.min(ST.length - 1, i + 1)][k] - ST[i][k]) * t;

let S, W, cur = 0, goal = 0, active = null, hov = -1, waveT = -1, waveP = [0, 0, 0], t = 0, born = 0, mouse = [0, 0], mt = [0, 0], mOn = 0, mSeen = false, sect = '', par = [0, 0], frozen = null;
/* la distance à la peau, pour que la caméra glisse sur le corps sans jamais y entrer */
const peau = p => { const { G, D, O, h } = W.champ, q = [0, 1, 2].map(i => clamp((p[i] - O[i]) / h, 0, D[i] - 1.001)), a = q.map(Math.floor), [u, v, w] = q.map((x, i) => x - a[i]), g = (x, y, z) => G[a[0] + x + D[0] * (a[1] + y + D[1] * (a[2] + z))], l = (a, b, t) => a + (b - a) * t, o = Math.max(0, ...[0, 1, 2].map(i => Math.abs(p[i] - clamp(p[i], O[i], O[i] + D[i] * h)))); return o + l(l(l(g(0, 0, 0), g(1, 0, 0), u), l(g(0, 1, 0), g(1, 1, 0), u), v), l(l(g(0, 0, 1), g(1, 0, 1), u), l(g(0, 1, 1), g(1, 1, 1), u), v), w); };
const pousse = p => { for (let i = 0; i < 10; i++) { const d = peau(p); if (d > 1) break; const e = .3, n = norm([0, 1, 2].map(k => { const a = [...p], b = [...p]; a[k] += e; b[k] -= e; return peau(a) - peau(b); })); p = add(p, n, (1.02 - d) * .7); } return p; };
function view(p) {
  const i = Math.min(ST.length - 2, Math.floor(p)), u = p - i, e = u * .22 + ss(u) * .78, near = Math.round(p), n = ST[near], d = Math.abs(p - near);
  const v = { pos: her('pos', i, e), look: her('look', i, e), sx: lin('sx', i, e), sy: lin('sy', i, e), text: lin('text', i, e), exp: lin('exp', i, e), ap: lin('ap', i, e), L: mix(ST[i].lum, ST[Math.min(ST.length - 1, i + 1)].lum, e), focus: Math.max(1.6, lin('focus', i, e)) };
  const f = norm(sub(v.look, v.pos)), r = norm(cross(f, [0, 1, 0])), up = cross(r, f), D = Math.min(1, v.focus / 12);
  if (!calm) v.pos = add(add(v.pos, r, (par[0] * .8 + Math.sin(t * .31) * .14) * D), up, (par[1] * .5 + Math.sin(t * .23 + 1) * .12) * D);
  v.pos = pousse(v.pos);
  const ahead = ST[Math.min(ST.length - 1, i + 1)], turn = cross(norm(sub(ST[i].look, ST[i].pos)), norm(sub(ahead.look, ahead.pos)))[1]; v.roll = calm ? 0 : -turn * .14 * Math.sin(Math.PI * u);
  v.open = W.images.map((m, k) => ss(1.45 - Math.abs(p - names['p' + k]) * 1.9)); v.rev = born > 4.2 ? 99 : -9 + 27 * Math.pow(born / 4.2, 1.15);
  return Object.assign(v, { t, mouse, mOn, calm, wave: waveT < 0 ? [0, 0, 0, 0] : [...waveP, waveT], hov });
}
function show(p) {
  const n = Math.round(p), s = ST[n], name = s.name && Math.abs(p - n) < .33 && born > 1.6 ? s.name : null;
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
  if (raw < 200 && born > 4) { cnt++; if (raw > 21) slow++; if (cnt >= 70) { if (slow > 35 && S.scale > minS) S.resize(Math.max(minS, S.scale * .85)); else if (slow > 35 && S.fin > .4) S.fin *= .8; cnt = slow = 0; } }
}
function step(dt) {
  t += dt; born += dt; goal = pOf(scrollY); if (calm) goal = Math.round(goal);
  cur = calm ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 5.2)); if (Math.abs(goal - cur) < 1e-4) cur = goal;
  for (const k of [0, 1]) { mouse[k] += (mt[k] - mouse[k]) * (1 - Math.exp(-dt * 12)); par[k] += (mt[k] - par[k]) * (1 - Math.exp(-dt * 1.8)); } mOn += ((mSeen && !touch ? 1 : 0) - mOn) * (1 - Math.exp(-dt * 4));
  if (waveT >= 0) { waveT += dt * 9; if (waveT > 50) waveT = -1; }
  show(cur); S.draw(view(cur)); const i = ST[Math.round(cur)].img; for (const j of [-1, 0, 1, 2]) if (i != null) S.need(i + j);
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

/* le corps se calcule dans un fil à part ; sans lui, on le calcule ici */
const cultive = q => new Promise((ok, no) => { const ici = () => import('./monde.js?v=1').then(M => M.build(q, location.href)).then(ok, no); try { const w = new Worker(new URL('./atelier.js?v=1', import.meta.url), { type: 'module' }); w.onmessage = e => { w.terminate(); e.data.err ? no(new Error(e.data.err)) : ok(e.data); }; w.onerror = e => { e.preventDefault(); w.terminate(); ici(); }; w.postMessage({ q, base: location.href }); } catch { ici(); } });
(async () => {
  try {
    history.scrollRestoration = 'manual'; const test = document.createElement('canvas').getContext('webgl2'); if (!test) throw new Error('webgl2'); test.getExtension('WEBGL_lose_context')?.loseContext();
    const small = Math.min(innerWidth, innerHeight) < 640, q = small ? .45 : (navigator.hardwareConcurrency || 8) < 6 ? .7 : 1;
    [W] = await Promise.all([cultive(q), document.fonts.load('300 40px "Red Rose"').catch(() => 0)]); const stats = { brins: W.N, morceaux: W.chunks.length }; S = rendu(canvas, W, Math.min(devicePixelRatio || 1, small || touch ? 1.5 : 1.6)); plan(W); listen();
    const h = { projets: 'projets', services: 'services', equipe: 'equipe', contact: 'contact' }[location.hash.slice(1)]; if (h) { scrollTo(0, yOf(names[h])); cur = goal = names[h]; }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });
    if (calm) born = 9; requestAnimationFrame(x => { last = x; frame(x); }); veil.classList.add('off', 'done');
    window.__geant = { S, names, ST, stats, peau, freeze: () => { frozen = 1; }, shot: (p, time = 20, o = {}) => { frozen = 1; t = time; born = o.born ?? 20; cur = p; mSeen = false; mOn = 0; show(p); const v = view(p); v.still = 1; S.draw({ ...v, ...o.v }); return v.pos.map(x => +x.toFixed(2)); } };
  } catch (e) { console.error(e); document.documentElement.classList.add('plain'); }
})();
