/* Démos : effets au survol */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);
  const pic = (parent, src, extra = '') => { const c = h('div', '', `<img class="pic" src="${src}" alt="">${extra}`, parent); c.style.cssText = 'position:relative;width:min(320px,74%);aspect-ratio:4/3;border-radius:14px;overflow:hidden;cursor:pointer'; return c; };

  // 1. Rideau : une autre image glisse par-dessus
  D.hcurtain = el => { const c = pic(el, A.concepts[0], `<img class="pic b" src="${A.concepts[1]}" alt="">`); const b = c.querySelector('.b'); b.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 0 0 100%);transition:clip-path .7s cubic-bezier(.7,0,.3,1)';
    c.addEventListener('pointerenter', () => { b.style.clipPath = 'inset(0 0 0 0)'; A.S.whoosh(); }); c.addEventListener('pointerleave', () => b.style.clipPath = 'inset(0 0 0 100%)'); h('p', 'hint', 'Survolez', el); };

  // 2. Liste dont l'aperçu suit la souris
  D.listpreview = el => { el.style.display = 'block'; el.style.padding = '18px 24px'; const pv = h('div', '', '<img class="pic" alt="">', el); pv.style.cssText = 'position:absolute;left:0;top:0;width:180px;aspect-ratio:4/3;border-radius:10px;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3';
    const names = ['Maison Brioche', 'Atelier Ligne', 'Le Petit Comptoir', 'Pétale', 'Garage du Pont', 'Élan'];
    names.forEach((n, i) => { const r = h('div', '', `<span style="font:500 12px var(--mono);color:#8f8b82">0${i + 1}</span><b style="font-weight:600;font-size:24px;letter-spacing:-.04em">${n}</b><span style="margin-left:auto;color:#8f8b82;font-size:13px">Concept</span>`, el);
      r.style.cssText = 'display:flex;gap:16px;align-items:baseline;padding:10px 0;border-top:1px solid #dcdad5;cursor:pointer;transition:padding .4s cubic-bezier(.2,.75,.2,1)';
      r.addEventListener('pointerenter', () => { pv.firstChild.src = A.concepts[i]; pv.style.opacity = 1; r.style.paddingLeft = '12px'; A.S.tick(); }); r.addEventListener('pointerleave', () => { r.style.paddingLeft = ''; }); });
    el.addEventListener('pointerleave', () => pv.style.opacity = 0); const ptr = A.ptr(el); let x = 0, y = 0, v = 0;
    return () => { const ox = x; x = lerp(x, ptr.x + 20, .15); y = lerp(y, ptr.y - 70, .15); v = lerp(v, x - ox, .2); pv.style.transform = `translate(${x}px,${y}px) rotate(${clamp(v * .5, -12, 12)}deg)`; }; };

  // 3. Zoom doux de l'image
  D.hzoom = el => { const c = pic(el, A.concepts[2]); const i = c.firstChild; i.style.transition = 'transform 1.1s cubic-bezier(.2,.75,.2,1)'; c.addEventListener('pointerenter', () => i.style.transform = 'scale(1.15) rotate(1deg)'); c.addEventListener('pointerleave', () => i.style.transform = ''); h('p', 'hint', 'Survolez', el); };

  // 4. Volets qui s'ouvrent
  D.shutter = el => { const c = pic(el, A.concepts[4]); const sl = Array.from({ length: 6 }, (_, i) => { const s = h('i', '', null, c); s.style.cssText = `position:absolute;left:${i * 100 / 6}%;top:0;width:${100 / 6 + .5}%;height:100%;background:#1f1e1b;transform-origin:top;transition:transform .5s cubic-bezier(.7,0,.3,1) ${i * .05}s`; return s; });
    c.addEventListener('pointerenter', () => { sl.forEach(s => s.style.transform = 'scaleY(0)'); A.S.whoosh(); }); c.addEventListener('pointerleave', () => sl.forEach(s => s.style.transform = '')); h('p', 'hint', 'Survolez', el); };

  // 5. Balayage en diagonale
  D.diagonal = el => { const c = pic(el, A.concepts[5], '<i class="dg"></i><b class="tx">Élan</b>'); const d = c.querySelector('.dg'), t = c.querySelector('.tx');
    d.style.cssText = 'position:absolute;inset:-50%;background:#2f45ff;transform:translate(-100%,-100%) rotate(45deg);transition:transform .6s cubic-bezier(.7,0,.3,1)'; t.style.cssText = 'position:absolute;left:20px;bottom:16px;color:#fff;font-size:30px;letter-spacing:-.04em;opacity:0;transition:opacity .3s .25s';
    c.addEventListener('pointerenter', () => { d.style.transform = 'translate(0,0) rotate(45deg)'; t.style.opacity = 1; }); c.addEventListener('pointerleave', () => { d.style.transform = 'translate(-100%,-100%) rotate(45deg)'; t.style.opacity = 0; }); h('p', 'hint', 'Survolez', el); };

  // 6. Les cartes s'écartent au survol
  D.spread = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex'; const cs = A.concepts.slice(0, 5).map((s, i) => { const c = h('div', '', `<img class="pic" src="${s}" alt="">`, w); c.style.cssText = 'width:130px;aspect-ratio:3/4;border-radius:12px;overflow:hidden;margin-left:-60px;transition:transform .5s cubic-bezier(.2,.75,.2,1),margin .5s cubic-bezier(.2,.75,.2,1);box-shadow:-8px 0 20px -8px rgba(0,0,0,.4);cursor:pointer'; if (!i) c.style.marginLeft = '0';
      c.addEventListener('pointerenter', () => { c.style.transform = 'translateY(-24px) rotate(-3deg)'; c.style.marginRight = '50px'; A.S.tick(); }); c.addEventListener('pointerleave', () => { c.style.transform = ''; c.style.marginRight = ''; }); return c; }); };

  // 7. Image qui se pixelise au survol
  D.pixelate = el => { const c = pic(el, A.imgs[2]); const cv = h('canvas', '', null, c); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:0'; const x = cv.getContext('2d'); const im = c.firstChild; let k = 0, dir = -1;
    c.addEventListener('pointerenter', () => dir = 1); c.addEventListener('pointerleave', () => dir = -1); h('p', 'hint', 'Survolez', el);
    return dt => { k = clamp(k + dir * dt * 2); cv.style.opacity = k > .01 ? 1 : 0; if (k <= .01 || !im.complete) return; const s = Math.max(4, Math.round(64 * (1 - k) + 6)); cv.width = s; cv.height = Math.round(s * .75); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, cv.width, cv.height); }; };

  // 8. Texte qui se dédouble en couleur
  D.double = el => { css(el, '.db{position:relative;font-weight:700;font-size:clamp(40px,6vw,72px);letter-spacing:-.06em;cursor:pointer;margin:0}.db::before,.db::after{content:attr(data-t);position:absolute;inset:0;transition:transform .4s cubic-bezier(.2,.75,.2,1),opacity .3s;opacity:0}.db::before{color:#2f45ff}.db::after{color:#c9c6bf}.db:hover::before{opacity:1;transform:translate(-6px,-4px)}.db:hover::after{opacity:1;transform:translate(6px,4px)}');
    const p = h('p', 'db', 'Obtura Studio', el); p.dataset.t = 'Obtura Studio'; };

  // 9. Soulignement qui glisse d'un lien à l'autre
  D.underline = el => { const n = h('nav', '', '<i></i><a>Projets</a><a>Services</a><a>Méthode</a><a>Équipe</a>', el); n.style.cssText = 'position:relative;display:flex;gap:28px;font-weight:600;font-size:26px;letter-spacing:-.03em';
    const u = n.firstChild; u.style.cssText = 'position:absolute;left:0;bottom:-6px;height:3px;background:#2f45ff;border-radius:2px;transition:transform .45s cubic-bezier(.2,.75,.2,1),width .45s cubic-bezier(.2,.75,.2,1);width:0';
    n.querySelectorAll('a').forEach(a => { a.style.cursor = 'pointer'; a.addEventListener('pointerenter', () => { u.style.width = a.offsetWidth + 'px'; u.style.transform = `translateX(${a.offsetLeft}px)`; A.S.tick(); }); }); };

  // 10. Mot qui fait apparaître une image au survol
  D.wordimg = el => { const p = h('p', 'big', 'On aime les <u>boulangeries</u>, les <u>bistrots</u> et les <u>fleuristes</u>.', el); p.style.fontSize = 'clamp(28px,4vw,46px)';
    const im = h('img', '', null, el); im.alt = ''; im.style.cssText = 'position:absolute;width:150px;aspect-ratio:4/3;object-fit:cover;border-radius:10px;pointer-events:none;opacity:0;transform:scale(.6) rotate(-6deg);transition:opacity .3s,transform .4s cubic-bezier(.3,1.5,.5,1);z-index:2';
    const map = [0, 2, 3]; [...p.querySelectorAll('u')].forEach((u, i) => { u.style.cssText = 'text-decoration:none;color:#2f45ff;cursor:pointer';
      u.addEventListener('pointerenter', () => { const r = u.getBoundingClientRect(), e = el.getBoundingClientRect(); im.src = A.concepts[map[i]]; im.style.left = r.left - e.left + r.width / 2 - 75 + 'px'; im.style.top = r.top - e.top - 120 + 'px'; im.style.opacity = 1; im.style.transform = 'none'; A.S.pop(); });
      u.addEventListener('pointerleave', () => { im.style.opacity = 0; im.style.transform = 'scale(.6) rotate(-6deg)'; }); }); };

  // 11. Image qui suit la souris à l'intérieur de son cadre (parallaxe)
  D.innerpar = el => { const c = pic(el, A.concepts[1]); const i = c.firstChild; i.style.cssText += ';transform:scale(1.2)'; const ptr = A.ptr(c); let x = 0, y = 0;
    return () => { x = lerp(x, ptr.in ? (ptr.nx - .5) * -30 : 0, .1); y = lerp(y, ptr.in ? (ptr.ny - .5) * -24 : 0, .1); i.style.transform = `scale(1.2) translate(${x}px,${y}px)`; }; };

  // 12. Effet « tranches » qui se décalent
  D.slices = el => { const c = pic(el, A.concepts[3]); c.firstChild.style.opacity = 0; const S = Array.from({ length: 8 }, (_, i) => { const s = h('div', '', `<img src="${A.concepts[3]}" alt="" style="position:absolute;left:0;top:${-i * 100}%;width:100%;height:800%;object-fit:cover">`, c); s.style.cssText = `position:absolute;left:0;top:${i * 12.5}%;width:100%;height:12.6%;overflow:hidden;transition:transform .6s cubic-bezier(.2,.75,.2,1) ${i * .03}s`; s.firstChild.style.height = '800%'; s.firstChild.style.objectFit = 'cover'; return s; });
    // chaque tranche montre sa bande de l'image
    S.forEach((s, i) => { s.firstChild.style.top = `${-i * 100}%`; });
    c.addEventListener('pointerenter', () => { S.forEach((s, i) => s.style.transform = `translateX(${(i % 2 ? 1 : -1) * 22}px)`); A.S.whoosh(); }); c.addEventListener('pointerleave', () => S.forEach(s => s.style.transform = '')); h('p', 'hint', 'Survolez', el); };
})();
