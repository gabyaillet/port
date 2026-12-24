/* Catalogue d'animations Obtura : le moteur commun.
   Chaque démo s'enregistre dans DEMOS[nom] = (scène) => tick | { tick, replay } | rien.
   Une démo n'est créée qu'à sa première apparition à l'écran, et sa fonction tick ne tourne
   que tant qu'elle est visible : on peut empiler des dizaines d'effets sans ralentir la page. */
(() => {
  const root = document.documentElement;
  // chemins calculés depuis ce fichier : ils marchent depuis le catalogue, les pages du site et la page principale
  const HERE = (document.currentScript && document.currentScript.src) || location.href;
  const IMG = new URL('../../../projets/magasin/img/', HERE).href, CON = new URL('../img/', HERE).href;
  const A = window.A = {
    imgs: ['boutique-obtura', 'ville-2cv', 'boutique-vins', 'particules'].map(n => IMG + n + '.jpg'),
    mats: Array.from({ length: 16 }, (_, i) => IMG + 'matiere/' + String(i + 1).padStart(2, '0') + '.jpg'),
    concepts: Array.from({ length: 6 }, (_, i) => CON + 'concept-' + (i + 1) + '.jpg'),
    clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    lerp: (a, b, t) => a + (b - a) * t,
    rnd: (a, b) => a + Math.random() * (b - a),
    calm: () => root.classList.contains('calm'),
    fine: matchMedia('(hover: hover) and (pointer: fine)').matches,
    h(tag, cls, html, parent) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; },
    img(src, cls, parent) { const i = new Image(); i.src = src; i.alt = ''; i.decoding = 'async'; if (cls) i.className = cls; if (parent) parent.appendChild(i); return i; },
    // découpe en lettres (les mots ne se coupent jamais) ; renvoie la liste des lettres
    chars(el) { const out = []; const walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) { const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
            const wd = A.h('span', 'wd'); [...w].forEach(ch => { const s = A.h('span', 'ch', null, wd); s.textContent = ch; out.push(s); }); f.appendChild(wd); });
          c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); walk(el); return out; },
    words(el) { const out = []; const walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) { const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; } const s = A.h('span', 'wd'); s.textContent = w; out.push(s); f.appendChild(s); });
          c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); walk(el); return out; },
    // position du pointeur dans une scène
    ptr(el) { const p = { x: 0, y: 0, nx: .5, ny: .5, in: false, vx: 0, vy: 0, down: false };
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; p.vx = x - p.x; p.vy = y - p.y; p.x = x; p.y = y; p.nx = x / r.width; p.ny = y / r.height; p.in = true; });
      el.addEventListener('pointerleave', () => { p.in = false; p.down = false; });
      el.addEventListener('pointerdown', () => { p.down = true; }); el.addEventListener('pointerup', () => { p.down = false; });
      return p; },
    size(cv, w, h) { w = Math.round(w); h = Math.round(h); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; return true; } return false; },
    S: window.SFX || { on: false, set() {}, tick() {}, hover() {}, pop() {}, toggle() {}, whoosh() {}, chime() {}, type() {}, holdStart() {}, holdStop() {} },
  };
  window.DEMOS = window.DEMOS || {};

  /* ---------- Préférences : son et animations, partagées avec le site ---------- */
  try { if (localStorage.getItem('obtura-motion') === 'off') root.classList.add('calm'); } catch (e) {}
  document.addEventListener('DOMContentLoaded', () => {
    const sb = document.getElementById('c-sound'), mb = document.getElementById('c-motion');
    const sync = () => { if (sb) sb.classList.toggle('on', A.S.on); if (mb) mb.classList.toggle('on', !A.calm()); };
    sync();
    if (sb) sb.addEventListener('click', () => { A.S.set(!A.S.on); A.S.toggle(A.S.on); sync(); });
    if (mb) mb.addEventListener('click', () => { root.classList.toggle('calm'); try { localStorage.setItem('obtura-motion', A.calm() ? 'off' : 'on'); } catch (e) {} sync(); });
    if (!document.body.hasAttribute('data-core-nosfx')) document.addEventListener('click', e => { if (e.target.closest('a, button') && !e.target.closest('.cat-tools')) A.S.pop(); });
    if (!document.body.hasAttribute('data-core-nosfx')) document.addEventListener('pointerover', e => { const a = e.target.closest('.cat-nav a, .toc a'); if (a && !a.contains(e.relatedTarget)) A.S.hover(); });

    /* ---------- Création paresseuse des démos ---------- */
    const active = new Set(), made = new WeakMap();
    const io = new IntersectionObserver(es => es.forEach(e => {
      const st = e.target;
      if (e.isIntersecting && !made.has(st)) {
        const fn = window.DEMOS[st.dataset.demo]; let r = null;
        try { r = fn ? fn(st) : null; } catch (err) { console.error(st.dataset.demo, err); }
        if (typeof r === 'function') r = { tick: r };
        made.set(st, r || {});
        if (r && r.replay) { const b = A.h('button', 'replay', 'Rejouer', st); b.type = 'button'; b.addEventListener('click', e2 => { e2.stopPropagation(); r.replay(); }); }
        if (!fn) A.h('p', 'hint', 'Démo introuvable : ' + st.dataset.demo, st);
      }
    }), { rootMargin: '200px 0px' });
    // deuxième observateur, sans marge : seule une démo réellement à l'écran tourne et anime son CSS
    const onScreen = new IntersectionObserver(es => es.forEach(e => {
      const st = e.target, r = made.get(st);
      if (r && r.tick) { if (e.isIntersecting) active.add(r); else active.delete(r); }
      if (r && r.visible) r.visible(e.isIntersecting);
      st.classList.toggle('live', e.isIntersecting);   // hors de l'écran, ses animations CSS se mettent en pause
    }), { rootMargin: '0px' });
    document.querySelectorAll('.stage[data-demo]').forEach(s => { io.observe(s); onScreen.observe(s); });
    let last = performance.now(), avg = .016, frame = 0, half = false;
    (function loop(now) { const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now;
      // si les images prennent trop de temps, on ne fait tourner les démos qu'une image sur deux
      avg += (raw - avg) * .05; frame++; half = half ? avg > .015 : avg > .022;
      if (!document.hidden && (!half || frame % 2 === 0)) { const step = half ? Math.min(.1, dt * 2) : dt; active.forEach(r => { try { r.tick(step, now / 1000); } catch (err) { console.error(err); active.delete(r); } }); }
      requestAnimationFrame(loop); })(last);
  });
})();
