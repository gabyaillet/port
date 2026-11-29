/* Obtura Studio, version « test » : toutes les animations de la page.
   Chaque effet est écrit à la main (inspiré de React Bits, Uiverse, Skiper UI, Vengeance UI), sans bibliothèque
   à part Lenis pour adoucir le défilement. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Découpe en lettres (titres qui montent, bas de page, contact) ---------- */
  function splitChars(el, delay0 = 0, step = 0.028) {
    const text = el.textContent; el.textContent = '';
    let i = 0; const out = [];
    // chaque mot reste entier (pas de coupure au milieu d'un mot), chaque lettre est animée
    text.split(/(\s+)/).forEach(word => {
      if (!word) return;
      if (/^\s+$/.test(word)) { el.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.style.whiteSpace = 'nowrap'; w.style.display = 'inline-block';
      for (const ch of word) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.style.transitionDelay = (delay0 + i++ * step).toFixed(3) + 's'; w.appendChild(s); out.push(s); }
      el.appendChild(w);
    });
    return out;
  }
  // titres en lettres : le texte normal est découpé, les mots en italique restent entiers
  function splitMixed(el, step = 0.022) {
    let i = 0; const nodes = [...el.childNodes]; el.textContent = '';
    nodes.forEach(n => {
      if (n.nodeType === 3) { for (const ch of n.textContent) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = ch === ' ' ? ' ' : ch; s.style.transitionDelay = (i++ * step).toFixed(3) + 's'; el.appendChild(s); } }
      else { const w = n.cloneNode(true); w.classList.add('ch'); w.style.transitionDelay = (i++ * step + .05).toFixed(3) + 's'; el.appendChild(w); }
    });
  }
  $$('.hero .split').forEach((el, k) => splitChars(el, .15 + k * .25));
  $$('.split-words').forEach(el => splitMixed(el));
  $$('.rot-word').forEach(w => splitChars(w, 0, .03));

  /* ---------- Défilement adouci ---------- */
  let lenis = null;
  function startLenis() {
    if (reduce || !window.Lenis || !fine) return;
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -10, duration: 1.4 }); } }));
  }

  /* ---------- Préchargeur ---------- */
  const loader = $('#loader'), num = $('#loader-num'), ring = $('.loader-ring circle');
  function runLoader(done) {
    if (reduce) { loader.classList.add('gone'); done(); return; }
    document.documentElement.style.overflow = 'hidden';
    const t0 = performance.now(), D = 1500;
    (function step(now) {
      const t = clamp((now - t0) / D), e = 1 - Math.pow(1 - t, 3), v = Math.round(e * 100);
      num.textContent = v; ring.style.strokeDashoffset = (252 * (1 - e)).toFixed(1);
      if (t < 1) requestAnimationFrame(step);
      else { loader.classList.add('out'); document.documentElement.style.overflow = ''; setTimeout(done, 250); setTimeout(() => loader.classList.add('gone'), 1400); }
    })(t0);
  }

  /* ---------- Accueil : fond WebGL fluide aux couleurs du site (suit la souris) ---------- */
  const gl0 = $('#hero-gl'); let heroGL = null;
  function initHeroGL() {
    const gl = gl0.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return;
    const vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
    const fs = `precision highp float;
      uniform vec2 R; uniform float T; uniform vec2 M; uniform float S;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * n(p); p = p * 2.03 + 3.1; a *= .5; } return v; }
      vec3 blob(vec2 uv, vec2 c, float r, vec3 col){ float d = length(uv - c); return col * exp(-d * d / (r * r)); }
      void main(){
        vec2 uv = gl_FragCoord.xy / R; float ar = R.x / R.y; vec2 q = vec2(uv.x * ar, uv.y);
        float t = T * .08;
        // le fond « coule » : on déforme les coordonnées par un bruit
        vec2 w = vec2(fbm(q * 1.6 + t), fbm(q * 1.6 - t + 4.2));
        vec2 p = q + (w - .5) * .55;
        vec2 m = vec2(M.x * ar, M.y);
        vec3 c1 = vec3(.184, .271, 1.), c2 = vec3(.478, .235, 1.), c3 = vec3(1., .31, .545), c4 = vec3(1., .541, .239), c5 = vec3(.133, .757, 1.);
        vec3 col = vec3(0.);
        col += blob(p, vec2(ar * (.25 + .12 * sin(t * 2.1)), .70 + .1 * cos(t * 1.7)), .42, c1);
        col += blob(p, vec2(ar * (.62 + .1 * cos(t * 1.4)), .80 + .08 * sin(t * 2.3)), .38, c2);
        col += blob(p, vec2(ar * (.82 + .08 * sin(t * 1.9)), .35 + .1 * cos(t * 1.2)), .40, c3);
        col += blob(p, vec2(ar * (.45 + .14 * cos(t * 1.1)), .18 + .08 * sin(t * 2.6)), .36, c4);
        col += blob(p, m, .30, c5) * .9;                         // une tache suit la souris
        float k = clamp(length(col) * .62, 0., 1.);
        vec3 wall = vec3(.91, .906, .894);
        vec3 c = mix(wall, normalize(col + 1e-4) * 1.05, k * .78);
        c = mix(c, wall, smoothstep(.15, 1., uv.y * .25 + S));    // s'efface quand on descend
        c += (h(gl_FragCoord.xy + T) - .5) * .025;                // léger grain
        gl_FragColor = vec4(c, 1.);
      }`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); } catch (e) { return; }
    gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = { R: gl.getUniformLocation(pr, 'R'), T: gl.getUniformLocation(pr, 'T'), M: gl.getUniformLocation(pr, 'M'), S: gl.getUniformLocation(pr, 'S') };
    const scale = fine ? .5 : .35;   // calculé en petit puis agrandi : léger pour la carte graphique
    const size = () => { gl0.width = Math.max(2, Math.round(gl0.clientWidth * scale)); gl0.height = Math.max(2, Math.round(gl0.clientHeight * scale)); gl.viewport(0, 0, gl0.width, gl0.height); };
    size(); addEventListener('resize', size);
    heroGL = { gl, U, mx: .7, my: .6, tx: .7, ty: .6, t0: performance.now() };
    addEventListener('pointermove', e => { heroGL.tx = e.clientX / innerWidth; heroGL.ty = 1 - e.clientY / innerHeight; });
  }
  function drawHeroGL(now, sc) {
    if (!heroGL) return; const H = heroGL;
    if (sc > innerHeight * 1.1) return;     // hors écran : on ne dessine rien
    H.mx = lerp(H.mx, H.tx, .05); H.my = lerp(H.my, H.ty, .05);
    H.gl.uniform2f(H.U.R, gl0.width, gl0.height); H.gl.uniform1f(H.U.T, (now - H.t0) / 1000);
    H.gl.uniform2f(H.U.M, H.mx, H.my); H.gl.uniform1f(H.U.S, sc / innerHeight * .9);
    H.gl.drawArrays(H.gl.TRIANGLE_STRIP, 0, 4);
  }

  /* ---------- Mot qui tourne ---------- */
  function startRotator() {
    const words = $$('.rot-word'); let k = 0;
    const rot = $('#rotator'); rot.style.minWidth = Math.max(...words.map(w => w.getBoundingClientRect().width)) + 'px';
    if (reduce) return;
    setInterval(() => { const a = words[k]; k = (k + 1) % words.length; const b = words[k];
      a.classList.remove('on'); a.classList.add('out'); b.classList.remove('out'); b.classList.add('on');
      setTimeout(() => a.classList.remove('out'), 800); }, 2400);
  }

  /* ---------- Texte qui se décrypte ---------- */
  function decrypt(el) {
    const target = el.dataset.text, glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/';
    if (reduce) { el.textContent = target; return; }
    let f = 0; const total = target.length;
    const id = setInterval(() => {
      f += 1.4; let s = '';
      for (let i = 0; i < total; i++) s += i < f ? target[i] : (target[i] === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0]);
      el.textContent = s; if (f >= total) { clearInterval(id); el.textContent = target; }
    }, 28);
  }

  /* ---------- Curseur, aimants et étincelles au clic ---------- */
  function initCursor() {
    if (!fine || reduce) return;
    const cur = $('#cur'), dot = $('.cur-dot'), ring = $('.cur-ring'), label = $('#cur-label');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
    (function loop() { rx = lerp(rx, x, .18); ry = lerp(ry, y, .18);
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`; ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor], a, button'); const lab = t && t.dataset.cursor;
      cur.classList.toggle('big', !!lab); cur.classList.toggle('hov', !!t && !lab); label.textContent = lab || '';
      cur.classList.toggle('dark', !!e.target.closest('.contact, .holo, .work-soon'));
    });
    // les boutons aimantés suivent un peu la souris
    $$('[data-magnet]').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .3).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .35).toFixed(1)}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600); });
    });
    // étincelles aux couleurs du site à chaque clic
    const cv = $('#sparks'), g = cv.getContext('2d'), sp = [], cols = ['#2f45ff', '#7a3cff', '#ff4f8b', '#ff8a3d', '#22c1ff'];
    const size = () => { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }; size(); addEventListener('resize', size);
    addEventListener('pointerdown', e => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.random() * .3; sp.push({ x: e.clientX, y: e.clientY, a, v: 4 + Math.random() * 3, l: 1, c: cols[i % 5] }); } });
    (function draw() {
      g.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = sp.length - 1; i >= 0; i--) { const s = sp[i]; s.l -= .035; s.v *= .9; if (s.l <= 0) { sp.splice(i, 1); continue; }
        const x1 = s.x + Math.cos(s.a) * (1 - s.l) * 46, y1 = s.y + Math.sin(s.a) * (1 - s.l) * 46;
        g.strokeStyle = s.c; g.globalAlpha = s.l; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + Math.cos(s.a) * 10 * s.l, y1 + Math.sin(s.a) * 10 * s.l); g.stroke(); }
      g.globalAlpha = 1; requestAnimationFrame(draw);
    })();
  }

  /* ---------- Cartes : bordure lumineuse, inclinaison 3D ---------- */
  function initCards() {
    $$('.glow, .holo').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
    if (!fine || reduce) return;
    $$('.tilt').forEach(c => {
      const max = c.classList.contains('holo') ? 9 : 5;
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        c.style.transition = 'transform .12s linear'; c.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) scale(1.015)`; });
      c.addEventListener('pointerleave', () => { c.style.transition = ''; c.style.transform = ''; });
    });
  }

  /* ---------- Mots du manifeste ---------- */
  const manif = $('#manif'), words = [];
  (function split(node) { [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(t)); else { const w = document.createElement('span'); w.className = 'w'; w.textContent = t; f.appendChild(w); words.push(w); } }); c.replaceWith(f); }
    else split(c); }); })(manif);
  manif.querySelectorAll('.grad .w').forEach(w => w.classList.add('grad'));

  /* ---------- Contact : les lettres s'épaississent près de la souris ---------- */
  const prox = splitChars($('#prox'), 0, 0);
  const footChars = splitChars($('#foot-big'), 0, 0);

  /* ---------- Compteurs ---------- */
  function countUp(el) {
    const to = +el.dataset.to, from = +(el.dataset.from || 0), t0 = performance.now(), D = 1600;
    (function s(now) { const t = clamp((now - t0) / D), e = 1 - Math.pow(1 - t, 4); el.textContent = Math.round(from + (to - from) * e); if (t < 1) requestAnimationFrame(s); })(t0);
  }

  /* ---------- Apparitions au défilement ---------- */
  function initReveals() {
    $$('.sec-head .kicker, .card, .stat, .holo, .contact-dl div, .btn-big, .works-head').forEach(el => el.classList.add('fx-up'));
    $$('.card, .stat, .holo').forEach((el, i) => el.style.transitionDelay = (i % 4) * .08 + 's');
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in');
      if (t.classList.contains('stat')) countUp(t.querySelector('.count')); io.unobserve(t); }), { rootMargin: '0px 0px -12% 0px' });
    $$('.fx-up, .split-words').forEach(el => io.observe(el));
    if (reduce) $$('.fx-up, .split-words, .work').forEach(el => el.classList.add('in'));
  }

  /* ---------- Une seule boucle pour tout ce qui suit le défilement ---------- */
  const top = $('#top'), bar = $('#progress'), heroIn = $('#hero-in');
  const rows = $$('.mq-row').map(r => ({ el: r, tr: r.querySelector('.mq-track'), dir: +r.dataset.dir, x: 0 }));
  const works = $('#projets'), track = $('#works-track'), cards = $$('.work'), wcur = $('#w-cur'), wimgs = cards.map(c => c.querySelector('img'));
  let lastY = 0, vel = 0, lastWords = -1, mxp = -1e3, myp = -1e3, lastW = '';
  addEventListener('pointermove', e => { mxp = e.clientX; myp = e.clientY; });
  rows.forEach(r => { r.tr.innerHTML += r.tr.innerHTML; });   // en double pour une boucle sans fin

  function frame(now) {
    const y = lenis ? lenis.scroll : scrollY, H = innerHeight, W = innerWidth, docH = document.documentElement.scrollHeight - H;
    const dy = y - lastY; lastY = y; vel = lerp(vel, dy, .12);
    // barre de progression et en-tête (se cache en descendant, revient en remontant)
    bar.style.transform = `scaleX(${clamp(y / Math.max(1, docH)).toFixed(4)})`;
    top.classList.toggle('scrolled', y > 40); if (Math.abs(dy) > 2) top.classList.toggle('hide', dy > 0 && y > H * .6);
    // accueil : le titre recule et se floute en descendant
    if (y < H * 1.2 && !reduce) { const k = clamp(y / H); heroIn.style.transform = `translateY(${(y * .35).toFixed(1)}px) scale(${(1 - k * .08).toFixed(3)})`; heroIn.style.opacity = (1 - k * 1.1).toFixed(3); heroIn.style.filter = k > .02 ? `blur(${(k * 8).toFixed(1)}px)` : ''; }
    drawHeroGL(now, y);
    // bandeau : avance tout seul, plus vite et penché quand on défile vite
    if (!reduce) rows.forEach(r => { const half = r.tr.scrollWidth / 2; r.x -= (1.1 + Math.abs(vel) * .25) * r.dir; if (r.x < -half) r.x += half; if (r.x > 0) r.x -= half;
      r.tr.style.transform = `translate3d(${r.x.toFixed(1)}px, 0, 0)`; r.el.style.setProperty('--sk', clamp(vel * .12, -6, 6).toFixed(2) + 'deg'); });
    // manifeste : les mots s'allument un à un
    { const r = manif.getBoundingClientRect(), p = reduce ? 1 : clamp((H * .85 - r.top) / (r.height + H * .25)), n = Math.round(p * words.length * 1.05 * 50) / 50;
      if (n !== lastWords) { lastWords = n; words.forEach((w, i) => { const v = clamp(n - i); w.style.opacity = (.12 + .88 * v).toFixed(2); w.style.filter = v < 1 ? `blur(${((1 - v) * 4).toFixed(1)}px)` : 'none'; }); } }
    // projets : le défilement vertical fait glisser la rangée à l'horizontale
    if (!reduce) { const r = works.getBoundingClientRect(), span = works.offsetHeight - H, p = clamp(-r.top / Math.max(1, span)), max = track.scrollWidth - W;
      track.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
      cards.forEach((c, i) => { const b = c.getBoundingClientRect(); if (b.left < W * .92 && !c.classList.contains('in')) c.classList.add('in');
        const im = wimgs[i]; if (im && b.right > 0 && b.left < W) im.style.transform = `translate3d(${(((b.left + b.width / 2) / W - .5) * -8).toFixed(2)}%, 0, 0)`; });
      const cur = String(Math.min(cards.length, Math.floor(p * cards.length) + 1)).padStart(2, '0'); if (cur !== lastW) { lastW = cur; wcur.textContent = cur; } }
    // contact : graisse variable selon la distance à la souris
    if (fine && !reduce && myp > -1e3) { const r = $('#prox').getBoundingClientRect(); if (r.bottom > 0 && r.top < H)
      prox.forEach(s => { const b = s.getBoundingClientRect(), d = Math.hypot(b.left + b.width / 2 - mxp, b.top + b.height / 2 - myp), k = clamp(1 - d / 260); s.style.fontWeight = Math.round(300 + 500 * k * k); s.style.fontStyle = ''; }); }
    requestAnimationFrame(frame);
  }

  /* ---------- Démarrage ---------- */
  initHeroGL(); initCursor(); initCards(); initReveals();
  const go = () => {
    startLenis();
    $('.hero').classList.add('in');
    startRotator(); decrypt($('.decrypt'));
    requestAnimationFrame(frame);
  };
  const ready = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);
  ready.then(() => runLoader(go));
  // le bas de page : chaque lettre saute au survol (géré en CSS), et rebondit une fois à l'arrivée
  const fio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !reduce) { footChars.forEach((c, i) => c.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900, delay: i * 70, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); fio.disconnect(); } }));
  fio.observe($('#foot-big'));
})();
