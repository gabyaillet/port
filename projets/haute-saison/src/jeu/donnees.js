// Haute Saison : tout ce qui s'achète, se vote ou arrive. Aucun affichage ici.
// Saisons : 0 printemps, 1 été, 2 automne, 3 hiver.
export const SAISONS = ['Printemps', 'Été', 'Automne', 'Hiver'];
export const LIEUX = ['village', 'montagne', 'lac'];
export const NOMS_LIEUX = { village: 'Le village', montagne: 'La montagne', lac: 'Le lac' };
export const DUREE_SAISON = 75;     // secondes
export const ANS_MANDAT = 6;

// groupe : accueillir (attire ou loge), vivre (habitants), proteger (absorbe la pollution)
// lits : places d'accueil · attr : attrait · s : poids par saison · panier : € par visiteur et par jour
// pol : pollution fixe · pers : personnel nécessaire · hab : logements · serv : humeur · abs : absorption
export const ACHATS = [
  // ---------- village
  { id: 'gite', lieu: 'village', groupe: 'accueillir', nom: 'Gîte', un: 'un gîte', d: 'Un petit chalet à louer.', cout: 250, k: 1.2, max: 14, lits: 8, pers: 1 },
  { id: 'commerce', lieu: 'village', groupe: 'accueillir', nom: 'Commerce', un: 'un commerce', d: 'Boulangerie, fromagerie, magasin de sport.', cout: 900, k: 1.75, max: 8, panier: 0.5, attr: 6, s: [1, 1, 1, 1], pers: 3, pol: 1 },
  { id: 'auberge', lieu: 'village', groupe: 'accueillir', nom: 'Auberge', un: 'une auberge', d: 'Des chambres et une bonne table.', cout: 5200, k: 1.25, max: 10, lits: 34, panier: 0.05, pers: 5, pol: 3, si: s => s.n.gite >= 4 },
  { id: 'parking', lieu: 'village', groupe: 'accueillir', nom: 'Parking', un: 'un parking', d: 'Les gens viennent à la journée. Leurs voitures aussi.', cout: 14000, k: 1.7, max: 6, lits: 110, pol: 60, pers: 1, si: s => s.n.auberge >= 2 },
  { id: 'hotel', lieu: 'village', groupe: 'accueillir', nom: 'Hôtel', un: 'un hôtel', d: 'Quatre étages, balcons plein sud.', cout: 110000, k: 1.28, max: 8, lits: 160, panier: 0.15, pers: 20, pol: 20, si: s => s.n.auberge >= 4 },
  { id: 'residence', lieu: 'village', groupe: 'accueillir', nom: 'Résidence', un: 'une résidence', d: 'Des centaines de lits, et du béton pour cinquante ans.', cout: 3.2e6, k: 1.38, max: 8, lits: 620, pers: 35, pol: 130, si: s => s.n.hotel >= 3 },
  { id: 'palace', lieu: 'village', groupe: 'accueillir', nom: 'Palace', un: 'un palace', d: 'Peu de clients, qui dépensent beaucoup.', cout: 6e7, k: 2.4, max: 3, lits: 160, panier: 2, attr: 260, s: [.8, 1, .8, 1.2], pers: 90, pol: 60, si: s => s.n.hotel >= 5 },
  { id: 'logement', lieu: 'village', groupe: 'vivre', nom: 'Logements', un: 'des logements', d: 'Sans habitants, personne pour faire tourner le village.', cout: 1100, k: 1.62, max: 14, habx: 1.36, hab: 16 },
  { id: 'service', lieu: 'village', groupe: 'vivre', nom: 'Service public', un: 'un service public', d: 'École, médecin, crèche : la vie à l’année.', cout: 9000, k: 4.2, max: 5, serv: 7, pers: 6, si: s => s.n.logement >= 3 },
  { id: 'agents', lieu: 'village', groupe: 'proteger', nom: 'Agents de propreté', un: 'une équipe de propreté', d: 'Ils passent tous les matins.', cout: 350, k: 1.36, max: 12, abs: 9 },
  { id: 'epuration', lieu: 'village', groupe: 'proteger', nom: 'Station d’épuration', un: 'une station d’épuration', d: 'Traite les eaux avant le lac.', cout: 26000, k: 1.62, max: 8, abs: 85, absLac: 30, si: s => s.n.auberge >= 2 || s.n.agents >= 5 },
  { id: 'chaufferie', lieu: 'village', groupe: 'proteger', nom: 'Chaufferie bois', un: 'une chaufferie bois', d: 'Remplace le fioul des chaudières.', cout: 2.6e6, k: 1.75, max: 6, abs: 620, si: s => s.n.hotel >= 2 || s.n.epuration >= 4 },
  // ---------- montagne
  { id: 'sentier', lieu: 'montagne', groupe: 'accueillir', nom: 'Sentier balisé', un: 'un sentier', d: 'Des traces de peinture et de belles vues.', cout: 180, k: 1.42, max: 8, attr: 12, s: [.7, 1.3, 1, .4] },
  { id: 'refuge', lieu: 'montagne', groupe: 'accueillir', nom: 'Refuge', un: 'un refuge', d: 'Une soupe et un dortoir à 2 000 mètres.', cout: 3800, k: 1.9, max: 4, lits: 18, attr: 42, s: [.6, 1.4, .9, .5], panier: 0.1, pers: 2, pol: 3, si: s => s.n.sentier >= 2 },
  { id: 'teleski', lieu: 'montagne', groupe: 'accueillir', nom: 'Téléski', un: 'un téléski', d: 'La première perche. Seulement l’hiver.', cout: 16000, k: 1.62, max: 4, attr: 110, s: [.1, 0, 0, 2.4], panier: 0.15, pers: 4, pol: 14, neige: 1, si: s => s.n.gite >= 5 },
  { id: 'telesiege', lieu: 'montagne', groupe: 'accueillir', nom: 'Télésiège', un: 'un télésiège', d: 'Ski l’hiver, vélo et marche l’été.', cout: 480000, k: 1.6, max: 4, attr: 560, s: [.3, .8, .4, 2.2], panier: 0.35, pers: 12, pol: 60, neige: .8, si: s => s.n.teleski >= 2 },
  { id: 'telecabine', lieu: 'montagne', groupe: 'accueillir', nom: 'Télécabine', un: 'une télécabine', d: 'Le sommet pour tout le monde, en huit minutes.', cout: 4e7, k: 2.6, max: 2, attr: 3400, s: [.7, 1.2, .8, 1.8], panier: 1, pers: 45, pol: 240, neige: .5, si: s => s.n.telesiege >= 2 },
  { id: 'canons', lieu: 'montagne', groupe: 'accueillir', nom: 'Canons à neige', un: 'des canons à neige', d: 'Quand la neige manque. Ils boivent le lac.', cout: 180000, k: 1.9, max: 5, froid: .09, pol: 45, polLac: 45, si: s => s.n.teleski >= 1 && s.an >= 2 },
  { id: 'gardes', lieu: 'montagne', groupe: 'proteger', nom: 'Garde nature', un: 'un garde nature', d: 'Il connaît chaque marmotte.', cout: 420, k: 1.36, max: 12, abs: 9 },
  { id: 'ramassage', lieu: 'montagne', groupe: 'proteger', nom: 'Équipe de ramassage', un: 'une équipe de ramassage', d: 'À la fonte des neiges, tout réapparaît.', cout: 21000, k: 1.62, max: 8, abs: 85, si: s => s.n.gardes >= 3 },
  { id: 'reboisement', lieu: 'montagne', groupe: 'proteger', nom: 'Reboisement', un: 'une parcelle reboisée', d: 'Des mélèzes et des épicéas, plantés à la main.', cout: 2.2e6, k: 1.75, max: 6, abs: 620, si: s => s.n.ramassage >= 2 },
  // ---------- lac
  { id: 'ponton', lieu: 'lac', groupe: 'accueillir', nom: 'Ponton', un: 'un ponton', d: 'Pour s’asseoir les pieds dans l’eau.', cout: 650, k: 1.7, max: 4, attr: 20, s: [.7, 1.8, .7, .2] },
  { id: 'barques', lieu: 'lac', groupe: 'accueillir', nom: 'Barques', un: 'des barques', d: 'À la rame, sans bruit.', cout: 4200, k: 1.7, max: 5, attr: 46, s: [.6, 1.9, .7, 0], panier: 0.08, pers: 1, pol: 1, si: s => s.n.ponton >= 1 },
  { id: 'plage', lieu: 'lac', groupe: 'accueillir', nom: 'Plage', un: 'une plage', d: 'Du sable apporté par camion.', cout: 38000, k: 1.8, max: 4, attr: 190, s: [.3, 2.4, .3, 0], panier: 0.15, pers: 4, pol: 22, si: s => s.n.barques >= 1 },
  { id: 'camping', lieu: 'lac', groupe: 'accueillir', nom: 'Camping', un: 'un camping', d: 'Vue sur l’eau, sanitaires au fond.', cout: 90000, k: 1.6, max: 4, lits: 210, pers: 4, pol: 65, si: s => s.n.plage >= 1 },
  { id: 'moteur', lieu: 'lac', groupe: 'accueillir', nom: 'Bateaux à moteur', un: 'des bateaux à moteur', d: 'Ça va vite et ça plaît. L’eau, elle, s’en souvient.', cout: 900000, k: 1.7, max: 4, attr: 720, s: [.4, 2.3, .5, 0], panier: 0.5, pers: 10, pol: 210, si: s => s.n.plage >= 2 },
  { id: 'thermes', lieu: 'lac', groupe: 'accueillir', nom: 'Bains du lac', un: 'des bains', d: 'Eau chaude, sapins, silence. Ouverts toute l’année.', cout: 5e7, k: 2.6, max: 2, attr: 2300, s: [1.1, 1, 1.3, 1.3], panier: 1.5, pers: 40, pol: 90, si: s => s.n.plage >= 3 },
  { id: 'berges', lieu: 'lac', groupe: 'proteger', nom: 'Entretien des berges', un: 'une équipe pour les berges', d: 'Ramasse avant que le vent n’emporte.', cout: 420, k: 1.36, max: 12, abs: 9 },
  { id: 'roseliere', lieu: 'lac', groupe: 'proteger', nom: 'Roselière', un: 'une roselière', d: 'Les roseaux filtrent l’eau, les oiseaux reviennent.', cout: 23000, k: 1.62, max: 8, abs: 85, si: s => s.n.berges >= 3 },
  { id: 'filtration', lieu: 'lac', groupe: 'proteger', nom: 'Bassin de filtration', un: 'un bassin de filtration', d: 'Rien n’arrive au lac sans passer par là.', cout: 2.4e6, k: 1.75, max: 6, abs: 620, si: s => s.n.roseliere >= 2 },
];
export const PAR_ID = Object.fromEntries(ACHATS.map(a => [a.id, a]));

