/* Pages du site Obtura (suite) : transitions entre les pages, menu, curseur, progression, apparitions.
   Les animations des sections sont créées par ../anim/core.js. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = () => root.classList.contains('calm');
  const S = window.SFX || { tick() {}, whoosh() {}, pop() {}, hover() {} };

  /* ---------- Transitions entre les pages : 6 styles, tirés au hasard ---------- */
  const tr = document.createElement('div'); tr.className = 'tr'; tr.setAttribute('aria-hidden', 'true'); document.body.appendChild(tr);
  const KINDS = ['rideau', 'cercle', 'bandes', 'pixels', 'diagonale', 'volets'];
  const W = () => innerWidth, H = () => innerHeight;
  function build(kind, x = W() / 2, y = H() / 2) {
    tr.innerHTML = ''; const els = [];
    if (kind === 'rideau') { const e = document.createElement('i'); e.style.cssText = 'inset:0'; tr.appendChild(e); els.push(e); }
    if (kind === 'cercle') { const e = document.createElement('i'); e.style.cssText = 'inset:0'; e.dataset.x = x; e.dataset.y = y; tr.appendChild(e); els.push(e); }
    if (kind === 'bandes') for (let i = 0; i < 6; i++) { const e = document.createElement('i'); e.style.cssText = `left:${i * 100 / 6}%;top:0;width:${100 / 6 + .3}%;height:100%`; tr.appendChild(e); els.push(e); }
    if (kind === 'volets') for (let i = 0; i < 6; i++) { const e = document.createElement('i'); e.style.cssText = `left:0;top:${i * 100 / 6}%;width:100%;height:${100 / 6 + .3}%`; tr.appendChild(e); els.push(e); }
    if (kind === 'pixels') { const n = 10, m = Math.ceil(n * H() / W()); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const e = document.createElement('i'); e.style.cssText = `left:${i * 100 / n}%;top:${j * 100 / m}%;width:${100 / n + .2}%;height:${100 / m + .2}%`; e.dataset.r = Math.random(); tr.appendChild(e); els.push(e); } }
    if (kind === 'diagonale') { const e = document.createElement('i'); e.style.cssText = 'left:-50%;top:-50%;width:200%;height:200%'; tr.appendChild(e); els.push(e); }
    const lbl = document.createElement('div'); lbl.className = 'lbl'; lbl.textContent = 'Obtura'; tr.appendChild(lbl);
    return { els, lbl };
  }
  function anim(kind, dir, x, y) {   // dir 1 = couvrir, -1 = découvrir
    const { els, lbl } = build(kind, x, y), D = 650, E = 'cubic-bezier(.7,0,.3,1)', R = Math.hypot(W(), H());
    const kf = (e, i) => {
      if (kind === 'rideau') return [{ transform: 'translateY(100%)', borderRadius: '50% 50% 0 0 / 14vh 14vh 0 0' }, { transform: 'none', borderRadius: '0' }];
      if (kind === 'cercle') return [{ clipPath: `circle(0px at ${e.dataset.x}px ${e.dataset.y}px)` }, { clipPath: `circle(${R}px at ${e.dataset.x}px ${e.dataset.y}px)` }];
      if (kind === 'bandes') return [{ transform: 'scaleY(0)', transformOrigin: 'bottom' }, { transform: 'scaleY(1)', transformOrigin: 'bottom' }];
      if (kind === 'volets') return [{ transform: 'scaleX(0)', transformOrigin: i % 2 ? 'right' : 'left' }, { transform: 'scaleX(1)', transformOrigin: i % 2 ? 'right' : 'left' }];
      if (kind === 'pixels') return [{ opacity: 0 }, { opacity: 1 }];
      if (kind === 'diagonale') return [{ transform: 'translate(-100%,100%) rotate(-30deg)' }, { transform: 'rotate(-30deg)' }];
    };
    const delay = (e, i) => kind === 'bandes' || kind === 'volets' ? i * 55 : kind === 'pixels' ? +e.dataset.r * 420 : 0;
    const ps = els.map((e, i) => { const k = kf(e, i); return e.animate(dir > 0 ? k : k.slice().reverse(), { duration: kind === 'pixels' ? 200 : D, delay: delay(e, i), easing: E, fill: 'both' }).finished; });
    lbl.animate(dir > 0 ? [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-30px)' }], { duration: 400, delay: dir > 0 ? 350 : 0, fill: 'both' });
    return Promise.all(ps);
  }
  // arrivée : si on vient d'une autre page du site, on découvre la page
  let inc = null; try { inc = JSON.parse(sessionStorage.getItem('obtura-tr') || 'null'); sessionStorage.removeItem('obtura-tr'); } catch (e) {}
  const ready = () => { $('.s-hero')?.classList.add('in'); };
  if (inc && !calm()) { anim(inc.k, -1, inc.x, inc.y).then(() => { tr.innerHTML = ''; }); root.classList.remove('tr-in'); setTimeout(ready, 380); }
  else { root.classList.remove('tr-in'); requestAnimationFrame(() => requestAnimationFrame(ready)); }
  // départ : on intercepte les liens vers les autres pages
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href); if (url.origin !== location.origin || url.pathname === location.pathname || !/\.html$|\/$/.test(url.pathname) || url.protocol === 'mailto:') return;
    e.preventDefault(); root.classList.remove('menu-open'); if (calm()) { location.href = a.href; return; }
    const k = KINDS[Math.floor(Math.random() * KINDS.length)]; S.whoosh();
    try { sessionStorage.setItem('obtura-tr', JSON.stringify({ k, x: e.clientX, y: e.clientY })); } catch (er) {}
    anim(k, 1, e.clientX, e.clientY).then(() => { location.href = a.href; });
  });
  addEventListener('pageshow', e => { if (e.persisted) tr.innerHTML = ''; });   // retour arrière : on nettoie

  /* ---------- Titre en lettres ---------- */
  $$('.s-title').forEach(t => { let i = 0; const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; } const wd = document.createElement('span'); wd.className = 'wd';
        [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.setProperty('--d', (.1 + i++ * .04) + 's'); wd.appendChild(s); }); f.appendChild(wd); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); walk(t); });

  /* ---------- Menu : surbrillance, page active, menu plein écran ---------- */
  const pill = $('.s-pill'), hl = pill && pill.querySelector('.hl'); const here = location.pathname.split('/').pop() || 'index.html';
  $$('.s-pill a').forEach(a => { if (a.getAttribute('href').endsWith(here)) a.classList.add('on');
    a.addEventListener('pointerenter', () => { if (!hl) return; hl.style.width = a.offsetWidth + 'px'; hl.style.transform = `translateX(${a.offsetLeft - pill.scrollLeft}px)`; hl.style.opacity = 1; }); });
  pill && pill.addEventListener('pointerleave', () => { hl.style.opacity = 0; });
  const mb = $('#s-menu'); mb && mb.addEventListener('click', () => { root.classList.toggle('menu-open'); S.whoosh(); });
  $$('.s-cur a').forEach((a, i) => a.style.setProperty('--i', i));
  addEventListener('keydown', e => { if (e.key === 'Escape') root.classList.remove('menu-open'); });

  /* ---------- Apparition des sections ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.blk').forEach(b => io.observe(b));

  /* ---------- Curseur, progression, bandeaux, barre qui se cache ---------- */
  const dot = document.createElement('div'); dot.className = 's-dot'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot);
  const prog = document.createElement('div'); prog.className = 's-prog'; prog.setAttribute('aria-hidden', 'true'); document.body.appendChild(prog);
  let mx = -50, my = -50, dx = -50, dy = -50; addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener('pointerover', e => dot.classList.toggle('link', !!e.target.closest('a, button, input, [data-demo]')));
  const bands = $$('.s-band div'); bands.forEach(b => b.innerHTML += b.innerHTML); const bar = $('.s-bar');
  let lastY = scrollY, vel = 0, bx = 0, last = performance.now();
  (function loop(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; const y = scrollY, d = y - lastY; lastY = y; vel += (d - vel) * .12;
    prog.style.transform = `scaleX(${Math.min(1, y / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4)})`;
    if (Math.abs(d) > 4 && bar) bar.classList.toggle('hide', d > 0 && y > innerHeight * .8);
    const k = 1 - Math.pow(.0005, dt); dx += (mx - dx) * k; dy += (my - dy) * k; dot.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0)`;
    if (!calm()) { bx -= (1 + Math.abs(vel) * .4) * 60 * dt; bands.forEach((b, i) => { const half = b.scrollWidth / 2; const x = ((bx * (i % 2 ? -1 : 1)) % half + half) % half - half; b.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-10, Math.min(10, -vel * .25))}deg)`; }); }
    requestAnimationFrame(loop); })(last);
})();
