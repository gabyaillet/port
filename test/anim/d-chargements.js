/* Démos : écrans de chargement et indicateurs */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);

  // 1. Compteur qui traverse l'écran (synchronized)
  D.counter = el => { el.classList.add('dark'); el.style.display = 'block'; const n = h('span', '', '0', el); n.style.cssText = 'position:absolute;left:20px;top:40%;font:200 110px/1 var(--sans);letter-spacing:-.06em'; const pc = h('span', '', '0 %', el); pc.style.cssText = 'position:absolute;right:20px;bottom:20px;font:500 12px var(--mono);color:#8f8b82';
    const t1 = h('p', '', 'Studio <span class="serif">web</span>', el); t1.style.cssText = 'position:absolute;left:20px;bottom:10px;margin:0;font:300 48px/1 var(--sans);letter-spacing:-.05em'; let v = 0, w = 0;
    const play = () => { v = 0; w = 0; }; return { tick: dt => { v = Math.min(100, v + dt * 38 * (1.2 - v / 120)); const k = Math.round(v); n.textContent = k; pc.textContent = k + ' %'; n.style.transform = `translateX(${(el.clientWidth - n.offsetWidth - 40) * v / 100}px)`; if (v >= 99.5) { w += dt; if (w > .9) play(); } }, replay: play }; };

  // 2. Points qui rebondissent
  D.bounce = el => { css(el, '.bo{display:flex;gap:10px}.bo i{width:18px;height:18px;border-radius:50%;background:#2f45ff;animation:bo .9s cubic-bezier(.4,0,.2,1) infinite}.bo i:nth-child(2){animation-delay:.12s;background:#1f1e1b}.bo i:nth-child(3){animation-delay:.24s}@keyframes bo{0%,100%{transform:translateY(0) scale(1,1)}30%{transform:translateY(-36px) scale(.9,1.1)}55%{transform:translateY(0) scale(1.2,.8)}}');
    h('div', 'bo', '<i></i><i></i><i></i>', el); };

  // 3. Anneau qui balaie
  D.sweep = el => { css(el, '.sw{width:90px;height:90px;border-radius:50%;background:conic-gradient(#2f45ff,transparent 70%);-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%);mask:radial-gradient(circle,transparent 58%,#000 60%);animation:sw 1s linear infinite}@keyframes sw{to{transform:rotate(360deg)}}');
    h('div', 'sw', null, el); };

  // 4. Barre liquide
  D.liquid = el => { const b = h('div', '', '<i></i><span>0 %</span>', el); b.style.cssText = 'position:relative;width:70%;height:60px;border-radius:30px;background:#dcdad5;overflow:hidden';
    const f = b.firstChild, s = b.lastChild; f.style.cssText = 'position:absolute;left:0;top:0;bottom:0;background:#2f45ff;border-radius:30px'; s.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;font:500 14px var(--mono);mix-blend-mode:difference;color:#fff';
    let v = 0; return (dt, t) => { v = (v + dt * 22) % 115; const k = Math.min(100, v); f.style.width = k + '%'; f.style.borderRadius = `30px ${30 + Math.sin(t * 8) * 12}px ${30 + Math.cos(t * 7) * 12}px 30px`; s.textContent = Math.round(k) + ' %'; }; };

  // 5. Rideau de sortie arrondi
  D.curtainout = el => { el.classList.add('dark'); const p = h('p', 'big', 'Chargé.', el); const c = h('div', '', null, el); c.style.cssText = 'position:absolute;inset:0;background:#e8e7e4;transform:translateY(100%)';
    const play = () => { c.style.transition = 'none'; c.style.transform = 'translateY(100%)'; c.style.borderRadius = '50% 50% 0 0/80px 80px 0 0'; void c.offsetWidth; setTimeout(() => { c.style.transition = 'transform .9s cubic-bezier(.7,0,.3,1),border-radius .9s cubic-bezier(.7,0,.3,1)'; c.style.transform = 'none'; c.style.borderRadius = '0'; A.S.whoosh(); }, 500); };
    play(); return { replay: play }; };

  // 6. Squelette qui brille
  D.skeleton = el => { css(el, '.sk{width:80%;display:grid;gap:12px}.sk i{display:block;height:16px;border-radius:8px;background:linear-gradient(90deg,#dcdad5 30%,#f3f2ef 50%,#dcdad5 70%);background-size:300% 100%;animation:sk 1.4s linear infinite}.sk i.a{height:140px;border-radius:14px}.sk i.b{width:60%}@keyframes sk{from{background-position:100% 0}to{background-position:-100% 0}}');
    h('div', 'sk', '<i class="a"></i><i></i><i class="b"></i>', el); };

  // 7. Orbe qui respire
  D.breathe = el => { el.classList.add('dark'); css(el, '.br{width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#9aa6ff,#2f45ff 55%,#14206e);box-shadow:0 0 60px rgba(47,69,255,.7);animation:br 3s ease-in-out infinite}@keyframes br{50%{transform:scale(1.18);box-shadow:0 0 110px rgba(47,69,255,.9)}}');
    h('div', 'br', null, el); };

  // 8. Grille de points en vague
  D.dotwave = el => { const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:repeat(7,14px);gap:8px'; const ds = Array.from({ length: 49 }, () => { const d = h('i', '', null, g); d.style.cssText = 'width:14px;height:14px;border-radius:50%;background:#2f45ff'; return d; });
    return (dt, t) => ds.forEach((d, i) => { const x = i % 7 - 3, y = Math.floor(i / 7) - 3, k = Math.sin(t * 4 - Math.hypot(x, y) * .9) * .5 + .5; d.style.transform = `scale(${.3 + k * .7})`; d.style.opacity = .3 + k * .7; }); };

  // 9. Comète qui tourne
  D.comet = el => { el.classList.add('dark'); const cv = h('canvas', '', null, el); cv.width = 220; cv.height = 220; const c = cv.getContext('2d');
    return (dt, t) => { c.clearRect(0, 0, 220, 220); for (let i = 0; i < 40; i++) { const a = t * 5 - i * .06; c.fillStyle = `rgba(${i ? '243,242,239' : '47,69,255'},${1 - i / 40})`; c.beginPath(); c.arc(110 + Math.cos(a) * 70, 110 + Math.sin(a) * 70, 8 * (1 - i / 45), 0, 6.28); c.fill(); } }; };

  // 10. Chiffres qui roulent (odomètre)
  D.odo = el => { const p = h('div', '', null, el); p.style.cssText = 'display:flex;font:300 110px/1 var(--sans);letter-spacing:-.05em';
    const ds = [0, 1, 2].map(() => { const o = h('span', '', null, p); o.style.cssText = 'height:1em;overflow:hidden'; const i = h('span', '', '0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9', o); i.style.cssText = 'display:block;transition:transform .5s cubic-bezier(.2,.75,.2,1)'; return i; });
    let v = 0, tt = 0; return dt => { tt += dt; if (tt < .07) return; tt = 0; v = v >= 100 ? 0 : v + 1; const s = String(v).padStart(3, '0'); ds.forEach((d, i) => { d.style.transform = `translateY(${-(+s[i])}em)`; d.parentNode.style.opacity = (i === 0 && v < 100) || (i === 1 && v < 10) ? .12 : 1; }); }; };

  // 11. Forme qui se plie (origami)
  D.origami = el => { css(el, '.og{width:80px;height:80px;position:relative;transform-style:preserve-3d;perspective:300px}.og i{position:absolute;width:40px;height:40px;background:#2f45ff;transform-origin:100% 100%;animation:og 2.4s ease-in-out infinite}.og i:nth-child(2){left:40px;transform-origin:0 100%;background:#1f1e1b;animation-delay:.3s}.og i:nth-child(3){left:40px;top:40px;transform-origin:0 0;animation-delay:.6s}.og i:nth-child(4){top:40px;transform-origin:100% 0;background:#1f1e1b;animation-delay:.9s}@keyframes og{0%,10%{transform:rotateX(-180deg);opacity:0}25%,75%{transform:none;opacity:1}90%,100%{transform:rotateY(180deg);opacity:0}}');
    h('div', 'og', '<i></i><i></i><i></i><i></i>', el); };

  // 12. Mot qui change pendant le chargement
  D.wordload = el => { const w = h('p', 'big', 'Chargement des <span>idées</span>…', el); w.style.fontSize = 'clamp(26px,4vw,44px)'; const s = w.querySelector('span'); s.style.color = 'var(--brand)'; const L = ['idées', 'couleurs', 'polices', 'images', 'animations'];
    let i = 0, tt = 0; return dt => { tt += dt; if (tt < .9) return; tt = 0; i = (i + 1) % L.length; s.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 200 }).onfinish = () => { s.textContent = L[i]; s.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.75,.2,1)' }); }; }; };
})();