// Règles : gratuites, réversibles, elles coûtent des clients ou de la popularité.
// em : multiplie la pollution par visiteur d'un lieu · fixe : multiplie la pollution fixe d'un achat
export const REGLES = [
  { id: 'dechets', nom: 'Remportez vos déchets', d: 'Plus de poubelles au bord des sentiers.', plus: 'Moins 12 % de pollution partout', moins: 'Moins 3 % d’envie de venir', em: { village: .88, montagne: .88, lac: .88 }, dem: .97, si: () => true },
  { id: 'centre', nom: 'Centre sans voiture', d: 'On se gare à l’entrée et on marche.', plus: 'Moins 25 % de pollution au village', moins: 'Moins 8 % d’envie de venir, 3 points d’humeur', em: { village: .75 }, dem: .92, hum: -3, si: s => s.n.parking >= 1 },
  { id: 'rames', nom: 'Lac sans moteur', d: 'Rames, voiles et bras seulement.', plus: 'Les bateaux à moteur ne polluent plus', moins: 'Ils n’attirent presque plus', fixe: { moteur: .05 }, attrx: { moteur: .2 }, hum: 2, si: s => s.n.moteur >= 1 },
  { id: 'calme', nom: 'Zones de tranquillité', d: 'L’hiver, on laisse dormir la faune.', plus: 'Moins 25 % de pollution en montagne', moins: 'Moins 12 % d’attrait en montagne', em: { montagne: .75 }, attrLieu: { montagne: .88 }, si: s => s.n.teleski >= 1 },
  { id: 'principale', nom: 'Priorité aux habitants', d: 'Plus de nouvelles résidences secondaires.', plus: 'Un quart d’habitants en plus, 8 points d’humeur', moins: 'Moins 12 % de places d’accueil', habm: 1.25, hum: 8, litsx: .88, si: s => s.n.hotel >= 1 },
  { id: 'nuit', nom: 'Nuit noire', d: 'Le village éteint à 23 h. On revoit la Voie lactée.', plus: 'Moins 10 % de pollution au village et en montagne', moins: '2 points d’humeur', em: { village: .9, montagne: .9 }, hum: -2, si: s => s.n.auberge >= 3 },
  { id: 'neigevraie', nom: 'Neige naturelle seulement', d: 'Quand il neige, on skie. Sinon, on marche.', plus: 'Les canons s’arrêtent, le lac garde son eau', moins: 'Les hivers doux rapportent moins', fixe: { canons: 0 }, froid0: 1, si: s => s.n.canons >= 1 },
];

