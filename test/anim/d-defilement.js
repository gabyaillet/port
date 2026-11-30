/* Démos : le défilement (chaque démo défile dans sa propre carte) */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp } = A;
  // une zone qui défile avec un bloc figé à l'intérieur ; renvoie [bloc figé, progression()]
  const runway = (el, height = 1400) => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.height = height + 'px'; const pin = h('div', '', null, w); pin.style.cssText = 'position:sticky;top:0;height:' + el.clientHeight + 'px;overflow:hidden;display:grid;place-items:center';
    h('p', 'hint', 'Défilez dans la carte', el); return [pin, () => clamp(el.scrollTop / (height - el.clientHeight))]; };

  // 1. Zoom dans l'image (Legacy LinQ)
  D.zoomin = el => { const [pin, p] = runway(el); const m = h('div', '', `<img class="pic" src="${A.imgs[0]}" alt="">`, pin); m.style.cssText = 'position:absolute;inset:0;transform-origin:center';
    const t = h('p', 'big', 'Deux étudiants<br>à Nantes.', pin); t.style.cssText += ';position:relative;color:#fff;font-family:var(--cond);font-weight:400;text-transform:uppercase;text-shadow:0 2px 20px rgba(0,0,0,.4)';
    return () => { const k = p(), g = clamp(k / .5); m.style.transform = `scale(${lerp(.3, 1, 1 - Math.pow(1 - g, 3))})`; m.style.borderRadius = (1 - g) * 30 + 'px'; t.style.opacity = clamp((k - .45) / .2); t.style.transform = `translateY(${(1 - clamp((k - .45) / .2)) * 30}px)`; }; };

  // 2. Défilement horizontal figé
  D.horizontal = el => { const [pin, p] = runway(el, 1600); pin.style.background = 'var(--ink)'; const tr = h('div', '', null, pin); tr.style.cssText = 'position:absolute;left:0;top:50%;display:flex;gap:12px;padding:0 20px;transform:translateY(-50%);width:max-content';
    ['On en parle', 'On dessine', 'On construit', "On l'entretient"].forEach((s, i) => h('div', '', `<b style="font:400 70px/1 var(--cond);color:${i ? '#3f3d37' : '#2f45ff'}">0${i + 1}</b><p style="margin:auto 0 0;font-weight:600;font-size:26px;letter-spacing:-.04em;color:#f3f2ef">${s}</p>`, tr).style.cssText = 'width:260px;height:230px;border-radius:18px;background:#2a2925;padding:20px;display:flex;flex-direction:column');
    const bar = h('i', '', null, pin); bar.style.cssText = 'position:absolute;left:20px;right:20px;bottom:24px;height:2px;background:#2f45ff;transform-origin:left';
    return () => { const k = p(); tr.style.transform = `translate(${-k * (tr.scrollWidth - el.clientWidth)}px,-50%)`; bar.style.transform = `scaleX(${k})`; }; };

  // 3. Cartes qui s'empilent
  D.stack = el => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.cssText = 'padding:20px 20px 200px'; const cs = A.concepts.map((s, i) => { const c = h('div', '', `<img class="pic" src="${s}" alt="">`, w); c.style.cssText = `position:sticky;top:${16 + i * 10}px;height:240px;border-radius:16px;overflow:hidden;margin-bottom:30px;transform-origin:top center;box-shadow:0 -10px 30px -10px rgba(0,0,0,.3)`; return c; });
    h('p', 'hint', 'Défilez dans la carte', el);
    return () => cs.forEach((c, i) => { const n = cs[i + 1]; if (!n) return; const k = clamp((c.getBoundingClientRect().bottom - n.getBoundingClientRect().top) / 240); c.style.transform = `scale(${1 - k * .08})`; c.style.filter = `brightness(${1 - k * .4})`; }); };

  // 4. Parallaxe à couches
  D.parallax = el => { const [pin, p] = runway(el, 1300); pin.style.background = '#dcdad5';
    const L = [[A.mats[2], .2, 1.4, .5], [A.concepts[1], .6, .7, 1], [A.concepts[3], 1.1, .5, 1], [A.mats[9], 1.6, .35, 1]].map(([s, sp, sc, op], i) => { const im = A.img(s, '', pin); im.style.cssText = `position:absolute;left:${[0, 8, 52, 30][i]}%;top:${[0, 20, 40, 64][i]}%;width:${sc * 60}%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;opacity:${op};max-width:none`; return [im, sp]; });
    const t = h('p', 'big', 'Profondeur', pin); t.style.position = 'relative';
    return () => { const k = p(); L.forEach(([im, sp]) => im.style.transform = `translateY(${(.5 - k) * sp * 300}px)`); t.style.transform = `translateY(${(.5 - k) * 60}px)`; }; };

  // 5. Bandeau qui accélère et penche avec la vitesse
  D.velband = el => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.height = '3000px'; const pin = h('div', '', null, w); pin.style.cssText = 'position:sticky;top:0;height:' + el.clientHeight + 'px;display:grid;place-items:center;overflow:hidden';
    const b = h('div', '', ('Création ✺ <i class="serif">Design</i> ✺ Développement ✺ Maintenance ✺ ').repeat(4), pin); b.style.cssText = 'white-space:nowrap;padding:16px 0;background:var(--ink);color:#f3f2ef;font:400 50px/1 var(--cond);text-transform:uppercase;transform:rotate(-3deg)';
    h('p', 'hint', 'Défilez vite dans la carte', el); let x = 0, last = 0, v = 0;
    return dt => { const y = el.scrollTop; v = lerp(v, y - last, .15); last = y; x -= (1 + Math.abs(v) * .5) * 60 * dt; const W = b.scrollWidth / 2; if (x < -W) x += W; b.style.transform = `rotate(-3deg) translateX(${x}px) skewX(${clamp(-v * .5, -14, 14)}deg)`; }; };

  // 6. Texte qui se remplit au défilement
  D.fillscroll = el => { const [pin, p] = runway(el); const t = h('p', 'big', 'Votre site,<br>de A à Z.', pin); t.style.cssText += ';background:linear-gradient(90deg,#1f1e1b var(--k,0%),#c9c6bf var(--k,0%));-webkit-background-clip:text;background-clip:text;color:transparent';
    return () => t.style.setProperty('--k', (p() * 100).toFixed(1) + '%'); };

  // 7. Rideau qui monte avec un bord arrondi
  D.curtainup = el => { const [pin, p] = runway(el); h('p', 'big', 'Avant', pin).style.color = 'var(--t3)'; const c = h('div', '', '<p class="big" style="color:#fff">Après.</p>', pin); c.style.cssText = 'position:absolute;inset:0;background:#2f45ff;display:grid;place-items:center';
    return () => { const k = p(); c.style.transform = `translateY(${(1 - k) * 100}%)`; c.style.borderRadius = `${(1 - k) * 50}% ${(1 - k) * 50}% 0 0 / ${(1 - k) * 80}px ${(1 - k) * 80}px 0 0`; }; };

  // 8. Image qui se dévoile par le centre
  D.reveal = el => { const [pin, p] = runway(el); const im = A.img(A.concepts[5], 'pic', pin); im.style.position = 'absolute';
    return () => { const k = p(); im.style.clipPath = `inset(${(1 - k) * 45}% ${(1 - k) * 45}% ${(1 - k) * 45}% ${(1 - k) * 45}% round ${(1 - k) * 40 + 10}px)`; im.style.transform = `scale(${1.4 - k * .4})`; }; };

  // 9. Chiffre qui compte au défilement
  D.countscroll = el => { const [pin, p] = runway(el); const t = h('p', 'big', '0', pin); t.style.fontSize = 'clamp(90px,14vw,170px)'; t.style.fontWeight = 300; h('p', '', 'mots déjà écrits pour vous', pin).style.cssText = 'position:absolute;bottom:60px;color:var(--t5)';
    let last = -1; return () => { const v = Math.round(p() * 2026); if (v !== last) { last = v; t.textContent = v.toLocaleString('fr-FR'); } }; };

  // 10. Mots qui arrivent de côté, une ligne à gauche, une ligne à droite
  D.sidewords = el => { const [pin, p] = runway(el); const ls = ['Création', 'Design', 'Développement', 'Maintenance'].map((s, i) => { const l = h('p', 'big', s, pin); l.style.cssText += `;position:absolute;top:${16 + i * 21}%;${i % 2 ? 'right' : 'left'}:20px;font-size:clamp(34px,5vw,58px)`; return l; });
    return () => { const k = p(); ls.forEach((l, i) => { const q = clamp(k * 4 - i * .7); l.style.transform = `translateX(${(1 - q) * (i % 2 ? 120 : -120)}%)`; l.style.opacity = q; }); }; };

  // 11. Barre de progression et pourcentage
  D.progress = el => { el.classList.add('scroll'); const top = h('div', '', '<i></i><span>0 %</span>', el); top.style.cssText = 'position:sticky;top:0;z-index:2;height:34px;background:#f3f2ef;display:flex;align-items:center';
    const bar = top.firstChild, pc = top.lastChild; bar.style.cssText = 'position:absolute;left:0;top:0;height:4px;width:100%;background:#2f45ff;transform-origin:left'; pc.style.cssText = 'margin-left:auto;margin-right:12px;font:500 12px var(--mono)';
    const txt = h('div', '', Array.from({ length: 12 }, (_, i) => `<p style="margin:0 20px 18px;font-size:18px;color:${i % 3 ? '#57544d' : '#1f1e1b'}">${i % 3 ? 'On crée et on entretient des sites web pour les entreprises, à Nantes. Design, développement et suivi, à deux.' : '<b style="font-size:28px;letter-spacing:-.04em">Partie ' + (i / 3 + 1) + '</b>'}</p>`).join(''), el);
    h('p', 'hint', 'Défilez dans la carte', el);
    return () => { const k = clamp(el.scrollTop / (el.scrollHeight - el.clientHeight)); bar.style.transform = `scaleX(${k})`; pc.textContent = Math.round(k * 100) + ' %'; }; };

  // 12. Galerie qui part en rotation 3D au défilement
  D.tiltscroll = el => { const [pin, p] = runway(el); pin.style.perspective = '900px'; const g = h('div', '', null, pin); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:80%';
    A.concepts.forEach(s => { const i = A.img(s, '', g); i.style.cssText = 'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px'; });
    return () => { const k = p(); g.style.transform = `rotateX(${(1 - k) * 55}deg) rotateZ(${(1 - k) * -18}deg) scale(${.7 + k * .3})`; }; };
})();
