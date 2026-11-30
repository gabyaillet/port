/* Page principale : la partie « Toutes les animations ».
   Les sections s'ouvrent en arrivant, la barre des familles suit la lecture, les bandeaux défilent.
   Les animations elles-mêmes sont créées par anim/core.js, seulement quand elles sont visibles. */
(() => {
  const $$ = s => [...document.querySelectorAll(s)];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.wall .blk').forEach(b => io.observe(b));
  const links = $$('.wall-nav a'), chs = links.map(a => document.querySelector(a.getAttribute('href')));
  const nav = document.querySelector('.wall-nav');
  const bands = $$('.wall .s-band div'); bands.forEach(b => { b.innerHTML += b.innerHTML; });
  let lastY = scrollY, vel = 0, bx = 0, last = performance.now(), n = 0;
  (function loop(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now; const y = scrollY; vel += ((y - lastY) - vel) * .12; lastY = y;
    if (++n % 10 === 0) {
      let act = -1; chs.forEach((c, i) => { if (c && c.getBoundingClientRect().top < innerHeight * .35) act = i; });
      links.forEach((a, i) => { const on = i === act; if (on !== a.classList.contains('on')) { a.classList.toggle('on', on); if (on && nav) nav.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); } });
    }
    if (!document.documentElement.classList.contains('calm')) {
      bx -= (1 + Math.abs(vel) * .4) * 60 * dt;
      bands.forEach((b, i) => { const r = b.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return;
        const half = b.scrollWidth / 2, x = ((bx * (i % 2 ? -1 : 1)) % half + half) % half - half;
        b.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-10, Math.min(10, -vel * .25))}deg)`; });
    }
    requestAnimationFrame(loop);
  })(last);
})();