// Projets : une seule fois chacun. Ils apparaissent quand le village est prêt.
// t : 'c' croissance, 'p' protection, 'v' vie du village
export const PROJETS = [
  { id: 'panneau', t: 'c', nom: 'Un panneau sur la route', d: '« Village de montagne, 4 km. » Ça suffit pour commencer.', cout: 120, attrLieu: { montagne: 1.5, village: 1.5, lac: 1.5 }, si: s => s.gagne >= 60 },
  { id: 'office', t: 'c', nom: 'Office de tourisme', d: 'Quelqu’un accueille les visiteurs à ta place, sans arrêt.', cout: 900, auto: 1, si: s => s.n.gite >= 3 },
  { id: 'carte', t: 'c', nom: 'Carte des sentiers', d: 'Les randonneurs restent un jour de plus.', cout: 1600, panierx: 1.25, si: s => s.n.sentier >= 3 },
  { id: 'compost', t: 'p', nom: 'Tri et compost', d: 'Le village sépare ses déchets.', cout: 2800, em: { village: .85 }, si: s => s.n.agents >= 2 },
  { id: 'marche', t: 'v', nom: 'Marché du samedi', d: 'Tomme, miel et commérages.', cout: 3600, panierx: 1.2, hum: 4, si: s => s.n.commerce >= 2 },
  { id: 'carnet', t: 'c', nom: 'Article dans un guide', d: '« Un secret bien gardé. » Plus pour longtemps.', cout: 9000, attrLieu: { village: 1.4, montagne: 1.4, lac: 1.4 }, si: s => s.n.auberge >= 1 },
  { id: 'consigne', t: 'p', nom: 'Refuges sans déchets', d: 'Gourdes, consignes, rien ne reste là-haut.', cout: 14000, em: { montagne: .82 }, si: s => s.n.refuge >= 1 },
  { id: 'savon', t: 'p', nom: 'Crèmes solaires interdites au lac', d: 'Un film gras de moins sur l’eau.', cout: 24000, em: { lac: .82 }, si: s => s.n.plage >= 1 },
  { id: 'fete', t: 'v', nom: 'Fête du village', d: 'Pour ceux qui vivent ici, pas pour les autres.', cout: 30000, hum: 6, si: s => s.n.logement >= 4 },
  { id: 'ecole', t: 'c', nom: 'École de ski', d: 'Des bonnets rouges en file indienne.', cout: 46000, attrx: { teleski: 1.5, telesiege: 1.5 }, si: s => s.n.teleski >= 2 },
  { id: 'influence', t: 'c', nom: 'Inviter un influenceur', d: 'Deux millions d’abonnés découvrent ton ponton.', cout: 90000, attrLieu: { lac: 1.9 }, em: { lac: 1.15 }, si: s => s.n.barques >= 2 },
  { id: 'navette', t: 'p', nom: 'Navettes électriques', d: 'Toutes les dix minutes, depuis la gare d’en bas.', cout: 260000, em: { village: .78 }, hum: 2, si: s => s.n.parking >= 1 },
  { id: 'reserver', t: 'v', nom: 'Réservation en ligne', d: 'On sait enfin qui vient, et quand. Débloque les quotas.', cout: 22000, quota: 1, si: s => s.n.auberge >= 3 },
  { id: 'fibre', t: 'v', nom: 'La fibre au village', d: 'Certains viennent travailler ici, et restent.', cout: 600000, habm: 1.25, hum: 3, si: s => s.n.hotel >= 1 },
  { id: 'isolation', t: 'p', nom: 'Rénover les chalets', d: 'Moitié moins de chauffage.', cout: 1.4e6, em: { village: .8 }, si: s => s.n.hotel >= 2 },
  { id: 'alpages', t: 'p', nom: 'Rouvrir les alpages', d: 'Les vaches entretiennent mieux que les machines.', cout: 1.8e6, absx: { montagne: 1.35 }, panierx: 1.08, si: s => s.n.gardes >= 5 },
  { id: 'etoiles', t: 'c', nom: 'Classement « Grande station »', d: 'Un logo sur les brochures. Et les cars arrivent.', cout: 4e6, attrLieu: { village: 1.5, montagne: 1.5, lac: 1.3 }, em: { village: 1.1 }, si: s => s.n.telesiege >= 1 },
  { id: 'frayere', t: 'p', nom: 'Recréer les frayères', d: 'Les truites retrouvent où pondre.', cout: 5e6, absx: { lac: 1.4 }, si: s => s.n.roseliere >= 3 },
  { id: 'saisonniers', t: 'v', nom: 'Maison des saisonniers', d: 'Dormir ailleurs que dans son camion.', cout: 9e6, persx: .75, hum: 5, si: s => s.n.residence >= 1 },
  { id: 'solaire', t: 'p', nom: 'Toits solaires', d: 'Trois cents jours de soleil, autant s’en servir.', cout: 2.4e7, fixeTout: .75, si: s => s.n.chaufferie >= 1 },
  { id: 'festival', t: 'c', nom: 'Festival d’altitude', d: 'Quarante mille personnes, une prairie.', cout: 3e7, attrLieu: { montagne: 1.5, village: 1.3 }, em: { montagne: 1.15 }, hum: -4, si: s => s.n.residence >= 2 },
  { id: 'train', t: 'p', nom: 'Le train jusqu’au village', d: 'Neuf visiteurs sur dix laissent leur voiture chez eux.', cout: 1.4e8, em: { village: .55, lac: .85, montagne: .85 }, attrLieu: { village: 1.25 }, si: s => s.projets.navette && s.n.residence >= 2 },
  { id: 'saison4', t: 'c', nom: 'Vivre les quatre saisons', d: 'Brame du cerf, bains, raquettes : le printemps et l’automne se remplissent.', cout: 9e7, lisse: .5, si: s => s.n.thermes >= 1 || s.n.telecabine >= 1 },
  { id: 'heliport', t: 'c', nom: 'Héliport privé', d: 'Pour ceux qui trouvent la route trop longue.', cout: 2e8, panierx: 1.35, em: { montagne: 1.25, village: 1.12 }, hum: -8, si: s => s.n.palace >= 1 },
  { id: 'remise', t: 'p', nom: 'Démonter une piste', d: 'La forêt reprend sa place en dix ans.', cout: 2.6e8, absx: { montagne: 1.5 }, em: { montagne: .85 }, si: s => s.n.telecabine >= 1 },
  { id: 'reserve', t: 'p', nom: 'Rive ouest en réserve', d: 'Personne n’y va. C’est tout l’intérêt.', cout: 3e8, absx: { lac: 1.6 }, em: { lac: .8 }, si: s => s.n.filtration >= 2 },
  { id: 'patrimoine', t: 'c', nom: 'Classement au patrimoine', d: 'On ne vient plus pour consommer, on vient pour voir.', cout: 5e8, panierx: 1.6, si: s => Math.max(s.P.village, s.P.montagne, s.P.lac) < 35 && s.n.palace >= 1 },
  { id: 'cooperative', t: 'v', nom: 'Les habitants au capital', d: 'Les remontées appartiennent à ceux qui vivent ici.', cout: 8e8, hum: 12, panierx: 1.15, si: s => s.n.telecabine >= 2 },
  { id: 'parc', t: 'p', nom: 'Parc naturel de la vallée', d: 'Le village grandit encore, la montagne a le dernier mot.', cout: 1.5e9, absx: { village: 1.4, montagne: 1.6, lac: 1.6 }, panierx: 1.25, si: s => s.projets.remise && s.projets.reserve },
];
export const PROJET_ID = Object.fromEntries(PROJETS.map(p => [p.id, p]));

