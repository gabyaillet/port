#!/usr/bin/env python3
"""Fabrique index.html et les trois fiches. Lancer depuis projets/rimaye : python3 outils/pages.py"""
import os
V = '2'
P = {
 'croise': dict(d='manteau-croise', nom='Le manteau croisé', teinte='Brun', op='52% 40%',
  photos=[('croise','Une femme debout dans la neige, en manteau brun croisé.','large','50% 50%'),('croise-dos','Le même manteau vu de dos, de la neige sur les épaules.','','50% 50%'),('croise-matiere','La laine brune de près, avec des grains de neige.','','')],
  texte=['Long, droit, croisé sur six boutons. Une martingale le tient dans le dos.','On le porte ouvert en marchant. On le ferme quand on s’arrête.'],
  t=['34','36','38','40','42','44'], cols=('Poitrine','Longueur','Manche'), m=[(98,118,60),(102,119,60.5),(106,120,61),(110,121,61.5),(114,122,62),(118,123,62.5)], poids='1 900 g en taille 38'),
 'ceinture': dict(d='manteau-ceinture', nom='Le manteau ceinturé', teinte='Écru', op='50% 50%',
  photos=[('ceinture','Une femme de dos face aux montagnes, en manteau clair ceinturé.','large','50% 50%'),('ceinture-2','Le même manteau, pris dans le vent.','',''),('ceinture-matiere','La ceinture et la laine écrue de près.','','')],
  texte=['Écru, souple, sans bouton. Une longue ceinture se noue devant et passe dans deux passants.','Le dos est coupé large : il suit le vent et laisse les bras libres.'],
  t=['34','36','38','40','42','44'], cols=('Poitrine','Longueur','Manche'), m=[(100,104,61),(104,105,61.5),(108,106,62),(112,107,62.5),(116,108,63),(120,109,63.5)], poids='1 450 g en taille 38'),
 'col': dict(d='col-roule', nom='Le col roulé', teinte='Écru', op='50% 30%',
  photos=[('col','Une femme remonte le col de son pull écru sur son menton.','large','50% 40%'),('col-2','Le même col sous le manteau, dans la neige qui vole.','',''),('col-matiere','La maille côtelée du col de près.','','')],
  texte=['Un col haut et côtelé, qu’on remonte jusqu’au nez.','La maille est ajourée sous le col : elle garde l’air, donc la chaleur.'],
  t=['XS','S','M','L','XL'], cols=('Poitrine','Longueur','Manche'), m=[(80,60,58),(86,61.5,59),(92,63,60),(98,64.5,61),(104,66,62)], poids='420 g en taille M'),
}
ORDRE = ['croise','ceinture','col']
def n(x): return str(x).replace('.0','').replace('.',',')
def tete(b, page):
    return f'''<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete{'' if page=='index' else ' pose'}">
<a class="marque" href="{b or './'}">Rimaye</a>
<a href="{b}#pieces">Les pièces</a>
<a href="{b}#laine">La laine</a>
<button type="button" data-compte>Panier</button>
</header>'''
def bas(b):
    return f'''<footer class="pied petit">
<p>Rimaye est une marque inventée par Obtura Studio pour montrer son travail. Mesures et poids donnés en exemple, rien n’est en vente.</p>
<p><a href="{b}LICENCES.md">Photos et licences</a></p>
</footer>
<dialog id="panier" aria-labelledby="titre-panier"><div class="pan">
<header><h2 id="titre-panier" tabindex="-1">Panier</h2><button type="button" class="lien" data-fermer>Fermer</button></header>
<div><p data-vide>Rien pour l’instant.</p><ul></ul></div>
<footer hidden><p data-total></p><a class="plein" data-envoi href="mailto:contact@obturastudio.fr">Envoyer la demande</a><p class="petit">Un courriel déjà rempli s’ouvre. Vous ne payez rien ici.</p></footer>
</div></dialog>'''
def page(titre, desc, b, corps, js, page_, pre=''):
    return f'''<!doctype html>
<html lang="fr" data-base="{b or './'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{titre}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#fafafa">
<link rel="icon" href="{b}img/icone.svg" type="image/svg+xml">
<link rel="preload" href="{b}fonts/ysabeau-office.woff2" as="font" type="font/woff2" crossorigin>
{pre}<link rel="stylesheet" href="{b}css/style.css?v={V}">
</head>
<body>
{tete(b,page_)}
{corps}
{bas(b)}
{js}
</body>
</html>
'''
def img(b, i, alt, w='100vw', extra=''):
    return f'<img src="{b}img/{i}.webp" srcset="{b}img/{i}-m.webp 900w, {b}img/{i}.webp 1800w" sizes="{w}" alt="{alt}" {extra}>'
