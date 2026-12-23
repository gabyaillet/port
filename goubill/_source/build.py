#!/usr/bin/env python3
"""Génère les pages du site Maison Goubill (port/goubill).  Usage : python3 _source/build.py
Textes et liste des pièces : ici. Mise en page : css/site.css. Mouvements : js/site.js.
Images : _source/images.py. Changer V à chaque modification du CSS, du JS ou d'une image."""
import json,os,html
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=1
TEL,TELH,MAIL='09 50 40 54 07','+33950405407','bho-goubill@outlook.fr'
MAP='https://www.google.com/maps/search/?api=1&amp;query=Bijouterie+Goubill+10+rue+Nationale+35150+Janz%C3%A9'
FB='https://www.facebook.com/maisongoubill'
T=json.load(open(f'{ROOT}/_source/tailles.json'));esc=html.escape
HEX={'paon':'0b3a3c','sapin':'0b3b2a','grenat':'4b1020','nuit':'13294f','prune':'35203f','tabac':'46290f','ardoise':'25343c'}
# nom, catégorie, couleur de la page, sur mesure ?, photos. Noms descriptifs, à faire valider par la bijouterie.
P=[('Bague octogonale','bague','sapin',0,['20241210_155301','20241210_155324']),
('Bague architecture','bague','ardoise',1,['20220805_160818','20220805_160727']),
('Bague ajourée','bague','grenat',0,['20220622_165827','20220622_165939']),
('Pendentif cœur','collier','nuit',0,['20221217_160355']),
('Hérisson','orfevrerie','prune',1,['20220409_183804']),
('Bague martelée','bague','paon',0,['20240323_110558']),
('Chevalière bleue','chevaliere','nuit',0,['20231223_190711']),
('Bague carrée','bague','sapin',0,['20241105_112042']),
('Bague oiseau','bague','ardoise',0,['20240903_175811','20240903_175900','20240903_175750']),
('Large anneau strié','bague','grenat',0,['20231010_115334','20231010_115315']),
('Bague coussin','bague','nuit',0,['20240216_162813','20240216_162757']),
('Boucles d’oreilles navette','boucles','prune',0,['20250708_172846']),
('Bague pétales','bague','paon',0,['20231218_171354','20231218_171257']),
('Pendentif rond','collier','sapin',0,['20230915_151547']),
('Alliance tressée','bague','tabac',0,['20241212_180413']),
('Bague aux hérissons','bague','ardoise',1,['20221222_144340','20221222_144247']),
('Bague pierre violette','bague','prune',0,['20231219_171233','20231219_171300']),
('Bracelet aux pierres multicolores','bracelet','ardoise',0,['20250725_122106']),
('Collier aux motifs ajourés','collier','tabac',0,['20220224_094812']),
('Bague filigrane','bague','grenat',0,['20240502_101217','20240502_101248']),
('Pendentif navette','collier','nuit',0,['20221217_160106']),
('Bague disque martelé','bague','prune',0,['20240412_185614']),
('Bague trio','bague','sapin',0,['20231221_190141','20231221_190224']),
('Bague pièce de monnaie','bague','ardoise',0,['20211201_102001']),
('Alliance aux entrelacs','bague','paon',0,['20240827_170159']),
('Bague bombée','bague','grenat',0,['20250304_101342','20250304_101326']),
('Pendentif arbre de vie','collier','paon',0,['20230613_161147']),
('Chevalière au symbole nordique','chevaliere','tabac',0,['20220603_122732']),
('Chevalière gravée','chevaliere','paon',0,['20231007_192558']),
('Bague jonc','bague','sapin',0,['20231222_182646','20231222_182618']),
('Bague double rang','bague','nuit',1,['20220429_112638']),
('Duo d’anneaux carrés','bague','grenat',0,['20250514_144120']),
('Pendentif pièce ancienne','collier','tabac',0,['20231026_172929']),
('Anneau entrelacé','bague','prune',1,['20220701_103716']),
('Bague trois pierres','bague','nuit',0,['20241105_112111']),
('Chevalière numéro 13','chevaliere','ardoise',0,['20220622_111942']),
('Anneau aux bords perlés','bague','paon',0,['20240920_101747']),
('Bague solitaire ouverte','bague','tabac',0,['20220402_094032','20220402_094140']),
('Bague pierre lavande','bague','prune',0,['20240723_174417','20240723_174433']),
('Bague pièce bombée','bague','ardoise',1,['20211028_092258']),
('Chevalière, plateau sombre','chevaliere','grenat',0,['20211028_092906']),
('Collier pierre ronde','collier','sapin',0,['20211215_135137','20211215_134840'])]
P=[(n,k,c,m,[i for i in p if i in T]) for n,k,c,m,p in P];P=[p for p in P if p[4]]
CATS=[('tout','Tout'),('bague','Bagues'),('chevaliere','Chevalières'),('collier','Pendentifs'),('boucles','Boucles d’oreilles'),('bracelet','Bracelets'),('orfevrerie','Orfèvrerie')]
def taille(i,g=0):
    w,h=T[i][:2];s=1 if g else min(1,720/max(w,h));return f'width="{round(w*s)}" height="{round(h*s)}"'