// Événements : deux réponses. args : € en secondes de recettes, P en points, hum en points,
// dem : demande multipliée pendant `t` secondes.
export const EVENEMENTS = [
  { id: 'meteo', titre: 'Grand beau tout le week-end', d: 'La route est déjà bouchée en bas de la vallée.', a: ['Ouvrir le pré aux voitures', { sec: 14, P: { village: 7 } }], b: ['Afficher complet', { hum: 4, P: { village: -2 } }], si: s => s.V > 60 },
  { id: 'promoteur', titre: 'Un promoteur au bureau', d: 'Il veut cent appartements face au lac. Il a apporté le champagne.', a: ['Vendre le terrain', { sec: 45, P: { lac: 12, village: 5 }, hum: -6 }], b: ['Le raccompagner', { hum: 5 }], si: s => s.n.hotel >= 1 },
  { id: 'loup', titre: 'Un loup au-dessus du refuge', d: 'Les éleveurs s’inquiètent, les photographes accourent.', a: ['Organiser des safaris', { sec: 16, P: { montagne: 8 } }], b: ['Fermer le secteur', { sec: -4, P: { montagne: -6 } }], si: s => s.n.refuge >= 1 },
  { id: 'algues', titre: 'Le lac verdit', d: 'Une nappe d’algues contre les pontons.', a: ['Traiter au produit', { sec: -3, P: { lac: 6 }, dem: 1.1, t: 40 }], b: ['Fermer la baignade', { P: { lac: -9 }, dem: .8, t: 40 }], si: s => s.P.lac > 35 && s.n.ponton >= 1 },
  { id: 'tournage', titre: 'Un tournage', d: 'Une série policière veut ta place pendant un mois.', a: ['Accepter', { sec: 20, hum: -3, dem: 1.25, t: 70 }], b: ['Refuser poliment', { hum: 3 }], si: s => s.n.commerce >= 2 },
  { id: 'canicule', titre: 'Canicule en plaine', d: 'Quarante degrés à Lyon. Tout le monde veut monter.', a: ['Les accueillir', { dem: 1.6, t: 45, P: { lac: 6, village: 4 } }], b: ['Réserver aux séjours', { dem: 1.12, t: 45, hum: 2 }], saison: 1, si: s => s.V > 30 },
  { id: 'avalanche', titre: 'Risque d’avalanche', d: 'Il est tombé un mètre en deux jours.', a: ['Ouvrir quand même', { sec: 12, hum: -9 }], b: ['Fermer le domaine', { dem: .6, t: 25, hum: 5 }], saison: 3, si: s => s.n.teleski >= 1 },
  { id: 'ecoliers', titre: 'Une classe de CM2', d: 'Vingt-six élèves veulent nettoyer le sentier.', a: ['Leur prêter des gants', { P: { montagne: -8 }, hum: 3 }], b: ['Leur vendre des glaces', { sec: 5 }], si: s => s.n.sentier >= 2 },
  { id: 'orage', titre: 'Orage sur les crêtes', d: 'Le torrent a emporté un bout de route.', a: ['Réparer tout de suite', { sec: -10 }], b: ['Attendre un peu', { dem: .65, t: 60 }], si: s => s.V > 40 },
  { id: 'marmottes', titre: 'Des marmottes trop nourries', d: 'Elles mangent des chips et ne dorment plus l’hiver.', a: ['Installer des panneaux', { sec: -3, P: { montagne: -5 } }], b: ['Vendre des graines', { sec: 9, P: { montagne: 5 } }], si: s => s.n.sentier >= 3 },
  { id: 'fermeture', titre: 'L’école risque de fermer', d: 'Il manque quatre élèves.', a: ['Baisser les loyers', { sec: -12, hum: 9 }], b: ['Laisser faire', { hum: -8 }], si: s => s.n.logement >= 2 },
  { id: 'jetski', titre: 'Un loueur de jet-skis', d: 'Dix machines, prêtes à l’eau dès demain.', a: ['Signer', { sec: 26, P: { lac: 14 }, hum: -4 }], b: ['Garder le silence du lac', { hum: 4, P: { lac: -2 } }], saison: 1, si: s => s.n.plage >= 1 },
  { id: 'cars', titre: 'Quarante cars par jour', d: 'Une agence propose vingt minutes d’arrêt photo.', a: ['Ouvrir l’esplanade', { sec: 32, P: { village: 12 }, hum: -7 }], b: ['Exiger une nuit sur place', { sec: 8, hum: 2 }], si: s => s.n.hotel >= 2 },
  { id: 'gypaete', titre: 'Un couple de gypaètes', d: 'Ils nichent juste au-dessus de la via ferrata.', a: ['Fermer la falaise', { P: { montagne: -7 }, dem: .93, t: 60, hum: 3 }], b: ['Installer un belvédère', { sec: 14, P: { montagne: 6 } }], saison: 0, si: s => s.n.refuge >= 1 },
  { id: 'greve', titre: 'Grève des saisonniers', d: 'Dix-huit mètres carrés à quatre, ça ne passe plus.', a: ['Augmenter les salaires', { sec: -16, hum: 7 }], b: ['Tenir bon', { dem: .6, t: 40, hum: -5 }], si: s => s.n.hotel >= 3 },
  { id: 'fuite', titre: 'Une cuve de fioul fuit', d: 'Derrière l’hôtel, vers le ruisseau.', a: ['Tout pomper cette nuit', { sec: -14, P: { lac: -1 } }], b: ['Mettre du sable', { P: { lac: 11, village: 6 } }], si: s => s.n.hotel >= 1 },
  { id: 'glacier', titre: 'Une journaliste compare deux photos', d: 'La même crête, à trente ans d’écart. Il manque du blanc.', a: ['Les afficher en mairie', { hum: 4, dem: .95, t: 40, P: { montagne: -4 } }], b: ['Parler d’autre chose', { hum: -4 }], si: s => s.an >= 3 },
  { id: 'nuitee', titre: 'Camping sauvage au col', d: 'Deux cents tentes, un seul point d’eau.', a: ['Limiter à une nuit', { P: { montagne: -5 } }], b: ['Faire payer l’emplacement', { sec: 15, P: { montagne: 8 } }], saison: 1, si: s => s.n.sentier >= 5 },
  { id: 'don', titre: 'La doyenne du village', d: 'Elle lègue son pré à la commune, à une condition : n’y rien construire.', a: ['Promettre', { hum: 6, P: { village: -8 } }], b: ['Y faire des places de parking', { sec: 22, P: { village: 7 }, hum: -8 }], si: s => s.n.logement >= 3 },
];

