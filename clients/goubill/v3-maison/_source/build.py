#!/usr/bin/env python3
"""Génère les pages du site Maison Goubill (port/goubill), version classique de grande maison.  Usage : python3 _source/build.py
Textes et pièces : ici. Mise en page : css/site.css. Menu et mouvements : js/site.js. Changer V à chaque modification."""
import json,os,html
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));V=2;esc=html.escape
TEL,TELH,MAIL='09 50 40 54 07','+33950405407','bho-goubill@outlook.fr'
MAP='https://www.google.com/maps/search/?api=1&amp;query=Bijouterie+Goubill+10+rue+Nationale+35150+Janz%C3%A9'
FB='https://www.facebook.com/maisongoubill'
LA=set(f[:15] for f in os.listdir(f'{ROOT}/img/pieces'))
# nom, catégorie, (inutilisé), sur mesure ?, photos. Noms descriptifs, à faire valider par la bijouterie.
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
P=[(n,k,m,[i for i in q if i in LA]) for n,k,_,m,q in P];P=[p for p in P if p[3]]
CATS=[('bague','Bagues','20241210_155301'),('chevaliere','Chevalières','20231223_190711'),('collier','Pendentifs','20221217_160355'),('boucles','Boucles d’oreilles','20250708_172846'),('bracelet','Bracelets','20250725_122106'),('orfevrerie','Orfèvrerie','20220409_183804')]
CATS=[c for c in CATS if c[2] in LA]
logo=lambda k='court':f'<svg class="logo" viewBox="0 0 702 {352 if k=="court" else 441}" aria-hidden="true"><use href="img/logo.svg#{k}"/></svg>'
ph=lambda i,alt='',x='loading="lazy"':f'<img src="img/pieces/{i}.webp" alt="{esc(alt)}" width="960" height="1200" decoding="async" {x}>'
EXT=' target="_blank" rel="noopener"'
AT=[('sur-mesure.html','Créer sur mesure','20220805_160818'),('atelier.html#reparer','Réparer un bijou','20220701_103716'),('atelier.html#orfevrerie','Orfèvrerie','20220409_183804'),('atelier.html','Visiter l’atelier','')]
def panneau(id,l):
    im=''.join(f'<img data-i="{j}" class="{"on" if j==0 else ""}{" pc-i" if i else ""}" src="{f"img/pieces/{i}.webp" if i else "img/erwan-atelier.webp"}" alt="" loading="lazy" decoding="async">' for j,(u,t,i) in enumerate(l))
    return f'<div class="pan" id="{id}"><div class="pan-in"><ul>'+''.join(f'<li><a href="{u}" data-i="{j}">{t}</a></li>' for j,(u,t,i) in enumerate(l))+f'</ul><div class="pan-v" aria-hidden="true">{im}</div></div></div>'
