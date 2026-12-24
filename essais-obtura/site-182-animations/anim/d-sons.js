/* Démos : les sons (fabriqués en direct, aucun fichier) */
(() => {
  const D = window.DEMOS, A = window.A, { h } = A;
  const need = el => { const n = h('p', 'hint', 'Activez le son avec le bouton en haut à droite', el); const up = () => n.style.display = A.S.on ? 'none' : ''; up(); document.addEventListener('sound-change', up); };
  const pad = (el, label, fn, sub) => { const b = h('button', 'btn', label, el); b.type = 'button'; b.style.height = '72px'; b.style.padding = '0 34px'; b.style.fontSize = '18px'; b.addEventListener('click', e => { e.stopPropagation(); if (!A.S.on) { A.S.set(true); document.getElementById('c-sound')?.classList.add('on'); } fn(); b.animate([{ transform: 'scale(.94)' }, { transform: 'none' }], { duration: 250 }); }); if (sub) h('p', 'hint', sub, el); need(el); return b; };

  D.s_tick = el => { pad(el, 'Tic', () => A.S.tick(), 'Petit tic : survol, curseur qui avance'); };
  D.s_hover = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center'; ['Survol', 'de', 'chaque', 'mot'].forEach(t => { const b = h('span', '', t, w); b.style.cssText = 'padding:14px 20px;border-radius:12px;background:#dcdad5;font-weight:600;cursor:pointer'; b.addEventListener('pointerenter', () => A.S.hover()); }); need(el); };
  D.s_pop = el => { pad(el, 'Pop', () => A.S.pop(), 'Le clic des boutons'); };
  D.s_whoosh = el => { pad(el, 'Whoosh', () => A.S.whoosh(), 'Transitions, rideaux, menus'); };
  D.s_chime = el => { pad(el, 'Carillon', () => A.S.chime(), 'Réussite : adresse copiée, message envoyé'); };
  D.s_toggle = el => { let o = false; pad(el, 'Interrupteur', () => { o = !o; A.S.toggle(o); }, 'Montée ou descente selon l\'état'); };
  D.s_type = el => { const i = h('input', '', null, el); i.placeholder = 'Tapez quelque chose…'; i.style.cssText = 'width:80%;padding:18px 20px;border-radius:14px;border:0;background:#fff;font-size:18px;outline:none'; i.addEventListener('input', () => A.S.type()); need(el); };
  D.s_hold = el => { const b = pad(el, 'Maintenir', () => {}, 'Le son monte tant qu\'on reste appuyé'); b.addEventListener('pointerdown', () => { if (!A.S.on) A.S.set(true); A.S.holdStart(); }); ['pointerup', 'pointerleave'].forEach(e => b.addEventListener(e, () => A.S.holdStop())); };
  D.s_piano = el => { const w = h('div', '', null, el); w.style.cssText = 'display:flex;gap:4px'; [1, .89, .79, .75, .67, .59, .53, .5].reverse().forEach((k, i) => { const b = h('button', '', '', w); b.type = 'button'; b.style.cssText = `width:40px;height:150px;border-radius:0 0 10px 10px;border:0;background:${i % 3 ? '#fff' : '#2f45ff'};cursor:pointer;box-shadow:0 4px 0 #c9c6bf`;
      b.addEventListener('pointerenter', () => { A.S.tick(1 / k * .6); b.animate([{ transform: 'translateY(4px)' }, { transform: 'none' }], { duration: 160 }); }); }); need(el); h('p', 'hint', 'Glissez la souris sur les touches', el); };
  D.s_scroll = el => { el.classList.add('scroll'); const w = h('div', '', null, el); w.style.cssText = 'padding:20px'; for (let i = 0; i < 30; i++) { const r = h('div', '', `Ligne ${i + 1}`, w); r.style.cssText = 'padding:14px 0;border-top:1px solid #dcdad5;font-weight:600'; }
    need(el); let last = -1; return () => { const k = Math.floor(el.scrollTop / 48); if (k !== last) { last = k; A.S.tick(.7 + (k % 8) * .06); } }; };
})();
