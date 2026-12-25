# DESIGN.md : Rimaye
Idée : on s’approche de la laine jusqu’à ce qu’elle devienne une montagne.
Objet / verbe / conséquence : une étoffe / s’approcher / ses plis sont un relief.
Référence principale : Bécane (toute la gamme debout, d’un coup). Détail emprunté : Étale (la fin du film est la fiche).

- Couleurs : neige `#fafafa` (fond), encre `#1e2122` (texte, bouton d’achat), discret `#5f6567`, filet `#d3d8d9`. Aucune couleur vive.
- Typo : Ysabeau Office. 300 pour les titres (`clamp(2.75rem, 6.4vw, 8rem)`), 400 à 19 px pour le texte, 500 à 15 px pour le petit. Ni capitales, ni italique.
- Formes : coins droits, aucune ombre.
- Grand mouvement unique : `.approche`, 640 vh, `js/approche.js`. Silhouette (0 à .26), dos enneigé (.20 à .42), relief (.37 à .86), manteau écru qui prend sa place (.80 à 1). Défilement normal.
- Le reste : changements d’état de 150 à 300 ms.
- Mouvement réduit ou pas de WebGL2 : images fixes.
