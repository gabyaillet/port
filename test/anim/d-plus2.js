/* Démos : encore plus (2e série) */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);
  const canvas = el => { const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; return [cv, cv.getContext('2d')]; };
  const fit = (cv, el) => { const d = Math.min(devicePixelRatio, 2), w = Math.round(el.clientWidth * d), hh = Math.round(el.clientHeight * d); if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; } return d; };

  // 1. Loupe sur l'image
  D.magnifier = el => { const im = A.img(A.concepts[2], 'pic', el); im.style.position = 'absolute'; const l = h('div', '', null, el); l.style.cssText = `position:absolute;left:0;top:0;width:170px;height:170px;margin:-85px 0 0 -85px;border-radius:50%;border:4px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.4);background:url(${A.concepts[2]}) no-repeat;pointer-events:none;opacity:0;transition:opacity .3s`;
    const ptr = A.ptr(el); h('p', 'hint', 'Promenez la loupe', el);
    return () => { l.style.opacity = ptr.in ? 1 : 0; const W = el.clientWidth, H = el.clientHeight, z = 2.5; l.style.transform = `translate(${ptr.x}px,${ptr.y}px)`; l.style.backgroundSize = `${W * z}px ${H * z}px`; l.style.backgroundPosition = `${-ptr.x * z + 85}px ${-ptr.y * z + 85}px`; }; };

  // 2. Kaléidoscope
  D.kaleido = el => { el.classList.add('dark'); const [cv, c] = canvas(el); const im = A.img(A.mats[6]); const ptr = A.ptr(el);
    return (dt, t) => { if (!im.complete) return; const d = fit(cv, el), W = cv.width, H = cv.height, R = Math.max(W, H) * .7, n = 12; c.clearRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2);
      for (let i = 0; i < n; i++) { c.save(); c.rotate(i * 2 * Math.PI / n); if (i % 2) c.scale(1, -1); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, -Math.PI / n, Math.PI / n); c.closePath(); c.clip();
        c.rotate(t * .2 + (ptr.in ? ptr.nx * 2 : 0)); c.drawImage(im, -R * .2 + Math.sin(t * .3) * 60, -R * .5, R, R); c.restore(); } c.restore(); }; };

  // 3. Feux d'artifice au clic
  D.fireworks = el => { el.classList.add('dark'); const [cv, c] = canvas(el); const P = []; const ptr = A.ptr(el); let auto = 0;
    const boom = (x, y) => { const col = Math.random() < .5 ? '47,69,255' : '243,242,239'; for (let i = 0; i < 70; i++) { const a = rnd(0, 6.28), s = rnd(1, 5); P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, col }); } A.S.pop(); };
    el.addEventListener('pointerdown', () => boom(ptr.x, ptr.y)); h('p', 'hint', 'Cliquez pour lancer', el);
    return dt => { const d = fit(cv, el); c.fillStyle = 'rgba(31,30,27,.25)'; c.fillRect(0, 0, cv.width, cv.height); auto -= dt; if (auto < 0) { auto = rnd(.6, 1.4); boom(rnd(.2, .8) * el.clientWidth, rnd(.2, .6) * el.clientHeight); }
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.vy += .05; p.vx *= .98; p.vy *= .98; p.x += p.vx; p.y += p.vy; p.l -= dt * .7; if (p.l <= 0) { P.splice(i, 1); continue; } c.fillStyle = `rgba(${p.col},${p.l})`; c.beginPath(); c.arc(p.x * d, p.y * d, 2 * d, 0, 6.28); c.fill(); } }; };

  // 4. Rubans qui ondulent
  D.ribbons = el => { const [cv, c] = canvas(el);
    return (dt, t) => { const d = fit(cv, el), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H);
      for (let r = 0; r < 3; r++) { for (let x = 0; x < W; x += 3 * d) { const k = x / W, y = H / 2 + Math.sin(k * 6 + t * (1 + r * .3) + r) * H * .25, w = Math.cos(k * 9 + t * 1.5 + r * 2) * 30 * d;
        c.fillStyle = r === 1 ? (w > 0 ? '#2f45ff' : '#1a2799') : (w > 0 ? '#1f1e1b' : '#57544d'); c.fillRect(x, y - Math.abs(w) / 2 + (r - 1) * 50 * d, 3 * d + 1, Math.abs(w) + 2); } } }; };

  // 5. Boules qui fusionnent (métaballes)
  D.metaballs = el => { const [cv, c] = canvas(el); const ptr = A.ptr(el); const B = Array.from({ length: 6 }, () => ({ x: rnd(.2, .8), y: rnd(.2, .8), vx: rnd(-.2, .2), vy: rnd(-.2, .2), r: rnd(.08, .14) })); const S = 4;
    return dt => { const W = Math.ceil(el.clientWidth / S), H = Math.ceil(el.clientHeight / S); if (cv.width !== W) { cv.width = W; cv.height = H; } const id = c.createImageData(W, H), a = id.data;
      B.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < .1 || b.x > .9) b.vx *= -1; if (b.y < .1 || b.y > .9) b.vy *= -1; }); const all = B.concat(ptr.in ? [{ x: ptr.nx, y: ptr.ny, r: .12 }] : []);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; const nx = x / W, ny = y / H * H / W; all.forEach(b => { const dx = nx - b.x, dy = ny - b.y * H / W; s += b.r * b.r / (dx * dx + dy * dy + 1e-5); }); const i = (y * W + x) * 4;
        if (s > 1) { const e = s < 1.25; a[i] = e ? 31 : 47; a[i + 1] = e ? 30 : 69; a[i + 2] = e ? 27 : 255; a[i + 3] = 255; } else { a[i] = 243; a[i + 1] = 242; a[i + 2] = 239; a[i + 3] = 255; } }
      c.putImageData(id, 0, 0); cv.style.imageRendering = 'pixelated'; }; };

  // 6. Eau qui ondule (vagues au passage)
  D.water = el => { const [cv, c] = canvas(el); const ptr = A.ptr(el); const S = 4; let W = 0, H = 0, a, b;
    return () => { const w = Math.ceil(el.clientWidth / S), hh = Math.ceil(el.clientHeight / S); if (w !== W || hh !== H) { W = cv.width = w; H = cv.height = hh; a = new Float32Array(W * H); b = new Float32Array(W * H); }
      if (ptr.in) { const x = Math.floor(ptr.nx * W), y = Math.floor(ptr.ny * H); if (x > 1 && y > 1 && x < W - 2 && y < H - 2) a[y * W + x] = 500; } if (Math.random() < .03) a[Math.floor(rnd(2, H - 2)) * W + Math.floor(rnd(2, W - 2))] = 400;
      for (let i = W; i < W * (H - 1); i++) b[i] = ((a[i - 1] + a[i + 1] + a[i - W] + a[i + W]) / 2 - b[i]) * .97; [a, b] = [b, a];
      const id = c.createImageData(W, H), p = id.data; for (let i = 0; i < W * H; i++) { const v = clamp(a[i] / 120, -1, 1); p[i * 4] = 232 - v * 180; p[i * 4 + 1] = 231 - v * 150; p[i * 4 + 2] = 228 + v * 27; p[i * 4 + 3] = 255; } c.putImageData(id, 0, 0); cv.style.imageRendering = 'auto'; }; };

  // 7. Lettres avec gravité, qu'on peut lancer
  D.gravity = el => { const L = [...'OBTURA'].map((ch, i) => { const s = h('b', '', ch, el); s.style.cssText = `position:absolute;left:0;top:0;width:70px;height:70px;border-radius:16px;display:grid;place-items:center;font:400 44px var(--cond);background:${i % 2 ? '#1f1e1b' : '#2f45ff'};color:#fff;cursor:grab;touch-action:none;user-select:none`; return { s, x: 60 + i * 80, y: -80 * i, vx: 0, vy: 0, dn: false }; });
    L.forEach(o => { let lx, ly; o.s.addEventListener('pointerdown', e => { o.dn = true; lx = e.clientX; ly = e.clientY; o.s.setPointerCapture(e.pointerId); });
      o.s.addEventListener('pointermove', e => { if (!o.dn) return; o.vx = e.clientX - lx; o.vy = e.clientY - ly; o.x += o.vx; o.y += o.vy; lx = e.clientX; ly = e.clientY; }); o.s.addEventListener('pointerup', () => o.dn = false); });
    h('p', 'hint', 'Attrapez et lancez les lettres', el);
    return dt => { const W = el.clientWidth - 70, H = el.clientHeight - 70; L.forEach(o => { if (!o.dn) { o.vy += 1.1; o.x += o.vx; o.y += o.vy; o.vx *= .99; }
      if (o.y > H) { o.y = H; if (Math.abs(o.vy) > 3) A.S.tick(.6); o.vy *= -.55; o.vx *= .9; } if (o.x < 0) { o.x = 0; o.vx *= -.7; } if (o.x > W) { o.x = W; o.vx *= -.7; }
      o.s.style.transform = `translate(${o.x}px,${o.y}px) rotate(${o.vx * 2}deg)`; }); }; };

  // 8. Champ de flux (particules qui suivent un courant)
  D.flow = el => { const [cv, c] = canvas(el); const P = Array.from({ length: 700 }, () => ({ x: rnd(0, 1), y: rnd(0, 1) }));
    return (dt, t) => { const d = fit(cv, el), W = cv.width, H = cv.height; c.fillStyle = 'rgba(243,242,239,.08)'; c.fillRect(0, 0, W, H);
      P.forEach((p, i) => { const a = Math.sin(p.x * 6 + t * .3) * 2 + Math.cos(p.y * 5 - t * .2) * 2; p.x += Math.cos(a) * .0018; p.y += Math.sin(a) * .0018; if (p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1) { p.x = rnd(0, 1); p.y = rnd(0, 1); }
        c.fillStyle = i % 9 ? 'rgba(31,30,27,.5)' : '#2f45ff'; c.fillRect(p.x * W, p.y * H, 1.6 * d, 1.6 * d); }); }; };

  // 9. Courbes de Lissajous
  D.lissajous = el => { el.classList.add('dark'); const [cv, c] = canvas(el);
    return (dt, t) => { const d = fit(cv, el), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); c.lineWidth = 2 * d;
      [[3, 2, '#2f45ff'], [5, 4, 'rgba(243,242,239,.7)']].forEach(([a, b, col], k) => { c.strokeStyle = col; c.beginPath(); for (let i = 0; i <= 400; i++) { const s = i / 400 * 6.283; const x = W / 2 + Math.sin(a * s + t * (.5 + k * .2)) * W * .32, y = H / 2 + Math.sin(b * s) * H * .36; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); }; };

  // 10. Enseigne néon
  D.neon = el => { el.classList.add('dark'); css(el, '.ne{font:400 clamp(70px,11vw,130px)/1 var(--cond);letter-spacing:.06em;color:#dfe4ff;text-shadow:0 0 6px #fff,0 0 18px #2f45ff,0 0 40px #2f45ff,0 0 80px #2f45ff;margin:0}.ne span{transition:opacity .05s}');
    const p = h('p', 'ne', 'OBTURA', el); const cs = A.chars(p); return () => { cs.forEach(ch => { if (Math.random() < .01) { ch.style.opacity = .25; setTimeout(() => ch.style.opacity = 1, rnd(40, 160)); } }); }; };

  // 11. Barres d'égaliseur
  D.eqbars = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex;align-items:flex-end;gap:6px;height:60%'; const B = Array.from({ length: 24 }, (_, i) => { const b = h('i', '', null, w); b.style.cssText = `width:12px;border-radius:6px 6px 2px 2px;background:${i % 5 ? '#1f1e1b' : '#2f45ff'}`; return b; });
    return (dt, t) => B.forEach((b, i) => b.style.height = (12 + Math.abs(Math.sin(t * 3 + i * .5) * Math.cos(t * 1.7 + i * .2)) * 88) + '%'); };

  // 12. Coverflow
  D.coverflow = el => { el.style.perspective = '1000px'; const ims = A.concepts.concat(A.imgs).map(s => { const i = A.img(s, '', el); i.style.cssText = 'position:absolute;left:50%;top:50%;width:220px;aspect-ratio:4/3;margin:-82px 0 0 -110px;object-fit:cover;border-radius:10px;max-width:none;transition:transform .6s cubic-bezier(.2,.75,.2,1),filter .6s;-webkit-box-reflect:below 6px linear-gradient(transparent 60%,rgba(255,255,255,.3))'; return i; });
    let cur = 3; const lay = () => ims.forEach((im, i) => { const k = i - cur; im.style.transform = k === 0 ? 'translateZ(80px)' : `translateX(${k * 70 + Math.sign(k) * 110}px) rotateY(${-Math.sign(k) * 60}deg)`; im.style.zIndex = 20 - Math.abs(k); im.style.filter = `brightness(${k ? .7 : 1})`; });
    lay(); ims.forEach((im, i) => im.addEventListener('click', () => { cur = i; lay(); A.S.tick(); })); h('p', 'hint', 'Cliquez une image', el); let t = 0; return dt => { t += dt; if (t > 2.5) { t = 0; cur = (cur + 1) % ims.length; lay(); } }; };

  // 13. Carte à gratter
  D.scratch = el => { const im = A.img(A.concepts[3], 'pic', el); im.style.position = 'absolute'; const [cv, c] = canvas(el); cv.style.touchAction = 'none'; cv.style.cursor = 'crosshair';
    const reset = () => { const d = fit(cv, el); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#c9c6bf'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = '#57544d'; c.font = `600 ${28 * d}px Inter Tight`; c.textAlign = 'center'; c.fillText('Grattez ici', cv.width / 2, cv.height / 2); };
    setTimeout(reset, 50); let dn = false; const ptr = A.ptr(el); cv.addEventListener('pointerdown', () => dn = true); addEventListener('pointerup', () => dn = false);
    cv.addEventListener('pointermove', () => { if (!dn && A.fine) return; const d = cv.width / el.clientWidth; c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(ptr.x * d, ptr.y * d, 28 * d, 0, 6.28); c.fill(); if (Math.random() < .3) A.S.type(); });
    return { replay: reset }; };

  // 14. Dessin libre au pinceau bleu
  D.paint = el => { const [cv, c] = canvas(el); cv.style.touchAction = 'none'; cv.style.cursor = 'crosshair'; let dn = false, lx = 0, ly = 0; const ptr = A.ptr(el);
    const clear = () => { fit(cv, el); c.clearRect(0, 0, cv.width, cv.height); }; setTimeout(clear, 50);
    cv.addEventListener('pointerdown', () => { dn = true; const d = cv.width / el.clientWidth; lx = ptr.x * d; ly = ptr.y * d; }); addEventListener('pointerup', () => dn = false);
    cv.addEventListener('pointermove', () => { if (!dn) return; const d = cv.width / el.clientWidth, x = ptr.x * d, y = ptr.y * d, sp = Math.hypot(x - lx, y - ly); c.strokeStyle = '#2f45ff'; c.lineCap = 'round'; c.lineWidth = clamp(24 - sp * .4, 4, 24) * d; c.beginPath(); c.moveTo(lx, ly); c.lineTo(x, y); c.stroke(); lx = x; ly = y; });
    h('p', 'hint', 'Dessinez en restant appuyé', el); return { replay: clear }; };

  // 15. Pluie de lettres
  D.rain = el => { el.classList.add('dark'); const [cv, c] = canvas(el); let cols = []; const CH = 'OBTURASTUDIONANTES0123456789';
    return dt => { const d = fit(cv, el), fs = 16 * d, n = Math.floor(cv.width / fs); if (cols.length !== n) cols = Array.from({ length: n }, () => rnd(-40, 0));
      c.fillStyle = 'rgba(31,30,27,.12)'; c.fillRect(0, 0, cv.width, cv.height); c.font = `${fs}px JetBrains Mono`; cols.forEach((y, i) => { c.fillStyle = Math.random() < .05 ? '#fff' : '#2f45ff'; c.fillText(CH[Math.floor(Math.random() * CH.length)], i * fs, y * fs); cols[i] = y * fs > cv.height && Math.random() > .97 ? 0 : y + .5; }); }; };

  // 16. Mots qui se fondent l'un dans l'autre
  D.morphtext = el => { const id = 'mt' + Math.random().toString(36).slice(2); h('div', '', `<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 255 -140"/></filter></svg>`, el);
    const w = h('div', '', '<p class="big"></p><p class="big"></p>', el); w.style.cssText = `position:relative;filter:url(#${id});width:100%;height:120px`; const [a, b] = w.children; [a, b].forEach(p => p.style.cssText += ';position:absolute;inset:0;display:grid;place-items:center');
    const W = ['Création', 'Design', 'Code', 'Suivi', 'Nantes']; let i = 0, t = 0;
    return dt => { t += dt; const k = clamp((t % 2.2) / 1.2); if (t > 2.2) { t = 0; i = (i + 1) % W.length; } a.textContent = W[i]; b.textContent = W[(i + 1) % W.length];
      const bl = x => `blur(${Math.min(8 / (x + .01) - 8, 100)}px)`; b.style.filter = bl(k); b.style.opacity = Math.pow(k, .4); a.style.filter = bl(1 - k); a.style.opacity = Math.pow(1 - k, .4); }; };

  // 17. Les services en orbite
  D.orbit = el => { const c = h('div', '', '<b>Obtura</b>', el); c.style.cssText = 'position:relative;width:110px;height:110px;border-radius:50%;background:#2f45ff;color:#fff;display:grid;place-items:center;font-weight:600;letter-spacing:-.03em';
    const P = ['Création', 'Design', 'Code', 'Suivi'].map((t, i) => { const p = h('span', '', t, el); p.style.cssText = `position:absolute;left:50%;top:50%;padding:8px 14px;border-radius:999px;background:${i % 2 ? '#1f1e1b' : '#fff'};color:${i % 2 ? '#fff' : '#1f1e1b'};font-weight:500;white-space:nowrap`; return [p, 120 + (i % 2) * 50, .6 - i * .1, i * 1.6]; });
    for (const r of [120, 170]) { const o = h('i', '', null, el); o.style.cssText = `position:absolute;left:50%;top:50%;width:${r * 2}px;height:${r * .9 * 2}px;margin:${-r * .9}px 0 0 ${-r}px;border:1px dashed #c9c6bf;border-radius:50%`; }
    return (dt, t) => P.forEach(([p, r, s, o]) => { const a = t * s + o; p.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * r}px,${Math.sin(a) * r * .9}px)`; p.style.zIndex = Math.sin(a) > 0 ? 2 : 0; }); };

  // 18. Vague de pendules
  D.pendulum = el => { const w = h('div', '', null, el); w.style.cssText = 'position:absolute;inset:0;display:flex;justify-content:center;gap:10px';
    const P = Array.from({ length: 15 }, (_, i) => { const p = h('div', '', '<i></i>', w); const L = 120 + i * 10; p.style.cssText = `position:relative;width:2px;height:${L}px;background:#c9c6bf;transform-origin:top`; p.firstChild.style.cssText = `position:absolute;left:-11px;bottom:-11px;width:24px;height:24px;border-radius:50%;background:${i % 4 ? '#1f1e1b' : '#2f45ff'}`; return [p, 2 * Math.PI * (20 + i) / 30]; });
    return (dt, t) => P.forEach(([p, w2]) => p.style.transform = `rotate(${Math.sin(t * w2 * .5) * 35}deg)`); };

  // 19. Tuiles qui se retournent en vague pour révéler une image
  D.tileflip = el => { const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);width:88%;aspect-ratio:16/10;perspective:800px'; const T = [];
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const t = h('div', '', `<i></i><i></i>`, g); t.style.cssText = 'position:relative;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.7,0,.3,1)';
      const [f, b] = t.children; const bg = (src) => `background:url(${src}) ${-i * 100 / 7 * 1}% ${-j * 100 / 4 * 1}%/800% 500%`; f.style.cssText = `position:absolute;inset:0;backface-visibility:hidden;background:url(${A.concepts[0]});background-size:800% 500%;background-position:${i / 7 * 100}% ${j / 4 * 100}%`;
      b.style.cssText = `position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg);background:url(${A.concepts[4]});background-size:800% 500%;background-position:${i / 7 * 100}% ${j / 4 * 100}%`; T.push([t, i + j]); }
    let on = false; const flip = () => { on = !on; T.forEach(([t, k]) => setTimeout(() => t.style.transform = on ? 'rotateY(180deg)' : '', k * 60)); A.S.whoosh(); };
    let tt = 0; g.addEventListener('click', flip); h('p', 'hint', 'Cliquez pour retourner', el); return dt => { tt += dt; if (tt > 3.5) { tt = 0; flip(); } }; };

  // 20. Autocollant qui se décolle
  D.sticker = el => { css(el, '.stk{position:relative;width:200px;height:200px;cursor:pointer}.stk .f{position:absolute;inset:0;border-radius:50%;background:#2f45ff;color:#fff;display:grid;place-items:center;text-align:center;font-weight:700;font-size:26px;letter-spacing:-.04em;line-height:1;box-shadow:0 4px 10px rgba(0,0,0,.2);clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transition:clip-path .6s cubic-bezier(.2,.75,.2,1)}.stk .c{position:absolute;right:0;bottom:0;width:0;height:0;background:linear-gradient(135deg,#dcdad5 50%,#9aa6ff 50%);border-radius:0 0 50% 0;transition:width .6s cubic-bezier(.2,.75,.2,1),height .6s cubic-bezier(.2,.75,.2,1);box-shadow:-4px -4px 8px rgba(0,0,0,.15)}.stk:hover .f{clip-path:polygon(0 0,100% 0,100% 45%,45% 100%,0 100%)}.stk:hover .c{width:55%;height:55%}');
    h('div', 'stk', '<div class="f">Fait à<br>Nantes</div><div class="c"></div>', el); h('p', 'hint', 'Survolez pour décoller', el); };

  // 21. Lampe à lave
  D.lava = el => { const id = 'lv' + Math.random().toString(36).slice(2); h('div', '', `<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feGaussianBlur stdDeviation="14"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 26 -10"/></filter></svg>`, el);
    const w = h('div', '', null, el); w.style.cssText = `position:relative;width:180px;height:88%;border-radius:90px;background:#1f1e1b;overflow:hidden;filter:url(#${id})`;
    const B = Array.from({ length: 7 }, () => { const b = h('i', '', null, w); const s = rnd(40, 80); b.style.cssText = `position:absolute;left:50%;width:${s}px;height:${s}px;margin-left:${-s / 2}px;border-radius:50%;background:#2f45ff`; return [b, rnd(.15, .4), rnd(0, 6), rnd(-40, 40)]; });
    return (dt, t) => B.forEach(([b, s, o, x]) => b.style.transform = `translate(${x + Math.sin(t * s * 2 + o) * 20}px,${(Math.sin(t * s + o) * .5 + .5) * (w.clientHeight - 60)}px)`); };

  // 22. J'aime qui éclate
  D.like = el => { const b = h('button', '', '♥', el); b.type = 'button'; b.style.cssText = 'position:relative;width:110px;height:110px;border-radius:50%;border:0;background:#dcdad5;color:#8f8b82;font-size:52px;cursor:pointer;transition:background .3s,color .3s'; let on = false;
    b.addEventListener('click', () => { on = !on; b.style.background = on ? '#2f45ff' : '#dcdad5'; b.style.color = on ? '#fff' : '#8f8b82'; b.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.2)' }, { transform: 'none' }], { duration: 450 });
      if (on) { A.S.chime(); for (let i = 0; i < 14; i++) { const d = h('i', '', null, el); const a = i / 14 * 6.28; d.style.cssText = `position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:${i % 2 ? '#2f45ff' : '#1f1e1b'};pointer-events:none`;
        d.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * 110}px,${Math.sin(a) * 110}px) scale(.2)`, opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.2,.75,.2,1)' }).onfinish = () => d.remove(); } } }); };

  // 23. Anneaux de progression
  D.rings = el => { el.innerHTML = '<svg viewBox="0 0 200 200" style="width:220px;transform:rotate(-90deg)">' + [80, 62, 44].map((r, i) => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#dcdad5" stroke-width="14"/><circle class="rg" data-i="${i}" cx="100" cy="100" r="${r}" fill="none" stroke="${['#2f45ff', '#1f1e1b', '#8f9bff'][i]}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${2 * Math.PI * r}" stroke-dashoffset="${2 * Math.PI * r}"/>`).join('') + '</svg>';
    const R = [...el.querySelectorAll('.rg')]; const play = () => R.forEach((c, i) => { const L = +c.getAttribute('stroke-dasharray'); c.animate([{ strokeDashoffset: L }, { strokeDashoffset: L * (1 - [.82, .64, .9][i]) }], { duration: 1400, delay: i * 200, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'forwards' }); });
    play(); return { replay: play }; };

  // 24. Image qui éclate en morceaux et se reforme
  D.explode = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative;width:min(380px,84%);aspect-ratio:4/3;cursor:pointer'; const T = [];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const t = h('i', '', null, w); t.style.cssText = `position:absolute;left:${i * 12.5}%;top:${j * 100 / 6}%;width:12.6%;height:${100 / 6 + .1}%;background:url(${A.concepts[5]});background-size:800% 600%;background-position:${i / 7 * 100}% ${j / 5 * 100}%`; T.push(t); }
    w.addEventListener('click', () => { A.S.whoosh(); T.forEach(t => t.animate([{ transform: 'none' }, { transform: `translate(${rnd(-260, 260)}px,${rnd(-200, 200)}px) rotate(${rnd(-180, 180)}deg) scale(${rnd(.3, 1)})`, offset: .45 }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.7,0,.3,1)' })); });
    h('p', 'hint', 'Cliquez sur l\'image', el); };

  // 25. Photos qui se développent comme des polaroïds
  D.polaroid = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:14px';
    const play = () => { w.innerHTML = ''; A.concepts.slice(0, 3).forEach((s, i) => { const p = h('div', '', `<img src="${s}" alt="" style="width:100%;aspect-ratio:1;object-fit:cover;display:block"><p style="margin:10px 0 0;font:italic 18px var(--serif);text-align:center">${['Maison Brioche', 'Atelier Ligne', 'Le Petit Comptoir'][i]}</p>`, w);
      p.style.cssText = `width:150px;padding:10px 10px 14px;background:#fff;box-shadow:0 14px 30px -14px rgba(0,0,0,.4);transform:rotate(${(i - 1) * 5}deg)`;
      p.animate([{ transform: `translateY(-260px) rotate(${(i - 1) * 25}deg)`, opacity: 0 }, { transform: `rotate(${(i - 1) * 5}deg)`, opacity: 1 }], { duration: 800, delay: i * 250, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' });
      p.querySelector('img').animate([{ filter: 'brightness(3) grayscale(1) blur(4px)' }, { filter: 'none' }], { duration: 2600, delay: 600 + i * 250, fill: 'backwards' }); }); };
    play(); return { replay: play }; };

  // 26. Bulles qui montent et éclatent au survol
  D.bubbles = el => { const B = []; const add = () => { const s = rnd(30, 80), b = h('i', '', null, el); b.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,rgba(47,69,255,.35) 60%,rgba(47,69,255,.7));cursor:pointer`;
      const o = { b, x: rnd(0, el.clientWidth - s), y: el.clientHeight + s, s, v: rnd(30, 70), ph: rnd(0, 6) }; b.addEventListener('pointerenter', () => { b.animate([{ transform: b.style.transform + ' scale(1)', opacity: 1 }, { transform: b.style.transform + ' scale(1.6)', opacity: 0 }], { duration: 250 }).onfinish = () => { b.remove(); o.dead = true; }; A.S.pop(); }); B.push(o); };
    let t0 = 0; h('p', 'hint', 'Éclatez les bulles', el);
    return (dt, t) => { t0 -= dt; if (t0 < 0) { add(); t0 = rnd(.2, .6); } for (let i = B.length - 1; i >= 0; i--) { const o = B[i]; o.y -= o.v * dt; if (o.dead || o.y < -o.s) { o.b.remove(); B.splice(i, 1); continue; } o.b.style.transform = `translate(${o.x + Math.sin(t * 2 + o.ph) * 14}px,${o.y}px)`; } }; };

  // 27. Nuage de mots qui flottent
  D.wordcloud = el => { const W = ['site', 'design', 'Nantes', 'Obtura', 'code', 'couleurs', 'rapide', 'clair', 'sur mesure', 'suivi', 'maquette', 'animation', 'Google', 'téléphone', 'logo', 'boutique'];
    const ws = W.map((w, i) => { const s = h('span', '', w, el); const big = i === 3; s.style.cssText = `position:absolute;left:0;top:0;font-weight:${big ? 700 : 500};font-size:${big ? 54 : rnd(16, 32)}px;letter-spacing:-.04em;color:${big ? '#2f45ff' : i % 3 ? '#1f1e1b' : '#8f8b82'};white-space:nowrap;cursor:default;transition:font-size .3s`;
      s.addEventListener('pointerenter', () => { s.style.fontSize = '44px'; A.S.tick(1 + i * .05); }); s.addEventListener('pointerleave', () => s.style.fontSize = big ? '54px' : rnd(16, 32) + 'px'); return { s, a: rnd(0, 6.28), r: big ? 0 : rnd(.2, .45), sp: rnd(.05, .15) }; });
    return (dt, t) => { const Wd = el.clientWidth, H = el.clientHeight; ws.forEach(o => { const x = Wd / 2 + Math.cos(o.a + t * o.sp) * o.r * Wd, y = H / 2 + Math.sin(o.a * 1.3 + t * o.sp) * o.r * H * 1.4; o.s.style.transform = `translate(calc(${x}px - 50%),calc(${y}px - 50%))`; }); }; };
})();
