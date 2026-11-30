/* Démos : les boutons */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);

  // 1. Bouton aimanté
  D.magnet = el => { const b = h('button', 'btn', 'Parlons de votre projet', el); b.type = 'button'; const t = h('span', '', null); let x = 0, y = 0, tx = 0, ty = 0;
    el.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy); if (d < 160) { tx = dx * .35; ty = dy * .45; } else { tx = ty = 0; } });
    el.addEventListener('pointerleave', () => { tx = ty = 0; }); h('p', 'hint', 'Approchez la souris', el);
    return () => { x = lerp(x, tx, .15); y = lerp(y, ty, .15); b.style.transform = `translate(${x}px,${y}px)`; }; };

  // 2. Halo conique qui tourne sur le bord
  D.halo = el => { css(el, '@property --ha{syntax:"<angle>";inherits:false;initial-value:0deg}.hb{border:2px solid transparent;background:linear-gradient(#2f45ff,#2f45ff) padding-box,conic-gradient(from var(--ha),#2f45ff 0 55%,#fff 70%,#2f45ff 85%) border-box;animation:ha 3s linear infinite}.hb.ink{background:linear-gradient(#1f1e1b,#1f1e1b) padding-box,conic-gradient(from var(--ha),#1f1e1b 0 50%,#2f45ff 70%,#1f1e1b 90%) border-box}@keyframes ha{to{--ha:360deg}}');
    const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;justify-content:center'; h('button', 'btn hb', 'Démarrer', w); h('button', 'btn hb ink', 'Nous écrire', w); };

  // 3. Remplissage arrondi qui monte au survol
  D.fillup = el => { css(el, '.fu::before{content:"";position:absolute;inset:0;z-index:-1;background:#1f1e1b;transform:translateY(101%);border-radius:50% 50% 0 0;transition:transform .5s cubic-bezier(.2,.75,.2,1),border-radius .5s}.fu:hover::before{transform:none;border-radius:0}.fu i{width:34px;height:34px;border-radius:50%;background:#fff;color:#2f45ff;display:grid;place-items:center;font-style:normal;transition:transform .45s cubic-bezier(.2,.75,.2,1)}.fu:hover i{transform:rotate(-45deg)}');
    const b = h('button', 'btn fu', 'Parlons de votre projet <i>→</i>', el); b.style.paddingRight = '9px'; };

  // 4. Lien qui roule (le texte monte, le double arrive)
  D.roll = el => { css(el, '.rl{display:inline-block;overflow:hidden;font-weight:600;font-size:34px;letter-spacing:-.04em;line-height:1.1;cursor:pointer}.rl span{display:block;transition:transform .45s cubic-bezier(.7,0,.3,1);text-shadow:0 1.1em 0 #2f45ff}.rl:hover span{transform:translateY(-1.1em)}');
    const w = h('div', '', null, el); w.style.cssText = 'display:grid;gap:10px;text-align:center'; ['Projets', 'Services', 'Méthode', 'Contact'].forEach(t => { const a = h('a', 'rl', `<span>${t}</span>`, w); a.addEventListener('pointerenter', () => A.S.tick()); }); };

  // 5. Maintenir pour valider
  D.hold = el => { const b = h('button', 'hd', '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle class="p" cx="60" cy="60" r="54"/></svg><span>Maintenir</span>', el); b.type = 'button';
    b.style.cssText = 'position:relative;width:170px;height:170px;border-radius:50%;border:0;background:transparent;cursor:pointer;touch-action:none;user-select:none;font-size:15px;transition:transform .3s';
    css(el, '.hd svg{position:absolute;inset:0;transform:rotate(-90deg)}.hd circle{fill:none;stroke:#c9c6bf;stroke-width:6}.hd circle.p{stroke:#2f45ff;stroke-linecap:round;stroke-dasharray:339.3}');
    const p = b.querySelector('.p'), t = b.querySelector('span'); let v = 0, on = false, done = false;
    b.addEventListener('pointerdown', e => { e.preventDefault(); if (done) { done = false; v = 0; t.textContent = 'Maintenir'; } on = true; b.style.transform = 'scale(.94)'; A.S.holdStart(); });
    const up = () => { on = false; b.style.transform = ''; A.S.holdStop(); }; ['pointerup', 'pointerleave'].forEach(ev => b.addEventListener(ev, up));
    return dt => { if (on && !done) { v = clamp(v + dt / 1.3); if (v >= 1) { done = true; on = false; up(); A.S.chime(); t.textContent = 'Validé ✓'; b.style.transform = 'scale(1.06)'; setTimeout(() => b.style.transform = '', 200); } } else if (!done) v = clamp(v - dt * 1.6);
      p.style.strokeDashoffset = 339.3 * (1 - v); }; };

  // 6. Reflet qui traverse le bouton
  D.shimmer = el => { css(el, '.sh::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);transform:translateX(-120%);animation:shm 2.4s cubic-bezier(.7,0,.3,1) infinite}@keyframes shm{60%,100%{transform:translateX(120%)}}');
    h('button', 'btn sh', 'Voir nos projets', el); };

  // 7. Onde au clic
  D.ripple = el => { const b = h('button', 'btn ink', 'Cliquez-moi', el); b.type = 'button'; b.style.height = '64px'; b.style.padding = '0 40px';
    b.addEventListener('pointerdown', e => { const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, d = h('i', '', null, b);
      d.style.cssText = `position:absolute;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:#2f45ff;z-index:-1;pointer-events:none`;
      d.animate([{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.2,.75,.2,1)' }).onfinish = () => d.remove(); }); };

  // 8. Bouton gelée (s'écrase puis rebondit)
  D.jelly = el => { const b = h('button', 'btn', 'Gelée', el); b.type = 'button'; b.style.height = '70px'; b.style.padding = '0 48px'; b.style.fontSize = '20px';
    const play = () => b.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.25,.75)' }, { transform: 'scale(.75,1.25)' }, { transform: 'scale(1.15,.85)' }, { transform: 'scale(.95,1.05)' }, { transform: 'scale(1.05,.95)' }, { transform: 'scale(1,1)' }], { duration: 900 });
    b.addEventListener('pointerenter', play); b.addEventListener('click', play); };

  // 9. Interrupteur en relief
  D.toggle3d = el => { css(el, '.tg{width:120px;height:60px;border-radius:40px;background:#c9c6bf;box-shadow:inset 0 4px 10px rgba(0,0,0,.25);position:relative;cursor:pointer;border:0;transition:background .4s}.tg i{position:absolute;left:6px;top:6px;width:48px;height:48px;border-radius:50%;background:linear-gradient(#fff,#dcdad5);box-shadow:0 6px 12px rgba(0,0,0,.3),inset 0 -3px 4px rgba(0,0,0,.08);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}.tg.on{background:#2f45ff}.tg.on i{transform:translateX(60px)}');
    const b = h('button', 'tg', '<i></i>', el); b.type = 'button'; b.setAttribute('aria-label', 'Interrupteur'); b.addEventListener('click', () => { b.classList.toggle('on'); A.S.toggle(b.classList.contains('on')); }); };

  // 10. Confettis au clic
  D.confetti = el => { const b = h('button', 'btn', 'Envoyer 🎉', el); b.type = 'button'; const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; const c = cv.getContext('2d'); const P = [];
    b.addEventListener('click', () => { const r = b.getBoundingClientRect(), s = el.getBoundingClientRect(); for (let i = 0; i < 90; i++) P.push({ x: r.left - s.left + r.width / 2, y: r.top - s.top, vx: rnd(-7, 7), vy: rnd(-12, -4), r: rnd(0, 6), vr: rnd(-.3, .3), c: ['#2f45ff', '#1f1e1b', '#c9c6bf', '#f3f2ef'][i % 4], l: 1 }); A.S.chime(); });
    return dt => { const d = devicePixelRatio; A.size(cv, el.clientWidth * d, el.clientHeight * d); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, el.clientWidth, el.clientHeight);
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= dt * .5; if (p.l <= 0) { P.splice(i, 1); continue; }
        c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.globalAlpha = p.l; c.fillStyle = p.c; c.fillRect(-5, -3, 10, 6); c.restore(); } }; };

  // 11. Bordure qui tourne autour d'un bouton fantôme
  D.border = el => { css(el, '.bd{position:relative;padding:2px;border-radius:999px;background:conic-gradient(from var(--ha),transparent 0 70%,#2f45ff 85%,transparent);animation:ha 2.2s linear infinite}@property --ha{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes ha{to{--ha:360deg}}.bd span{display:block;padding:16px 30px;border-radius:999px;background:#f3f2ef;font-weight:500}');
    h('div', 'bd', '<span>Découvrir</span>', el); };

  // 12. Glisser pour envoyer
  D.slide = el => { const tr = h('div', '', '<span>Glisser pour envoyer</span><i>→</i>', el); tr.style.cssText = 'position:relative;width:min(340px,86%);height:64px;border-radius:40px;background:#1f1e1b;color:#8f8b82;display:grid;place-items:center;font-size:15px;overflow:hidden;user-select:none;touch-action:none';
    const k = tr.querySelector('i'); k.style.cssText = 'position:absolute;left:6px;top:6px;width:52px;height:52px;border-radius:50%;background:#2f45ff;color:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;cursor:grab';
    let drag = false, x0 = 0, x = 0, done = false; const max = () => tr.clientWidth - 64;
    k.addEventListener('pointerdown', e => { if (done) return; drag = true; x0 = e.clientX - x; k.setPointerCapture(e.pointerId); });
    k.addEventListener('pointermove', e => { if (!drag) return; const nx = clamp(e.clientX - x0, 0, max()); if (Math.floor(nx / 30) !== Math.floor(x / 30)) A.S.tick(.6 + nx / max() * .6); x = nx; k.style.transform = `translateX(${x}px)`; tr.firstChild.style.opacity = 1 - x / max(); });
    k.addEventListener('pointerup', () => { drag = false; if (x > max() * .9) { done = true; x = max(); k.textContent = '✓'; tr.firstChild.textContent = 'Envoyé !'; tr.firstChild.style.opacity = 1; A.S.chime(); } else { x = 0; tr.firstChild.style.opacity = 1; } k.style.transition = 'transform .4s cubic-bezier(.2,.75,.2,1)'; k.style.transform = `translateX(${x}px)`; setTimeout(() => k.style.transition = '', 400); });
    return { replay: () => { done = false; x = 0; k.textContent = '→'; tr.firstChild.textContent = 'Glisser pour envoyer'; k.style.transform = ''; } }; };

  // 13. Bouton qui se transforme en chargement puis validé
  D.morphbtn = el => { const b = h('button', 'btn', 'Envoyer', el); b.type = 'button'; b.style.transition = 'width .5s cubic-bezier(.7,0,.3,1),border-radius .5s,background .4s'; b.style.width = '180px'; b.style.justifyContent = 'center';
    css(el, '@keyframes sp{to{transform:rotate(360deg)}}');
    b.addEventListener('click', () => { if (b.dataset.s) return; b.dataset.s = 1; b.style.width = '52px'; b.innerHTML = '<i style="width:20px;height:20px;border-radius:50%;border:2.5px solid #fff;border-right-color:transparent;animation:sp .7s linear infinite"></i>';
      setTimeout(() => { b.style.width = '180px'; b.style.background = '#1f1e1b'; b.innerHTML = 'Envoyé ✓'; A.S.chime(); setTimeout(() => { b.style.background = ''; b.innerHTML = 'Envoyer'; delete b.dataset.s; }, 1800); }, 1500); }); };

  // 14. Bouton qui se casse en pixels et se reforme
  D.pixelbtn = el => { const b = h('button', 'btn', 'Pixels', el); b.type = 'button'; b.style.height = '64px'; b.style.padding = '0 44px';
    b.addEventListener('click', () => { const r = b.getBoundingClientRect(), s = el.getBoundingClientRect(); b.style.opacity = 0; A.S.whoosh();
      for (let x = 0; x < r.width; x += 8) for (let y = 0; y < r.height; y += 8) { const p = h('i', '', null, el); p.style.cssText = `position:absolute;left:${r.left - s.left + x}px;top:${r.top - s.top + y}px;width:8px;height:8px;background:#2f45ff;pointer-events:none`;
        const dx = rnd(-120, 120), dy = rnd(-120, 120); p.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 1400, easing: 'cubic-bezier(.7,0,.3,1)' }).onfinish = () => p.remove(); }
      setTimeout(() => b.style.opacity = 1, 1380); }); };
})();
