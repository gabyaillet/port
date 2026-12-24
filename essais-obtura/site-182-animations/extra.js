/* Ajouts d'après les modèles horizonx : le visuel est recréé, le code est écrit pour Obtura.
   Anneau de texte, bord lumineux, menu rideau, tunnel d'images, cordons de l'équipe,
   trainée d'images et grille lumineuse. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = () => root.classList.contains('calm');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const S = window.SFX || { hover() {}, tick() {}, whoosh() {}, pop() {} };
  const imgs = ['boutique-obtura', 'ville-2cv', 'boutique-vins', 'particules'].map(n => `../../projets/magasin/img/${n}.jpg`)
    .concat(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16'].map(n => `../../projets/magasin/img/matiere/${n}.jpg`));

  /* ---------- Bord lumineux : suit la souris ---------- */
  if (fine) $$('.glow-b').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

  /* ---------- Menu rideau ---------- */
  const mb = $('#menu-btn'), cur = $('#curtain'), curImg = $('#cur-img img');
  $$('.cur-nav a').forEach((a, i) => { a.style.setProperty('--i', i);
    a.addEventListener('pointerenter', () => { curImg.style.opacity = 0; setTimeout(() => { curImg.src = a.dataset.img; curImg.style.opacity = 1; }, 180); S.tick(1 + i * .1); });
    a.addEventListener('click', () => setMenu(false)); });
  function setMenu(open) { root.classList.toggle('menu-open', open); mb.setAttribute('aria-expanded', String(open)); cur.setAttribute('aria-hidden', String(!open)); S.whoosh(); }
  mb.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) setMenu(false); });

  /* ---------- Tunnel d'images ---------- */
  const tunnel = $('#tunnel'), tun = $('#tun'), tunT = $('.tun-t'), tiles = [];
  const DEPTH = 4200, NT = matchMedia('(max-width: 760px)').matches ? 22 : 36;
  for (let i = 0; i < NT; i++) {
    const im = new Image(); im.src = imgs[i % imgs.length]; im.alt = ''; im.decoding = 'async'; tun.appendChild(im);
    // sur les quatre parois du tunnel, jamais au centre (pour laisser la place au texte)
    const wall = i % 4, u = Math.random() * 2 - 1, W = innerWidth, H = innerHeight;
    const x = wall === 0 ? -W * .42 : wall === 1 ? W * .42 : u * W * .4, y = wall === 2 ? -H * .4 : wall === 3 ? H * .4 : u * H * .38;
    tiles.push({ im, x, y, z: -(i / NT) * DEPTH, r: (Math.random() - .5) * 16 });
  }

  /* ---------- Cordons de l'équipe : un petit pendule par carte ---------- */
  const hangs = $$('.hang').map(el => ({ el, a: 0, v: 0 }));
  hangs.forEach(h => { if (fine) h.el.addEventListener('pointermove', e => { if (calm()) return; h.v += clamp(e.movementX, -30, 30) * 0.0009; }); });

  /* ---------- Trainée d'images dans le contact ---------- */
  const trail = $('#trail'), contact = $('#contact'); let lx = null, ly = null, ti = 0;
  if (fine) contact.addEventListener('pointermove', e => {
    if (calm()) return; const r = contact.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (lx === null) { lx = x; ly = y; return; }
    const d = Math.hypot(x - lx, y - ly); if (d < 90) return;
    const sp = clamp(d / 220, .5, 1.4); lx = x; ly = y;
    const im = new Image(); im.src = imgs[ti++ % imgs.length]; im.alt = ''; trail.appendChild(im);
    const rot = (Math.random() - .5) * 18;
    im.animate([{ transform: `translate(${x - 75}px, ${y - 56}px) scale(.3) rotate(${rot}deg)`, opacity: 0 },
      { transform: `translate(${x - 75}px, ${y - 56}px) scale(${sp}) rotate(${rot}deg)`, opacity: 1, offset: .15 },
      { transform: `translate(${x - 75}px, ${y + 40}px) scale(${sp * .6}) rotate(${rot * 1.5}deg)`, opacity: 0 }],
      { duration: 1300, easing: 'cubic-bezier(.2,.75,.2,1)' }).onfinish = () => im.remove();
    S.tick(.7 + sp * .3);
  });
  contact.addEventListener('pointerleave', () => { lx = ly = null; });

  /* ---------- Grille lumineuse ---------- */
  const gg = $('#gg-in'), ggGlow = Object.assign(document.createElement('div'), { className: 'gg-glow' });
  gg.appendChild(ggGlow);
  const small = matchMedia('(max-width: 760px)').matches, cols = small ? 5 : 7, n = cols * 3, mid = cols + Math.floor(cols / 2);
  for (let i = 0; i < n; i++) { const t = document.createElement('i'); if (i === mid) t.className = 'logo'; gg.appendChild(t); }
  let gx = 50, gy = 50, tgx = 50, tgy = 50, ggIn = false, ggVis = false, teamVis = false;
  new IntersectionObserver(es => { ggVis = es[0].isIntersecting; }).observe(gg);
  new IntersectionObserver(es => { teamVis = es[0].isIntersecting; }).observe($('#equipe'));
  gg.addEventListener('pointermove', e => { const r = gg.getBoundingClientRect(); tgx = (e.clientX - r.left) / r.width * 100; tgy = (e.clientY - r.top) / r.height * 100; ggIn = true; });
  gg.addEventListener('pointerleave', () => { ggIn = false; });
  gg.querySelectorAll('i').forEach((t, i) => t.addEventListener('pointerenter', () => S.tick(.6 + (i % cols) * .08)));


  /* ---------- Curseur maison et barre de progression ---------- */
  const prog = document.createElement('div'); prog.className = 'prog'; prog.setAttribute('aria-hidden', 'true'); document.body.appendChild(prog);
  const cu = document.createElement('div'); cu.className = 'cur'; cu.setAttribute('aria-hidden', 'true'); cu.innerHTML = '<span></span>'; document.body.appendChild(cu);
  const cuT = cu.firstChild; let cx = -100, cy = -100, ctx2 = -100, cty = -100;
  if (fine) {
    addEventListener('pointermove', e => { ctx2 = e.clientX; cty = e.clientY; }, { passive: true });
    document.addEventListener('pointerover', e => {
      const ring = e.target.closest('#ring'), rc = e.target.closest('.rc'), a = e.target.closest('a, button, input, [contenteditable]');
      cu.classList.remove('link', 'label');
      if (rc) { cu.classList.add('label'); cuT.textContent = 'Voir'; }
      else if (ring) { cu.classList.add('label'); cuT.textContent = 'Glisser'; }
      else if (a) cu.classList.add('link');
    });
  }

  /* ---------- La boucle ---------- */
  const tring = $('#tring svg'); let ta = 0, lastY = scrollY, vel = 0, last = performance.now(), tunOn = -1;
  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    const y = scrollY, H = innerHeight, dy = y - lastY; lastY = y; vel = lerp(vel, dy, .15);
    prog.style.transform = `scaleX(${clamp(y / Math.max(1, root.scrollHeight - H)).toFixed(4)})`;
    if (fine) { const k = 1 - Math.pow(.0005, dt); cx = lerp(cx, ctx2, k); cy = lerp(cy, cty, k); cu.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`; }
    if (!calm()) {
      // anneau : tourne doucement, plus vite quand on défile
      if (y < H * 1.2) { ta += (14 + Math.abs(vel) * 6) * dt * (vel < -1 ? -1 : 1); tring.style.transform = `rotate(${ta.toFixed(2)}deg)`; }

      // tunnel : le défilement fait avancer la caméra
      const tr = tunnel.getBoundingClientRect();
      if (tr.top < H && tr.bottom > 0) {
        const p = clamp(-tr.top / (tr.height - H)), cam = p * DEPTH * 1.15;
        tiles.forEach(t => { let z = t.z + cam; z = ((z + DEPTH) % DEPTH + DEPTH) % DEPTH - DEPTH + 400;   // de -3800 à 400, en boucle
          const o = clamp((z + DEPTH - 400) / 900) * clamp((420 - z) / 260);
          t.im.style.transform = `translate3d(calc(-50% + ${t.x.toFixed(0)}px), calc(-50% + ${t.y.toFixed(0)}px), ${z.toFixed(0)}px) rotate(${t.r}deg)`; t.im.style.opacity = o.toFixed(2); });
        const o = clamp(Math.min((p - .25) / .2, (.95 - p) / .15));
        tunT.style.setProperty('--o', o.toFixed(3));
        const on = o > .5 ? 1 : 0; if (on !== tunOn) { tunOn = on; if (on) S.whoosh(); }
      }

      // cordons : la vitesse de défilement fait balancer les cartes
      if (teamVis) hangs.forEach((h, i) => { h.v += (-h.a * 9 - h.v * 2.6) * dt + vel * .00025 * (i ? -1 : 1);
        h.a += h.v * dt * 60 * .016; h.a = clamp(h.a, -.35, .35); h.el.style.transform = `rotate(${(h.a * 57.3).toFixed(2)}deg)`; });

      // grille lumineuse : la lumière suit la souris, sinon elle se promène
      if (ggVis) { if (!ggIn) { tgx = 50 + Math.sin(now / 1700) * 30; tgy = 50 + Math.cos(now / 1300) * 25; }
      gx = lerp(gx, tgx, 1 - Math.pow(.02, dt)); gy = lerp(gy, tgy, 1 - Math.pow(.02, dt));
      ggGlow.style.transform = `translate(${(gx / 100 * gg.clientWidth).toFixed(1)}px,${(gy / 100 * gg.clientHeight).toFixed(1)}px) translate(-50%,-50%)`; }
    } else {
      tunT.style.setProperty('--o', 1);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
