/* Obtura Studio, version « test » 4 : toutes les animations de la page.
   Une seule boucle requestAnimationFrame. On n'anime que transform et opacity (ou presque),
   et tout se coupe avec le bouton « Animations » ou le réglage « moins d'animations » de l'appareil. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calm = () => root.classList.contains('calm');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const S = window.SFX || { on: false, set() {}, tick() {}, hover() {}, pop() {}, toggle() {}, whoosh() {}, chime() {}, type() {}, holdStart() {}, holdStop() {} };

  /* ---------- Découpe en lettres et en mots ---------- */
  function splitChars(el, base = 0, step = 0.035) {
    let i = 0;
    (function walk(n) { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(wd => { if (!wd) return; if (/^\s+$/.test(wd)) { f.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'wd';   // un mot ne se coupe jamais entre deux lettres
          [...wd].forEach(ch => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.setProperty('--d', (base + i++ * step).toFixed(3) + 's'); w.appendChild(s); });
          f.appendChild(w); });
        c.replaceWith(f); }
      else if (c.nodeType === 1) walk(c); }); })(el);
  }
  function splitWords(el) {
    let i = 0;
    (function walk(n) { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; }
          const w = document.createElement('span'), inner = document.createElement('span'); w.className = 'w'; inner.textContent = t; inner.style.setProperty('--d', (i++ * 0.06) + 's'); w.appendChild(inner); f.appendChild(w); });
        c.replaceWith(f); }
      else if (c.nodeType === 1 && !c.classList.contains('w')) walk(c); }); })(el);
  }
  $$('.ht-l').forEach((l, k) => splitChars(l, k * 0.12, 0.028));
  $$('.c-row').forEach((l, k) => splitChars(l, k * 0.15, 0.03));
  $$('.split').forEach(splitWords);
  const fw = $('#foot-word'); splitChars(fw, 0, 0.05);

  /* ---------- Son et animations : les deux boutons ---------- */
  const sBtn = $('#sound-btn'), mBtn = $('#motion-btn');
  const syncS = () => { sBtn.classList.toggle('snd-on', S.on); sBtn.setAttribute('aria-pressed', String(S.on)); sBtn.title = S.on ? 'Couper le son' : 'Activer le son'; };
  const syncM = () => { mBtn.setAttribute('aria-pressed', String(!calm())); mBtn.title = calm() ? 'Activer les animations' : 'Couper les animations'; };
  syncS(); syncM();
  sBtn.addEventListener('click', () => { S.set(!S.on); S.toggle(S.on); syncS(); });
  mBtn.addEventListener('click', () => { root.classList.toggle('calm'); try { localStorage.setItem('obtura-motion', calm() ? 'off' : 'on'); } catch (e) {} syncM(); S.toggle(!calm()); });

  // petits sons partout : survol des liens et boutons, clic
  document.addEventListener('pointerover', e => { const a = e.target.closest('a, button, .chip'); if (a && !a.contains(e.relatedTarget)) S.hover(); });
  document.addEventListener('click', e => { const a = e.target.closest('a, button, .chip'); if (a && !a.closest('.ld-choice') && a.id !== 'sound-btn' && a.id !== 'motion-btn') S.pop(); });

  /* ---------- Chargement : compteur qui roule et traverse l'écran ---------- */
  const loader = $('#loader'), odos = $$('#ld-num .odo i'), num = $('#ld-num'), pct = $('#ld-pct');
  let seen = false; try { seen = sessionStorage.getItem('obtura-seen') === '1'; } catch (e) {}
  const DUR = calm() ? 300 : seen ? 900 : 2400, t0 = performance.now();
  let loaded = false; addEventListener('load', () => { loaded = true; });
  function setOdo(v) {
    const s = String(v).padStart(3, ' ');
    odos.forEach((o, i) => { const ch = s[i]; o.parentNode.style.display = ch === ' ' ? 'none' : ''; if (ch !== ' ') o.style.transform = `translateY(${-(+ch)}em)`; });
    pct.textContent = v + ' %';
    num.style.setProperty('--x', ((num.parentNode.clientWidth - num.offsetWidth) * v / 100).toFixed(1) + 'px');
  }
  let lastV = -1;
  (function load(now) {
    const k = clamp((now - t0) / DUR), eased = 1 - Math.pow(1 - k, 3);
    let v = Math.round(eased * (loaded ? 100 : 92));
    if (v !== lastV) { if (lastV >= 0) S.tick(0.6 + v / 200); lastV = v; setOdo(v); }
    if (k < 1 || !loaded) requestAnimationFrame(load); else { setOdo(100); setTimeout(() => loader.classList.add('ready'), 200); }
  })(t0);
  $$('.ld-btn').forEach(b => b.addEventListener('click', () => {
    S.set(b.dataset.sound === 'on'); syncS(); S.whoosh();
    try { sessionStorage.setItem('obtura-seen', '1'); } catch (e) {}
    loader.classList.add('out');
    setTimeout(() => { loader.classList.add('gone'); root.classList.remove('loading'); start(); }, calm() ? 50 : 950);
  }));

  /* ---------- Démarrage, une fois le chargement fini ---------- */
  const hero = $('.hero');
  new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting))).observe(hero);
  new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting))).observe($('#foot'));
  function start() {
    hero.classList.add('in');
    if (window.fluidSplat && !calm()) { const W = innerWidth, H = innerHeight;   // une vague d'encre pour dire bonjour
      for (let i = 0; i < 18; i++) setTimeout(() => window.fluidSplat(W * (0.15 + i * 0.04), H * (0.55 + Math.sin(i * 0.6) * 0.12), 0.012, Math.cos(i * 0.6) * 0.006), i * 22); }
  }

  /* ---------- Menu en pilule : la surbrillance glisse sous le lien survolé ---------- */
  const pill = $('#pill'), hl = $('#pill-hl'), links = $$('.pill a:not(.pill-cta)');
  links.forEach(a => a.addEventListener('pointerenter', () => { const r = a.getBoundingClientRect(), pr = pill.getBoundingClientRect();
    hl.style.width = r.width + 'px'; hl.style.transform = `translateX(${r.left - pr.left}px)`; hl.style.opacity = 1; }));
  pill.addEventListener('pointerleave', () => { hl.style.opacity = 0; });

  /* ---------- Apparitions ---------- */
  const io = new IntersectionObserver(es => { let k = 0; es.forEach(e => { if (!e.isIntersecting) return; e.target.style.setProperty('--d', (k++ * 0.1) + 's'); e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.classList.contains('c-title')) S.whoosh(); }); }, { rootMargin: '0px 0px -12% 0px' });
  $$('.split, .sv, .c-title').forEach(el => io.observe(el));

  /* ---------- Accueil : l'arche de cartes qui tourne derrière le titre ---------- */
  const arch = $('#arch'), archImgs = [];
  const srcs = ['boutique-obtura', 'ville-2cv', 'boutique-vins', 'particules'].map(n => `../../projets/magasin/img/${n}.jpg`).concat(['02', '05', '07', '09', '13', '15'].map(n => `../../projets/magasin/img/matiere/${n}.jpg`));
  for (let i = 0; i < 14; i++) { const im = new Image(); im.src = srcs[i % srcs.length]; im.alt = ''; im.decoding = 'async'; arch.appendChild(im); archImgs.push(im); }
  let archA = 0;

  /* Lettres du titre : plus grasses près de la souris */
  const heroChars = $$('.hero-title .ch'); let mx = -1e4, my = -1e4;
  let pMoved = false; addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; pMoved = true; }, { passive: true });

  /* Curseurs fantômes : Gabriel et Arthur se baladent sur l'accueil */
  const ghostsEl = $('#ghosts'), ghosts = $$('.ghost').map((el, i) => ({ el, x: 0, y: 0, tx: 0, ty: 0, t: 0, next: 1200 + i * 900, i }));
  function ghostTarget() {
    const hr = hero.getBoundingClientRect(), list = [...$$('.ht-l'), $('.hero-note'), $('.hero-foot .btn-brand')];
    if (Math.random() < 0.3) return [Math.random() * hr.width, Math.random() * hr.height];
    const r = list[Math.floor(Math.random() * list.length)].getBoundingClientRect();
    return [r.left - hr.left + r.width * (0.1 + Math.random() * 0.8), r.top - hr.top + r.height * (0.3 + Math.random() * 0.5)];
  }

  /* ---------- Bouton aimanté et cartes qui penchent ---------- */
  if (fine) {
    $$('.magnet').forEach(b => { b.addEventListener('pointermove', e => { if (calm()) return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .25).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .35).toFixed(1)}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
    $$('.tilt').forEach(c => { c.addEventListener('pointermove', e => { if (calm()) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(1200px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`; });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; }); });
  }

  /* ---------- Projets : carrousel courbé ---------- */
  const works = $('#projets'), ring = $('#ring'), cards = $$('.rc'), idxEl = $('#works-idx');
  const N = cards.length, STEP = 34;   // degrés entre deux cartes
  let dragOff = 0, dragV = 0, dragging = false, dX = 0, moved = 0, lastIdx = -1, ringA = 0;
  ring.addEventListener('pointerdown', e => { dragging = true; dX = e.clientX; moved = 0; ring.classList.add('drag'); ring.setPointerCapture(e.pointerId); });
  ring.addEventListener('pointermove', e => { if (!dragging) return; const d = e.clientX - dX; dX = e.clientX; moved += Math.abs(d); dragV = d * 0.12; dragOff += d * 0.12; });
  const endDrag = () => { dragging = false; ring.classList.remove('drag'); };
  ring.addEventListener('pointerup', endDrag); ring.addEventListener('pointercancel', endDrag);
  ring.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* ---------- Services : les petits outils ---------- */
  // 01 : comparer la maquette et le site
  const cmp = $('#compare'), cmpIn = cmp.querySelector('input');
  let lastC = 50; cmpIn.addEventListener('input', () => { cmp.style.setProperty('--p', cmpIn.value + '%'); if (Math.abs(cmpIn.value - lastC) >= 5) { S.tick(); lastC = +cmpIn.value; } });
  // 02 : la graisse de la police
  const tw = $('#tester-w'), tt = $('#tester-t'), to = $('#tester-o');
  tw.addEventListener('input', () => { tt.style.fontWeight = tw.value; to.textContent = tw.value; if (tw.value % 100 === 0) S.tick(0.5 + tw.value / 900); });
  tw.step = 10;
  tt.addEventListener('input', () => S.type());
  // 03 : mettre en ligne dans le terminal
  const out = $('#term-out'), tb = $('#term-btn');
  const lines = [['obtura build', ''], ['✓ pages prêtes', 'ok'], ['✓ images allégées', 'ok'], ['✓ lisible sur téléphone', 'ok'], ['→ votre-site.fr est en ligne', 'bl']];
  tb.addEventListener('click', async () => {
    tb.disabled = true; out.innerHTML = '<span class="pr">obtura@nantes ~ $</span> ';
    for (const [l, c] of lines) {
      const span = document.createElement('span'); if (c) span.className = c; out.appendChild(span);
      for (const ch of l) { span.textContent += ch; S.type(); await new Promise(r => setTimeout(r, calm() ? 0 : 24)); }
      out.appendChild(document.createTextNode('\n')); await new Promise(r => setTimeout(r, calm() ? 0 : 200));
    }
    S.chime(); tb.disabled = false; tb.textContent = 'Recommencer';
  });
  // 04 : maintenir pour mettre à jour
  const hold = $('#hold'), holdT = $('#hold-t'); let hv = 0, holding = false, done = false;
  const hStart = e => { e.preventDefault(); if (done) { done = false; hold.classList.remove('done'); holdT.innerHTML = 'Maintenir<br>pour mettre à jour'; hv = 0; }
    holding = true; hold.classList.add('pressing'); S.holdStart(); };
  const hEnd = () => { if (!holding) return; holding = false; hold.classList.remove('pressing'); S.holdStop(); };
  hold.addEventListener('pointerdown', hStart); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hold.addEventListener(ev, hEnd));
  hold.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !holding) hStart(e); });
  hold.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') hEnd(); });

  /* ---------- Équipe : les yeux suivent la souris et clignent ---------- */
  const eyes = $$('.eye');
  setInterval(() => { if (calm()) return; const f = $$('.face')[Math.random() < .5 ? 0 : 1]; f.querySelectorAll('.eye').forEach(e => { e.classList.add('blink'); setTimeout(() => e.classList.remove('blink'), 140); }); }, 2600);

  /* ---------- Contact : copier l'adresse, ou écrire une phrase ---------- */
  const toasts = $('#toasts');
  function toast(html) { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; toasts.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2400); }
  const copy = $('#copy'), copyI = $('#copy-i');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.mail); copyI.textContent = 'Copié ✓'; toast('Adresse <b>copiée</b>, à vous de jouer.'); S.chime(); }
    catch (e) { location.href = 'mailto:' + copy.dataset.mail; }
    setTimeout(() => { copyI.textContent = 'Copier'; }, 2000);
  });
  $('#ask').addEventListener('submit', e => { e.preventDefault(); const v = $('#ask-in').value.trim(); if (!v) { $('#ask-in').focus(); return; }
    S.pop(); location.href = 'mailto:contact@obturastudio.fr?subject=' + encodeURIComponent('Projet de site') + '&body=' + encodeURIComponent('Bonjour,\n\n' + v + '\n'); });
  $('#ask-in').addEventListener('input', () => S.type());

  /* ---------- Pied de page : vignettes éparpillées ---------- */
  const scatter = $('#scatter'), foot = $('#foot');
  for (let i = 0; i < 16; i++) {
    const im = new Image(); im.src = srcs[i % srcs.length]; im.alt = ''; 
    const side = i % 2 ? 1 : -1, x = side < 0 ? 2 + Math.random() * 22 : 76 + Math.random() * 20, y = 4 + (i >> 1) * 8 + Math.random() * 4;
    im.style.left = x + '%'; im.style.top = y + '%';
    im.style.setProperty('--rot', ((Math.random() - .5) * 26).toFixed(1) + 'deg'); im.style.setProperty('--x0', (side * -120) + 'px'); im.style.setProperty('--d', (i * 0.05).toFixed(2) + 's');
    scatter.appendChild(im);
  }
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { foot.classList.add('in'); S.whoosh(); o.disconnect(); } }), { threshold: 0.2 }).observe(foot);
  fw.querySelectorAll('.ch').forEach((c, i) => c.addEventListener('pointerenter', () => S.tick(0.5 + i * 0.12)));

  /* ---------- La boucle ---------- */
  const bar = $('#bar'), band = $('#band'), zoom = $('#zoom'), zMedia = $('#zoom-media'), zTxt = $$('.zoom-txt'), zTicks = $$('.zoom-ticks i');
  const method = $('#methode'), mTrack = $('#m-track'), mProg = $('#m-prog'), mSteps = $$('.m-step');
  const navLinks = $$('.pill a[href^="#"]'), secs = navLinks.map(a => $(a.getAttribute('href')));
  band.innerHTML += band.innerHTML;
  let lastY = scrollY, vel = 0, bx = 0, last = performance.now(), zState = -1, mState = -1, frameN = 0, teamVis = false;
  new IntersectionObserver(es => { teamVis = es[0].isIntersecting; }).observe($('#equipe'));
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    const y = scrollY, H = innerHeight, dy = y - lastY; lastY = y; vel = lerp(vel, dy, .12);
    if (Math.abs(dy) > 4) bar.classList.toggle('hide', dy > 0 && y > H);
    // lien actif du menu
    frameN++; if (frameN % 8 === 0) { let act = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < H * .4) act = i; }); navLinks.forEach((a, i) => a.classList.toggle('on', i === act && act > 0)); }
    const moved = pMoved; pMoved = false;

    if (!calm()) {
      // bandeau
      const half = band.scrollWidth / 2; bx -= (1 + Math.abs(vel) * .4) * 60 * dt; if (bx < -half) bx += half;
      band.style.transform = `translate3d(${bx.toFixed(1)}px,0,0) skewX(${clamp(-vel * .25, -12, 12).toFixed(2)}deg)`;

      // arche + lettres + fantômes (seulement si l'accueil est visible)
      if (y < H * 1.2) {
        archA += dt * 6 + Math.abs(vel) * .05;
        const R = Math.min(innerWidth * .46, 640), ry = R * .62, n = archImgs.length;
        archImgs.forEach((im, i) => { const a = ((i / n) * 360 + archA) % 360, rad = a * Math.PI / 180;   // 0° en haut
          const x = Math.sin(rad) * R, yy = -Math.cos(rad) * ry - y * .25, vis = Math.cos(rad);
          im.style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) rotate(${(Math.sin(rad) * 28).toFixed(1)}deg) scale(${(.75 + vis * .25).toFixed(3)})`;
          im.style.opacity = clamp(vis * 1.6 + .2).toFixed(2); im.style.zIndex = vis > 0 ? 0 : -1; });
        if (fine && moved) { const rs = heroChars.map(c => c.getBoundingClientRect()); /* on lit toutes les positions d'abord, puis on écrit : pas de recalcul en boucle */ heroChars.forEach((c, i) => { const r = rs[i], d = Math.hypot(r.left + r.width / 2 - mx, r.top + r.height / 2 - my);
          const w = Math.round(lerp(900, 700, clamp(d / 220))); if (c._w !== w) { c._w = w; c.style.fontWeight = w; } }); }
        if (hero.classList.contains('in')) {
          if (!ghostsEl.classList.contains('on')) { const W = hero.clientWidth, Hh = hero.clientHeight; ghosts.forEach((g, i) => { g.x = g.tx = i ? W * .85 : W * .1; g.y = g.ty = Hh * (i ? .8 : .3); }); ghostsEl.classList.add('on'); }
          ghosts.forEach(g => { g.next -= dt * 1000;
            if (g.next <= 0) { [g.tx, g.ty] = ghostTarget(); g.next = 1800 + Math.random() * 2400; if (Math.random() < .4) setTimeout(() => { g.el.classList.add('click'); setTimeout(() => g.el.classList.remove('click'), 160); }, 900); }
            g.t += dt; const k = 1 - Math.pow(.04, dt);
            g.x = lerp(g.x, g.tx + Math.sin(g.t * 1.3 + g.i) * 6, k); g.y = lerp(g.y, g.ty + Math.cos(g.t * 1.1 + g.i * 2) * 5, k);
            g.el.style.transform = `translate3d(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px, 0)`; });
        }
      }

      // zoom dans la boutique
      const zr = zoom.getBoundingClientRect(), zp = clamp(-zr.top / (zr.height - H));
      if (zr.top < H && zr.bottom > 0) {
        const grow = clamp(zp / .35), s = lerp(.28, 1, 1 - Math.pow(1 - grow, 3));
        zMedia.style.setProperty('--s', s.toFixed(4)); zMedia.style.setProperty('--r', (1 - grow).toFixed(3)); zMedia.style.setProperty('--k', grow.toFixed(3));
        const st = zp < .3 ? -1 : zp < .55 ? 0 : zp < .8 ? 1 : 2;
        if (st !== zState) { zState = st; zTxt.forEach((t, i) => t.classList.toggle('on', i === st)); zTicks.forEach((t, i) => t.classList.toggle('on', i === st)); if (st >= 0) S.whoosh(); }
      }

      // yeux
      if (fine && moved && teamVis) eyes.forEach(e => { const r = e.getBoundingClientRect(), a = Math.atan2(my - r.top - r.height / 2, mx - r.left - r.width / 2), d = clamp(Math.hypot(my - r.top, mx - r.left) / 300) * 6;
        e.style.setProperty('--ex', (Math.cos(a) * d).toFixed(1) + 'px'); e.style.setProperty('--ey', (Math.sin(a) * d).toFixed(1) + 'px'); });
    } else {
      // mode calme : tout est posé, sans mouvement
      if (zState !== 9) { zState = 9; zMedia.style.setProperty('--s', 1); zMedia.style.setProperty('--r', 0); zMedia.style.setProperty('--k', 1); zTxt.forEach((t, i) => t.classList.toggle('on', i === 1)); }
    }

    // carrousel courbé : le défilement le fait tourner, la souris aussi
    const wr = works.getBoundingClientRect();
    if (wr.top < H && wr.bottom > 0) {
      const wp = clamp(-wr.top / (wr.height - H));
      if (!dragging) { dragV *= Math.pow(.05, dt); dragOff += dragV; }
      const tt = wp * (N - 1), fl = Math.floor(tt), fr = tt - fl, sn = fl + fr * fr * (3 - 2 * fr);   // petit arrêt sur chaque projet
        const target = clamp(-sn * STEP + dragOff, -(N - 1) * STEP, 0); dragOff = target + sn * STEP;
      ringA = lerp(ringA, target, 1 - Math.pow(.002, dt));
      const R = cards[0].offsetWidth * .5 / Math.sin(STEP * Math.PI / 360) * 1.08;
      cards.forEach((c, i) => { const a = i * STEP + ringA, rad = a * Math.PI / 180;
        if (Math.abs(a) > 52) { c.style.visibility = 'hidden'; return; } c.style.visibility = ''; c.style.opacity = clamp((52 - Math.abs(a)) / 12).toFixed(2);
        c.style.transform = `translate3d(${(Math.sin(rad) * R).toFixed(1)}px, 0, ${(R * (1 - Math.cos(rad)) * .7).toFixed(1)}px) rotateY(${(-a).toFixed(2)}deg)`; });
      const idx = clamp(Math.round(-ringA / STEP), 0, N - 1);
      if (idx !== lastIdx) { lastIdx = idx; cards.forEach((c, i) => c.classList.toggle('center', i === idx)); idxEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0'); S.tick(1.2); }
    }

    // méthode : défilement horizontal
    const mr = method.getBoundingClientRect();
    if (mr.top < H && mr.bottom > 0) {
      const mp = clamp(-mr.top / (mr.height - H)), maxX = Math.max(0, mTrack.scrollWidth - innerWidth);
      mTrack.style.transform = `translate3d(${(-mp * maxX).toFixed(1)}px,0,0)`; mProg.style.setProperty('--p', mp.toFixed(4));
      const st = Math.min(mSteps.length - 1, Math.floor(mp * mSteps.length * .999 + .15));
      if (st !== mState) { mState = st; mSteps.forEach((s, i) => s.classList.toggle('on', i <= st)); S.tick(.8); }
    }


    // maintenir pour mettre à jour
    if (holding && !done) { hv = clamp(hv + dt / 1.4); if (hv >= 1) { done = true; holding = false; hold.classList.remove('pressing'); hold.classList.add('done'); S.holdStop(); S.chime(); holdT.innerHTML = 'À jour ✓<br>Rien à signaler'; } }
    else if (!done && hv > 0) hv = clamp(hv - dt * 1.5);
    hold.style.setProperty('--h', hv.toFixed(3));

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
