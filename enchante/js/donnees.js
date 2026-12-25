/* Les onze portfolios, dans l'ordre d'apparition.
   fond, encre : pris dans le CSS de chaque portfolio.
   cap : hauteur de capitale de la police / corps. manque : lettres absentes de la police.
   vue : r = largeur / hauteur, h = part de la hauteur libre, x = place (0 à gauche, 1 à droite),
         y = place en hauteur, bord = touche le bord ('g', 'd' ou 'gd'), rt = proportions sur téléphone, p = point important.
   vente : false tant que ses images viennent d'un tiers. */
export const SITE={cle:'site',police:'Host',graisse:500,cap:.7,serre:-.03,fond:'#ffffff',encre:'#111111',manque:'ĈĉĜĝĤĥĴĵĸŉŜŝŦŧſ'};
export const PORTFOLIOS=[
{cle:'arzel',quoi:'Portfolio de réalisatrice',ex:'Solène Arzel',url:'../maquettes/p/arzel/',prompt:'../maquettes/p/arzel/prompt.md',
 police:'E-arzel',cap:.7,fond:'#f3e0d8',encre:'#4a1024',manque:'ĈĔĜĤĬĲĳĴĿŉŎŜŬſ',
 vue:{r:2.759,h:1,x:0,y:1,bord:'gd',rt:1.5,p:'47% 50%',alt:'Un dromadaire noir marche dans les dunes, image d’un film en format très large.'}},
{cle:'corvane',quoi:'Portfolio de chorégraphe',ex:'Ysé Corvane',url:'../maquettes/p/corvane/',prompt:'../maquettes/p/corvane/prompt.md',
 police:'E-corvane',cap:.75,serre:-.01,fond:'#ff5a00',encre:'#2b0700',manque:'',
 vue:{r:.764,h:1,x:.62,y:1,rt:.95,p:'50% 9%',alt:'Une danseuse faite d’un million de grains, sur fond rose.'}},
{cle:'boite',quoi:'Portfolio de studio web',ex:'Boîte Noire',url:'../projets/vitrine2/',prompt:'../asolte/prompts/boite.txt',
 police:'E-boite',cap:.859,haut:1,fond:'#000000',encre:'#ffffff',manque:'',
 vue:{r:.667,h:1,x:1,y:1,rt:.9,p:'50% 26%',alt:'Une affiche froissée : un bol noir sur un rond rouge.'}},
{cle:'elio',quoi:'Portfolio de photographe',ex:'Elio Sandre',url:'../maquettes/p/elio/',prompt:'../maquettes/p/elio/prompt.md',
 police:'E-elio',cap:.65,fond:'#ffc917',encre:'#141311',manque:'ſ',
 vue:{r:1.869,h:1,x:0,y:1,bord:'g',rt:1.25,p:'38% 50%',alt:'Une longue bande de papier courbée, imprimée de photos d’architecture rouge.'}},
{cle:'folio',quoi:'Portfolio de studio, en voiture',ex:'Atelier Folio',url:'../projets/vitrine/',prompt:'../asolte/prompts/folio.txt',
 police:'E-folio',cap:.694,haut:1,fond:'#1a1638',encre:'#ffb066',manque:'ĀāĂăĄąĆćĈĉĊċČčĎďĐđĒēĔĕĖėĘęĚěĜĝĞğĠġĢģĤĥĦĪīĬĭĮįİĶĹĺĻļĽľŅņŇňŉŊŋŌōŎŏŐőŕŚśŜŝŞşŢţŤťŦŧŨũŪūŬŭŮůŰűŲųŴŵŶŷŹźŻżſ',
 vue:{r:2.462,h:.82,x:1,y:0,bord:'d',rt:1.2,p:'48% 50%',alt:'Une 2CV dans un village en 3D, la nuit, sous les lampadaires.'}},
{cle:'intro',quoi:'Portfolio avec votre personnage',ex:'Camille Morel',url:'../portfolios/intro-video/',prompt:'../asolte/prompts/intro.txt',visite:'Gabriel Aillet',
 police:'E-court',cap:.7275,serre:-.045,fond:'#8fb0d6',encre:'#0b0b0c',manque:'ŉ',
 vue:{r:.877,h:1,x:.34,y:1,rt:1,p:'50% 35%',alt:'Un personnage animé en pull bleu fait bonjour de la main.'}},
{cle:'ethan',quoi:'Portfolio de photographe animalier',ex:'Ethan Vale',url:'../projets/cartemonde/',vente:false,
 police:'E-ethan',cap:.708,fond:'#14301a',encre:'#f4f2ef',manque:'µ',
 vue:{r:3.55,h:.5,x:0,y:0,rt:1.8,p:'42% 50%',alt:'Un aigle en vol, au milieu d’une sphère de photos dans le noir.'}},
{cle:'noa',quoi:'Portfolio d’artiste, en 66 000 points',ex:'Noa Ellsworth',url:'../projets/point/',vente:false,
 police:'E-noa',cap:.71,serre:-.03,fond:'#c9d4b8',encre:'#0f110d',manque:'ĔĕĬĭĸĿŀŉŎŏſ',
 vue:{r:.944,h:.9,x:.8,y:1,rt:.95,p:'50% 30%',alt:'Un buste dessiné par des points de lumière, avec une visière.'}},
{cle:'court',quoi:'Portfolio de développeur, une page',ex:'Camille Morel',url:'../portfolios/court/',prompt:'../asolte/prompts/court.txt',visite:'Gabriel Aillet',
 police:'E-court',cap:.7275,serre:-.045,fond:'#f4f4f1',encre:'#0b0b0c',manque:'ŉ',
 vue:{r:2.808,h:.78,x:1,y:1,bord:'d',rt:1.7,p:'46% 50%',alt:'Une voiture de sport rouge sur un fond grenat, l’un des projets montrés.'}},
{cle:'jack',quoi:'Portfolio de créateur 3D',ex:'Jack',url:'../projets/portfolio2/',vente:false,
 police:'E-jack',cap:.644,haut:1,serre:-.02,fond:'#d7e2ea',encre:'#0c0c0c',manque:'ſ',
 vue:{r:.978,h:.86,x:0,y:1,rt:1,p:'50% 50%',alt:'Le visage boudeur d’un personnage en 3D, sur fond noir.'}},
{cle:'racine',quoi:'Portfolio de développeur, complet',ex:'Camille Morel',url:'../',prompt:'../asolte/prompts/racine.txt',visite:'Gabriel Aillet',
 police:'E-racine',cap:.7275,haut:1,serre:-.06,fond:'#dededc',encre:'#0d0d0d',manque:'ŉ',
 vue:{r:2.9,h:1,x:0,y:1,bord:'gd',rt:1.5,p:'56% 50%',alt:'Un ruban de projets qui tourne dans le noir.'}}
];
