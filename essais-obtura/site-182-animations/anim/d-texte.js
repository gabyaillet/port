/* Démos : le texte */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;

  // 1. Lettres qui montent une à une
  D.rise = el => { const t = h('p', 'big', 'Des sites qui<br><span class="serif">donnent envie.</span>', el); const cs = A.chars(t);
    t.style.overflow = 'hidden';
    const play = () => cs.forEach((c, i) => c.animate([{ transform: 'translateY(110%) rotate(8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900, delay: i * 28, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' }));
    play(); return { replay: play }; };

  // 2. Mots qui s'allument au défilement de la scène
  D.scrubwords = el => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.cssText = 'padding:160px 28px 260px';
    const p = h('p', '', 'Deux étudiants à Nantes, un seul studio. On crée et on entretient des sites web pour les entreprises, et on fait tout à deux : le design, le développement et le lien avec vous.', w);
    p.style.cssText = 'font-weight:600;font-size:clamp(26px,3.4vw,40px);line-height:1.1;letter-spacing:-.04em;margin:0';
    const ws = A.words(p); h('p', 'hint', 'Défilez dans la carte', el);
    let tops = null, last = -1; const measure = () => { const r = el.getBoundingClientRect(); tops = ws.map(s => s.getBoundingClientRect().top - r.top + el.scrollTop); };
    return () => { if (!tops) measure(); if (el.scrollTop === last) return; last = el.scrollTop; const H = el.clientHeight;
      ws.forEach((s, i) => { const k = clamp((H * .75 - (tops[i] - last)) / (H * .35)); s.style.opacity = (.15 + .85 * k).toFixed(2); }); }; };

  // 3. Machine à écrire
  D.typewriter = el => { const p = h('p', 'big', '', el); p.style.fontSize = 'clamp(30px,4.4vw,56px)'; const c = h('span', '', '', p); const k = h('span', '', '|', p); k.style.cssText = 'color:var(--brand);animation:blink 1s steps(1) infinite';
    const css = h('style', '', '@keyframes blink{50%{opacity:0}}', el);
    const lines = ['Un site vitrine.', 'Une boutique en ligne.', 'Un site qui vous ressemble.']; let li = 0, ci = 0, del = false, wait = 0;
    return dt => { wait -= dt; if (wait > 0) return; const L = lines[li];
      if (!del) { ci++; c.textContent = L.slice(0, ci); A.S.type(); wait = .06; if (ci >= L.length) { del = true; wait = 1.4; } }
      else { ci--; c.textContent = L.slice(0, ci); wait = .025; if (ci <= 0) { del = false; li = (li + 1) % lines.length; wait = .3; } } }; };

  // 4. Texte brouillé qui se décode
  D.scramble = el => { const p = h('p', 'big', '', el); p.style.fontFamily = 'var(--mono)'; p.style.fontSize = 'clamp(26px,4vw,52px)'; p.style.letterSpacing = '-.02em';
    const target = 'OBTURA STUDIO', G = '!<>-_\\/[]{}=+*^?#ABCDEFXYZ01'; let t0 = 0;
    const play = () => { t0 = performance.now(); A.S.whoosh(); }; play();
    el.addEventListener('pointerenter', play);
    return () => { const k = (performance.now() - t0) / 1400; let s = '';
      for (let i = 0; i < target.length; i++) { const done = k * target.length * 1.3 - i > 3; s += done || target[i] === ' ' ? target[i] : G[Math.floor(Math.random() * G.length)]; }
      p.textContent = s; }; };

  // 5. Graisse qui suit la souris
  D.weight = el => { const p = h('p', 'big', 'Passez la souris', el); p.style.fontWeight = 400; const cs = A.chars(p); cs.forEach(c => c.style.transition = 'font-weight .25s');
    const ptr = A.ptr(el); h('p', 'hint', 'Survolez les lettres', el);
    return () => { if (!ptr.in) { cs.forEach(c => c.style.fontWeight = 400); return; } const r = el.getBoundingClientRect();
      const qs = cs.map(c => c.getBoundingClientRect()); cs.forEach((c, i) => { const q = qs[i], d = Math.hypot(q.left + q.width / 2 - r.left - ptr.x, q.top + q.height / 2 - r.top - ptr.y), w = Math.round(lerp(900, 300, clamp(d / 200))); if (c._w !== w) { c._w = w; c.style.fontWeight = w; } }); }; };

  // 6. Reflet qui glisse sur le texte
  D.shiny = el => { el.classList.add('dark'); const p = h('p', 'big', 'Sur mesure.', el);
    h('style', '', '.shine{background:linear-gradient(110deg,#8f8b82 35%,#fff 50%,#8f8b82 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 2.6s linear infinite}@keyframes shine{from{background-position:120% 0}to{background-position:-120% 0}}', el);
    p.classList.add('shine'); };

  // 7. Mot qui change (rotation verticale)
  D.rotator = el => { const p = h('p', 'big', 'Des sites <span class="rot"></span>', el); const r = p.querySelector('.rot');
    r.style.cssText = 'display:inline-block;height:1em;overflow:hidden;vertical-align:bottom;color:var(--brand)';
    const words = ['rapides.', 'beaux.', 'clairs.', 'sur mesure.']; const box = h('span', '', words.concat(words[0]).map(w => `<span style="display:block;height:1em;line-height:1">${w}</span>`).join(''), r); box.style.cssText = 'display:block;transition:transform .7s cubic-bezier(.7,0,.3,1)';
    let i = 0, t = 0; return dt => { t += dt; if (t > 1.8) { t = 0; i++; box.style.transition = 'transform .7s cubic-bezier(.7,0,.3,1)'; box.style.transform = `translateY(${-i}em)`; A.S.tick();
      if (i === words.length) setTimeout(() => { box.style.transition = 'none'; box.style.transform = 'none'; i = 0; }, 750); } }; };

  // 8. Image qui s'ouvre dans la ligne (fente)
  D.slot = el => { const p = h('p', 'big', `Qui donnent <span class="sl"><img src="${A.imgs[0]}" alt=""></span> envie`, el);
    const s = p.querySelector('.sl'); s.style.cssText = 'display:inline-block;height:.74em;width:0;border-radius:.14em;overflow:hidden;vertical-align:-.06em;transition:width 1.2s cubic-bezier(.2,.75,.2,1)';
    const im = s.firstChild; im.style.cssText = 'width:1.7em;height:100%;max-width:none;object-fit:cover;transform:scale(1.4);transition:transform 1.6s cubic-bezier(.2,.75,.2,1)';
    const play = () => { s.style.width = '0'; im.style.transform = 'scale(1.4)'; setTimeout(() => { s.style.width = '1.7em'; im.style.transform = 'none'; }, 300); };
    play(); return { replay: play }; };

  // 9. Anneau de texte qui tourne
  D.ring = el => { const id = 'c' + Math.random().toString(36).slice(2);
    el.innerHTML = `<svg viewBox="0 0 200 200" style="width:240px;overflow:visible"><defs><path id="${id}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text style="font:500 13.5px var(--mono);letter-spacing:.12em;text-transform:uppercase"><textPath href="#${id}" textLength="488">Obtura Studio · Sites web · Nantes · Obtura Studio · Sites web · Nantes · </textPath></text><circle cx="100" cy="100" r="22" fill="none" stroke="#2f45ff" stroke-width="8"/></svg>`;
    const svg = el.firstChild, ptr = A.ptr(el); let a = 0, v = 20; h('p', 'hint', 'La souris l\'accélère', el);
    return dt => { v = lerp(v, ptr.in ? 120 : 20, .05); a += v * dt; svg.style.transform = `rotate(${a}deg)`; }; };

  // 10. Lettres qui tombent (petite physique)
  D.fall = el => { const p = h('p', 'big', 'bienvenue', el); p.style.fontFamily = 'var(--serif)'; p.style.fontStyle = 'italic'; p.style.fontWeight = 400; p.style.fontSize = 'clamp(60px,9vw,120px)';
    const cs = A.chars(p); let st = [];
    const reset = () => { st = cs.map(c => ({ c, y: 0, vy: 0, r: 0, vr: 0, x: 0, vx: 0, on: false })); cs.forEach(c => c.style.transform = ''); };
    reset(); el.style.cursor = 'pointer'; h('p', 'hint', 'Cliquez pour faire tomber', el);
    el.addEventListener('click', () => { st.forEach((s, i) => setTimeout(() => { s.on = true; s.vy = rnd(-6, -2); s.vx = rnd(-2, 2); s.vr = rnd(-8, 8); A.S.tick(.6 + i * .05); }, i * 70)); });
    return { tick: dt => { const H = el.clientHeight; st.forEach(s => { if (!s.on) return; s.vy += 40 * dt; s.y += s.vy; s.x += s.vx; s.r += s.vr;
        if (s.y > H * .45) { s.y = H * .45; s.vy *= -.45; s.vx *= .8; s.vr *= .7; }
        s.c.style.transform = `translate(${s.x}px,${s.y}px) rotate(${s.r}deg)`; }); }, replay: reset }; };

  // 11. Flou vers net
  D.blurin = el => { const p = h('p', 'big', 'Clair. Rapide. Beau.', el); const ws = A.words(p);
    const play = () => ws.forEach((w, i) => w.animate([{ filter: 'blur(16px)', opacity: 0, transform: 'translateY(20px) scale(1.1)' }, { filter: 'blur(0)', opacity: 1, transform: 'none' }], { duration: 1100, delay: i * 250, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' }));
    play(); return { replay: play }; };

  // 12. Compteur à chiffres qui roulent
  D.odometer = el => { el.classList.add('dark'); const p = h('p', 'big', '', el); p.style.cssText += ';display:flex;font-weight:300;font-size:clamp(80px,12vw,150px)';
    const digits = [0, 1, 2].map(() => { const o = h('span', '', null, p); o.style.cssText = 'display:inline-block;height:1em;overflow:hidden'; const i = h('span', '', '0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9', o); i.style.cssText = 'display:block;line-height:1;transition:transform .6s cubic-bezier(.2,.75,.2,1)'; return i; });
    h('span', '', '%', p).style.cssText = 'font-size:.3em;align-self:flex-end;margin:0 0 .4em .2em;color:var(--brand);filter:brightness(1.6)';
    let v = 0, t = 0; return dt => { t += dt; if (t < .09) return; t = 0; v = (v + 1) % 101; const s = String(v).padStart(3, '0');
      digits.forEach((d, i) => { d.style.transform = `translateY(${-(+s[i])}em)`; d.parentNode.style.opacity = (i === 0 && v < 100) || (i === 1 && v < 10) ? .15 : 1; }); }; };

  // 13. Lignes de texte qui défilent en sens alternés (kinetic)
  D.kinetic = el => { el.classList.add('dark'); el.style.display = 'block'; const rows = [];
    for (let i = 0; i < 6; i++) { const r = h('div', '', ('OBTURA · STUDIO · ').repeat(8), el); r.style.cssText = `white-space:nowrap;font:400 64px/1 var(--cond);color:${i === 2 ? 'var(--brand)' : i % 2 ? '#3a3833' : '#f3f2ef'};margin-top:${i ? -4 : 6}px;filter:${i === 2 ? 'brightness(1.4)' : 'none'}`; rows.push(r); }
    let x = 0; return dt => { x += dt * 60; rows.forEach((r, i) => r.style.transform = `translateX(${((i % 2 ? -1 : 1) * x * (1 + i * .15)) % 600 - 600}px)`); }; };

  // 14. Lettres repoussées par la souris
  D.repel = el => { const p = h('p', 'big', 'Ne me touchez pas', el); const cs = A.chars(p), ptr = A.ptr(el), st = cs.map(() => ({ x: 0, y: 0 }));
    h('p', 'hint', 'Approchez la souris', el);
    return () => { const r = el.getBoundingClientRect(); cs.forEach((c, i) => { const q = c.getBoundingClientRect(), cx = q.left - st[i].x + q.width / 2 - r.left, cy = q.top - st[i].y + q.height / 2 - r.top;
      let tx = 0, ty = 0; if (ptr.in) { const dx = cx - ptr.x, dy = cy - ptr.y, d = Math.hypot(dx, dy), f = clamp(1 - d / 140) * 60; tx = dx / (d || 1) * f; ty = dy / (d || 1) * f; }
      st[i].x = lerp(st[i].x, tx, .15); st[i].y = lerp(st[i].y, ty, .15); c.style.transform = `translate(${st[i].x.toFixed(1)}px,${st[i].y.toFixed(1)}px)`; }); }; };

  // 15. Glitch
  D.glitch = el => { el.classList.add('dark'); const p = h('p', 'big', 'OBTURA', el); p.style.fontFamily = 'var(--cond)'; p.style.fontWeight = 400; p.style.fontSize = 'clamp(80px,13vw,160px)'; p.style.position = 'relative';
    const a = h('span', '', 'OBTURA', p), b = h('span', '', 'OBTURA', p); [a, b].forEach((s, i) => s.style.cssText = `position:absolute;inset:0;color:${i ? '#2f45ff' : '#f3f2ef'};mix-blend-mode:${i ? 'screen' : 'difference'};opacity:.8`);
    let t = 0; return dt => { t -= dt; if (t > 0) return; t = rnd(.05, .4); const on = Math.random() < .35;
      a.style.transform = on ? `translate(${rnd(-8, 8)}px,${rnd(-3, 3)}px)` : 'none'; b.style.transform = on ? `translate(${rnd(-8, 8)}px,${rnd(-3, 3)}px)` : 'none';
      a.style.clipPath = on ? `inset(${rnd(0, 60)}% 0 ${rnd(0, 40)}% 0)` : 'none'; b.style.clipPath = on ? `inset(${rnd(20, 80)}% 0 ${rnd(0, 20)}% 0)` : 'none'; }; };

  // 16. Texte qui se remplit de couleur au survol (ligne par ligne)
  D.fillhover = el => { h('style', '', '.fh{font-weight:700;font-size:clamp(34px,5vw,60px);letter-spacing:-.05em;line-height:1;margin:0;background:linear-gradient(90deg,#2f45ff 50%,#c9c6bf 50%);background-size:200% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;color:transparent;transition:background-position .7s cubic-bezier(.7,0,.3,1);cursor:pointer}.fh:hover{background-position:0 0}', el);
    const w = h('div', '', null, el); ['Création', 'Design', 'Développement', 'Maintenance'].forEach(t => { const p = h('p', 'fh', t, w); p.addEventListener('pointerenter', () => A.S.tick()); }); };
})();
