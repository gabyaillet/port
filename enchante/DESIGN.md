# DESIGN.md : Enchanté
Idée en une phrase : vous écrivez votre nom une fois, tous les portfolios le portent.
Objet / verbe / conséquence : un nom / porter / le site est déjà le vôtre.
Référence principale : Houmahani Kane (un objet, beaucoup d'espace).
Détail emprunté : la vignette dans la ligne de Locomotive, pour la liste.

## Couleurs
Boutique : fond #FFFFFF, texte #111111, nom vide #767676. Rien d'autre.
Portfolios : un aplat et une encre, pris dans leur vrai CSS (voir js/donnees.js).

## Typo
Site : Host Grotesk 400 et 500. 14 px, 18 px, une grande taille (28 à 52 px).
Nom : la typo du portfolio affiché. Hauteur de capitale commune à toutes : min(10,5 % de la largeur, 20 % de la hauteur).

## Formes
Coins droits, aucune ombre, aucun filet décoratif. Marges 24 px puis 40 px.

## Mouvement
Un seul grand mouvement : le nom change de typo lettre par lettre, de gauche à droite, au défilement.
Chaque lettre : 180 ms, cubic-bezier(.2,0,0,1), transform et opacity seulement. Le fond change d'un coup au milieu.
L'image se découvre dans le même sens. Au repos, rien ne bouge, sauf le curseur du champ.
Mouvement réduit : tout change d'un coup.

## À faire
1. Le nom reste à la même place dans tous les portfolios.
2. Si une police n'a pas une lettre, tout le nom prend la police du site.
3. Une image par portfolio, sans aucun autre nom écrit dessus en grand.
4. Le nom s'écrit avec textContent, 40 caractères au plus.
5. Les prix se lisent dans prix.json. Vide = « Prix à venir ».

## À éviter
Italique, capitales espacées, étiquettes, numéros, pilules, ombres, dégradés, fondu à l'apparition, curseur remplacé.
