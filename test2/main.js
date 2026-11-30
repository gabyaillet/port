/* Obtura Studio, test2 : cinq animations seulement.
   1. Le titre monte ligne par ligne à l'arrivée.
   2. La grande image s'ouvre et se recadre au défilement.
   3. Dans la liste des travaux, l'image suit la souris.
   4. L'adresse e-mail : les lettres se soulèvent en vague, un trait bleu se dessine.
   5. L'heure de Nantes, en direct.
   En plus : l'en-tête se cache en descendant et revient en remontant.
   Tout respecte le réglage « moins d'animations » de l'appareil. */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;

  // 1. Arrivée
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));

  // Apparition douce des blocs
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.sec-side, .works, .rows, .steps, .people, .contact > *').forEach(el => { el.classList.add('rv'); io.observe(el); });

  // 5. Heure de Nantes
  const t1 = $('#time'), t2 = $('#time2');
  const tick = () => { const s = new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', second: '2-digit' }); t1.textContent = s.slice(0, 5); t2.textContent = s; };
  tick(); setInterval(tick, 1000);

  // 4. Adresse e-mail en lettres
  const mail = $('#mail'); const txt = mail.textContent; mail.textContent = '';
  [...txt].forEach((ch, i) => { const s = document.createElement('span'); s.className = 'c'; s.textContent = ch; s.style.setProperty('--i', i); mail.appendChild(s); });
  mail.setAttribute('aria-label', txt);

  // 3. Aperçu des travaux
  const peek = $('#peek'), pimg = peek.querySelector('img'); let px = 0, py = 0, tx = 0, ty = 0, vx = 0, on = false;
  if (fine) {
    $$('#works a').forEach(a => a.addEventListener('pointerenter', e => { if (!on) { px = tx = e.clientX; py = ty = e.clientY; } if (pimg.getAttribute('src') !== a.dataset.img) pimg.src = a.dataset.img; on = true; peek.classList.add('on'); }));
    $('#works').addEventListener('pointerleave', () => { on = false; peek.classList.remove('on'); });
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  }

  // 2. Grande image au défilement + boucle commune
  const frame = $('.hero-frame'), fig = $('#hero-img');
  const head = $('.head'); let lastY = scrollY;
  (function loop() {
    const y = scrollY, d = y - lastY; lastY = y; head.classList.toggle('line', y > 20); if (Math.abs(d) > 3) head.classList.toggle('hide', d > 0 && y > 300);
    if (!calm) {
      const r = fig.getBoundingClientRect(), H = innerHeight;
      if (r.top < H && r.bottom > 0) { const k = clamp((H - r.top) / (H * .9)); const e = 1 - Math.pow(1 - k, 3);
        frame.style.setProperty('--c', ((1 - e) * 18).toFixed(2) + '%'); frame.style.setProperty('--s', (1.18 - e * .18).toFixed(4)); }
    }
    {
      if (on) { const ox = px; px = lerp(px, tx, .16); py = lerp(py, ty, .16); vx = lerp(vx, px - ox, .2);
        peek.style.transform = `translate3d(${(px + 28).toFixed(1)}px,${(py - 105).toFixed(1)}px,0) rotate(${clamp(vx * .25, -6, 6).toFixed(2)}deg)`; }
    }
    requestAnimationFrame(loop);
  })();
})();
