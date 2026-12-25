// Les objectifs, dans l'ordre. Ils apprennent le jeu puis donnent le prochain cap.
// p : avancement de 0 à 1 · o : onglet à ouvrir · c : ligne à montrer · g : prime minimale
import { ACHATS, LIEUX } from './donnees.js';
import { bati, FORTUNE, BATI } from './moteur.js';
const n = (id, k) => s => s.n[id] / k, pr = id => s => s.projets[id] ? 1 : 0;
const a = (t, id, k, g, d) => ({ t, d, p: n(id, k), o: ACHATS.find(x => x.id === id).lieu, c: id, g, max: k });
const j = (t, id, g, d) => ({ t, d, p: pr(id), o: 'projets', c: id, g });
const propre = (s, v) => LIEUX.reduce((m, l) => m + Math.min(1, v / Math.max(1, s.P[l])), 0) / 3;
export const BUTS = [
  { t: 'Accueille les premiers visiteurs', d: 'Appuie sur ton portrait, ou sur la barre d’espace.', p: s => s.stats.clics / 8, g: 60, max: 8 },
  a('Construis un premier gîte', 'gite', 1, 60, 'Il faut des lits pour que les gens restent.'),
  a('Balise un sentier', 'sentier', 1, 80, 'Il faut aussi une raison de venir.'),
  j('Pose un panneau sur la route', 'panneau', 90, 'Les projets ne se font qu’une fois.'),
  a('Ouvre trois gîtes', 'gite', 3, 150), a('Ouvre un commerce', 'commerce', 1, 200, 'Chaque visiteur dépensera un peu plus.'),
  { t: 'Ramasse cinq déchets', d: 'Touche les repères noirs dans la vallée.', p: s => (s.stats.dechets || 0) / 5, g: 250, max: 5 },
  j('Ouvre un office de tourisme', 'office', 300, 'Quelqu’un accueillera à ta place.'),
  a('Embauche deux équipes de propreté', 'agents', 2, 300, 'La pollution monte plus vite qu’elle ne redescend.'),
  a('Loge des habitants', 'logement', 1, 500, 'Sans eux, personne pour travailler.'),
  a('Avance un ponton sur le lac', 'ponton', 1, 500), a('Prends un garde nature', 'gardes', 1, 500),
  { t: 'Vote une première règle', d: 'Elle coûte quelques clients, elle épargne la vallée.', p: s => Object.values(s.regles).some(Boolean) ? 1 : 0, o: 'regles', c: 'dechets', g: 800 },
  a('Ouvre une auberge', 'auberge', 1, 1200), a('Ouvre un refuge là-haut', 'refuge', 1, 1500), j('Mets en place le tri', 'compost', 1500),
  a('Mets des barques à l’eau', 'barques', 1, 2000), { t: 'Reçois 100 visiteurs à la fois', p: s => s.V / 100, g: 3000, max: 100, u: 'v' },
  a('Installe un premier téléski', 'teleski', 1, 6000, 'L’hiver devient une vraie saison.'), a('Ouvre un service public', 'service', 1, 6000),
  j('Lance la réservation en ligne', 'reserver', 8000, 'Tu pourras fixer un quota.'), a('Traite les eaux du village', 'epuration', 1, 10000),
  { t: 'Garde les trois lieux sous 30 de pollution', p: s => propre(s, 29.9), g: 15000 },
  a('Ouvre un hôtel', 'hotel', 1, 40000), j('Fais rouler des navettes', 'navette', 60000), { t: 'Reçois 500 visiteurs à la fois', p: s => s.V / 500, g: 80000, max: 500, u: 'v' },
  a('Construis un télésiège', 'telesiege', 1, 150000), { t: 'Gagne un million', p: s => s.gagne / 1e6, g: 200000 },
  a('Protège les rives avec des roseaux', 'roseliere', 2, 150000), a('Plante une forêt', 'reboisement', 1, 600000),
  { t: 'Remporte une élection', d: 'Les habitants votent tous les six ans.', p: s => s.mandat >= 2 ? 1 : (s.an - 1 + (s.saison + 3) % 4 / 4) / 6, g: 800000 },
  a('Chauffe le village au bois', 'chaufferie', 1, 900000), { t: 'Reçois 2 000 visiteurs à la fois', p: s => s.V / 2000, g: 2e6, max: 2000, u: 'v' },
  a('Fais monter une télécabine', 'telecabine', 1, 1.2e7), j('Vis les quatre saisons', 'saison4', 2e7), a('Ouvre les bains du lac', 'thermes', 1, 2e7),
  j('Fais venir le train', 'train', 3e7), a('Ouvre un palace', 'palace', 1, 3e7),
  { t: 'Gagne un milliard', p: s => s.gagne / 1e9, g: 5e7 }, j('Démonte une piste', 'remise', 5e7), j('Mets la rive ouest en réserve', 'reserve', 5e7),
  { t: 'Obtiens le label « Haute Saison »', d: `2 Md€ gagnés, ${BATI} bâtiments, et un an avec toute la vallée sous 30 de pollution.`, p: s => s.label ? 1 : (Math.min(1, s.gagne / FORTUNE) + Math.min(1, bati(s) / BATI) + Math.min(1, s.vert / 4)) / 3, g: 1e8 },
  j('Crée le parc naturel de la vallée', 'parc', 2e8), { t: 'Gagne dix milliards', p: s => s.gagne / 1e10, g: 5e8 },
];
