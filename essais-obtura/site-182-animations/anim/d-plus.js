/* Démos : encore plus (nouvelles animations) */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const css = (el, s) => h('style', '', s, el);

  // 1. Panneau d'aéroport (lettres qui tournent)
  D.splitflap = el => { el.classList.add('dark'); const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:4px;flex-wrap:wrap;justify-content:center;max-width:94%';
    const msgs = ['OBTURA STUDIO', 'SITES WEB    ', 'NANTES       ', 'PARLONS-EN   ']; const AL = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ-';
    const cells = [...msgs[0]].map(() => { const c = h('span', '', ' ', w); c.style.cssText = 'width:38px;height:54px;border-radius:5px;background:#2a2925;color:#f3f2ef;display:grid;place-items:center;font:500 30px var(--mono);box-shadow:inset 0 -27px 0 rgba(0,0,0,.18)'; return { c, cur: 0, to: 0 }; });
    let mi = 0, t = 0; const set = m => [...msgs[m]].forEach((ch, i) => cells[i].to = Math.max(0, AL.indexOf(ch))); set(0);
    return dt => { t += dt; if (t > 4) { t = 0; mi = (mi + 1) % msgs.length; set(mi); }
      cells.forEach(o => { if (o.cur !== o.to && Math.random() < .5) { o.cur = (o.cur + 1) % AL.length; o.c.textContent = AL[o.cur]; o.c.animate([{ transform: 'rotateX(-80deg)' }, { transform: 'none' }], { duration: 90 }); A.S.tick(1.4); } }); }; };

  // 2. Particules qui forment un mot et fuient la souris
  D.particletext = el => { el.classList.add('dark'); const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const c = cv.getContext('2d'); const ptr = A.ptr(el); let P = [], W = 0, H = 0;
    const build = () => { const d = Math.min(devicePixelRatio, 2); W = cv.width = el.clientWidth * d; H = cv.height = el.clientHeight * d; const o = document.createElement('canvas'); o.width = W; o.height = H; const ox = o.getContext('2d');
      ox.fillStyle = '#fff'; ox.font = `700 ${Math.min(W / 4.2, H * .5)}px Inter Tight, sans-serif`; ox.textAlign = 'center'; ox.textBaseline = 'middle'; ox.fillText('obtura', W / 2, H / 2); const px = ox.getImageData(0, 0, W, H).data; const st = Math.round(5 * d); P = [];
      for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) if (px[(y * W + x) * 4 + 3] > 128) P.push({ x: rnd(0, W), y: rnd(0, H), tx: x, ty: y, vx: 0, vy: 0, b: Math.random() < .12 }); };
    setTimeout(build, 300); h('p', 'hint', 'Passez la souris dans le mot', el);
    return () => { if (!P.length) return; const d = W / el.clientWidth; c.clearRect(0, 0, W, H); const mx = ptr.x * d, my = ptr.y * d;
      P.forEach(p => { let fx = (p.tx - p.x) * .06, fy = (p.ty - p.y) * .06; if (ptr.in) { const dx = p.x - mx, dy = p.y - my, dd = Math.hypot(dx, dy); if (dd < 80 * d) { const f = (1 - dd / (80 * d)) * 9; fx += dx / dd * f; fy += dy / dd * f; } }
        p.vx = (p.vx + fx) * .82; p.vy = (p.vy + fy) * .82; p.x += p.vx; p.y += p.vy; c.fillStyle = p.b ? '#2f45ff' : '#f3f2ef'; c.fillRect(p.x, p.y, 2.6 * d, 2.6 * d); }); }; };

  // 3. Gouttes gluantes (filtre « goo »)
  D.goo = el => { const id = 'g' + Math.random().toString(36).slice(2); h('div', '', `<svg width="0" height="0" style="position:absolute"><filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="12"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></svg>`, el);
    const w = h('div', '', null, el); w.style.cssText = `position:absolute;inset:0;filter:url(#${id})`; const ptr = A.ptr(el);
    const B = Array.from({ length: 7 }, (_, i) => { const b = h('i', '', null, w); const s = i ? rnd(50, 90) : 110; b.style.cssText = `position:absolute;left:0;top:0;width:${s}px;height:${s}px;margin:${-s / 2}px 0 0 ${-s / 2}px;border-radius:50%;background:#2f45ff`; return { b, x: 200, y: 150, a: rnd(0, 6.28), s: rnd(.5, 1.2) }; });
    h('p', 'hint', 'La grosse goutte suit la souris', el);
    return (dt, t) => { const W = el.clientWidth, H = el.clientHeight; B.forEach((o, i) => { const tx = i ? W / 2 + Math.cos(t * o.s + o.a) * W * .3 : (ptr.in ? ptr.x : W / 2), ty = i ? H / 2 + Math.sin(t * o.s * 1.3 + o.a) * H * .3 : (ptr.in ? ptr.y : H / 2);
      o.x = lerp(o.x, tx, i ? .05 : .15); o.y = lerp(o.y, ty, i ? .05 : .15); o.b.style.transform = `translate(${o.x}px,${o.y}px)`; }); }; };

  // 4. Forme organique qui ondule
  D.blob = el => { const s = h('div', '', '<svg viewBox="-120 -120 240 240" style="width:min(300px,70%)"><path fill="#2f45ff"/></svg>', el); const p = el.querySelector('path'); h('p', 'big', 'Obtura', el).style.cssText += ';position:absolute;color:#fff;mix-blend-mode:difference';
    return (dt, t) => { const N = 8, pts = []; for (let i = 0; i < N; i++) { const a = i / N * 6.283, r = 90 + Math.sin(t * 1.3 + i * 1.7) * 14 + Math.cos(t * .9 + i * 2.3) * 10; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
      let d = ''; for (let i = 0; i < N; i++) { const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N]; if (!i) d = `M${p1[0]},${p1[1]}`;
        d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`; } p.setAttribute('d', d + 'Z'); }; };

  // 5. Pile de cartes qu'on balaie
  D.swipe = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative;width:min(260px,64%);aspect-ratio:3/4';
    const deal = () => { w.innerHTML = ''; A.concepts.slice().reverse().forEach((s, i) => { const c = h('div', '', `<img class="pic" src="${s}" alt="">`, w); c.style.cssText = `position:absolute;inset:0;border-radius:18px;overflow:hidden;box-shadow:0 20px 40px -20px rgba(0,0,0,.5);transform:rotate(${(i - 3) * 2}deg);touch-action:none;cursor:grab`;
      let dn = false, x0 = 0, y0 = 0, dx = 0, dy = 0;
      c.addEventListener('pointerdown', e => { dn = true; x0 = e.clientX; y0 = e.clientY; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
      c.addEventListener('pointermove', e => { if (!dn) return; dx = e.clientX - x0; dy = e.clientY - y0; c.style.transform = `translate(${dx}px,${dy}px) rotate(${dx * .08}deg)`; });
      c.addEventListener('pointerup', () => { dn = false; c.style.transition = 'transform .5s cubic-bezier(.2,.75,.2,1)'; if (Math.abs(dx) > 90) { c.style.transform = `translate(${dx * 4}px,${dy}px) rotate(${dx * .2}deg)`; A.S.whoosh(); setTimeout(() => { c.remove(); if (!w.children.length) deal(); }, 400); } else c.style.transform = ''; dx = dy = 0; }); }); };
    deal(); h('p', 'hint', 'Balayez les cartes', el); return { replay: deal }; };

  // 6. Toile infinie qu'on fait glisser
  D.infinite = el => { el.style.cursor = 'grab'; el.style.touchAction = 'none'; const w = h('div', '', null, el); w.style.cssText = 'position:absolute;left:0;top:0'; const S = 170, imgs = [...A.concepts, ...A.imgs, ...A.mats];
    const tiles = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const im = A.img(imgs[(i * 5 + j) % imgs.length], '', w); im.style.cssText = `position:absolute;width:${S - 14}px;height:${S - 14}px;object-fit:cover;border-radius:12px;max-width:none`; tiles.push({ im, i, j }); }
    let ox = 0, oy = 0, vx = 0, vy = 0, dn = false, lx = 0, ly = 0;
    el.addEventListener('pointerdown', e => { dn = true; lx = e.clientX; ly = e.clientY; el.setPointerCapture(e.pointerId); }); el.addEventListener('pointermove', e => { if (!dn) return; vx = e.clientX - lx; vy = e.clientY - ly; lx = e.clientX; ly = e.clientY; }); el.addEventListener('pointerup', () => dn = false);
    h('p', 'hint', 'Glissez dans tous les sens', el);
    return dt => { ox += vx; oy += vy; if (!dn) { vx *= .93; vy *= .93; if (Math.abs(vx) + Math.abs(vy) < .2) { vx = .3; vy = .15; } } else { vx *= .5; vy *= .5; }
      const W = 6 * S, H = 5 * S; tiles.forEach(t => { const x = ((t.i * S + ox) % W + W) % W - S, y = ((t.j * S + oy + (t.i % 2) * S / 2) % H + H) % H - S; t.im.style.transform = `translate(${x}px,${y}px)`; }); }; };

  // 7. Cube 3D des services
  D.cube = el => { el.style.perspective = '900px'; const c = h('div', '', ['Création', 'Design', 'Développement', 'Maintenance', 'Nantes', 'Obtura'].map((t, i) => `<b style="position:absolute;inset:0;display:grid;place-items:center;border-radius:14px;font-size:24px;letter-spacing:-.04em;background:${i % 2 ? '#1f1e1b' : '#2f45ff'};color:#fff;backface-visibility:hidden;transform:${['', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'][i]} translateZ(90px)">${t}</b>`).join(''), el);
    c.style.cssText = 'position:relative;width:180px;height:180px;transform-style:preserve-3d'; const ptr = A.ptr(el); let rx = -20, ry = 30;
    return dt => { rx = lerp(rx, ptr.in ? (ptr.ny - .5) * -180 : -20, .06); ry = ptr.in ? lerp(ry, (ptr.nx - .5) * 360, .06) : ry + dt * 30; c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; }; };

  // 8. Discussion qui s'écrit
  D.chat = el => { el.style.display = 'flex'; el.style.flexDirection = 'column'; el.style.justifyContent = 'flex-end'; el.style.padding = '16px'; el.style.gap = '8px';
    const L = [['v', 'Bonjour, j\'aimerais un site pour ma boulangerie.'], ['o', 'Avec plaisir ! Vous avez déjà un logo ?'], ['v', 'Oui, et quelques photos.'], ['o', 'Parfait, on vous montre une maquette avant de coder.']];
    const play = () => { [...el.querySelectorAll('.bub')].forEach(b => b.remove()); L.forEach(([who, t], i) => setTimeout(() => {
      const ty = h('div', 'bub', '<i></i><i></i><i></i>', el); ty.style.cssText = `align-self:${who === 'o' ? 'flex-start' : 'flex-end'};display:flex;gap:4px;padding:12px 14px;border-radius:16px;background:${who === 'o' ? '#1f1e1b' : '#dcdad5'}`;
      [...ty.children].forEach((d, k) => { d.style.cssText = `width:7px;height:7px;border-radius:50%;background:${who === 'o' ? '#f3f2ef' : '#57544d'}`; d.animate([{ transform: 'none' }, { transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 600, delay: k * 120, iterations: Infinity }); });
      setTimeout(() => { ty.innerHTML = t; ty.style.cssText += `;max-width:78%;color:${who === 'o' ? '#f3f2ef' : '#1f1e1b'};font-size:15px;${who === 'o' ? 'background:#2f45ff' : ''}`; ty.animate([{ transform: 'scale(.9)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 300 }); A.S.tick(); }, 900); }, i * 1900)); };
    play(); return { replay: play }; };

  // 9. Texte en relief qui suit la souris
  D.extrude = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative'; const L = []; for (let i = 14; i >= 0; i--) { const p = h('p', 'big', 'OBTURA', w); p.style.cssText += `;position:${i ? 'absolute' : 'relative'};inset:0;font-family:var(--cond);font-weight:400;font-size:clamp(70px,11vw,130px);color:${i ? (i === 14 ? '#1f1e1b' : '#2f45ff') : '#f3f2ef'};${i ? 'filter:brightness(' + (1 - i * .03) + ')' : '-webkit-text-stroke:2px #1f1e1b'}`; L.push([p, i]); }
    const ptr = A.ptr(el); let x = 1, y = 1; return () => { x = lerp(x, ptr.in ? (ptr.nx - .5) * -4 : 1.2, .1); y = lerp(y, ptr.in ? (ptr.ny - .5) * -4 : 1.2, .1); L.forEach(([p, i]) => p.style.transform = `translate(${x * i}px,${y * i}px)`); }; };

  // 10. Texte qui suit une courbe
  D.textpath = el => { const id = 'tp' + Math.random().toString(36).slice(2); el.innerHTML = `<svg viewBox="0 0 600 300" style="width:100%;height:100%"><path id="${id}" fill="none" stroke="#c9c6bf" stroke-width="1"/><text style="font:600 30px var(--sans);letter-spacing:-.02em" fill="#1f1e1b"><textPath href="#${id}">Création · Design · Développement · Maintenance · Nantes · Création · Design · Développement ·</textPath></text></svg>`;
    const p = el.querySelector('path'), tp = el.querySelector('textPath'); let o = 0;
    return (dt, t) => { const a = Math.sin(t * .8) * 80; p.setAttribute('d', `M-20,150 C120,${150 - a} 220,${150 + a} 300,150 S480,${150 - a} 620,150`); o = (o - dt * 40) % 600; tp.setAttribute('startOffset', o); }; };

  // 11. Saut dans l'hyperespace
  D.warp = el => { el.classList.add('dark'); const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const c = cv.getContext('2d'); const S = Array.from({ length: 300 }, () => ({ x: rnd(-1, 1), y: rnd(-1, 1), z: rnd(.1, 1), pz: 1 })); let sp = .2, to = .2;
    el.addEventListener('pointerdown', () => { to = 3; A.S.whoosh(); }); el.addEventListener('pointerup', () => to = .2); el.addEventListener('pointerleave', () => to = .2); h('p', 'hint', 'Restez appuyé pour accélérer', el);
    return dt => { const d = devicePixelRatio; A.size(cv, el.clientWidth * d, el.clientHeight * d); const W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); sp = lerp(sp, to, .05); c.lineCap = 'round';
      S.forEach(s => { s.pz = s.z; s.z -= dt * sp; if (s.z < .02) { s.z = s.pz = 1; s.x = rnd(-1, 1); s.y = rnd(-1, 1); } const k = W * .4, x = W / 2 + s.x / s.z * k, y = H / 2 + s.y / s.z * k, px = W / 2 + s.x / s.pz * k, py = H / 2 + s.y / s.pz * k;
        c.strokeStyle = s.x > .5 ? '#2f45ff' : `rgba(243,242,239,${1 - s.z})`; c.lineWidth = (1 - s.z) * 3 * d; c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke(); }); }; };

  // 12. Grille de flèches qui regardent la souris
  D.arrows = el => { const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:repeat(10,1fr);gap:14px'; const ar = Array.from({ length: 60 }, () => { const a = h('i', '', '→', g); a.style.cssText = 'font-style:normal;font-size:20px;color:#8f8b82;display:block;transition:color .2s'; return a; }); const ptr = A.ptr(el);
    let pos = null, pw = 0; const measure = () => { const r = el.getBoundingClientRect(); pos = ar.map(a => { const q = a.getBoundingClientRect(); return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2]; }); pw = el.clientWidth; };
    return (dt, t) => { if (!pos || el.clientWidth !== pw) measure(); const tx = ptr.in ? ptr.x : el.clientWidth / 2 + Math.cos(t) * 200, ty = ptr.in ? ptr.y : el.clientHeight / 2 + Math.sin(t * 1.3) * 100;
      ar.forEach((a, i) => { const [x, y] = pos[i], d = Math.hypot(tx - x, ty - y); a.style.transform = `rotate(${Math.atan2(ty - y, tx - x)}rad) scale(${1 + clamp(1 - d / 160)})`; a.style.color = d < 120 ? '#2f45ff' : '#8f8b82'; }); }; };

  // 13. Image qui ondule comme de l'eau (WebGL avec texture)
  D.liquidimg = el => { const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; const gl = cv.getContext('webgl'); if (!gl) return;
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }; const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;uniform sampler2D tx;uniform float T,K;uniform vec2 M,R;void main(){vec2 uv=v;float d=distance(uv*R/R.y,M*R/R.y);float w=sin(d*40.-T*6.)*.012*K*smoothstep(.45,0.,d);uv+=normalize(uv-M+1e-4)*w;uv+=vec2(sin(uv.y*10.+T)*.004,cos(uv.x*10.+T)*.004)*K;vec4 c=vec4(texture2D(tx,uv).r,texture2D(tx,uv+vec2(.004*K,0.)).g,texture2D(tx,uv-vec2(.004*K,0.)).b,1.);gl_FragColor=c;}'));
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(), im = A.img(A.concepts[2]); let ok = false;
    im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); ok = true; };
    const U = n => gl.getUniformLocation(pr, n), ptr = A.ptr(el); let k = 0, mx = .5, my = .5; h('p', 'hint', 'Survolez l\'image', el);
    return (dt, t) => { if (!ok) return; A.size(cv, el.clientWidth, el.clientHeight); gl.viewport(0, 0, cv.width, cv.height); k = lerp(k, ptr.in ? 1 : .15, .05); mx = lerp(mx, ptr.in ? ptr.nx : .5, .1); my = lerp(my, ptr.in ? ptr.ny : .5, .1);
      gl.uniform1f(U('T'), t); gl.uniform1f(U('K'), k); gl.uniform2f(U('M'), mx, my); gl.uniform2f(U('R'), cv.width, cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); }; };

  // 14. Chiffres qui comptent en arrivant (que des vrais chiffres)
  D.stats = el => { const g = h('div', '', null, el); g.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:22px 40px';
    const S = [[4, 'services'], [2, 'cofondateurs'], [1, 'ville : Nantes'], [6, 'concepts fictifs']].map(([n, l]) => { const d = h('div', '', `<b style="display:block;font-weight:300;font-size:72px;line-height:1;letter-spacing:-.06em">0</b><span style="font:500 12px var(--mono);text-transform:uppercase;letter-spacing:.08em;color:#57544d">${l}</span>`, g); return [d.firstChild, n]; });
    const play = () => S.forEach(([b, n], i) => { let v = 0; const go = () => { v++; b.textContent = v; A.S.tick(.8 + v * .1); if (v < n) setTimeout(go, 260); }; b.textContent = 0; setTimeout(go, i * 200 + 200); }); play(); return { replay: play }; };

  // 15. Colonnes de mots qui défilent verticalement
  D.vmarquee = el => { el.classList.add('dark'); el.style.display = 'flex'; el.style.gap = '20px'; el.style.justifyContent = 'center';
    const cols = [0, 1, 2].map(i => { const c = h('div', '', ['Création', 'Design', 'Code', 'Suivi', 'Nantes', 'Obtura'].concat(['Création', 'Design', 'Code', 'Suivi', 'Nantes', 'Obtura']).map(w => `<p style="margin:0;font:400 46px/1.15 var(--cond);text-transform:uppercase;color:${w === 'Obtura' ? '#2f45ff' : '#f3f2ef'}">${w}</p>`).join(''), el); return c; });
    let t = 0; return dt => { t += dt * 40; cols.forEach((c, i) => { const H = c.scrollHeight / 2; c.style.transform = `translateY(${i % 2 ? -H + (t % H) : -(t % H)}px)`; }); }; };

  // 16. Liste figée dont l'image change (défilement dans la carte)
  D.stickyswap = el => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:20px';
    const L = h('div', '', null, w); const R = h('div', '', `<img class="pic" src="${A.concepts[0]}" alt="">`, w); R.style.cssText = 'position:sticky;top:20px;height:260px;border-radius:14px;overflow:hidden'; const im = R.firstChild; im.style.transition = 'opacity .3s';
    const names = ['Maison Brioche', 'Atelier Ligne', 'Le Petit Comptoir', 'Pétale', 'Garage du Pont', 'Élan']; const items = names.map(n => { const p = h('p', '', n, L); p.style.cssText = 'margin:0 0 140px;font-weight:600;font-size:28px;letter-spacing:-.04em;color:#c9c6bf;transition:color .3s'; return p; });
    h('div', '', null, L).style.height = '120px'; h('p', 'hint', 'Défilez dans la carte', el); let cur = 0;
    return () => { const r = el.getBoundingClientRect(); let k = 0; items.forEach((p, i) => { if (p.getBoundingClientRect().top < r.top + r.height * .45) k = i; });
      if (k !== cur) { cur = k; im.style.opacity = 0; setTimeout(() => { im.src = A.concepts[k]; im.style.opacity = 1; }, 150); A.S.tick(); } items.forEach((p, i) => p.style.color = i === k ? '#1f1e1b' : '#c9c6bf'); }; };

  // 17. Formulaire en étapes (ouvre un e-mail)
  D.steps = el => { const f = h('div', '', null, el); f.style.cssText = 'width:min(420px,88%)'; const Q = ['Comment vous appelez-vous ?', 'Quelle est votre activité ?', 'Que doit faire votre site ?']; const ans = []; let i = 0;
    const bar = h('div', '', '<i></i>', f); bar.style.cssText = 'height:4px;border-radius:2px;background:#dcdad5;margin-bottom:22px;overflow:hidden'; bar.firstChild.style.cssText = 'display:block;height:100%;width:0;background:#2f45ff;transition:width .5s cubic-bezier(.2,.75,.2,1)';
    const q = h('p', '', '', f); q.style.cssText = 'margin:0 0 14px;font-weight:600;font-size:26px;letter-spacing:-.04em';
    const row = h('form', '', '<input type="text" style="flex:1;min-width:0;padding:14px 16px;border-radius:12px;border:0;background:#fff;font-size:16px;outline:none"><button class="btn" style="height:50px;width:50px;padding:0;justify-content:center">→</button>', f); row.style.cssText = 'display:flex;gap:6px';
    const inp = row.querySelector('input'); const show = () => { q.textContent = Q[i]; q.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.75,.2,1)' }); bar.firstChild.style.width = (i / Q.length * 100) + '%'; inp.value = ''; };
    row.addEventListener('submit', e => { e.preventDefault(); if (!inp.value.trim()) return; ans.push(inp.value.trim()); i++; A.S.pop(); if (i < Q.length) show(); else { bar.firstChild.style.width = '100%'; q.textContent = 'Merci ! On ouvre votre messagerie.'; A.S.chime();
      setTimeout(() => location.href = 'mailto:contact@obturastudio.fr?subject=' + encodeURIComponent('Projet de site') + '&body=' + encodeURIComponent(Q.map((x, k) => x + '\n' + ans[k]).join('\n\n')), 900); } });
    show(); };

  // 18. Horloge de Nantes
  D.clock = el => { el.classList.add('dark'); const c = h('div', '', '<i class="h"></i><i class="m"></i><i class="s"></i><b></b>', el); c.style.cssText = 'position:relative;width:200px;height:200px;border-radius:50%;border:2px solid #3a3833';
    for (let i = 0; i < 12; i++) { const t = h('span', '', null, c); t.style.cssText = `position:absolute;left:50%;top:6px;width:2px;height:${i % 3 ? 8 : 14}px;margin-left:-1px;background:#8f8b82;transform-origin:50% 94px;transform:rotate(${i * 30}deg)`; }
    const hand = (cl, w, l, col) => { const e = c.querySelector('.' + cl); e.style.cssText = `position:absolute;left:50%;bottom:50%;width:${w}px;height:${l}px;margin-left:${-w / 2}px;background:${col};border-radius:${w}px;transform-origin:50% 100%`; return e; };
    const H = hand('h', 6, 50, '#f3f2ef'), M = hand('m', 4, 76, '#f3f2ef'), S = hand('s', 2, 84, '#2f45ff'); c.querySelector('b').style.cssText = 'position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#2f45ff';
    const lab = h('p', 'hint', '', el); let last = -1;
    return () => { const n = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' })), ms = Date.now() % 1000, s = n.getSeconds() + ms / 1000, m = n.getMinutes() + s / 60, hh = n.getHours() % 12 + m / 60;
      S.style.transform = `rotate(${s * 6}deg)`; M.style.transform = `rotate(${m * 6}deg)`; H.style.transform = `rotate(${hh * 30}deg)`; if (n.getSeconds() !== last) { last = n.getSeconds(); lab.textContent = 'Heure de Nantes · ' + n.toLocaleTimeString('fr-FR'); } }; };
})();