def im(i,alt='',g=0,x='loading="lazy"'):return f'<img src="img/b/{i}{"" if g else "-s"}.webp?v={V}" alt="{esc(alt)}" {taille(i,g)} decoding="async" {x}>'
logo=lambda k:f'<svg class="logo {k}" viewBox="0 0 702 {441 if k=="complet" else 352}" aria-hidden="true"><use href="img/logo.svg#{k}"/></svg>'
fil=lambda u,t,x='':f'<a class="fil" href="{u}"{x}>{t}</a>';EXT=' target="_blank" rel="noopener"'
NAV=[('creations.html','Créations'),('atelier.html','Atelier'),('boutique.html','Boutique')]
LD=json.dumps({"@context":"https://schema.org","@type":"JewelryStore","name":"Maison Goubill","telephone":TELH,"email":MAIL,"address":{"@type":"PostalAddress","streetAddress":"10 rue Nationale","postalCode":"35150","addressLocality":"Janzé","addressCountry":"FR"},"sameAs":[FB],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"10:00","closes":"12:30"},{"@type":"OpeningHoursSpecification","dayOfWeek":["Tuesday","Wednesday","Friday"],"opens":"14:30","closes":"18:30"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Saturday","opens":"14:30","closes":"18:00"}]},ensure_ascii=False)
def page(fn,titre,desc,corps,pied=True,clair=False):
    nav=''.join(f'<a href="{u}"{" aria-current=page" if u==fn else ""}>{t}</a>' for u,t in NAV)
    p=f'''<footer class="pied laque" data-fond="sombre">
  <a href="index.html" aria-label="Maison Goubill, accueil">{logo('complet')}</a>
  <div class="pied-l"><div><a href="{MAP}"{EXT}>10 rue Nationale<br>35150 Janzé</a></div><div><a href="tel:{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a></div><div>{''.join(f'<a href="{u}">{t}</a>' for u,t in NAV)}</div><div><a href="{FB}"{EXT}>Facebook</a><a href="mentions-legales.html">Mentions légales</a></div></div>
  <p class="pied-b"><span>Le film de l’accueil et de l’atelier est une illustration : images de Tima Miroshnichenko (Pexels) et Mixkit.</span></p>
</footer>''' if pied else ''
    open(f'{ROOT}/{fn}','w',encoding='utf-8').write(f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(titre)}</title>
<meta name="description" content="{esc(desc)}">
<!-- Maquette : à retirer le jour de la mise en ligne sur le vrai domaine -->
<meta name="robots" content="noindex">
<meta property="og:title" content="{esc(titre)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:locale" content="fr_FR"><meta property="og:image" content="https://gabyaillet.github.io/port/goubill/img/partage.jpg">
<meta name="theme-color" content="#0b3a3c">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/kalnia.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/ysabeau.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css?v={V}">
{f'<script type="application/ld+json">{LD}</script>' if fn in('index.html','boutique.html') else ''}
</head>
<body>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete{' encre' if clair else ''}"><a href="index.html" aria-label="Maison Goubill, accueil">{logo('court')}</a><nav id="nav" aria-label="Navigation principale">{nav}</nav><button class="bmenu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></header>
<main id="contenu">
{corps}
</main>
{p}
<script src="js/site.js?v={V}" defer></script>
</body>
</html>
''')
H='<span>10h – 12h30,</span> <span>14h30 – 18h30</span>'
HOR=f'<p class="etat" hidden></p><table class="horaires"><caption class="sr">Horaires d’ouverture</caption><tr data-j="2 3 5"><th scope="row">Mardi, mercredi, vendredi</th><td>{H}</td></tr><tr data-j="4"><th scope="row">Jeudi</th><td>10h – 12h30</td></tr><tr data-j="6"><th scope="row">Samedi</th><td><span>10h – 12h30,</span> <span>14h30 – 18h</span></td></tr><tr data-j="0 1"><th scope="row">Dimanche, lundi</th><td>Fermé</td></tr></table>'
VISITE=lambda h:f'''<section class="visite" data-fond="clair"><figure><img src="img/helene-erwan.webp" alt="Hélène et Erwan Goubill dans leur bijouterie de Janzé" width="794" height="565" loading="lazy" decoding="async"></figure>
<div class="txt"><{h}>10 rue Nationale, Janzé</{h}>{HOR}<p class="liens">{fil(MAP,'Itinéraire',EXT)}{fil('tel:'+TELH,TEL)}</p></div></section>'''
FILM=lambda c:f'<section class="film {c}" data-fond="sombre" aria-label="Film : le travail du bijou à l’établi"><video muted loop playsinline preload="none" poster="video/affiche.jpg" data-d="video/film.mp4" data-m="video/film-m.mp4" data-am="video/affiche-m.jpg"></video><button class="pause" type="button">Lire</button></section>'

# ---------- Accueil ----------
# halte (0 = simple passage), photo, position en ordinateur (x%, y%, taille%), puis en téléphone
VOL=[(1,'20241210_155301',[2,-8,52, 0,-8,64]),(2,'20220622_165827',[-26,-25,30, -27,-28,40]),(3,'20221217_160355',[25,-14,35, 28,-26,36]),(4,'20220409_183804',[-29,3,27, -27,6,40]),(5,'20240323_110558',[37,11,29, 30,7,35]),
 (0,'20231010_115334',[-46,-8,20, -53,-10,28]),(0,'20231223_190711',[47,-22,19, 54,-9,28]),(0,'20250708_172846',[17,25,19, 70,30,24]),(0,'20231219_171233',[-7,-42,17, 7,-40,22])]
C={p:c for *_,c,_,ph in P for p in ph}
vol=''.join(f'<img src="img/b/{i}{"" if h else "-s"}.webp?v={V}" alt="" {taille(i,h)} data-p="{q}" data-b="{T[i][2:]}"{f""" data-halte="{h}" data-c="{HEX[C[i]]}" """ if h else ""}{" fetchpriority=high" if h==1 else ""} decoding="async">' for h,i,q in VOL)
TX=[('Bague octogonale','Une pierre verte, deux rangs sertis.','20241210_155301'),('Bague ajourée','Des fils de métal croisés autour d’une pierre rouge.','20220622_165827'),('Pendentif cœur','Une pierre bleue, taillée en cœur.','20221217_160355'),('Hérisson','De l’orfèvrerie sur mesure, pointe après pointe.','20220409_183804'),('Bague martelée','Le métal garde la trace du marteau.','20240323_110558')]
txt=f'<div class="vol-t"><h1>Bijoutier<br>orfèvre<br>à Janzé</h1><div><p>Créations sur mesure, réparations et bijoux choisis par Hélène et Erwan Goubill.</p></div></div>'+''.join(f'<div class="vol-t"><h2>{n}</h2><div><p>{t}</p>{fil("creations.html#"+i,"Voir de près")}</div></div>' for n,t,i in TX)
FAIRE=[('ardoise','20220805_160818','Créer','atelier.html#creer','Une idée, une pierre, un bijou de famille : on dessine avec vous, Erwan fabrique.'),
 ('prune','20220701_103716','Réparer','atelier.html#reparer','Attaches à resserrer, pierres à contrôler, bijou cassé ou terni : apportez-le.'),
 ('tabac','20220409_183804','Orfèvrerie','atelier.html#orfevrerie','Des objets et de l’art de la table, en or, en argent et en métaux précieux.')]
page('index.html','Maison Goubill, bijoutier orfèvre à Janzé','Créations sur mesure, réparations, bijoux, montres et orfèvrerie au 10 rue Nationale à Janzé. Erwan Goubill, Meilleur Ouvrier de France 2015, et Hélène vous accueillent.',f'''
<section class="vol" data-fond="sombre"><div class="vol-in laque">{vol}{txt}<div class="vol-fil" aria-hidden="true"><i></i></div></div></section>
<section class="maison" data-fond="clair"><h2>L’établi est dans la boutique.</h2>
<div class="txt"><img class="mof" src="img/mof-encre.webp" alt="Signature des Meilleurs Ouvriers de France" width="240" height="402" loading="lazy"><p>Erwan Goubill est Meilleur Ouvrier de France 2015. Il crée et répare les bijoux sur place, à Janzé.</p><p>Hélène vous reçoit et vous guide dans les vitrines.</p>{fil('atelier.html','Voir l’atelier')}</div>
<figure><img src="img/erwan-atelier.webp" alt="Erwan Goubill à son établi, en train de travailler un bijou" width="794" height="565" loading="lazy" decoding="async"></figure></section>
{FILM('ouvre')}
<section class="faire laque" data-fond="sombre"><div class="vue" aria-hidden="true">{''.join(im(i,'',1) for _,i,*_ in FAIRE)}</div><ul>{''.join(f'<li data-c="{c}"><a href="{u}"><h2>{n}</h2><p>{t}</p></a></li>' for c,i,n,u,t in FAIRE)}</ul></section>
{VISITE('h2')}''')

# ---------- Créations ----------
li=''.join(f'<li data-k="{k}"><button type="button">{im(p[0],n,0,"" if j<20 else "loading=lazy")}<span>{esc(n)}</span></button></li>' for j,(n,k,c,m,p) in enumerate(P))
data=json.dumps([dict(n=n,c=c,m=m,p=p) for n,k,c,m,p in P],ensure_ascii=False)
page('creations.html','Créations, Maison Goubill à Janzé','Bagues, chevalières, pendentifs et pièces d’orfèvrerie de la bijouterie Goubill, à Janzé.',f'''
<section class="crea laque" data-fond="sombre"><div class="crea-h"><h1>Créations</h1><p>{len(P)} pièces photographiées à la bijouterie.</p></div>
<div class="filtres" role="group" aria-label="Filtrer">{''.join(f'<button type="button" data-f="{k}" aria-pressed="{"true" if k=="tout" else "false"}">{t}</button>' for k,t in CATS)}</div>
<ul class="table">{li}</ul>
<div class="modes" role="group" aria-label="Affichage"><button type="button" data-m="table" aria-pressed="true">Table</button><button type="button" data-m="liste" aria-pressed="false">Liste</button></div></section>
<dialog class="piece" aria-label="Pièce en détail"><button class="fermer fil" type="button">Fermer</button><div class="piece-v"></div>
<div class="piece-b"><div><small></small><h2></h2></div><div class="piece-a"><button class="fil autre" type="button">Autre angle</button><button class="fil" type="button" data-d="-1">Précédent</button><button class="fil" type="button" data-d="1">Suivant</button>{fil('boutique.html#ecrire','Demander un bijou dans cet esprit')}</div></div></dialog>
<script type="application/json" id="pieces">{data}</script>''',pied=False)

# ---------- Atelier ----------
AN=[i for i in ['20240903_175900','20240903_175811','20240903_175750'] if i in T]
page('atelier.html','Atelier, création et réparation de bijoux à Janzé, Maison Goubill','Création de bijoux sur mesure, réparation et orfèvrerie dans l’atelier d’Erwan Goubill, Meilleur Ouvrier de France, à Janzé.',f'''
<section class="tete-page laque" style="--c:var(--ardoise)" data-fond="sombre">{im('20220805_160818','Bague architecture, réalisée sur mesure',1,'fetchpriority="high"').replace('<img','<img class="grand"')}<h1>Dessinée avec vous, fabriquée ici.</h1><p>L’atelier d’Erwan Goubill, Meilleur Ouvrier de France 2015.</p></section>
<section class="bloc" id="creer" data-fond="clair"><div><h2>Venez avec une idée</h2><p>Prenez rendez-vous à la bijouterie. On regarde ensemble ce que vous avez en tête, on dessine le bijou, puis Erwan le fabrique dans l’atelier.</p>{fil('boutique.html#ecrire','Parler de votre projet')}</div><ul class="simple"><li>Une photo ou un croquis</li><li>Une pierre à remonter</li><li>Un bijou de famille à transformer</li><li>Ou simplement une envie</li></ul></section>
<section class="angles laque" style="--c:var(--nuit)" data-fond="sombre"><div class="angles-in">{''.join(im(i,'Bague oiseau, vue sous plusieurs angles' if j==0 else '',1).replace('<img','<img class="on"' if j==0 else '<img') for j,i in enumerate(AN))}<div><h2>Bague oiseau</h2><p>La même bague, tournée sous la lumière. Un oiseau referme l’anneau autour de la pierre.</p></div></div></section>
{FILM('')}
<section class="bloc" id="reparer" data-fond="clair"><div><h2>Un bijou cassé se répare</h2><p>Apportez-le à la boutique : on le regarde avec vous et on vous dit ce qui est possible.</p>{fil('tel:'+TELH,'Appeler le '+TEL)}</div><ul class="simple"><li>Attaches de boucles d’oreilles à resserrer</li><li>Maintien des pierres à contrôler</li><li>Bijou terni à remettre en éclat</li><li>Montre cassée</li></ul></section>
<section class="objet laque" id="orfevrerie" style="--c:var(--tabac)" data-fond="sombre">{im('20220409_183804','Hérisson en orfèvrerie réalisé sur mesure',1)}<div><h2>L’orfèvre fait aussi des hérissons</h2><p>Un objet de décoration, une pièce pour la table, un cadeau qui reste : l’orfèvrerie travaille l’or, l’argent et les métaux précieux.</p>{fil('boutique.html#ecrire','Demander une pièce')}</div></section>''')

# ---------- Boutique ----------
page('boutique.html','Boutique, horaires et contact, Maison Goubill à Janzé',f'10 rue Nationale, 35150 Janzé. Téléphone {TEL}. Horaires, marques de bijoux et de montres, formulaire de contact.',f'''
<div style="height:clamp(90px,9vh,120px)" data-fond="clair"></div>{VISITE('h1').replace('class="visite"','class="visite" style="padding-top:clamp(20px,5vh,60px)"')}
<section class="marques laque" style="--c:var(--sapin)" data-fond="sombre"><h2>Bijoux choisis par la maison</h2><p class="k">Madilar, Elsa Lee, Bangle Up, Les Néréides, Marcel Robbez Masson, Isa B, Lucas Lucor, Flowersforzoé</p><h2>Montres</h2><p class="k">Lip, Pierre Lannier, Casio</p></section>
<section class="ecrire laque" id="ecrire" data-fond="sombre"><div><h2>Écrire à la maison</h2><p>Pour un projet sur mesure, une réparation ou une question. Vous pouvez aussi appeler le <a href="tel:{TELH}">{TEL}</a>.</p></div>
<form data-mail="{MAIL}" novalidate><label>Nom<input name="nom" autocomplete="name" required></label><label>Téléphone ou e-mail<input name="contact" required></label><label>Votre message<textarea name="message" rows="4" required></textarea></label><p class="erreur" role="alert" hidden></p><p class="note">Le bouton ouvre votre messagerie avec le message déjà rempli. Rien n’est enregistré sur ce site.</p><button class="fil" type="submit">Préparer mon e-mail</button></form></section>''',clair=True)

page('mentions-legales.html','Mentions légales et confidentialité, Maison Goubill','Mentions légales et politique de confidentialité du site de la bijouterie Goubill.',f'''
<section class="legal" data-fond="clair"><h1>Mentions légales</h1>
<h2>Éditeur</h2><p>Bijouterie Goubill, 10 rue Nationale, 35150 Janzé. Téléphone : {TEL}. E-mail : {MAIL}. Directeur de la publication : Bijouterie Goubill.</p>
<h2>Conception</h2><p>Obtura Studio.</p>
<h2>Hébergement</h2><p>Version de présentation hébergée par GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).</p>
<h2>Propriété intellectuelle</h2><p>Les textes, photographies, marques et logos appartiennent à la Bijouterie Goubill ou à leurs propriétaires respectifs. Toute reproduction sans autorisation écrite est interdite. Film d’illustration : Tima Miroshnichenko (Pexels) et Mixkit. Polices Kalnia et Ysabeau, licence SIL Open Font.</p>
<h2>Données personnelles</h2><p>Ce site n’enregistre aucune donnée. Le formulaire prépare un message dans votre propre messagerie : ce que vous envoyez est reçu par la Bijouterie Goubill et sert uniquement à vous répondre. Vous pouvez demander à consulter, corriger ou supprimer ces informations en écrivant à {MAIL}. En cas de désaccord, vous pouvez saisir la CNIL (cnil.fr).</p>
<h2>Cookies</h2><p>Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience.</p>
<h2>Litiges</h2><p>En cas de litige non résolu à l’amiable, vous pouvez demander à la Bijouterie Goubill les coordonnées du médiateur de la consommation compétent. Le droit français s’applique.</p></section>''',clair=True)
print(len(P),'pièces')
