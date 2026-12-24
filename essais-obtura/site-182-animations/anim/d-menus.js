/* Démos : menus et navigation */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp } = A;
  const css = (el, s) => h('style', '', s, el);

  // 1. Pilule avec surbrillance qui glisse
  D.pill = el => { const p = h('nav', '', '<span class="hl"></span><a>Accueil</a><a>Projets</a><a>Services</a><a>Contact</a>', el); p.style.cssText = 'position:relative;display:flex;gap:2px;padding:5px;border-radius:999px;background:#1f1e1b';
    const hl = p.firstChild; hl.style.cssText = 'position:absolute;top:5px;bottom:5px;left:0;border-radius:999px;background:#2f45ff;transition:transform .45s cubic-bezier(.2,.75,.2,1),width .45s cubic-bezier(.2,.75,.2,1)';
    const as = [...p.querySelectorAll('a')]; as.forEach(a => { a.style.cssText = 'position:relative;padding:10px 18px;border-radius:999px;color:#f3f2ef;cursor:pointer;font-size:15px';
      a.addEventListener('pointerenter', () => { hl.style.width = a.offsetWidth + 'px'; hl.style.transform = `translateX(${a.offsetLeft}px)`; A.S.tick(); }); });
    setTimeout(() => as[0].dispatchEvent(new Event('pointerenter')), 50); };

  // 2. Menu rideau plein écran
  D.curtainmenu = el => { el.classList.add('dark'); const b = h('button', 'btn', 'Menu', el); b.type = 'button'; b.style.position = 'relative'; b.style.zIndex = 3;
    const c = h('div', '', ['Projets', 'Services', 'Méthode', 'Contact'].map((t, i) => `<a style="display:block;font-weight:600;font-size:46px;letter-spacing:-.05em;line-height:1.05;opacity:0;transform:translateY(40px);transition:all .6s cubic-bezier(.2,.75,.2,1) ${.3 + i * .07}s">${t}</a>`).join(''), el);
    c.style.cssText = 'position:absolute;inset:0;z-index:2;background:#e8e7e4;color:#1f1e1b;padding:30px;display:flex;flex-direction:column;justify-content:center;clip-path:ellipse(150% 0% at 50% 0%);transition:clip-path .8s cubic-bezier(.7,0,.3,1)';
    let open = false; b.addEventListener('click', () => { open = !open; c.style.clipPath = open ? 'ellipse(150% 160% at 50% 0%)' : 'ellipse(150% 0% at 50% 0%)'; [...c.children].forEach(a => { a.style.opacity = open ? 1 : 0; a.style.transform = open ? 'none' : 'translateY(40px)'; }); b.textContent = open ? 'Fermer' : 'Menu'; b.style.background = open ? '#1f1e1b' : ''; A.S.whoosh(); }); };

  // 3. Menu en grandes lettres avec image au survol
  D.bigmenu = el => { el.style.display = 'block'; el.style.padding = '30px'; const im = A.img(A.concepts[0], '', el); im.style.cssText = 'position:absolute;right:30px;top:50%;width:38%;aspect-ratio:4/5;object-fit:cover;border-radius:14px;transform:translateY(-50%) rotate(3deg);transition:opacity .3s';
    ['Maison Brioche', 'Atelier Ligne', 'Le Petit Comptoir', 'Pétale', 'Élan'].forEach((t, i) => { const a = h('a', '', t, el); a.style.cssText = 'display:block;width:fit-content;font-weight:600;font-size:clamp(26px,3.6vw,40px);letter-spacing:-.05em;line-height:1.15;cursor:pointer;color:#c9c6bf;transition:color .3s,transform .4s cubic-bezier(.2,.75,.2,1)';
      a.addEventListener('pointerenter', () => { [...el.querySelectorAll('a')].forEach(x => { x.style.color = x === a ? '#1f1e1b' : '#c9c6bf'; x.style.transform = x === a ? 'translateX(14px)' : ''; }); im.style.opacity = 0; setTimeout(() => { im.src = A.concepts[[0, 1, 2, 3, 5][i]]; im.style.opacity = 1; }, 150); A.S.tick(1 + i * .1); }); }); };

  // 4. Onglets segmentés
  D.segmented = el => { const s = h('div', '', '<i></i><button>Jour</button><button>Semaine</button><button>Mois</button>', el); s.style.cssText = 'position:relative;display:flex;padding:4px;border-radius:14px;background:#dcdad5';
    const k = s.firstChild; k.style.cssText = 'position:absolute;top:4px;bottom:4px;left:4px;border-radius:10px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.15);transition:transform .45s cubic-bezier(.3,1.4,.5,1),width .45s';
    const bs = [...s.querySelectorAll('button')]; bs.forEach(b => { b.type = 'button'; b.style.cssText = 'position:relative;padding:10px 22px;border:0;background:none;cursor:pointer;font-weight:500';
      b.addEventListener('click', () => { k.style.width = b.offsetWidth + 'px'; k.style.transform = `translateX(${b.offsetLeft - 4}px)`; A.S.tick(); }); }); setTimeout(() => bs[0].click(), 50); };

  // 5. Hamburger qui se transforme
  D.burger = el => { css(el, '.hb{width:80px;height:80px;border-radius:50%;border:0;background:#1f1e1b;cursor:pointer;display:grid;place-items:center}.hb span{display:grid;gap:8px;width:30px}.hb i{height:3px;background:#f3f2ef;border-radius:2px;transition:transform .5s cubic-bezier(.7,0,.3,1),opacity .3s}.hb.on i:nth-child(1){transform:translateY(11px) rotate(45deg)}.hb.on i:nth-child(2){opacity:0;transform:scaleX(0)}.hb.on i:nth-child(3){transform:translateY(-11px) rotate(-45deg)}.hb.on{background:#2f45ff}');
    const b = h('button', 'hb', '<span><i></i><i></i><i></i></span>', el); b.type = 'button'; b.setAttribute('aria-label', 'Menu'); b.addEventListener('click', () => { b.classList.toggle('on'); A.S.toggle(b.classList.contains('on')); }); };

  // 6. Barre qui se cache en descendant et revient en remontant
  D.hidebar = el => { el.classList.add('scroll'); const bar = h('div', '', '<b>Obtura</b><span>Menu</span>', el); bar.style.cssText = 'position:sticky;top:8px;margin:8px;z-index:2;display:flex;justify-content:space-between;padding:12px 18px;border-radius:999px;background:#1f1e1b;color:#f3f2ef;transition:transform .5s cubic-bezier(.2,.75,.2,1)';
    h('div', '', null, el).style.height = '1400px'; h('p', 'hint', 'Défilez vers le bas puis vers le haut', el); let last = 0;
    return () => { const y = el.scrollTop, d = y - last; if (Math.abs(d) > 2) bar.style.transform = d > 0 && y > 40 ? 'translateY(-140%)' : 'none'; last = y; }; };

  // 7. Dock qui grossit sous la souris
  D.dock = el => { const d = h('div', '', null, el); d.style.cssText = 'display:flex;align-items:flex-end;gap:8px;padding:10px;border-radius:22px;background:rgba(31,30,27,.08);height:84px';
    const its = A.concepts.concat(A.imgs.slice(0, 2)).map(s => { const i = A.img(s, '', d); i.style.cssText = 'width:54px;height:54px;object-fit:cover;border-radius:14px;transition:width .15s,height .15s'; return i; }); const ptr = A.ptr(el);
    return () => { its.forEach(i => { const r = i.getBoundingClientRect(), e = el.getBoundingClientRect(), dd = Math.abs(r.left - e.left + r.width / 2 - ptr.x), s = ptr.in && ptr.y > el.clientHeight * .3 ? 54 + 36 * clamp(1 - dd / 150) : 54; i.style.width = i.style.height = s + 'px'; }); }; };

  // 8. Pile de notifications
  D.toasts = el => { const w = h('div', '', null, el); w.style.cssText = 'position:absolute;bottom:20px;left:50%;transform:translateX(-50%);display:grid;gap:6px;justify-items:center;width:90%'; const b = h('button', 'btn ink', 'Montrer une notification', el); b.type = 'button';
    const M = ['Adresse copiée.', 'Message envoyé.', 'Site mis à jour.', 'Nouveau projet ajouté.']; let i = 0;
    b.addEventListener('click', () => { const t = h('div', '', M[i++ % 4] + ' <b style="color:#8f9bff">✓</b>', w); t.style.cssText = 'padding:12px 18px;border-radius:999px;background:#1f1e1b;color:#f3f2ef;font-size:15px;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)';
      t.animate([{ transform: 'translateY(20px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.75,.2,1)' }); A.S.chime();
      setTimeout(() => t.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.9)' }], { duration: 350, fill: 'forwards' }).onfinish = () => t.remove(), 2600); }); };

  // 9. Accordéon
  D.accordion2 = el => { el.style.display = 'block'; el.style.padding = '24px'; ['Création', 'Design', 'Développement', 'Maintenance'].forEach((t, i) => {
    const it = h('div', '', `<button style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:14px 0;border:0;border-top:1px solid #c9c6bf;background:none;cursor:pointer;font-weight:600;font-size:22px;letter-spacing:-.03em">${t}<i style="font-style:normal;transition:transform .4s">+</i></button><div style="display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.2,.75,.2,1)"><p style="overflow:hidden;margin:0;color:#57544d">On s'en occupe pour vous, du début à la fin, et on reste là après.</p></div>`, el);
    it.querySelector('button').addEventListener('click', () => { const g = it.querySelector('div'), o = g.style.gridTemplateRows !== '1fr'; [...el.querySelectorAll('div > div')].forEach(x => x.style.gridTemplateRows = '0fr'); [...el.querySelectorAll('button i')].forEach(x => x.style.transform = ''); if (o) { g.style.gridTemplateRows = '1fr'; it.querySelector('i').style.transform = 'rotate(45deg)'; } A.S.tick(); }); }); };

  // 10. Menu en cercle qui s'ouvre
  D.radial = el => { const w = h('div', '', null, el); w.style.cssText = 'position:relative;width:70px;height:70px'; const it = ['✉', '★', '♪', '⌂', '✎'].map((s, i) => { const b = h('button', '', s, w); b.type = 'button'; b.style.cssText = `position:absolute;inset:0;border-radius:50%;border:0;background:#1f1e1b;color:#fff;font-size:22px;cursor:pointer;transition:transform .55s cubic-bezier(.3,1.5,.5,1) ${i * .04}s`; return b; });
    const m = h('button', '', '+', w); m.type = 'button'; m.style.cssText = 'position:absolute;inset:0;border-radius:50%;border:0;background:#2f45ff;color:#fff;font-size:32px;cursor:pointer;transition:transform .4s'; let o = false;
    m.addEventListener('click', () => { o = !o; m.style.transform = o ? 'rotate(45deg)' : ''; it.forEach((b, i) => { const a = (-90 + (i - 2) * 40) * Math.PI / 180; b.style.transform = o ? `translate(${Math.cos(a) * 110}px,${Math.sin(a) * 110 + 40}px)` : ''; }); A.S.toggle(o); }); };
})();
