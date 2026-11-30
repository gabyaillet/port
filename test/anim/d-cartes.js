/* Démos : les cartes */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);
  const card = (parent, i, extra = '') => { const c = h('div', 'cd', `<img class="pic" src="${A.concepts[i % 6]}" alt="">${extra}`, parent); c.style.cssText = 'position:relative;width:min(300px,70%);aspect-ratio:4/3;border-radius:16px;overflow:hidden;box-shadow:0 30px 50px -30px rgba(0,0,0,.5)'; return c; };

  // 1. Inclinaison 3D avec reflet
  D.tilt = el => { const c = card(el, 0, '<i class="gl"></i>'); const gl = c.querySelector('.gl'); gl.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),rgba(255,255,255,.55),transparent 50%);mix-blend-mode:overlay;opacity:0;transition:opacity .3s';
    const ptr = A.ptr(el); let rx = 0, ry = 0; el.style.perspective = '900px'; h('p', 'hint', 'Survolez la carte', el);
    return () => { const tx = ptr.in ? (ptr.ny - .5) * -22 : 0, ty = ptr.in ? (ptr.nx - .5) * 26 : 0; rx = lerp(rx, tx, .12); ry = lerp(ry, ty, .12);
      c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(${ptr.in ? 1.04 : 1})`; gl.style.opacity = ptr.in ? 1 : 0; gl.style.setProperty('--x', ptr.nx * 100 + '%'); gl.style.setProperty('--y', ptr.ny * 100 + '%'); }; };

  // 2. Bord qui s'allume près de la souris
  D.borderglow = el => { css(el, '.bgc{position:relative;width:min(340px,80%);height:220px;border-radius:20px;background:#1f1e1b;color:#f3f2ef;padding:24px;font-weight:600;font-size:24px;letter-spacing:-.03em}.bgc::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;background:radial-gradient(200px circle at var(--mx) var(--my),#2f45ff,transparent 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}');
    const c = h('div', 'bgc', 'Le bord suit<br>la souris', el); el.classList.add('dark');
    el.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }); };

  // 3. Projecteur à l'intérieur de la carte
  D.cardspot = el => { el.classList.add('dark'); const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:88%';
    ['Création', 'Design', 'Suivi'].forEach(t => { const c = h('div', '', `<b>${t}</b>`, g); c.style.cssText = 'height:200px;border-radius:16px;background:#2a2925;padding:16px;font-size:18px;position:relative;overflow:hidden';
      const s = h('i', '', null, c); s.style.cssText = 'position:absolute;inset:0;background:radial-gradient(180px circle at var(--x,-100px) var(--y,-100px),rgba(47,69,255,.45),transparent 70%)';
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); s.style.setProperty('--x', e.clientX - r.left + 'px'); s.style.setProperty('--y', e.clientY - r.top + 'px'); });
      c.addEventListener('pointerleave', () => { s.style.setProperty('--x', '-200px'); }); }); };

  // 4. Pile qui s'étale au survol
  D.stackspread = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative;width:240px;height:180px';
    const cs = [0, 1, 2, 3].map(i => { const c = card(w, i); c.style.position = 'absolute'; c.style.inset = '0'; c.style.width = '100%'; c.style.transition = 'transform .6s cubic-bezier(.2,.75,.2,1)'; c.style.transform = `rotate(${(i - 1.5) * 3}deg) translateY(${-i * 4}px)`; return c; });
    w.addEventListener('pointerenter', () => { cs.forEach((c, i) => c.style.transform = `translateX(${(i - 1.5) * 120}px) rotate(${(i - 1.5) * 10}deg) translateY(${Math.abs(i - 1.5) * 18}px)`); A.S.whoosh(); });
    w.addEventListener('pointerleave', () => cs.forEach((c, i) => c.style.transform = `rotate(${(i - 1.5) * 3}deg) translateY(${-i * 4}px)`)); h('p', 'hint', 'Survolez la pile', el); };

  // 5. Carte qui se retourne
  D.flip = el => { css(el, '.fl{width:min(300px,72%);aspect-ratio:4/3;perspective:1000px;cursor:pointer}.fl>div{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.7,0,.3,1)}.fl.on>div{transform:rotateY(180deg)}.fl .f,.fl .b{position:absolute;inset:0;border-radius:16px;overflow:hidden;backface-visibility:hidden}.fl .b{transform:rotateY(180deg);background:#2f45ff;color:#fff;padding:22px;font-weight:600;font-size:26px;letter-spacing:-.04em}');
    const f = h('div', 'fl', `<div><div class="f"><img class="pic" src="${A.concepts[3]}" alt=""></div><div class="b">Pétale<br><small style="font:500 12px var(--mono);text-transform:uppercase">Concept · projet fictif</small></div></div>`, el);
    f.addEventListener('click', () => { f.classList.toggle('on'); A.S.whoosh(); }); h('p', 'hint', 'Cliquez pour retourner', el); };

  // 6. Carte en verre dépoli
  D.glass = el => { A.img(A.mats[4], 'pic', el).style.position = 'absolute'; const g = h('div', '', '<b style="font-size:26px;letter-spacing:-.04em">Verre</b><p style="margin:6px 0 0;opacity:.8">Flou, liseré clair, reflet.</p>', el);
    g.style.cssText = 'position:relative;width:min(320px,80%);padding:26px;border-radius:22px;color:#fff;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 0 1px rgba(255,255,255,.2),0 20px 40px -20px rgba(0,0,0,.5)';
    let t = 0; return dt => { t += dt; g.style.transform = `translate(${Math.sin(t * .8) * 30}px,${Math.cos(t) * 14}px)`; }; };

  // 7. Cartes pendues à un cordon (balancier)
  D.lanyard = el => { el.style.alignItems = 'start'; const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:30px;padding-top:30px';
    const hs = [0, 1, 2].map(i => { const hg = h('div', '', `<span style="position:absolute;left:50%;top:-90px;width:2px;height:92px;margin-left:-1px;background:repeating-linear-gradient(#1f1e1b 0 5px,#2f45ff 5px 10px)"></span>`, w); hg.style.cssText = 'position:relative;margin-top:90px;transform-origin:50% -90px';
      const c = card(hg, i + 1); c.style.width = '150px'; return { hg, a: rnd(-.2, .2), v: 0 }; });
    hs.forEach(o => o.hg.addEventListener('pointermove', e => { o.v += clamp(e.movementX, -30, 30) * .004; }));
    h('p', 'hint', 'Poussez les cartes', el);
    return dt => hs.forEach(o => { o.v += (-o.a * 14 - o.v * 2) * dt; o.a += o.v * dt * 3; o.hg.style.transform = `rotate(${o.a * 57}deg)`; }); };

  // 8. Petite carte qui se déploie en grand (comme lusion)
  D.morph = el => { el.classList.add('dark'); const c = h('div', '', `<img class="pic" src="${A.mats[10]}" alt="">`, el); c.style.cssText = 'position:absolute;overflow:hidden;border-radius:14px;transition:all 1.3s cubic-bezier(.7,0,.3,1)';
    const small = () => Object.assign(c.style, { left: '62%', top: '58%', width: '22%', height: '28%', transform: 'skewY(-6deg) rotate(-4deg)', borderRadius: '14px 40px 14px 14px' });
    const big = () => Object.assign(c.style, { left: '6%', top: '10%', width: '88%', height: '80%', transform: 'none', borderRadius: '18px' });
    small(); const t = h('p', 'big', 'Arthur', el); t.style.cssText += ';position:absolute;left:8%;top:40%;color:#f3f2ef;transition:opacity .5s';
    const play = () => { small(); t.style.opacity = 1; setTimeout(() => { big(); t.style.opacity = 0; A.S.whoosh(); }, 700); }; play(); return { replay: play }; };

  // 9. Accordéon d'images (la survolée s'élargit)
  D.accordion = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:8px;width:92%;height:78%';
    A.concepts.forEach((s, i) => { const c = h('div', '', `<img class="pic" src="${s}" alt="">`, w); c.style.cssText = `flex:${i ? 1 : 5};border-radius:14px;overflow:hidden;transition:flex .7s cubic-bezier(.2,.75,.2,1);min-width:0`;
      c.addEventListener('pointerenter', () => { [...w.children].forEach(x => x.style.flex = x === c ? 5 : 1); A.S.tick(); }); }); };

  // 10. Carte qui se dévoile en pixels
  D.pixelcard = el => { const c = card(el, 4); const cv = h('canvas', '', null, c); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const x = cv.getContext('2d');
    const N = 14; let cells = []; const reset = () => { cells = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) cells.push({ i, j, t: Math.random() }); cells.sort((a, b) => a.t - b.t); };
    let k = 0, dir = 0; reset(); c.addEventListener('pointerenter', () => { dir = 1; A.S.whoosh(); }); c.addEventListener('pointerleave', () => { dir = -1; });
    h('p', 'hint', 'Survolez pour dévoiler', el);
    return dt => { k = clamp(k + dir * dt * 1.6); A.size(cv, c.clientWidth, c.clientHeight); x.clearRect(0, 0, cv.width, cv.height); const cw = cv.width / N, ch = cv.height / N; x.fillStyle = '#1f1e1b';
      const n = Math.floor((1 - k) * cells.length); for (let q = 0; q < n; q++) { const p = cells[q]; x.fillStyle = q % 7 ? '#1f1e1b' : '#2f45ff'; x.fillRect(p.i * cw, p.j * ch, cw + 1, ch + 1); } }; };

  // 11. Bento : la case survolée s'agrandit
  D.bento = el => { const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:8px;width:92%;height:84%;transition:grid-template-columns .6s cubic-bezier(.2,.75,.2,1),grid-template-rows .6s cubic-bezier(.2,.75,.2,1)';
    const cols = ['2fr 1fr 1fr', '1fr 2fr 1fr', '1fr 1fr 2fr'], rows = ['1fr 1fr', '2fr 1fr', '1fr 2fr'];
    for (let i = 0; i < 6; i++) { const c = h('div', '', `<img class="pic" src="${A.concepts[i]}" alt="">`, g); c.style.cssText = 'border-radius:12px;overflow:hidden;min-height:0';
      c.addEventListener('pointerenter', () => { g.style.gridTemplateColumns = cols[i % 3]; g.style.gridTemplateRows = rows[i < 3 ? 1 : 2]; A.S.tick(); }); } };

  // 12. Cartes qui s'empilent en arrivant
  D.dealt = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative;width:260px;height:190px';
    const play = () => { w.innerHTML = ''; A.concepts.forEach((s, i) => { const c = card(w, i); c.style.position = 'absolute'; c.style.inset = '0'; c.style.width = '100%';
      c.animate([{ transform: `translate(${rnd(-500, 500)}px,${rnd(300, 500)}px) rotate(${rnd(-60, 60)}deg)`, opacity: 0 }, { transform: `rotate(${rnd(-8, 8)}deg)`, opacity: 1 }], { duration: 900, delay: i * 160, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'both' }); setTimeout(() => A.S.tick(.6 + i * .1), i * 160 + 600); }); };
    play(); return { replay: play }; };
})();
