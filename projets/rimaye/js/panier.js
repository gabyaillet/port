// Panier : gardé dans le navigateur, envoyé par courriel. Aucun paiement.
const base = document.documentElement.dataset.base || './';
const CLE = 'rimaye-panier', d = document.getElementById('panier');
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch { return []; } };
const ecrire = l => { try { localStorage.setItem(CLE, JSON.stringify(l)); } catch {} rendre(); };
let prix = {};
const euros = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const texte = id => Number.isFinite(prix[id]) ? euros(prix[id]) : 'Prix à venir';
function rendre() {
  const l = lire(), n = l.reduce((s, a) => s + a.n, 0);
  document.querySelectorAll('[data-compte]').forEach(e => { e.textContent = n ? `Panier (${n})` : 'Panier'; });
  document.querySelectorAll('[data-prix]').forEach(e => { e.textContent = texte(e.dataset.prix); });
  const ul = d.querySelector('ul'); ul.textContent = '';
  l.forEach((a, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<img alt="" src="${base}img/${a.id}-m.webp"><div><p></p><p class="petit"></p><button class="lien petit">Retirer</button></div><p></p>`;
    const p = li.querySelectorAll('p');
    p[0].textContent = a.nom; p[1].textContent = `Taille ${a.taille}` + (a.n > 1 ? `, ${a.n} fois` : ''); p[2].textContent = texte(a.id);
    li.querySelector('button').setAttribute('aria-label', `Retirer ${a.nom}, taille ${a.taille}`);
    li.querySelector('button').onclick = () => { const m = lire(); m.splice(i, 1); ecrire(m); d.querySelector('h2').focus(); };
    ul.append(li);
  });
  d.querySelector('[data-vide]').hidden = n > 0;
  d.querySelector('footer').hidden = n === 0;
  const tous = l.length && l.every(a => Number.isFinite(prix[a.id]));
  d.querySelector('[data-total]').textContent = tous ? 'Total : ' + euros(l.reduce((s, a) => s + a.n * prix[a.id], 0)) : 'Les prix ne sont pas encore fixés.';
  const corps = 'Bonjour,\n\nJe voudrais :\n' + l.map(a => `- ${a.nom}, taille ${a.taille}, quantité ${a.n}`).join('\n') + '\n\nMon nom :\nMon adresse :\n';
  d.querySelector('[data-envoi]').href = `mailto:contact@obturastudio.fr?subject=${encodeURIComponent('Demande Rimaye')}&body=${encodeURIComponent(corps)}`;
}
export function ajouter(a) {
  const l = lire(), m = l.find(x => x.id === a.id && x.taille === a.taille);
  if (m) m.n++; else l.push({ ...a, n: 1 });
  ecrire(l); ouvrir();
}
const ouvrir = () => { if (!d.open) d.showModal(); };
document.querySelectorAll('[data-compte]').forEach(b => { b.onclick = ouvrir; });
d.querySelector('[data-fermer]').onclick = () => d.close();
d.addEventListener('click', e => { if (e.target === d) d.close(); });
rendre();
fetch(base + 'prix.json').then(r => r.json()).then(p => { prix = p; rendre(); }).catch(() => {});

const f = document.getElementById('achat');
if (f) {
  const st = document.querySelector('[data-taille]');
  f.addEventListener('change', () => {
    const t = f.elements.taille.value;
    st.textContent = 'Taille ' + t;
    document.querySelectorAll('tbody tr').forEach(r => r.classList.toggle('choisie', r.dataset.t === t));
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    const t = f.elements.taille.value;
    if (!t) { st.textContent = 'Choisissez une taille'; const i = f.querySelector('input'); i.scrollIntoView({ block: 'center' }); i.focus(); return; }
    ajouter({ id: f.dataset.id, nom: f.dataset.nom, taille: t });
  });
}

// colonne plus haute que l'écran : on la laisse défiler jusqu'à son bas avant de la fixer
const infos = document.querySelector('.infos');
if (infos) new ResizeObserver(() => { infos.style.top = Math.min(84, innerHeight - 68 - infos.offsetHeight) + 'px'; }).observe(infos);
