/* Démos : les curseurs */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;

  // 1. Encre fluide (la simulation tourne sur toute la page)
  D.fluid = el => { h('p', 'big', 'Bougez la souris<br><span class="serif">partout sur la page</span>', el); h('p', 'hint', 'Simulation de fluide en WebGL 2', el); };

  // 2. Rond qui suit avec retard et affiche un mot
  D.follow = el => { el.style.cursor = 'none'; const g = h('div', 'grid3', null, el);
    g.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:86%';
    const words = ['Voir', 'Lire', 'Ouvrir']; words.forEach((w, i) => { const c = h('div', '', `<img class="pic" src="${A.concepts[i]}" alt="">`, g); c.dataset.w = w; c.style.cssText = 'aspect-ratio:4/3;border-radius:12px;overflow:hidden'; });
    const dot = h('div', '', '<span></span>', el); dot.style.cssText = 'position:absolute;left:0;top:0;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--brand);display:grid;place-items:center;color:#fff;font:500 11px var(--mono);text-transform:uppercase;pointer-events:none;transition:width .35s,height .35s,margin .35s;z-index:5';
    const sp = dot.firstChild; const ptr = A.ptr(el); let x = 0, y = 0;
    el.addEventListener('pointerover', e => { const c = e.target.closest('[data-w]'); if (c) { dot.style.width = dot.style.height = '80px'; dot.style.margin = '-40px 0 0 -40px'; sp.textContent = c.dataset.w; } else { dot.style.width = dot.style.height = '14px'; dot.style.margin = '-7px 0 0 -7px'; sp.textContent = ''; } });
    return dt => { x = lerp(x, ptr.x, 1 - Math.pow(.0008, dt)); y = lerp(y, ptr.y, 1 - Math.pow(.0008, dt)); dot.style.transform = `translate(${x}px,${y}px)`; dot.style.opacity = ptr.in ? 1 : 0; }; };

  // 3. Trainée d'images qui suit la vitesse
  D.imgtrail = el => { h('p', 'big', 'Glissez ici', el).style.color = 'var(--t3)'; const ptr = A.ptr(el); let lx = null, ly = null, i = 0;
    el.addEventListener('pointermove', () => { if (lx === null) { lx = ptr.x; ly = ptr.y; return; } const d = Math.hypot(ptr.x - lx, ptr.y - ly); if (d < 70) return; lx = ptr.x; ly = ptr.y;
      const im = A.img([...A.concepts, ...A.mats][i++ % 22], '', el); const sp = clamp(d / 160, .6, 1.3), r = rnd(-14, 14);
      im.style.cssText = 'position:absolute;left:0;top:0;width:120px;aspect-ratio:4/3;object-fit:cover;border-radius:8px;max-width:none;pointer-events:none';
      im.animate([{ transform: `translate(${ptr.x - 60}px,${ptr.y - 45}px) scale(.3) rotate(${r}deg)`, opacity: 0 }, { transform: `translate(${ptr.x - 60}px,${ptr.y - 45}px) scale(${sp}) rotate(${r}deg)`, opacity: 1, offset: .15 }, { transform: `translate(${ptr.x - 60}px,${ptr.y + 30}px) scale(${sp * .5}) rotate(${r * 1.6}deg)`, opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.2,.75,.2,1)' }).onfinish = () => im.remove(); A.S.tick(.8); });
    el.addEventListener('pointerleave', () => { lx = null; }); };

  // 4. Chaîne de points à ressort
  D.springtrail = el => { el.classList.add('dark'); const ptr = A.ptr(el); const pts = Array.from({ length: 16 }, (_, i) => { const d = h('i', '', null, el); const s = 26 - i * 1.3; d.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;margin:${-s / 2}px 0 0 ${-s / 2}px;border-radius:50%;background:${i % 4 ? '#f3f2ef' : '#2f45ff'};opacity:${1 - i / 18};pointer-events:none`; return { d, x: 0, y: 0 }; });
    h('p', 'hint', 'Bougez la souris', el);
    return () => { let tx = ptr.in ? ptr.x : el.clientWidth / 2 + Math.cos(performance.now() / 600) * 120, ty = ptr.in ? ptr.y : el.clientHeight / 2 + Math.sin(performance.now() / 400) * 70;
      pts.forEach((p, i) => { p.x = lerp(p.x, tx, .35); p.y = lerp(p.y, ty, .35); p.d.style.transform = `translate(${p.x}px,${p.y}px)`; tx = p.x; ty = p.y; }); }; };

  // 5. Particules qui jaillissent du curseur
  D.sparks = el => { el.classList.add('dark'); const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const c = cv.getContext('2d'); const ptr = A.ptr(el); const P = [];
    h('p', 'hint', 'Bougez ou cliquez', el);
    el.addEventListener('pointerdown', () => { for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), s = rnd(2, 9); P.push({ x: ptr.x, y: ptr.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1 }); } A.S.pop(); });
    return dt => { const d = devicePixelRatio; A.size(cv, el.clientWidth * d, el.clientHeight * d); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, el.clientWidth, el.clientHeight);
      if (ptr.in) for (let i = 0; i < 3; i++) P.push({ x: ptr.x, y: ptr.y, vx: rnd(-1.5, 1.5) + ptr.vx * .2, vy: rnd(-2, 0) + ptr.vy * .2, l: 1 });
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.vy += .12; p.x += p.vx; p.y += p.vy; p.l -= dt * .9; if (p.l <= 0) { P.splice(i, 1); continue; }
        c.fillStyle = i % 5 ? `rgba(243,242,239,${p.l})` : `rgba(47,69,255,${p.l})`; c.beginPath(); c.arc(p.x, p.y, 2.5 * p.l + .5, 0, 6.28); c.fill(); } }; };

  // 6. Curseurs fantômes de l'équipe
  D.ghosts = el => { h('p', 'big', 'Gabriel et Arthur<br><span class="serif">travaillent ici</span>', el).style.fontSize = 'clamp(30px,4vw,50px)';
    const gs = [['Gabriel', '#2f45ff'], ['Arthur', '#1f1e1b']].map(([n, c]) => { const g = h('div', '', `<svg viewBox="0 0 16 16" width="18" height="18"><path d="M2 1.5l11.5 6-5 1.4-2.3 4.8z" fill="${c}" stroke="#fff" stroke-width="1.2"/></svg><span style="margin-top:14px;background:${c};color:#fff;font:500 12px var(--sans);padding:4px 8px;border-radius:8px 8px 8px 2px">${n}</span>`, el);
      g.style.cssText = 'position:absolute;left:0;top:0;display:flex;gap:2px;pointer-events:none'; return { g, x: rnd(40, 300), y: rnd(40, 250), tx: 0, ty: 0, t: 0 }; });
    return dt => { gs.forEach(g => { g.t -= dt; if (g.t <= 0) { g.tx = rnd(20, el.clientWidth - 100); g.ty = rnd(20, el.clientHeight - 60); g.t = rnd(1.2, 3); } const k = 1 - Math.pow(.05, dt); g.x = lerp(g.x, g.tx, k); g.y = lerp(g.y, g.ty, k); g.g.style.transform = `translate(${g.x}px,${g.y}px)`; }); }; };

  // 7. Lampe torche
  D.spotlight = el => { el.classList.add('dark'); const im = A.img(A.concepts[2], 'pic', el); im.style.position = 'absolute'; const m = h('div', '', null, el); m.style.cssText = 'position:absolute;inset:0;background:radial-gradient(160px circle at var(--x,50%) var(--y,50%),transparent 0,rgba(15,14,13,.96) 100%)';
    const ptr = A.ptr(el); let x = 50, y = 50; h('p', 'hint', 'Éclairez avec la souris', el);
    return () => { const tx = ptr.in ? ptr.nx * 100 : 50 + Math.cos(performance.now() / 900) * 25, ty = ptr.in ? ptr.ny * 100 : 50 + Math.sin(performance.now() / 700) * 20; x = lerp(x, tx, .12); y = lerp(y, ty, .12); m.style.setProperty('--x', x + '%'); m.style.setProperty('--y', y + '%'); }; };

  // 8. Grille de points qui se creuse sous la souris
  D.dotgrid = el => { const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const c = cv.getContext('2d'); const ptr = A.ptr(el); let mx = -999, my = -999;
    return () => { const W = el.clientWidth, H = el.clientHeight, d = devicePixelRatio; A.size(cv, W * d, H * d); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); mx = lerp(mx, ptr.in ? ptr.x : -999, .2); my = lerp(my, ptr.in ? ptr.y : -999, .2);
      for (let x = 12; x < W; x += 22) for (let y = 12; y < H; y += 22) { const dx = x - mx, dy = y - my, dd = Math.hypot(dx, dy), k = clamp(1 - dd / 130);
        const px = x + dx / (dd || 1) * k * 18, py = y + dy / (dd || 1) * k * 18; c.fillStyle = k > .05 ? `rgba(47,69,255,${.4 + k * .6})` : '#c9c6bf'; c.beginPath(); c.arc(px, py, 1.6 + k * 3, 0, 6.28); c.fill(); } }; };

  // 9. Des yeux qui suivent
  D.eyes = el => { const f = h('div', '', '<span><i></i></span><span><i></i></span>', el); f.style.cssText = 'width:200px;height:200px;border-radius:50%;background:var(--ink);display:flex;justify-content:center;align-items:center;gap:22px';
    const eyes = [...f.children]; eyes.forEach(e => { e.style.cssText = 'width:54px;height:68px;border-radius:50%;background:#f3f2ef;display:grid;place-items:center;transition:transform .12s'; e.firstChild.style.cssText = 'width:24px;height:24px;border-radius:50%;background:var(--brand)'; });
    const ptr = A.ptr(el); let blink = 2; h('p', 'hint', 'Ils vous regardent', el);
    return dt => { blink -= dt; if (blink < 0) { eyes.forEach(e => { e.style.transform = 'scaleY(.08)'; setTimeout(() => e.style.transform = '', 130); }); blink = rnd(1.5, 4); }
      const r = el.getBoundingClientRect(); eyes.forEach(e => { const q = e.getBoundingClientRect(), tx = ptr.in ? ptr.x : el.clientWidth / 2 + Math.cos(performance.now() / 800) * 200, ty = ptr.in ? ptr.y : el.clientHeight / 2;
        const a = Math.atan2(ty - (q.top - r.top + q.height / 2), tx - (q.left - r.left + q.width / 2)); e.firstChild.style.transform = `translate(${Math.cos(a) * 13}px,${Math.sin(a) * 16}px)`; }); }; };

  // 10. Ligne élastique qui suit
  D.rope = el => { const sv = h('div', '', '<svg width="100%" height="100%" style="position:absolute;inset:0"><path fill="none" stroke="#2f45ff" stroke-width="6" stroke-linecap="round"/></svg>', el); const path = el.querySelector('path'); const ptr = A.ptr(el);
    const N = 30, pts = Array.from({ length: N }, () => ({ x: 0, y: 0 })); h('p', 'hint', 'Tirez la ligne', el);
    return () => { const t = performance.now() / 1000; let tx = ptr.in ? ptr.x : el.clientWidth / 2 + Math.cos(t) * 160, ty = ptr.in ? ptr.y : el.clientHeight / 2 + Math.sin(t * 2) * 60;
      pts[0].x = lerp(pts[0].x, tx, .5); pts[0].y = lerp(pts[0].y, ty, .5); for (let i = 1; i < N; i++) { pts[i].x = lerp(pts[i].x, pts[i - 1].x, .4); pts[i].y = lerp(pts[i].y, pts[i - 1].y, .4); }
      let d = `M${pts[0].x},${pts[0].y}`; for (let i = 1; i < N - 1; i++) { const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2; d += ` Q${pts[i].x},${pts[i].y} ${mx},${my}`; } path.setAttribute('d', d); }; };

  // 11. Curseur qui fusionne avec le texte (différence)
  D.blend = el => { h('p', 'big', 'Inversez<br>les couleurs', el); const b = h('div', '', null, el); b.style.cssText = 'position:absolute;left:0;top:0;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:#fff;mix-blend-mode:difference;pointer-events:none;transition:width .3s,height .3s,margin .3s';
    const ptr = A.ptr(el); let x = 0, y = 0; return () => { x = lerp(x, ptr.in ? ptr.x : el.clientWidth / 2, .15); y = lerp(y, ptr.in ? ptr.y : el.clientHeight / 2, .15); b.style.transform = `translate(${x}px,${y}px)`; }; };

  // 12. Halo de couleur qui suit (lueur)
  D.glowfollow = el => { el.classList.add('dark'); h('p', 'big', 'Lumière', el).style.position = 'relative'; const g = h('div', '', null, el); g.style.cssText = 'position:absolute;left:0;top:0;width:320px;height:320px;margin:-160px 0 0 -160px;border-radius:50%;background:radial-gradient(circle,rgba(47,69,255,.75),transparent 65%);filter:blur(10px);pointer-events:none;z-index:-1';
    const ptr = A.ptr(el); let x = 200, y = 150; return () => { x = lerp(x, ptr.in ? ptr.x : el.clientWidth / 2, .08); y = lerp(y, ptr.in ? ptr.y : el.clientHeight / 2, .08); g.style.transform = `translate(${x}px,${y}px)`; }; };
})();