// Repères réels, montrés pendant le jeu. Chaque chiffre a sa source.
export const REPERES = [
  { t: 'Dans une station de ski, 57 % des émissions de gaz à effet de serre viennent du transport des visiteurs.', src: 'ANMSM et Ademe, cité par Mountain Riders, Éco-guide 2022' },
  { t: 'Venir seul en voiture émet environ 6 fois plus que venir en TER, et 60 fois plus qu’en TGV.', src: 'Mountain Riders, Éco-guide 2022' },
  { t: 'Un mégot jeté par terre peut polluer 500 litres d’eau, ou un mètre cube de neige.', src: 'Mountain Riders, Éco-guide 2022' },
  { t: 'Une bouteille en plastique oubliée dans un alpage met 400 ans à se décomposer.', src: 'Mountain Riders, Éco-guide 2022' },
  { t: 'En février 2020, près de 180 000 voitures étaient attendues vers les stations de Savoie.', src: 'Mountain Riders, Éco-guide 2022' },
  { t: 'Remontées, neige de culture et pistes réunies : 2 % des émissions d’une station. Le gros du problème est sur la route.', src: 'ANMSM et Ademe, cité par Greenly' },
  { t: 'Les Alpes se sont réchauffées d’environ 2 °C depuis la fin du XIXe siècle.', src: 'Greenly, bilan carbone des stations de ski' },
];
