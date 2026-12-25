# DESIGN.md : Ouvert la nuit
Idée en une phrase : votre boutique ferme à 19 h, votre site non.
Objet / verbe / conséquence : une vitrine / rester allumée / quelqu'un réserve pendant que vous dormez.
Référence principale : Petrillo.studio (l'heure fait toute la page). Détail emprunté : Bécane (toute la collection sur une même ligne, à la même échelle).

## Couleurs
fond #FFFFFF | texte #14171A | texte discret #5A636C | filet #D5DADE | nuit #12181F, texte #E9EDF0
#FFD49A : lumière qui sort des vitrines, rien d'autre. Jamais un bouton ni un texte.
Au crépuscule, le texte passe d'un coup du noir au blanc quand la clarté du mur franchit 0,179 (contraste d'au moins 4,5 des deux côtés).

## Typo
Overpass, dessinée d'après les panneaux de route. Heure 600, peinte au sol. Titres 600, 32 à 48 px. Texte 400, 18 px. Petit 15 px.

## Formes
Coins droits, aucune ombre, un filet de 1 px pour le trottoir.

## Mouvement
Un seul grand mouvement : 19:00 vers 08:00, piloté par le défilement (js/app.js, tableau P). Il ralentit autour des heures racontées.
Changement de vitrine : 120 ms pour s'éteindre, 250 ms pour s'allumer. Mouvement réduit : heures fixes, sans film.

## Fichiers
js/nuit.js : trottoir, lumière et reflets (WebGL2, sans bibliothèque). js/sites.js : les vitrines. prix.json : les prix.
Films : vrais défilements de nos sites, 1120 × 700 et 468 × 832, 25 images par seconde.
Changer les ?v= (index.html, app.js) à chaque modification.
