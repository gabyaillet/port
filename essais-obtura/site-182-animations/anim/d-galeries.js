/* Démos : galeries et carrousels */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const all = () => [...A.concepts, ...A.imgs, ...A.mats];
  const tile = (parent, src, w = 140, r = 10) => { const i = A.img(src, '', parent); i.style.cssText = `position:absolute;left:50%;top:50%;width:${w}px;aspect-ratio:4/3;object-fit:cover;border-radius:${r}px;max-width:none;margin:${-w * .375}px 0 0 ${-w / 2}px;will-change:transform;box-shadow:0 14px 30px -16px rgba(0,0,0,.5)`; return i; };
  const drag = el => { const s = { off: 0, v: 0, dn: false, x: 0 }; el.style.cursor = 'grab'; el.style.touchAction = 'pan-y';
    el.addEventListener('pointerdown', e => { s.dn = true; s.x = e.clientX; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!s.dn) return; const d = e.clientX - s.x; s.x = e.clientX; s.v = d; s.off += d; });
    el.addEventListener('pointerup', () => { s.dn = false; }); el.addEventListener('pointercancel', () => { s.dn = false; });
    s.step = dt => { if (!s.dn) { s.off += s.v; s.v *= Math.pow(.04, dt); } }; return s; };

  // 1. Carrousel courbé vu de l'intérieur (outpace)
  D.curved = el => { el.style.perspective = '900px'; const ims = A.concepts.concat(A.imgs).map(s => tile(el, s, 210, 12)); const dr = drag(el); let a = 0; h('p', 'hint', 'Glissez', el);
    return dt => { dr.step(dt); a = lerp(a, dr.off * .15 - performance.now() / 1000 * 4, .1); const N = ims.length, ST = 360 / N, R = 360;
      ims.forEach((im, i) => { let t = ((i * ST + a) % 360 + 540) % 360 - 180; const rad = t * Math.PI / 180; im.style.visibility = Math.abs(t) > 70 ? 'hidden' : 'visible';
        im.style.transform = `translate3d(${Math.sin(rad) * R}px,0,${R * (1 - Math.cos(rad)) * .6}px) rotateY(${-t}deg)`; }); }; };

  // 2. Arche qui tourne (Legacy LinQ)
  D.arch = el => { const ims = all().slice(0, 14).map(s => tile(el, s, 110, 8)); h('p', 'big', 'Studio', el).style.cssText += ';position:relative;margin-top:120px'; let a = 0;
    return dt => { a += dt * 10; const R = Math.min(el.clientWidth * .42, 300), ry = R * .7; ims.forEach((im, i) => { const t = (i / ims.length * 360 + a) % 360, r = t * Math.PI / 180, vis = Math.cos(r);
      im.style.transform = `translate(${Math.sin(r) * R}px,${-Math.cos(r) * ry + 60}px) rotate(${Math.sin(r) * 28}deg) scale(${.7 + vis * .3})`; im.style.opacity = clamp(vis * 1.6 + .3); im.style.zIndex = vis > 0 ? 1 : -1; }); }; };

  // 3. Spirale 3D (spiral flux)
  D.spiral = el => { el.style.perspective = '1000px'; const w = h('div', '', null, el); w.style.cssText = 'position:absolute;inset:0;transform-style:preserve-3d'; const ims = all().map(s => tile(w, s, 120, 6)); const dr = drag(el); let a = 0; h('p', 'hint', 'Glissez', el);
    return dt => { dr.step(dt); a = lerp(a, dr.off * .3 + performance.now() / 1000 * 18, .1); ims.forEach((im, i) => { const t = i * 34 + a, r = t * Math.PI / 180, y = (i - ims.length / 2) * 22 - ((a / 34 * 22) % (ims.length * 22)) + ims.length * 11;
      const yy = ((y % (ims.length * 22)) + ims.length * 22) % (ims.length * 22) - ims.length * 11; im.style.transform = `translate3d(${Math.sin(r) * 220}px,${yy}px,${Math.cos(r) * 220}px) rotateY(${t}deg)`; im.style.opacity = clamp(1 - Math.abs(yy) / (ims.length * 11)); }); }; };

  // 4. Hélice de cartes autour d'un pilier
  D.helix = el => { el.classList.add('dark'); el.style.perspective = '1100px'; const ims = A.concepts.concat(A.concepts).map(s => tile(el, s, 180, 4)); let a = 0;
    return dt => { a += dt * 20; ims.forEach((im, i) => { const t = i * 45 + a, r = t * Math.PI / 180, y = 120 - i * 28 + ((a * .8) % 28);
      im.style.transform = `translate3d(${Math.sin(r) * 170}px,${y}px,${Math.cos(r) * 170 - 100}px) rotateY(${t}deg)`; im.style.filter = `brightness(${.45 + .55 * (Math.cos(r) * .5 + .5)})`; }); }; };

  // 5. Éventail
  D.fan = el => { const ims = A.concepts.slice(0, 5).map(s => tile(el, s, 170, 12)); let open = 0, to = 0; el.addEventListener('pointerenter', () => { to = 1; A.S.whoosh(); }); el.addEventListener('pointerleave', () => { to = 0; });
    h('p', 'hint', 'Survolez pour ouvrir', el);
    return () => { open = lerp(open, to || (.25 + Math.sin(performance.now() / 900) * .1), .08); ims.forEach((im, i) => { const k = i - 2; im.style.transformOrigin = '50% 180%'; im.style.transform = `rotate(${k * 16 * open}deg) translateY(${Math.abs(k) * 10 * open}px)`; im.style.zIndex = 5 - Math.abs(k); }); }; };

  // 6. Tunnel d'images
  D.tunnel = el => { el.style.perspective = '600px'; const w = h('div', '', null, el); w.style.cssText = 'position:absolute;inset:0;transform-style:preserve-3d';
    const T = all().concat(all()).map((s, i) => { const im = tile(w, s, 120, 8); const wall = i % 4, u = rnd(-1, 1); return { im, x: wall === 0 ? -260 : wall === 1 ? 260 : u * 260, y: wall === 2 ? -150 : wall === 3 ? 150 : u * 140, z: -i * 110 }; });
    const DEP = T.length * 110; h('p', 'big', 'Sur mesure.', el).style.position = 'relative';
    return dt => { const cam = performance.now() / 1000 * 260; T.forEach(t => { let z = ((t.z + cam) % DEP + DEP) % DEP - DEP + 300; t.im.style.transform = `translate3d(${t.x}px,${t.y}px,${z}px)`; t.im.style.opacity = clamp((z + DEP - 300) / 600) * clamp((330 - z) / 200); }); }; };

  // 7. Mosaïque en colonnes qui montent et descendent (Kove)
  D.columns = el => { el.style.display = 'flex'; el.style.gap = '8px'; el.style.padding = '0 8px'; const cols = [0, 1, 2, 3].map(c => { const col = h('div', '', null, el); col.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:8px;will-change:transform';
      for (let i = 0; i < 10; i++) { const im = A.img(all()[(c * 5 + i) % 26], '', col); im.style.cssText = 'width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:8px'; } return col; });
    let t = 0; return dt => { t += dt * 40; cols.forEach((c, i) => { const h2 = c.scrollHeight / 2; const y = i % 2 ? -h2 + (t % h2) : -(t % h2); c.style.transform = `translateY(${y}px)`; }); }; };

  // 8. Mur en maçonnerie avec filtres (posts.design)
  D.masonry = el => { el.classList.add('scroll'); el.style.padding = '10px'; const bar = h('div', '', null, el); bar.style.cssText = 'display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;position:sticky;top:0;z-index:3';
    const cats = ['Tout', 'Concepts', 'Projets', 'Matière'], g = h('div', '', null, el); g.style.cssText = 'position:relative;width:100%';
    const items = [...A.concepts.map(s => [s, 'Concepts']), ...A.imgs.map(s => [s, 'Projets']), ...A.mats.slice(0, 8).map(s => [s, 'Matière'])].map(([s, c], i) => { const d = A.img(s, '', g); d.dataset.c = c; d.style.cssText = `position:absolute;left:0;top:0;object-fit:cover;border-radius:10px;transition:transform .7s cubic-bezier(.2,.75,.2,1),opacity .4s;aspect-ratio:${[4 / 3, 1, 3 / 4, 16 / 10][i % 4]}`; return d; });
    const lay = f => { const W = g.clientWidth || (el.clientWidth - 20), n = 3, cw = (W - 16) / n, hs = [0, 0, 0]; items.forEach(d => { const on = f === 'Tout' || d.dataset.c === f; d.style.width = cw + 'px'; d.style.opacity = on ? 1 : 0; if (!on) return; let c = hs.indexOf(Math.min(...hs)); d.style.transform = `translate(${c * (cw + 8)}px,${hs[c]}px)`; hs[c] += d.offsetHeight + 8; }); g.style.height = Math.max(...hs) + 'px'; };
    cats.forEach((c, i) => { const b = h('button', '', c, bar); b.type = 'button'; b.style.cssText = `padding:7px 14px;border-radius:12px;border:0;cursor:pointer;background:${i ? '#dcdad5' : '#1f1e1b'};color:${i ? '#1f1e1b' : '#fff'}`;
      b.addEventListener('click', () => { [...bar.children].forEach(x => { x.style.background = x === b ? '#1f1e1b' : '#dcdad5'; x.style.color = x === b ? '#fff' : '#1f1e1b'; }); lay(c); A.S.tick(); }); });
    setTimeout(() => lay('Tout'), 60); setTimeout(() => lay('Tout'), 600); items.forEach(d => d.addEventListener('load', () => lay('Tout'))); };

  // 9. Avant / après
  D.compare = el => { const w = h('div', '', `<img class="pic" src="${A.concepts[0]}" alt=""><div class="wf"></div><input type="range" min="0" max="100" value="50" aria-label="Comparer"><span class="hd"></span>`, el);
    w.style.cssText = 'position:relative;width:86%;aspect-ratio:16/10;border-radius:14px;overflow:hidden;--p:50%';
    const wf = w.querySelector('.wf'); wf.style.cssText = 'position:absolute;inset:0;background:#f3f2ef;background-image:linear-gradient(#c9c6bf 1px,transparent 1px),linear-gradient(90deg,#c9c6bf 1px,transparent 1px);background-size:22px 22px;clip-path:inset(0 calc(100% - var(--p)) 0 0)';
    const inp = w.querySelector('input'); inp.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0';
    const hd = w.querySelector('.hd'); hd.style.cssText = 'position:absolute;top:0;bottom:0;left:var(--p);width:3px;background:#2f45ff;pointer-events:none';
    let last = 50; inp.addEventListener('input', () => { w.style.setProperty('--p', inp.value + '%'); if (Math.abs(inp.value - last) > 4) { A.S.tick(); last = +inp.value; } }); h('p', 'hint', 'Glissez', el); };

  // 10. Cylindre qui tourne (vu de l'extérieur)
  D.cylinder = el => { el.style.perspective = '1000px'; const w = h('div', '', null, el); w.style.cssText = 'position:absolute;inset:0;transform-style:preserve-3d'; const ims = A.concepts.concat(A.imgs).map(s => tile(w, s, 160, 8)); const dr = drag(el); let a = 0;
    return dt => { dr.step(dt); a = lerp(a, dr.off * .3 + performance.now() / 1000 * 12, .1); const N = ims.length; ims.forEach((im, i) => { const t = i * 360 / N + a; im.style.transform = `rotateY(${t}deg) translateZ(300px)`; im.style.backfaceVisibility = 'hidden'; }); }; };

  // 11. Défilement infini penché
  D.skew = el => { el.style.display = 'block'; el.style.paddingTop = '70px'; const row = h('div', '', null, el); row.style.cssText = 'display:flex;gap:14px;width:max-content;transform-origin:center';
    all().concat(all()).forEach(s => { const i = A.img(s, '', row); i.style.cssText = 'width:200px;aspect-ratio:3/4;object-fit:cover;border-radius:12px'; }); const dr = drag(el); let x = 0, v = 0;
    return dt => { dr.step(dt); const tx = -performance.now() / 1000 * 60 + dr.off; v = lerp(v, tx - x, .2); x = tx; const W = row.scrollWidth / 2; row.style.transform = `translateX(${((x % W) - W) % W}px) skewX(${clamp(-v * .6, -20, 20)}deg)`; }; };

  // 12. Deux anneaux en perspective (vortex)
  D.vortex = el => { el.style.perspective = '700px'; const w = h('div', '', null, el); w.style.cssText = 'position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(60deg)';
    const r1 = all().slice(0, 9).map(s => tile(w, s, 70, 10)), r2 = all().slice(9, 27).map(s => tile(w, s, 70, 10)); let a = 0;
    return dt => { a += dt * 14; [[r1, 140, 1], [r2, 280, -1]].forEach(([R, rad, dir]) => R.forEach((im, i) => { const t = (i / R.length) * 360 + a * dir; im.style.transform = `rotateZ(${t}deg) translateY(${rad}px) rotateX(-60deg)`; })); }; };

  // 13. Galerie qui zoome au défilement de la carte
  D.zoomgrid = el => { el.classList.add('scroll'); const wr = h('div', '', null, el); wr.style.height = '900px'; const pin = h('div', '', null, wr); pin.style.cssText = 'position:sticky;top:0;height:340px;overflow:hidden;display:grid;place-items:center';
    const g = h('div', '', null, pin); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:90%;transform-origin:center';
    for (let i = 0; i < 9; i++) { const im = A.img(all()[i], '', g); im.style.cssText = 'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px'; } h('p', 'hint', 'Défilez dans la carte', el);
    return () => { const p = clamp(el.scrollTop / (wr.clientHeight - el.clientHeight)); g.style.transform = `scale(${1 + p * 2.2})`; }; };
})();
