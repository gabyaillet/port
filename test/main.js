/* Obtura Studio, version « test » 2 : les animations.
   Règles tirées de la recherche : on n'anime que transform et opacity (bon pour la fluidité et le score Google « INP »),
   une seule boucle requestAnimationFrame, rien de lourd au chargement, et tout se coupe avec le bouton « Animations »
   ou le réglage « moins d'animations » de l'appareil. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const calm = () => root.classList.contains('calm');

  /* ---------- Bouton « Animations » (gardé d'une visite à l'autre) ---------- */
  const mBtn = $('#motion-btn');
  const syncBtn = () => { mBtn.setAttribute('aria-pressed', String(!calm())); mBtn.title = calm() ? 'Activer les animations' : 'Couper les animations'; };
  syncBtn();
  mBtn.addEventListener('click', () => { root.classList.toggle('calm'); try { localStorage.setItem('obtura-motion', calm() ? 'off' : 'on'); } catch (e) {} syncBtn(); });

  /* ---------- Apparitions ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => $('.hero').classList.add('in')));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal:not(.hero .reveal), .contact-title, .wrow, .sec-head, .person').forEach(el => io.observe(el));

  /* ---------- Services : une ligne ouverte à la fois ---------- */
  const items = $$('.serv-item');
  const openItem = it => items.forEach(x => { const o = x === it && !x.classList.contains('open'); x.classList.toggle('open', o); x.querySelector('.serv-row').setAttribute('aria-expanded', String(o)); });
  items.forEach(it => it.querySelector('.serv-row').addEventListener('click', () => openItem(it)));
  openItem(items[0]);

  /* ---------- Manifeste : découpe en mots ---------- */
  const words = [];
  (function split(node) { [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { const w = document.createElement('span'); w.className = 'w'; w.textContent = t; f.appendChild(w); words.push(w); } }); c.replaceWith(f); }
    else split(c); }); })($('#words'));

  /* ---------- Pied de page : lettres ---------- */
  const fw = $('#foot-word'), letters = [...fw.textContent].map(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; return s; });
  fw.textContent = ''; letters.forEach(s => fw.appendChild(s));
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect(); if (calm()) return;
    letters.forEach((s, i) => s.animate([{ transform: 'translateY(60%) rotate(8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1000, delay: i * 60, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' })); }), { threshold: .3 }).observe(fw);

  /* ---------- Aimants et inclinaison (ordinateur) ---------- */
  if (fine) {
    $$('.magnet').forEach(b => {
      b.addEventListener('pointermove', e => { if (calm()) return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .25).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => { if (calm()) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(1100px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-4px)`; });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  /* ---------- Projets : l'aperçu suit la souris et penche avec la vitesse ---------- */
  const prev = $('#preview'), prevIn = $('#preview-in'), rows = $$('.wrow');
  let px = 0, py = 0, tx = 0, ty = 0, pv = 0, curImg = '';
  if (fine) {
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    rows.forEach(r => {
      r.addEventListener('pointerenter', e => {
        if (calm()) return; const src = r.dataset.img || 'soon';
        if (!prev.classList.contains('on')) { px = e.clientX; py = e.clientY; }
        if (src !== curImg) { curImg = src;
          [...prevIn.children].forEach(o => { o.classList.add('old'); setTimeout(() => o.remove(), 500); });
          const n = src === 'soon' ? Object.assign(document.createElement('div'), { className: 'soon' }) : Object.assign(new Image(), { src, alt: '' });
          n.classList.add('old'); prevIn.appendChild(n); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('old'))); }
        prev.classList.add('on');
      });
    });
    $('.wlist').addEventListener('pointerleave', () => prev.classList.remove('on'));
  }

  /* ---------- La boucle ---------- */
  const top = $('#top'), bar = $('#progress'), band = $('#band'), steps = $$('.step');
  band.innerHTML += band.innerHTML;   // en double, pour une boucle sans fin
  let lastY = scrollY, vel = 0, bx = 0, lastN = -1;
  function frame() {
    const y = scrollY, H = innerHeight, max = root.scrollHeight - H, dy = y - lastY; lastY = y; vel = lerp(vel, dy, .1);
    bar.style.transform = `scaleX(${clamp(y / Math.max(1, max)).toFixed(4)})`;
    top.classList.toggle('solid', y > 30);
    if (Math.abs(dy) > 3) top.classList.toggle('hide', dy > 0 && y > H * .7);
    if (!calm()) {
      // bandeau : avance tout seul, plus vite quand on défile
      const half = band.scrollWidth / 2; bx -= .6 + Math.abs(vel) * .35; if (bx < -half) bx += half;
      band.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      // manifeste : les mots s'allument au fil de la lecture
      const r = $('#words').getBoundingClientRect(), p = clamp((H * .82 - r.top) / (r.height + H * .3)), n = Math.round(p * words.length * 1.1 * 40) / 40;
      if (n !== lastN) { lastN = n; words.forEach((w, i) => { w.style.opacity = (.14 + .86 * clamp(n - i)).toFixed(2); }); }
      // méthode : la carte recouverte recule un peu
      steps.forEach((s, i) => { const nx = steps[i + 1]; if (!nx) return; const a = s.getBoundingClientRect(), b = nx.getBoundingClientRect();
        const k = clamp((a.bottom - b.top) / a.height); s.style.transform = k > 0 ? `scale(${(1 - k * .06).toFixed(4)})` : ''; s.style.opacity = (1 - k * .35).toFixed(3); });
      // aperçu des projets
      if (fine && prev.classList.contains('on')) { const ox = px; px = lerp(px, tx, .14); py = lerp(py, ty, .14); pv = lerp(pv, px - ox, .2);
        prev.style.transform = `translate3d(${(px + 24).toFixed(1)}px, ${(py - prev.offsetHeight / 2).toFixed(1)}px, 0) rotate(${clamp(pv * .4, -10, 10).toFixed(2)}deg)`; }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