BJ=[(f'bijoux.html#{k}',t,i) for k,t,i in CATS]+[('bijoux.html',f'Tous les bijoux','20231010_115334')]
LD=json.dumps({"@context":"https://schema.org","@type":"JewelryStore","name":"Maison Goubill","telephone":TELH,"email":MAIL,"address":{"@type":"PostalAddress","streetAddress":"10 rue Nationale","postalCode":"35150","addressLocality":"Janzé","addressCountry":"FR"},"sameAs":[FB],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"10:00","closes":"12:30"},{"@type":"OpeningHoursSpecification","dayOfWeek":["Tuesday","Wednesday","Friday"],"opens":"14:30","closes":"18:30"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Saturday","opens":"14:30","closes":"18:00"}]},ensure_ascii=False)
def page(fn,titre,desc,corps):
    cur=lambda u:' aria-current="page"' if u==fn else ''
    ici=lambda *f:' ici' if fn in f else ''
    open(f'{ROOT}/{fn}','w',encoding='utf-8').write(f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(titre)}</title>
<meta name="description" content="{esc(desc)}">
<!-- Maquette : à retirer le jour de la mise en ligne sur le vrai domaine -->
<meta name="robots" content="noindex">
<meta property="og:title" content="{esc(titre)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:locale" content="fr_FR"><meta property="og:image" content="https://gabyaillet.github.io/port/clients/goubill/v3-maison/img/partage.jpg">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/goudy.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/mulish.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css?v={V}">
{f'<script type="application/ld+json">{LD}</script>' if fn in('index.html','boutique.html') else ''}
</head>
<body>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete{' accueil sur' if fn=='index.html' else ''}">
  <div class="barre">
    <button class="bmenu" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav class="g" aria-label="Bijoux et services"><button type="button" class="nl{ici('bijoux.html')}" aria-expanded="false" aria-controls="p-bijoux">Bijoux</button><a class="nl" href="montres.html"{cur('montres.html')}>Montres</a><a class="nl" href="sur-mesure.html"{cur('sur-mesure.html')}>Sur mesure</a></nav>
    <a class="marque" href="index.html" aria-label="Maison Goubill, accueil">{logo()}</a>
    <nav class="d" aria-label="La maison"><button type="button" class="nl{ici('atelier.html')}" aria-expanded="false" aria-controls="p-atelier">L’atelier</button><a class="nl" href="boutique.html"{cur('boutique.html')}>La boutique</a><a class="nl" href="boutique.html#ecrire">Nous écrire</a></nav>
    <a class="appel" href="tel:{TELH}">Appeler</a>
  </div>
  {panneau('p-bijoux',BJ)}
  {panneau('p-atelier',AT)}
</header>
<div class="voile" aria-hidden="true"></div>
<nav class="menu" id="menu" aria-label="Menu" inert>
  <ul class="mc">{''.join(f'<li><a href="bijoux.html#{k}">{ph(i)}<span>{t}</span></a></li>' for k,t,i in CATS)}</ul>
  <ul class="ml"><li><a href="montres.html">Montres</a></li><li><a href="sur-mesure.html">Sur mesure</a></li><li><a href="atelier.html">L’atelier</a></li><li><a href="boutique.html">La boutique</a></li></ul>
  <p>10 rue Nationale, Janzé<br><a href="tel:{TELH}">{TEL}</a></p>
</nav>
<main id="contenu">
{corps}
</main>
<footer class="pied">
  <a class="pl" href="index.html" aria-label="Maison Goubill, accueil">{logo('complet')}</a>
  <div class="pc"><div><h2>Bijoux</h2>{''.join(f'<a href="bijoux.html#{k}">{t}</a>' for k,t,_ in CATS)}</div><div><h2>La maison</h2><a href="sur-mesure.html">Sur mesure</a><a href="atelier.html">L’atelier</a><a href="montres.html">Montres</a><a href="boutique.html">La boutique</a></div><div><h2>Nous trouver</h2><a href="{MAP}"{EXT}>10 rue Nationale<br>35150 Janzé</a><a href="tel:{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a><a href="{FB}"{EXT}>Facebook</a></div></div>
  <p class="pb"><span>Photos portées et films : images d’illustration de cottonbro, Kaboompics, Tima Miroshnichenko (Pexels) et Mixkit.</span><a href="mentions-legales.html">Mentions légales</a></p>
</footer>
<script src="js/site.js?v={V}" defer></script>
</body>
</html>
''')
H='<span>10h – 12h30,</span> <span>14h30 – 18h30</span>'
HOR=f'<p class="etat" hidden></p><table class="horaires"><caption class="sr">Horaires d’ouverture</caption><tr data-j="2 3 5"><th scope="row">Mardi, mercredi, vendredi</th><td>{H}</td></tr><tr data-j="4"><th scope="row">Jeudi</th><td>10h – 12h30</td></tr><tr data-j="6"><th scope="row">Samedi</th><td><span>10h – 12h30,</span> <span>14h30 – 18h</span></td></tr><tr data-j="0 1"><th scope="row">Dimanche, lundi</th><td>Fermé</td></tr></table>'
VISITE=lambda h:f'''<section class="duo visite"><figure class="vf"><img src="img/helene-erwan.webp" alt="Hélène et Erwan Goubill dans leur bijouterie de Janzé" width="794" height="565" loading="lazy" decoding="async"></figure><div><{h}>{"La boutique" if h=="h1" else "Venir à Janzé"}</{h}><p>Hélène et Erwan Goubill vous reçoivent au 10 rue Nationale, à Janzé.</p>{HOR}<p class="ls"><a class="lien" href="{MAP}"{EXT}>Itinéraire</a><a class="lien" href="tel:{TELH}">{TEL}</a></p></div></section>'''
film=lambda n,lab,c='':f'<div class="film {c}" role="img" aria-label="{lab}"><video muted loop playsinline preload="none" poster="video/{n}.jpg" data-n="{n}"></video><button class="pause" type="button">Pause</button></div>'
nom={i:(n,p[0]) for n,k,m,p in P for i in p}
tuile=lambda i:f'<li><a href="bijoux.html#{nom[i][1]}"><span class="im">{ph(i,nom[i][0])}</span><span class="nm">{nom[i][0]}</span></a></li>'

page('index.html','Maison Goubill, bijouterie à Janzé','Bagues, pendentifs, montres, créations sur mesure et réparations au 10 rue Nationale à Janzé. Erwan Goubill, Meilleur Ouvrier de France 2015.',f'''
<section class="camp">{film('campagne','Une femme porte deux bagues en argent')}</section>
<section class="intro"><h1>Les bagues</h1><p>Or, argent et pierres, choisies par Hélène ou fabriquées par Erwan, Meilleur Ouvrier de France.</p><a class="lien" href="bijoux.html#bague">Découvrir les bagues</a></section>
<ul class="grille quatre">{''.join(map(tuile,['20241210_155301','20220805_160818','20241105_112042','20220622_165827']))}</ul>
<section class="paire"><a href="bijoux.html#collier"><span class="im"><img src="img/collier.webp" alt="Un pendentif porté" width="2000" height="1055" loading="lazy" decoding="async" style="object-position:32% 50%"></span><h2>Pendentifs</h2><span class="lien">Découvrir</span></a><a href="bijoux.html#boucles"><span class="im"><img src="img/perles.webp" alt="Des boucles d’oreilles portées" width="1054" height="2000" loading="lazy" decoding="async" style="object-position:50% 42%"></span><h2>Boucles d’oreilles</h2><span class="lien">Découvrir</span></a></section>
<section class="duo gris"><div><h2>Dessiné avec vous, fabriqué à Janzé</h2><p>Venez avec une idée, une pierre ou un bijou de famille. Erwan fabrique la pièce dans l’atelier de la boutique.</p><a class="bouton" href="sur-mesure.html">Créer un bijou</a></div><figure class="vf"><img src="img/erwan-atelier.webp" alt="Erwan Goubill à son établi" width="794" height="565" loading="lazy" decoding="async"></figure></section>
<section class="intro"><h2>D’autres pièces de la maison</h2><a class="lien" href="bijoux.html">Voir les {len(P)} bijoux</a></section>
<ul class="grille quatre">{''.join(map(tuile,['20231223_190711','20221217_160355','20231010_115334','20240323_110558']))}</ul>
<section class="large">{film('affiche','Le travail de l’or à l’établi')}<div><h2>L’atelier</h2><a class="bouton clair" href="atelier.html">Entrer dans l’atelier</a></div></section>
{VISITE('h2')}''')

page('bijoux.html','Bijoux, Maison Goubill à Janzé','Bagues, chevalières, pendentifs, boucles d’oreilles et orfèvrerie de la bijouterie Goubill, à Janzé.',f'''
<section class="intro haut"><h1>Bijoux</h1></section>
<div class="filtres" role="group" aria-label="Filtrer par catégorie"><button type="button" data-f="tout" aria-pressed="true">Tout</button>{''.join(f'<button type="button" data-f="{k}" aria-pressed="false">{t}</button>' for k,t,_ in CATS)}</div>
<ul class="grille quatre cat">{''.join(f'<li data-k="{k}"><button type="button"><span class="im">{ph(p[0],n,"" if j<8 else "loading=lazy")}{ph(p[1],"").replace("<img","<img class=dos") if len(p)>1 else ""}</span><span class="nm">{n}</span></button></li>' for j,(n,k,m,p) in enumerate(P))}</ul>
<dialog class="fiche" aria-label="Bijou en détail"><button class="fermer" type="button">Fermer</button><div class="fv"></div><div class="ft"><h2></h2><p class="fm">Réalisé sur mesure dans l’atelier.</p><div class="fa"></div><a class="bouton" href="boutique.html#ecrire">Demander ce bijou</a><p class="note">Disponibilité et prix en boutique, ou au <a href="tel:{TELH}">{TEL}</a>.</p><p class="fn"><button type="button" data-d="-1">Précédent</button><button type="button" data-d="1">Suivant</button></p></div></dialog>
<script type="application/json" id="pieces">{json.dumps([dict(n=n,m=m,p=p) for n,k,m,p in P],ensure_ascii=False)}</script>''')

page('sur-mesure.html','Bijoux sur mesure à Janzé, Maison Goubill','Création de bijoux sur mesure à Janzé avec Erwan Goubill, Meilleur Ouvrier de France 2015.',f'''
<section class="duo haut2"><div><h1>Un bijou dessiné avec vous</h1><p>Prenez rendez-vous à la bijouterie. On regarde ensemble ce que vous avez en tête, on dessine le bijou, puis Erwan le fabrique dans l’atelier.</p><a class="bouton" href="boutique.html#ecrire">Prendre rendez-vous</a></div><figure class="vn">{ph('20220805_160818','Bague architecture, réalisée sur mesure','fetchpriority="high"')}</figure></section>
<section class="points"><h2>Ce que vous pouvez apporter</h2><ul><li>Une photo ou un croquis</li><li>Une pierre à remonter</li><li>Un bijou de famille à transformer</li></ul></section>
<section class="intro"><h2>Déjà fabriqués sur mesure</h2></section>
<ul class="grille quatre">{''.join(tuile(p[0]) for n,k,m,p in P if m and p[0]!='20220805_160818')}</ul>''')

page('atelier.html','L’atelier, réparation et orfèvrerie à Janzé, Maison Goubill','Réparation de bijoux et orfèvrerie dans l’atelier d’Erwan Goubill, Meilleur Ouvrier de France, à Janzé.',f'''
<section class="camp">{film('affiche','Le travail de l’or à l’établi')}</section>
<section class="intro"><h1>L’atelier</h1><p>Il est dans la boutique. Erwan Goubill, Meilleur Ouvrier de France 2015, y crée et répare les bijoux.</p><img class="mof" src="img/mof-encre.webp" alt="Signature des Meilleurs Ouvriers de France" width="240" height="402" loading="lazy"></section>
<section class="duo gris" id="reparer"><div><h2>Réparer un bijou</h2><p>Apportez-le à la boutique, on le regarde avec vous.</p><ul class="simple"><li>Attaches de boucles d’oreilles à resserrer</li><li>Maintien des pierres à contrôler</li><li>Bijou cassé ou terni</li><li>Montre cassée</li></ul><a class="bouton" href="tel:{TELH}">Appeler le {TEL}</a></div><figure class="vf"><img src="img/erwan-atelier.webp" alt="Erwan Goubill à son établi" width="794" height="565" loading="lazy" decoding="async"></figure></section>
<section class="duo" id="orfevrerie"><figure class="vn">{ph('20220409_183804','Hérisson en orfèvrerie, réalisé sur mesure')}</figure><div><h2>Orfèvrerie</h2><p>Objets de décoration et art de la table, en or, en argent et en métaux précieux. Ce hérisson a été réalisé sur mesure.</p><a class="lien" href="boutique.html#ecrire">Demander une pièce</a></div></section>''')

lm=lambda l:'<ul class="mq">'+''.join(f'<li>{x}</li>' for x in l)+'</ul>'
page('montres.html','Montres à Janzé, Maison Goubill','Montres Lip, Pierre Lannier et Casio à la bijouterie Goubill, à Janzé.',f'''
<section class="intro haut"><h1>Montres</h1><p>Trois marques à essayer dans les vitrines, de la montre de travail à la montre habillée.</p></section>
{lm(['Lip','Pierre Lannier','Casio'])}
<section class="intro"><h2>Bijoux de créateurs</h2><p>Les marques choisies par Hélène et Erwan.</p></section>
{lm(['Madilar','Elsa Lee','Bangle Up','Les Néréides','Marcel Robbez Masson','Isa B','Lucas Lucor','Flowersforzoé'])}
{VISITE('h2')}''')

page('boutique.html','La boutique, horaires et contact, Maison Goubill à Janzé',f'10 rue Nationale, 35150 Janzé. Téléphone {TEL}. Horaires et formulaire de contact.',f'''
{VISITE('h1')}
<section class="ecrire gris" id="ecrire"><h2>Nous écrire</h2><form data-mail="{MAIL}" novalidate><label>Nom<input name="nom" autocomplete="name" required></label><label>Téléphone ou e-mail<input name="contact" required></label><label>Votre message<textarea name="message" rows="5" required></textarea></label><p class="erreur" role="alert" hidden></p><button class="bouton" type="submit">Préparer mon e-mail</button><p class="note">Votre messagerie s’ouvre avec le message déjà rempli. Rien n’est enregistré sur ce site.</p></form></section>''')

page('mentions-legales.html','Mentions légales et confidentialité, Maison Goubill','Mentions légales et politique de confidentialité du site de la bijouterie Goubill.',f'''
<section class="legal"><h1>Mentions légales</h1>
<h2>Éditeur</h2><p>Bijouterie Goubill, 10 rue Nationale, 35150 Janzé. Téléphone : {TEL}. E-mail : {MAIL}. Directeur de la publication : Bijouterie Goubill.</p>
<h2>Conception</h2><p>Obtura Studio.</p>
<h2>Hébergement</h2><p>Version de présentation hébergée par GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).</p>
<h2>Propriété intellectuelle</h2><p>Les textes, photographies, marques et logos appartiennent à la Bijouterie Goubill ou à leurs propriétaires respectifs. Toute reproduction sans autorisation écrite est interdite. Photos portées et films d’illustration : cottonbro, Kaboompics et Tima Miroshnichenko (Pexels), Mixkit. Polices Sorts Mill Goudy et Mulish, licence SIL Open Font.</p>
<h2>Données personnelles</h2><p>Ce site n’enregistre aucune donnée. Le formulaire prépare un message dans votre propre messagerie : ce que vous envoyez est reçu par la Bijouterie Goubill et sert uniquement à vous répondre. Vous pouvez demander à consulter, corriger ou supprimer ces informations en écrivant à {MAIL}. En cas de désaccord, vous pouvez saisir la CNIL (cnil.fr).</p>
<h2>Cookies</h2><p>Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience.</p>
<h2>Litiges</h2><p>En cas de litige non résolu à l’amiable, vous pouvez demander à la Bijouterie Goubill les coordonnées du médiateur de la consommation compétent. Le droit français s’applique.</p></section>''')
print(len(P),'pièces')