def carte(b, k, cl='', w='(max-width:820px) 78vw, 33vw'):
    p = P[k]; a = p['photos']
    second = {'croise':'croise-profil','ceinture':'ceinture-3','col':'col-2'}[k]
    return f'''<a class="piece {cl}" href="{b}{p['d']}/" style="--op:{p['op']}">
<span class="vue">{img(b,a[0][0],a[0][1],w)}{img(b,second,'',w,'loading="lazy"')}</span>
<span class="legende"><strong>{p['nom']}</strong><span data-prix="{k}">Prix à venir</span><span class="petit">{p['teinte']}, {'du '+p['t'][0]+' au '+p['t'][-1] if k!='col' else 'de XS à XL'}</span></span>
</a>'''
accueil = f'''<main id="contenu">
<section class="approche" aria-label="Rimaye">
<span id="pieces" class="ancre"></span>
<div class="scene">
<div class="ouverture">
<picture><source media="(max-width:820px)" srcset="img/neige-m.webp"><img class="champ" src="img/neige.webp" width="4200" height="3450" alt="Une femme seule dans un champ de neige, en long manteau brun." fetchpriority="high"></picture>
<h1>Pour quand<br>on s’arrête.</h1>
</div>
<canvas aria-hidden="true"></canvas>
<div class="fige"><img src="img/dos.webp" alt="De la neige posée sur la laine brune du manteau." loading="lazy"><img src="img/relief.webp" alt="Des plis de laine brune sous la neige, qui ressemblent à une chaîne de montagnes." loading="lazy"></div>
<div class="pieces">
{carte('','croise')}
{carte('','ceinture','centre')}
{carte('','col')}
</div>
</div>
</section>
<section class="laine" id="laine">
<h2>Trois pièces, une seule matière.</h2>
<figure class="f1">{img('','laine-brute','Une toison de laine brute, bouclée.','(max-width:820px) 100vw, 58vw','width="1800" height="1200" loading="lazy"')}<figcaption><b>Brute</b>Elle garde la couleur de la bête. On ne la teint pas.</figcaption></figure>
<figure class="f2">{img('','laine-filee','Un écheveau de laine écrue filée.','(max-width:820px) 78vw, 33vw','width="1440" height="1800" loading="lazy"')}<figcaption><b>Filée</b>Les fibres sont tordues ensemble. Elles s’accrochent et tiennent.</figcaption></figure>
<figure class="f3">{img('','laine-tissee','Le coin replié d’une étoffe de laine grise.','(max-width:820px) 78vw, 33vw','width="1500" height="1500" loading="lazy"')}<figcaption><b>Tissée</b>Une étoffe encore souple. Le vent passe au travers.</figcaption></figure>
<figure class="f4">{img('','laine-foulee','Une laine foulée claire, dense, avec un pli.','(max-width:820px) 100vw, 50vw','width="1800" height="1200" loading="lazy"')}<figcaption><b>Foulée</b>À l’eau chaude, elle rétrécit et se resserre. Le vent ne passe plus.</figcaption></figure>
</section>
<section class="soin">
<h2>Elle demande peu.</h2>
<div><p>Brossez-la quand la boue est sèche. Pendez-la dehors une nuit, l’air humide enlève les odeurs.</p>
<p>La neige reste dessus sans mouiller tout de suite. Secouez le manteau avant de rentrer.</p>
<p>Lavez rarement, à froid, à la main. Séchez à plat.</p></div>
</section>
<section class="fin">
<p class="grand">Puis on repart.</p>
<picture><source media="(max-width:560px)" srcset="img/traces-tel.webp"><img src="img/traces.webp" width="2600" height="1462" alt="Des traces de pas qui s’éloignent dans la neige." loading="lazy"></picture>
</section>
</main>'''
pre = '<link rel="preload" as="image" href="img/neige.webp" media="(min-width:821px)" fetchpriority="high">\n<link rel="preload" as="image" href="img/neige-m.webp" media="(max-width:820px)" fetchpriority="high">\n<script>if(matchMedia("(prefers-reduced-motion: reduce)").matches||!window.WebGL2RenderingContext)document.documentElement.classList.add("calme");else document.documentElement.classList.add("anime")</script>\n<noscript><style>.approche{height:auto!important}.scene{position:static!important;height:auto!important}.ouverture{position:relative;height:100vh;overflow:hidden}.pieces{position:relative!important;height:100vh}</style></noscript>\n'
open('index.html','w').write(page('Rimaye, laine pour la montagne','Trois vêtements de laine pour la montagne, à mettre quand on s’arrête.','',accueil,f'<script type="module" src="js/panier.js?v={V}"></script>\n<script type="module" src="js/approche.js?v={V}"></script>','index',pre))
for k,p in P.items():
    os.makedirs(p['d'],exist_ok=True); b='../'
    ph=''.join(img(b,i,a,'(max-width:820px) 100vw, 58vw',f'class="{c}" style="--op:{o}"'+(' fetchpriority="high"' if j==0 else ' loading="lazy"')) for j,(i,a,c,o) in enumerate(p['photos']))
    lignes=''.join(f'<tr data-t="{t}"><th scope="row">{t}</th>'+''.join(f'<td>{n(x)}</td>' for x in m)+'</tr>' for t,m in zip(p['t'],p['m']))
    corps=f'''<main id="contenu">
<div class="fiche">
<div class="photos">{ph}</div>
<form class="infos" id="achat" data-id="{k}" data-nom="{p['nom']}">
<h1>{p['nom']}</h1>
<p class="prix" data-prix="{k}">Prix à venir</p>
<div>{''.join('<p>'+x+'</p>' for x in p['texte'])}</div>
<fieldset class="tailles"><legend>Taille</legend>{''.join(f'<label><input type="radio" name="taille" value="{t}"><span>{t}</span></label>' for t in p['t'])}</fieldset>
<table><caption>Mesures du vêtement, en cm</caption><thead><tr><th scope="col">Taille</th>{''.join(f'<th scope="col">{c}</th>' for c in p['cols'])}</tr></thead><tbody>{lignes}</tbody></table>
<div><p>Laine, {p['teinte'].lower()}, jamais teinte.</p><p>{p['poids']}.</p><p>Brosser, aérer. Laver rarement, à froid, à la main.</p></div>
</form>
</div>
<section class="autres"><h2>Avec</h2>{''.join(carte(b,o,'','(max-width:560px) 100vw, 50vw') for o in ORDRE if o!=k)}</section>
<div class="barre"><p class="nom">{p['nom']}<br><span class="petit"><span data-taille role="status">Taille à choisir</span></span></p><p class="prixb" data-prix="{k}">Prix à venir</p><button class="plein" form="achat">Ajouter au panier</button></div>
</main>'''
    open(p['d']+'/index.html','w').write(page(p['nom']+', Rimaye',p['texte'][0],b,corps,f'<script type="module" src="{b}js/panier.js?v={V}"></script>','fiche'))
