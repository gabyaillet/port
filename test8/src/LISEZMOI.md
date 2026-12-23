# Sources de la Colline

Le site charge les fichiers de `js/`, fabriqués à partir de ce dossier. Après une modification ici :

    npm i three@0.188 esbuild          # hors du dépôt, dans un dossier de travail
    rm js/*.js
    NODE_PATH=<dossier de travail>/node_modules npx esbuild src/main.js --bundle --splitting --format=esm --minify --target=es2022 --outdir=js --entry-names=main --chunk-names='[name]-[hash]'

Puis augmenter le `?v=` de `js/main.js` et de `css/site.css` dans `index.html`.

- `main.js` : parcours (constante `T`, en écrans), caméra, lumière, textes, boucle, niveaux de qualité `Q`
- `clouds.js`, `glsl.js` : ciel et nuages en volume. `hill.js` : herbe et fleurs. `logo.js` : le logo
- `space.js` : étoiles et bustes. `snow.js` : neige et mots des services. `galerie.js` : puits des projets
- `data.js` : les textes sont lus dans `index.html`, c'est là qu'on les change

Essais : `?3d` (forcer la 3D sur téléphone), `?q=0` à `?q=5` (qualité fixe), `?debug` (boucle arrêtée, `__step`, `__draw`).
