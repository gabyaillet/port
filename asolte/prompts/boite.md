# BOÎTE NOIRE, web studio portfolio: exact recreation prompt

Build the one-page site of a fictional web studio in Lyon, **Boîte Noire**. The idea that drives everything: **the work is shown as crumpled printed posters on a pure black page**. A pile of posters follows the mouse in the opening, changes poster as you go, and the same paper comes back in every section. Behind it, a dim equaliser of grey blocks with red, green and blue fringes flickers like a badly tuned screen.

It must feel like a printing house, not a software company: pure black, square corners, one very heavy condensed typeface, framed buttons in slanted capitals, and small touches of ink colour.

## Deliverable
- `index.html`, `style.css`, `main.js`. No build step. One library: Lenis, on desktop only.
- All visible copy in French, exactly as in the code.
- Native continuous scrolling: never lock it, snap it or hijack it.
- Must work inside a same-origin iframe, with zero console errors.
- No overlapping text from 360 to 2560 px wide, and at 844 x 390.
- Respect `prefers-reduced-motion`, pause every loop when the tab is hidden, cap the pixel ratio.

## Look
- Colours: black `#000`, white `#fff`, grey `#8a8a8a`; inks `#fa435b`, `#9589d3`, `#f19ec2`, `#6dc9bc`, `#fdf9c9`.
- Type: Anton for all headings, in capitals, line-height about 0.9; Hanken Grotesk for text; DM Mono for figures only; Newsreader italic for framed buttons only. Self-host them.

## Sections, in order
1. **Opening.** The poster pile follows the cursor with inertia and tilts; on touch screens it drifts by itself. The background is drawn on a canvas 180 px high, then enlarged: 25 columns of blocks, three colour copies offset by a few pixels.
2. **Latest projects.** Ten posters, one line of plain description each.
3. **What we do.** Three trades (design, development, strategy); the poster in the middle crumples and changes with the scroll.
4. **Journal**, **client words** (invented for the demo: use real ones or remove the section), then a giant footer with the studio name.

## Assets
Placeholders you may load from `https://gabyaillet.github.io/port/projets/vitrine2/`: `img/<poster>.webp` for ondine, ferraille, gravier, koen, mule, archipel, sillage, pollen, format, basalte; `img/exp-design.webp`, `img/exp-dev.webp`, `img/exp-strat.webp`, `img/news-1.webp` to `news-3.webp`; fonts in `fonts/`.

## Reference code
This is the working source. Rebuild from it exactly, then adapt the content to the person the site is for.

### index.html
````html
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Boîte Noire, studio web à Lyon</title>
<meta name="description" content="Boîte Noire dessine et code des sites pour des entreprises qui vendent quelque chose de précis. Studio fictif, site de démonstration.">
<meta name="theme-color" content="#000000">
<link rel="preload" href="https://gabyaillet.github.io/port/projets/vitrine2/fonts/anton-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="https://gabyaillet.github.io/port/projets/vitrine2/fonts/hankengrotesk-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="https://gabyaillet.github.io/port/projets/vitrine2/img/ondine.webp" as="image">
<link rel="stylesheet" href="style.css">
</head>
<body>

<a class="skip" href="#projets">Aller aux projets</a>

<header class="hd" id="hd">
  <a class="hd-logo" href="#haut" aria-label="Boîte Noire, retour en haut">Boîte Noire</a>
  <nav class="hd-nav" aria-label="Navigation principale">
    <a href="#projets">Projets</a>
    <a href="#savoir-faire">Savoir-faire</a>
    <a href="#studio">Studio</a>
    <a href="#journal">Journal</a>
  </nav>
  <a class="btn hd-contact" href="#contact">Contact</a>
  <button class="hd-burger" id="burger" aria-expanded="false" aria-controls="menu">Menu</button>
</header>

<div class="menu" id="menu" aria-hidden="true">
  <nav class="menu-nav" aria-label="Menu">
    <a href="#projets">Projets</a>
    <a href="#savoir-faire">Savoir-faire</a>
    <a href="#studio">Studio</a>
    <a href="#journal">Journal</a>
    <a href="#contact">Contact</a>
  </nav>
  <div class="menu-bas">
    <a href="#contact" class="lien">Un projet ? Écrivez-nous</a>
    <div class="menu-reseaux"><a href="#" class="lien">Instagram</a><a href="#" class="lien">LinkedIn</a></div>
  </div>
</div>

<main>

<!-- 1. Ouverture : une pile d'affiches qui suit la souris -->
<section class="hero" id="haut" data-theme="dark" aria-label="Boîte Noire">
  <canvas class="hero-fond" id="fond" aria-hidden="true"></canvas>
  <div class="hero-voile" aria-hidden="true"></div>
  <h1 class="sr-only">Boîte Noire, studio web à Lyon</h1>
  <a class="hero-lien" href="#projets" aria-label="Voir les projets"></a>
  <div class="pile" id="pile" aria-hidden="true">
    <div class="pile-dos pile-dos-a"></div>
    <div class="pile-dos pile-dos-b"></div>
    <img class="pile-img" id="pile-img" src="https://gabyaillet.github.io/port/projets/vitrine2/img/ondine.webp" alt="" width="720" height="1080">
  </div>
  <div class="hero-bas">
    <dl class="hero-chiffres">
      <div><dt class="num c-tart">12</dt><dd>ans à Lyon</dd></div>
      <div><dt class="num c-lav">340</dt><dd>sites livrés</dd></div>
      <div><dt class="num c-rose">3</dt><dd>jours sans bug</dd></div>
      <div><dt class="num c-lag">0</dt><dd>modèle tout fait</dd></div>
    </dl>
    <p class="hero-phrase">Boîte Noire dessine et code des sites pour des entreprises qui vendent quelque chose de précis, et qui veulent que ça se voie dès la première page.</p>
  </div>
</section>

<!-- 2. Derniers projets : une rangée de tranches, celle qu'on survole s'ouvre -->
<section class="projets" id="projets" data-theme="dark">
  <div class="tete">
    <h2 class="titre-m">Derniers projets</h2>
    <p class="sous">Dix sites livrés ces deux dernières années.</p>
  </div>
  <div class="tranches" id="tranches"></div>
  <div class="legende" id="legende" aria-live="polite">
    <span class="legende-nom" id="leg-nom"></span>
    <span class="legende-txt" id="leg-txt"></span>
  </div>
</section>

<!-- 3. Savoir-faire : section tenue à l'écran, l'affiche change à chaque étape -->
<section class="sf" id="savoir-faire" data-theme="dark">
  <div class="tete">
    <h2 class="titre-m">Que fait-on, exactement ?</h2>
    <p class="sous">Trois métiers, une seule équipe dans le même atelier.</p>
  </div>
  <div class="sf-piste" id="sf-piste">
    <div class="sf-scene">
      <div class="sf-compteur num" aria-hidden="true"><span class="pt"></span><span id="sf-n">01</span> / 03</div>
      <div class="sf-affiches" aria-hidden="true">
        <img src="https://gabyaillet.github.io/port/projets/vitrine2/img/exp-design.webp" alt="" class="sf-aff" width="800" height="1200" loading="lazy">
        <img src="https://gabyaillet.github.io/port/projets/vitrine2/img/exp-dev.webp" alt="" class="sf-aff" width="800" height="1200" loading="lazy">
        <img src="https://gabyaillet.github.io/port/projets/vitrine2/img/exp-strat.webp" alt="" class="sf-aff" width="800" height="1200" loading="lazy">
      </div>
      <div class="sf-textes">
        <article class="sf-txt">
          <h3 class="titre-l">Design</h3>
          <p class="sf-chapeau">On dessine des systèmes que votre équipe pourra prolonger seule.</p>
          <p class="sf-corps">Direction artistique, maquettes pour chaque taille d'écran, images et animations. Chaque composant est rangé et nommé, pour qu'une nouvelle page se monte en une matinée sans nous appeler. On montre les écrans tôt, en vrai, sur votre téléphone, plutôt qu'en PDF.</p>
        </article>
        <article class="sf-txt">
          <h3 class="titre-l">Développement</h3>
          <p class="sf-chapeau">Des sites que vous mettez à jour vous-même, sans casser la mise en page.</p>
          <p class="sf-corps">On code à la main, on branche un CMS simple et on règle la vitesse jusqu'à ce que la page s'affiche en moins d'une seconde sur un téléphone moyen. Les migrations depuis WordPress se font page par page, avec les redirections, pour ne rien perdre sur Google.</p>
        </article>
        <article class="sf-txt">
          <h3 class="titre-l">Stratégie</h3>
          <p class="sf-chapeau">Une semaine pour savoir quoi dire, à qui, et dans quel ordre.</p>
          <p class="sf-corps">On lit vos concurrents, vos chiffres et ce que vos clients tapent vraiment dans les moteurs de recherche. Il en sort un plan de site, une liste de mots-clés et trois choses à mesurer après la mise en ligne. Pas de dossier de quatre-vingts pages.</p>
        </article>
      </div>
      <ol class="sf-onglets" id="sf-onglets">
        <li><button data-i="0"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1 9 9H1z"/></svg>Design</button></li>
        <li><button data-i="1"><svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4"/></svg>Développement</button></li>
        <li><button data-i="2"><svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="1" width="8" height="8"/></svg>Stratégie</button></li>
      </ol>
    </div>
  </div>
</section>

<!-- 4. Journal : fond blanc, trois cartes -->
<section class="journal" id="journal" data-theme="light">
  <div class="journal-tete">
    <h2 class="titre-l">Journal</h2>
    <a class="btn btn-noir" href="#journal">Tout le journal <span aria-hidden="true">→</span></a>
  </div>
  <div class="cartes">
    <a class="carte" href="#journal">
      <div class="carte-img"><img src="https://gabyaillet.github.io/port/projets/vitrine2/img/news-1.webp" alt="Affiche d'Ondine posée sur un fond turquoise" width="1000" height="667" loading="lazy"></div>
      <div class="carte-meta"><span>Lancement</span><time class="num" datetime="2026-11-24">24.11.2026</time></div>
      <h3 class="carte-titre">Ondine ouvre ses réservations en ligne avant l'hiver</h3>
    </a>
    <a class="carte" href="#journal">
      <div class="carte-img"><img src="https://gabyaillet.github.io/port/projets/vitrine2/img/news-2.webp" alt="Affiches de Mule et de Ferraille côte à côte" width="1000" height="667" loading="lazy"></div>
      <div class="carte-meta"><span>Lancement</span><time class="num" datetime="2026-10-09">09.10.2026</time></div>
      <h3 class="carte-titre">Deux sites livrés à Grenoble et Lyon la même semaine</h3>
    </a>
    <a class="carte" href="#journal">
      <div class="carte-img"><img src="https://gabyaillet.github.io/port/projets/vitrine2/img/news-3.webp" alt="Le mot Avant, le mot Après et l'affiche de Sillage" width="1000" height="667" loading="lazy"></div>
      <div class="carte-meta"><span>Réflexion</span><time class="num" datetime="2026-09-15">15.09.2026</time></div>
      <h3 class="carte-titre">Refaire son logo : ce que vos clients remarquent vraiment</h3>
    </a>
  </div>
</section>

<!-- 5. Mur de chiffres : lignes géantes qui glissent avec le défilement -->
<section class="mur" id="studio" data-theme="light" aria-label="Le studio en chiffres">
  <div class="mur-ligne" data-v="-1"></div>
  <div class="mur-ligne" data-v="1"></div>
  <div class="mur-ligne" data-v="-1"></div>
  <div class="mur-ligne" data-v="1"></div>
  <div class="mur-ligne" data-v="-1"></div>
</section>

<!-- 6. Ce qu'en disent les clients : panneau rouge -->
<section class="avis" data-theme="dark" aria-label="Avis de clients">
  <div class="avis-panneau">
    <div class="avis-marques" id="avis-marques" role="tablist" aria-label="Choisir un client">
      <button role="tab" class="m-ondine">ondine</button>
      <button role="tab" class="m-mule">MULE</button>
      <button role="tab" class="m-gravier">Gravier</button>
      <button role="tab" class="m-basalte">BASALTE</button>
    </div>
    <div class="avis-corps" id="avis-corps">
      <blockquote class="avis-un">
        <p>On voulait un site qui donne envie de se baigner dehors en janvier. Les réservations en ligne ont doublé le premier mois, et l'équipe d'accueil met les horaires à jour elle-même.</p>
        <footer><strong>Claire Morand</strong><span>Directrice, Ondine</span></footer>
      </blockquote>
      <blockquote class="avis-un">
        <p>Ils sont venus à l'atelier, ont démonté un vélo avec nous et ont tout photographié. Le configurateur qu'ils ont codé répond aux questions que nos clients posaient au téléphone.</p>
        <footer><strong>Yanis Belkacem</strong><span>Cofondateur, Mule</span></footer>
      </blockquote>
      <blockquote class="avis-un">
        <p>Mon père avait peur qu'on perde le côté famille. Le site parle de nos parcelles une par une, et les cavistes nous écrivent maintenant directement.</p>
        <footer><strong>Inès Gravier</strong><span>Vigneronne, Domaine Gravier</span></footer>
      </blockquote>
      <blockquote class="avis-un">
        <p>Un fonds, ça a vite fait de ressembler à tous les autres. Boîte Noire nous a donné une voix calme et une identité qu'on reconnaît sans lire le nom.</p>
        <footer><strong>Paul Esteve</strong><span>Associé, Basalte</span></footer>
      </blockquote>
    </div>
    <div class="avis-barre" aria-hidden="true"><span id="avis-barre"></span></div>
  </div>
</section>

</main>

<!-- 7. Pied de page : le nom en très grand -->
<footer class="pied" id="contact" data-theme="dark">
  <div class="pied-nom" id="pied-nom" aria-hidden="true"><span>Boîte Noire</span><sup>©</sup></div>
  <div class="pied-milieu">
    <nav class="pied-nav" aria-label="Pied de page">
      <a href="#projets">Projets</a><a href="#savoir-faire">Savoir-faire</a><a href="#studio">Studio</a><a href="#journal">Journal</a>
    </nav>
    <a class="lien" href="mailto:bonjour@boitenoire.example">Un projet ? bonjour@boitenoire.example</a>
  </div>
  <div class="pied-bas">
    <div class="pied-liens"><a href="#">Mentions légales</a><a href="#">LinkedIn</a><a href="#">Instagram</a></div>
    <p>© 2026 Boîte Noire, 14 rue Burdeau, Lyon 1<sup>er</sup>. Studio fictif, site de démonstration.</p>
  </div>
</footer>

<script src="https://gabyaillet.github.io/port/projets/vitrine2/vendor/lenis.min.js" defer></script>
<script src="main.js" defer></script>
</body>
</html>
````

### style.css
````css
/* Boîte Noire : noir d'imprimerie, affiches froissées, une grotesque condensée très grasse.
   Anton porte les titres, Hanken Grotesk le texte, DM Mono seulement les chiffres,
   Newsreader italique seulement sur les boutons encadrés. */

@font-face { font-family: "Anton"; src: url(https://gabyaillet.github.io/port/projets/vitrine2/fonts/anton-400.woff2) format("woff2"); font-display: swap; }
@font-face { font-family: "Hanken Grotesk"; src: url(https://gabyaillet.github.io/port/projets/vitrine2/fonts/hankengrotesk-400.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }
@font-face { font-family: "Newsreader"; src: url(https://gabyaillet.github.io/port/projets/vitrine2/fonts/newsreader-500i.woff2) format("woff2"); font-style: italic; font-weight: 500; font-display: swap; }
@font-face { font-family: "DM Mono"; src: url(https://gabyaillet.github.io/port/projets/vitrine2/fonts/dmmono-400.woff2) format("woff2"); font-weight: 400; font-display: swap; }

:root {
  --noir: #000;
  --blanc: #fff;
  --gris: #8a8a8a;
  --tart: #fa435b;
  --lav: #9589d3;
  --rose: #f19ec2;
  --lag: #6dc9bc;
  --citron: #fdf9c9;
  --bord: rgba(255, 255, 255, .2);
  --f-titre: "Anton", "Impact", "Arial Narrow", sans-serif;
  --f-texte: "Hanken Grotesk", "Helvetica Neue", Arial, sans-serif;
  --f-bouton: "Newsreader", Georgia, serif;
  --f-chiffre: "DM Mono", ui-monospace, Menlo, monospace;
  --marge: clamp(1.25rem, 2.8vw, 2.5rem);
  color-scheme: dark;
}

*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
body {
  margin: 0; background: var(--noir); color: var(--blanc);
  font-family: var(--f-texte); font-size: 1rem; line-height: 1.45;
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
  overflow-x: clip;
}
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
h1, h2, h3, p, blockquote, dl, dd, ol { margin: 0; }
ol { padding: 0; list-style: none; }
::selection { background: var(--blanc); color: var(--noir); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.skip { position: fixed; left: 1rem; top: -4rem; z-index: 100; background: var(--blanc); color: var(--noir); padding: .6rem 1rem; }
.skip:focus { top: 1rem; }
:focus-visible { outline: 2px solid var(--tart); outline-offset: 3px; }
.num { font-family: var(--f-chiffre); font-feature-settings: "tnum"; }

/* Titres : trois calibres nettement différents */
.titre-m { font-family: var(--f-titre); font-weight: 400; text-transform: uppercase; line-height: .9; letter-spacing: -.005em; font-size: clamp(2.6rem, 4.6vw, 4.4rem); }
.titre-l { font-family: var(--f-titre); font-weight: 400; text-transform: uppercase; line-height: .88; font-size: clamp(3.2rem, 6.2vw, 6.4rem); }
.sous { color: var(--gris); font-size: .95rem; margin-top: 1.1rem; }

/* Bouton encadré, angles droits, italique */
.btn {
  display: inline-flex; align-items: center; gap: .55em;
  font-family: var(--f-bouton); font-style: italic; font-weight: 500;
  text-transform: uppercase; letter-spacing: .02em; font-size: .95rem; line-height: 1;
  padding: .62em 1em .6em; border: 1.5px solid currentColor;
  transition: background-color .3s, color .3s;
}
.btn:hover { background: var(--blanc); color: var(--noir); }
.btn-noir { color: var(--noir); }
.btn-noir:hover { background: var(--noir); color: var(--blanc); }
.lien { text-decoration: underline; text-underline-offset: .22em; text-decoration-thickness: 1px; font-size: .85rem; }
.lien:hover { text-decoration-thickness: 2px; }

/* ---------- En-tête ---------- */
.hd {
  position: fixed; inset: 0 0 auto 0; z-index: 50;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center;
  padding: 1.4rem var(--marge); color: var(--blanc);
  transition: color .45s ease, transform .5s cubic-bezier(.2, .7, .2, 1);
}
.hd.clair { color: var(--noir); }
.hd.cache { transform: translateY(-110%); }
.hd-logo { font-family: var(--f-titre); text-transform: uppercase; font-size: 2.15rem; line-height: 1; letter-spacing: -.01em; justify-self: start; white-space: nowrap; }
.hd-nav { display: flex; gap: 1.75rem; font-size: 1.02rem; }
.hd-nav a { position: relative; }
.hd-nav a::after { content: ""; position: absolute; left: 0; right: 0; bottom: -.15em; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .4s cubic-bezier(.2, .7, .2, 1); }
.hd-nav a:hover::after { transform: scaleX(1); transform-origin: left; }
.hd-contact { justify-self: end; font-size: .9rem; }
.hd.clair .hd-contact:hover { background: var(--noir); color: var(--blanc); }
.hd-burger { display: none; justify-self: end; font-family: var(--f-bouton); font-style: italic; text-transform: uppercase; border: 1.5px solid currentColor; padding: .55em .9em; font-size: .9rem; line-height: 1; }

.menu {
  position: fixed; inset: 0; z-index: 45; background: var(--noir);
  display: flex; flex-direction: column; justify-content: space-between;
  padding: 6.5rem var(--marge) 2rem;
  clip-path: inset(0 0 100% 0); transition: clip-path .7s cubic-bezier(.7, 0, .2, 1);
  visibility: hidden;
}
.menu.ouvert { clip-path: inset(0 0 0 0); visibility: visible; }
.menu-nav { display: flex; flex-direction: column; }
.menu-nav a { font-family: var(--f-titre); text-transform: uppercase; font-size: clamp(3.4rem, 17vw, 6rem); line-height: .95; transform: translateY(40%); opacity: 0; transition: transform .7s cubic-bezier(.2, .7, .2, 1), opacity .5s; }
.menu.ouvert .menu-nav a { transform: none; opacity: 1; }
.menu.ouvert .menu-nav a:nth-child(2) { transition-delay: .05s; }
.menu.ouvert .menu-nav a:nth-child(3) { transition-delay: .1s; }
.menu.ouvert .menu-nav a:nth-child(4) { transition-delay: .15s; }
.menu.ouvert .menu-nav a:nth-child(5) { transition-delay: .2s; color: var(--tart); }
.menu-bas { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.menu-reseaux { display: flex; gap: 1.2rem; }

/* ---------- Ouverture ---------- */
.hero { position: relative; height: 100vh; height: 100svh; min-height: 560px; overflow: hidden; background: var(--noir); }
.hero-fond { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 1.6s ease .4s; }
.pret .hero-fond { opacity: 1; }
.hero-voile { position: absolute; inset: 0; background: rgba(0,0,0,.42); }
.hero-lien { position: absolute; inset: 0; z-index: 3; }
@media (hover: hover) and (pointer: fine) { .hero-lien { cursor: none; } }
.pile {
  position: absolute; left: 0; top: 0; z-index: 2; pointer-events: none;
  width: clamp(190px, 23vw, 350px); aspect-ratio: 2 / 3;
  will-change: transform; opacity: 0;
}
.pret .pile { opacity: 1; transition: opacity .6s ease; }
.pile-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; box-shadow: 0 30px 80px rgba(0,0,0,.55); }
.pile-dos { position: absolute; inset: 0; transition: background-color .25s; }
.pile-dos-a { background: var(--tart); transform: translate(-3.2%, 1.6%) rotate(-1.6deg); }
.pile-dos-b { background: var(--lav); transform: translate(3%, -.8%) rotate(1.2deg); }
.hero-bas {
  position: absolute; left: var(--marge); right: var(--marge); bottom: var(--marge); z-index: 2; pointer-events: none;
  display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem;
}
.hero-chiffres { display: grid; gap: .15rem; font-size: .82rem; }
.hero-chiffres div { display: grid; grid-template-columns: 5ch auto; }
.hero-chiffres dd { color: rgba(255,255,255,.78); }
.c-tart { color: var(--tart); } .c-lav { color: var(--lav); } .c-rose { color: var(--rose); } .c-lag { color: var(--lag); }
.hero-phrase { max-width: 23rem; font-size: .95rem; line-height: 1.4; color: rgba(255,255,255,.85); }
.hero-bas > * { opacity: 0; transform: translateY(14px); transition: opacity .9s ease, transform .9s cubic-bezier(.2, .7, .2, 1); }
.pret .hero-bas > * { opacity: 1; transform: none; }
.pret .hero-bas > :last-child { transition-delay: .12s; }

/* ---------- Projets ---------- */
.tete { text-align: center; padding: 0 var(--marge); }
.projets { padding: clamp(7rem, 16vh, 11rem) 0 clamp(6rem, 14vh, 9rem); }
.tranches {
  --h: min(31vw, 450px);
  display: flex; height: var(--h); width: min(56vw, 820px); margin: clamp(3.5rem, 9vh, 6rem) auto 0;
  clip-path: inset(0 50% 0 50%); transition: clip-path 1.2s cubic-bezier(.7, 0, .15, 1);
}
.tranches.vu { clip-path: inset(0 0 0 0); }
.tranche {
  position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; height: 100%;
  transition: flex-grow .7s cubic-bezier(.25, .8, .25, 1);
}
.tranche.actif { flex-grow: 5; }
.tranche img { position: absolute; top: 0; left: 0; height: 100%; width: auto; max-width: none; aspect-ratio: 2 / 3; object-fit: cover; }
.tranche::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,.25), transparent 30%); pointer-events: none; transition: opacity .5s; }
.tranche.actif::after { opacity: 0; }
.legende {
  width: min(56vw, 820px); margin: 1.4rem auto 0; display: flex; justify-content: space-between; align-items: baseline; gap: 2rem;
  min-height: 2.6rem;
}
.legende-nom { font-family: var(--f-titre); text-transform: uppercase; font-size: 1.6rem; line-height: 1; }
.legende-txt { color: var(--gris); font-size: .92rem; text-align: right; max-width: 26rem; }
.legende.change > * { animation: leg .5s cubic-bezier(.2, .7, .2, 1); }
@keyframes leg { from { opacity: 0; transform: translateY(8px); } }

/* ---------- Savoir-faire ---------- */
.sf { padding-top: clamp(4rem, 10vh, 7rem); }
.sf-piste { height: 330vh; position: relative; margin-top: clamp(3rem, 7vh, 5rem); }
.sf-scene {
  position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden;
  display: grid; grid-template-columns: 1fr 1fr; padding: 5.5rem var(--marge) var(--marge); column-gap: var(--marge);
}
.sf-compteur { position: absolute; left: 50%; top: 5.6rem; transform: translateX(-50%); font-size: .72rem; display: flex; align-items: center; gap: .55em; letter-spacing: .05em; }
.sf-compteur .pt { width: 6px; height: 6px; border-radius: 50%; background: var(--blanc); }
.sf-affiches { position: relative; grid-column: 1; grid-row: 1 / span 2; }
.sf-aff {
  position: absolute; left: 50%; top: 50%; width: auto; height: min(78vh, 760px); max-width: none; aspect-ratio: 2 / 3;
  transform: translate(-50%, 120vh) rotate(14deg); will-change: transform;
  box-shadow: 0 30px 70px rgba(0,0,0,.6);
}
.sf-textes { position: relative; grid-column: 2; grid-row: 1; }
.sf-txt { position: absolute; left: 0; top: clamp(1rem, 6vh, 3.5rem); max-width: 34rem; opacity: 0; visibility: hidden; transition: opacity .5s ease, visibility .5s; }
.sf-txt.actif { opacity: 1; visibility: visible; }
.sf-txt > * { transform: translateY(22px); transition: transform .8s cubic-bezier(.2, .7, .2, 1); }
.sf-txt.actif > * { transform: none; }
.sf-txt.actif > :nth-child(2) { transition-delay: .06s; }
.sf-txt.actif > :nth-child(3) { transition-delay: .12s; }
.sf-chapeau { font-size: clamp(1.3rem, 1.9vw, 1.75rem); line-height: 1.18; margin-top: 1.4rem; max-width: 30rem; }
.sf-corps { font-size: .95rem; line-height: 1.5; margin-top: 1.6rem; max-width: 27rem; color: rgba(255,255,255,.82); }
.sf-onglets { grid-column: 2; grid-row: 2; align-self: end; border-top: 1px solid var(--bord); }
.sf-onglets li { border-bottom: 1px solid var(--bord); }
.sf-onglets button { display: flex; align-items: center; gap: .9rem; width: 100%; padding: .95rem 0; font-size: .85rem; color: rgba(255,255,255,.5); transition: color .3s; text-align: left; }
.sf-onglets svg { width: 9px; height: 9px; fill: currentColor; }
.sf-onglets button.actif, .sf-onglets button:hover { color: var(--blanc); }
.sf-onglets li:has(.actif) { border-bottom-color: var(--blanc); }
.sf-scene { grid-template-rows: 1fr auto; }

/* ---------- Journal ---------- */
.journal { background: var(--blanc); color: var(--noir); padding: clamp(6rem, 13vh, 9rem) var(--marge) clamp(5rem, 11vh, 8rem); }
.journal ::selection { background: var(--noir); color: var(--blanc); }
.journal-tete { display: flex; justify-content: space-between; align-items: flex-end; gap: 1.5rem; flex-wrap: wrap; }
.cartes { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--marge); margin-top: clamp(3rem, 7vh, 5rem); }
.carte-img { overflow: hidden; aspect-ratio: 3 / 2; background: #eee; }
.carte-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.1s cubic-bezier(.2, .7, .2, 1); }
.carte:hover .carte-img img { transform: scale(1.045); }
.carte-meta { display: flex; justify-content: space-between; margin-top: 1rem; font-size: .8rem; color: #666; border-bottom: 1px solid rgba(0,0,0,.15); padding-bottom: .7rem; }
.carte-titre { font-size: clamp(1.15rem, 1.5vw, 1.4rem); font-weight: 500; line-height: 1.2; margin-top: .9rem; max-width: 24rem; }

/* ---------- Mur de chiffres ---------- */
.mur { background: var(--blanc); color: var(--noir); padding: 2rem 0 clamp(4rem, 9vh, 6rem); overflow: hidden; }
.mur-ligne { display: flex; white-space: nowrap; will-change: transform; }
.mur-mot { display: inline-flex; align-items: flex-start; font-family: var(--f-titre); text-transform: uppercase; font-size: clamp(4.2rem, 10.6vw, 10.5rem); line-height: .93; margin-right: .32em; }
.mur-mot sup { font-family: var(--f-chiffre); font-size: max(.72rem, .085em); line-height: 1; margin: .55em .55em 0 0; letter-spacing: .02em; }

/* ---------- Avis ---------- */
.avis { padding: var(--marge); background: var(--noir); }
.avis-panneau { background: var(--tart); color: var(--noir); padding: clamp(1.4rem, 2.6vw, 2.4rem); min-height: min(88vh, 760px); display: flex; flex-direction: column; }
.avis-marques { display: flex; gap: clamp(1.4rem, 3vw, 2.6rem); align-items: center; flex-wrap: wrap; }
.avis-marques button { opacity: .38; transition: opacity .3s; font-size: 1.35rem; line-height: 1; }
.avis-marques button[aria-selected="true"], .avis-marques button:hover { opacity: 1; }
.m-ondine { font-family: var(--f-bouton); font-style: italic; font-size: 1.6rem !important; }
.m-mule { font-family: var(--f-titre); letter-spacing: .01em; }
.m-gravier { font-family: var(--f-bouton); font-style: italic; }
.m-basalte { font-weight: 500; letter-spacing: .3em; font-size: 1rem !important; }
.avis-corps { position: relative; flex: 1; margin-top: clamp(3rem, 8vh, 5rem); }
.avis-un { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 2rem; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility .6s; }
.avis-un.actif { opacity: 1; visibility: visible; }
.avis-un p { font-size: clamp(1.6rem, 3.3vw, 3.1rem); line-height: 1.1; letter-spacing: -.015em; max-width: 26ch; font-weight: 500; }
.avis-un.actif p { animation: monte .9s cubic-bezier(.2, .7, .2, 1); }
@keyframes monte { from { transform: translateY(18px); } }
.avis-un footer { display: flex; flex-direction: column; font-size: .95rem; }
.avis-un footer strong { font-weight: 500; }
.avis-barre { height: 2px; background: rgba(0,0,0,.18); margin-top: 1.6rem; }
.avis-barre span { display: block; height: 100%; width: 100%; background: var(--noir); transform-origin: left; transform: scaleX(0); }

/* ---------- Pied ---------- */
.pied { padding: clamp(3rem, 7vh, 5rem) var(--marge) 1.6rem; }
.pied-nom { display: flex; align-items: flex-end; font-family: var(--f-titre); text-transform: uppercase; line-height: 1; white-space: nowrap; font-size: 17vw; letter-spacing: -.012em; overflow: hidden; padding-top: .18em; margin-top: -.12em; margin-bottom: -.06em; }
.pied-nom > * { flex-shrink: 0; }
.pied-nom span { display: block; transform: translateY(102%); transition: transform 1.3s cubic-bezier(.2, .7, .1, 1); }
.pied-nom.vu span { transform: none; }
.pied-nom sup { font-family: var(--f-texte); font-size: .11em; line-height: 1; margin-left: .08em; margin-bottom: .05em; }
.pied-milieu { display: flex; justify-content: space-between; align-items: baseline; gap: 1.5rem; flex-wrap: wrap; margin-top: 1.6rem; }
.pied-nav { display: flex; gap: 1.3rem; font-size: clamp(1.15rem, 1.6vw, 1.45rem); flex-wrap: wrap; }
.pied-nav a:hover { color: var(--tart); }
.pied-bas { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: clamp(5rem, 16vh, 11rem); font-size: .74rem; color: rgba(255,255,255,.7); }
.pied-liens { display: flex; gap: 1.2rem; }
.pied-liens a:hover { color: var(--blanc); }

/* ---------- Tablette ---------- */
@media (max-width: 1024px) {
  .tranches { width: min(80vw, 760px); --h: min(48vw, 460px); }
  .legende { width: min(80vw, 760px); }
  .sf-aff { height: min(62vh, 640px); }
}

/* ---------- Téléphone ---------- */
@media (max-width: 767px) {
  .hd { grid-template-columns: 1fr auto; padding: 1rem var(--marge); }
  .hd-logo { font-size: 1.75rem; }
  .hd-nav, .hd-contact { display: none; }
  .hd-burger { display: block; }
  .hero-bas { flex-direction: column; align-items: flex-start; gap: 1.2rem; }
  .hero-phrase { font-size: .88rem; max-width: 20rem; }

  .tranches {
    width: auto; height: auto; margin: 3rem 0 0; padding: 0 var(--marge); gap: .8rem;
    overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; clip-path: none;
  }
  .tranches::-webkit-scrollbar { display: none; }
  .tranche { flex: 0 0 68vw; height: auto; aspect-ratio: 2 / 3; scroll-snap-align: center; }
  .tranche.actif { flex-grow: 0; }
  .tranche img { width: 100%; }
  .tranche::after { display: none; }
  .legende { width: auto; padding: 0 var(--marge); flex-direction: column; gap: .4rem; }
  .legende-txt { text-align: left; }

  .sf-piste { height: auto; }
  .sf-scene { position: static; height: auto; display: block; padding: 0 var(--marge); overflow: visible; }
  .sf-compteur, .sf-onglets { display: none; }
  .sf-affiches { display: contents; }
  .sf-textes { display: contents; }
  .sf-aff { position: relative; left: auto; top: auto; height: auto; width: 82%; margin: 3.5rem auto 2rem; transform: rotate(-3deg); }
  .sf-aff:nth-child(2) { transform: rotate(2.5deg); }
  .sf-txt { position: relative; top: 0; opacity: 1; visibility: visible; }
  .sf-txt > * { transform: none; }
  .sf-scene { display: flex; flex-direction: column; }
  .sf-aff:nth-child(1) { order: 1; } .sf-txt:nth-child(1) { order: 2; }
  .sf-aff:nth-child(2) { order: 3; } .sf-txt:nth-child(2) { order: 4; }
  .sf-aff:nth-child(3) { order: 5; } .sf-txt:nth-child(3) { order: 6; }
  .sf { padding-bottom: 5rem; }

  .cartes { grid-template-columns: 1fr; gap: 3rem; }
  .avis-panneau { min-height: 0; }
  .avis-corps { display: grid; }
  .avis-un { position: relative; inset: auto; grid-area: 1 / 1; }
  .pied-nom { font-size: 16.4vw; }
}

/* ---------- Moins d'animations ---------- */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
  .tranches { clip-path: none; }
  .pied-nom span { transform: none; }
}
````

### main.js
````js
/* Boîte Noire : comportements de la page.
   Geste principal : la pile d'affiches de l'ouverture, qui suit la souris et change d'affiche.
   Le reste suit le défilement sans à-coups. */
(() => {
  const html = document.documentElement;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactile = matchMedia('(hover: none), (pointer: coarse)').matches;
  const mobile = () => innerWidth < 768;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  const PROJETS = [
    { id: 'ondine', nom: 'Ondine', txt: 'Bains nordiques à Annecy : réservation des créneaux et carte cadeau en ligne', dos: ['#6dc9bc', '#fdf9c9'] },
    { id: 'ferraille', nom: 'Ferraille', txt: 'Salle de bloc à Lyon : planning des ouvertures de voies et abonnements', dos: ['#f4d02f', '#fa435b'] },
    { id: 'gravier', nom: 'Domaine Gravier', txt: 'Vigneron des Côtes-du-Rhône : une page par parcelle et vente au caveau', dos: ['#5a1a2b', '#efe7d6'] },
    { id: 'koen', nom: 'Kōen', txt: 'Bar à ramen : carte du jour mise à jour depuis le téléphone du chef', dos: ['#fa435b', '#f6f1ea'] },
    { id: 'mule', nom: 'Mule', txt: 'Vélos cargo montés à Grenoble : configurateur et essai à réserver', dos: ['#1f4d3a', '#fa435b'] },
    { id: 'archipel', nom: 'Archipel', txt: 'Architectes à Nantes : projets classés par terrain plutôt que par date', dos: ['#f7f7f5', '#9589d3'] },
    { id: 'sillage', nom: 'Sillage', txt: 'Voilerie à La Rochelle : devis de voile sur mesure en quatre questions', dos: ['#13214a', '#f19ec2'] },
    { id: 'pollen', nom: 'Pollen', txt: 'Miellerie des Cévennes : boutique en ligne et carte des ruchers', dos: ['#fdf3a6', '#2a1d05'] },
    { id: 'format', nom: 'Grand Format', txt: 'Imprimerie à Marseille : calcul du prix en direct selon papier et tirage', dos: ['#ffdce0', '#6dc9bc'] },
    { id: 'basalte', nom: 'Basalte', txt: 'Fonds de capital-risque : identité, site et rapports annuels', dos: ['#9589d3', '#fa435b'] },
  ];
  const src = (p) => `https://gabyaillet.github.io/port/projets/vitrine2/img/${p.id}.webp`;

  /* ---------- Défilement adouci, ordinateur seulement ---------- */
  let lenis = null;
  if (!tactile && !calme && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const cible = id === '#haut' ? document.body : document.querySelector(id);
      if (!cible) return;
      e.preventDefault();
      fermerMenu();
      if (lenis) lenis.scrollTo(id === '#haut' ? 0 : cible, { duration: 1.4 });
      else cible.scrollIntoView({ behavior: calme ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Menu téléphone ---------- */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  function fermerMenu() {
    if (!menu.classList.contains('ouvert')) return;
    menu.classList.remove('ouvert'); menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false'); burger.textContent = 'Menu';
    lenis && lenis.start();
  }
  burger.addEventListener('click', () => {
    if (menu.classList.contains('ouvert')) return fermerMenu();
    menu.classList.add('ouvert'); menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true'); burger.textContent = 'Fermer';
    lenis && lenis.stop();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerMenu(); });

  /* ---------- Préchargement des affiches ---------- */
  const images = PROJETS.map((p) => { const im = new Image(); im.decoding = 'async'; im.src = src(p); return im; });

  /* ---------- Ouverture : pile d'affiches ---------- */
  const hero = document.querySelector('.hero');
  const pile = document.getElementById('pile');
  const pileImg = document.getElementById('pile-img');
  const fond = document.getElementById('fond');
  const ctx = fond.getContext('2d', { alpha: false });
  let heroVisible = true;
  let courant = 0;
  const souris = { x: innerWidth / 2, y: innerHeight / 2, active: false };
  const pos = { x: innerWidth / 2, y: innerHeight / 2, r: -4 };

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = hero.getBoundingClientRect();
    souris.x = e.clientX - b.left; souris.y = e.clientY - b.top; souris.active = true;
  });
  hero.addEventListener('pointerleave', () => { souris.active = false; });

  function changerAffiche() {
    courant = (courant + 1) % PROJETS.length;
    const p = PROJETS[courant];
    pileImg.src = src(p);
  }

  // Fond : colonnes de blocs gris qui montent du bas comme un égaliseur,
  // franges rouge / vert / bleu décalées, flou léger, coins assombris.
  // Calculé sur une petite image (environ 320 px de large) puis agrandi par le navigateur.
  const FH = 180;
  let FW = 320;
  const gris = document.createElement('canvas');
  const gctx = gris.getContext('2d');
  const teinte = [0, 1, 2].map(() => document.createElement('canvas'));
  const tctx = teinte.map((c) => c.getContext('2d'));
  const NB_COL = 25;
  const hasard = (a, b, c) => { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x); };
  const phases = Array.from({ length: NB_COL }, (_, i) => [hasard(i, 1, 0) * 6.28, hasard(i, 2, 0) * 6.28, 0.6 + hasard(i, 3, 0) * 0.9]);
  function tailleFond() {
    FW = Math.round(FH * Math.max(0.5, hero.clientWidth / Math.max(1, hero.clientHeight)));
    for (const c of [fond, gris, ...teinte]) { c.width = FW; c.height = FH; }
  }
  tailleFond();
  addEventListener('resize', tailleFond);

  function dessinerFond(t) {
    const s = t / 1000;
    const cw = FW / NB_COL;
    const rh = FH / 34;                       // hauteur d'un bloc
    gctx.fillStyle = '#000'; gctx.fillRect(0, 0, FW, FH);
    const pas = Math.floor(s * 9);            // les blocs clignotent environ 9 fois par seconde
    for (let c = 0; c < NB_COL; c++) {
      const xc = (c + 0.5) / NB_COL;
      const [p1, p2, v] = phases[c];
      // grande colonne au centre, petit massif à gauche, presque rien à droite
      const env = Math.exp(-(((xc - 0.5) / 0.12) ** 2)) * 0.6
        + Math.exp(-(((xc - 0.25) / 0.16) ** 2)) * 0.3
        + Math.exp(-(((xc - 0.7) / 0.12) ** 2)) * 0.18 + 0.06;
      const n = 0.7 + 0.3 * Math.sin(s * v + p1) + 0.15 * Math.sin(s * v * 2.3 + p2);
      const haut = FH - env * n * FH * 0.95;
      const x = Math.round(c * cw);
      const w = Math.round((c + 1) * cw) - x;
      for (let y = FH - rh; y > haut - rh; y -= rh) {
        const r = Math.round(y / rh);
        const h1 = hasard(c, r, pas);
        if (h1 < 0.22) continue;                // trous noirs dans la colonne
        const prof = clamp((y - haut) / (FH - haut + 1), 0, 1);
        let lum = (0.12 + 0.88 * prof ** 1.1) * (0.35 + 0.65 * hasard(c, r, pas + 0.5));
        if (h1 > 0.985) lum = 1;                // un bloc qui s'allume d'un coup
        const g = Math.round(lum * 235);
        gctx.fillStyle = `rgb(${g},${g},${g})`;
        gctx.fillRect(x, Math.round(y), w, Math.ceil(rh));
        // fines lignes de balayage dans le bloc
        gctx.fillStyle = 'rgba(0,0,0,.45)';
        gctx.fillRect(x, Math.round(y + rh * 0.5), w, 1);
      }
      // petits traits isolés qui flottent au-dessus des colonnes
      if (hasard(c, 99, Math.floor(s * 2)) > 0.8) {
        const yy = haut - (0.05 + hasard(c, 98, Math.floor(s * 2)) * 0.25) * FH;
        gctx.fillStyle = 'rgba(200,200,200,.55)';
        gctx.fillRect(x, Math.round(yy), w, 1.5);
      }
    }
    // une copie par couleur, décalée : franges plus larges en bas
    const couleurs = ['#ff0000', '#00ff00', '#0000ff'];
    for (let k = 0; k < 3; k++) {
      const c = tctx[k];
      c.globalCompositeOperation = 'source-over';
      c.drawImage(gris, 0, 0);
      c.globalCompositeOperation = 'multiply';
      c.fillStyle = couleurs[k]; c.fillRect(0, 0, FW, FH);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.filter = 'none';
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, FW, FH);
    ctx.globalCompositeOperation = 'lighter';
    ctx.filter = 'blur(1.1px)';
    const bandes = [[0, 0.55, 0.6], [0.55, 0.8, 1.4], [0.8, 1, 2.6]];
    for (const [a0, a1, d] of bandes) {
      const y0 = Math.floor(a0 * FH), hb = Math.ceil((a1 - a0) * FH);
      ctx.drawImage(teinte[0], 0, y0, FW, hb, -d, y0, FW, hb);
      ctx.drawImage(teinte[1], 0, y0, FW, hb, 0, y0, FW, hb);
      ctx.drawImage(teinte[2], 0, y0, FW, hb, d, y0, FW, hb);
    }
    ctx.filter = 'none';
    ctx.globalCompositeOperation = 'source-over';
    // coins et haut assombris, le bas reste lumineux
    const v1 = ctx.createRadialGradient(FW * 0.5, FH * 1.05, FH * 0.15, FW * 0.5, FH * 0.9, FW * 0.7);
    v1.addColorStop(0, 'rgba(0,0,0,0)'); v1.addColorStop(1, 'rgba(0,0,0,.85)');
    ctx.fillStyle = v1; ctx.fillRect(0, 0, FW, FH);
  }

  let dernierFond = 0;
  let dernierChangement = 0;
  const RYTHME = 900;
  function boucleHero(t) {
    if (!heroVisible) return;
    const W = hero.clientWidth, H = hero.clientHeight;
    const pw = pile.offsetWidth, ph = pile.offsetHeight;
    let tx, ty;
    if (souris.active && !tactile) { tx = souris.x; ty = souris.y; }
    else { tx = W / 2 + Math.sin(t / 2400) * W * 0.015; ty = H / 2 + Math.cos(t / 3100) * H * 0.012 - (mobile() ? H * 0.06 : 0); }
    const vx = tx - pos.x;
    pos.x = lerp(pos.x, tx, 0.12);
    pos.y = lerp(pos.y, ty, 0.12);
    pos.r = lerp(pos.r, clamp(-5 + vx * 0.03, -16, 8), 0.1);
    pile.style.transform = `translate3d(${pos.x - pw / 2}px, ${pos.y - ph / 2}px, 0) rotate(${pos.r}deg)`;
    if (!calme && t - dernierChangement > RYTHME) { dernierChangement = t; changerAffiche(); }
    if (t - dernierFond > 40) { dernierFond = t; dessinerFond(calme ? 4000 : t); }
    requestAnimationFrame(boucleHero);
  }
  new IntersectionObserver(([e]) => {
    const avant = heroVisible;
    heroVisible = e.isIntersecting && !document.hidden;
    if (heroVisible && !avant) requestAnimationFrame(boucleHero);
  }).observe(hero);
  document.addEventListener('visibilitychange', () => {
    const v = !document.hidden && hero.getBoundingClientRect().bottom > 0;
    if (v && !heroVisible) { heroVisible = true; requestAnimationFrame(boucleHero); } else if (!v) heroVisible = false;
  });

  /* ---------- Projets : tranches ---------- */
  const tranches = document.getElementById('tranches');
  const legende = document.getElementById('legende');
  const legNom = document.getElementById('leg-nom');
  const legTxt = document.getElementById('leg-txt');
  let actif = -1;
  PROJETS.forEach((p, i) => {
    const d = document.createElement('a');
    d.className = 'tranche'; d.href = '#projets';
    d.setAttribute('aria-label', `${p.nom} : ${p.txt}`);
    d.innerHTML = `<img src="${src(p)}" alt="Affiche du projet ${p.nom}" width="720" height="1080" decoding="async">`;
    d.addEventListener('pointerenter', () => activer(i));
    d.addEventListener('focus', () => activer(i));
    d.addEventListener('click', (e) => { e.preventDefault(); activer(i); });
    tranches.appendChild(d);
  });
  const lesTranches = [...tranches.children];
  function activer(i) {
    if (i === actif) return;
    actif = i;
    lesTranches.forEach((t, k) => t.classList.toggle('actif', k === i));
    legNom.textContent = PROJETS[i].nom; legTxt.textContent = PROJETS[i].txt;
    legende.classList.remove('change'); void legende.offsetWidth; legende.classList.add('change');
  }
  activer(PROJETS.length - 1);
  // sur téléphone : la carte au centre du défilement horizontal donne la légende
  tranches.addEventListener('scroll', () => {
    if (!mobile()) return;
    const c = tranches.scrollLeft + tranches.clientWidth / 2;
    let best = 0, dist = Infinity;
    lesTranches.forEach((t, k) => { const m = t.offsetLeft + t.offsetWidth / 2; if (Math.abs(m - c) < dist) { dist = Math.abs(m - c); best = k; } });
    activer(best);
  }, { passive: true });
  if (mobile()) { activer(0); }

  /* ---------- Apparitions ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }), { threshold: 0.25 });
  // la rangée est masquée par clip-path : on observe la section, pas la rangée
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { tranches.classList.add('vu'); o.disconnect(); } }, { rootMargin: '0px 0px -30% 0px' }).observe(document.querySelector('.projets'));
  io.observe(document.getElementById('pied-nom'));

  /* ---------- Savoir-faire : section tenue ---------- */
  const piste = document.getElementById('sf-piste');
  const affiches = [...document.querySelectorAll('.sf-aff')];
  const textes = [...document.querySelectorAll('.sf-txt')];
  const onglets = [...document.querySelectorAll('#sf-onglets button')];
  const sfN = document.getElementById('sf-n');
  const ANGLES = [-4, 3.5, -2.5];
  let etape = -1;
  function majEtape(i) {
    if (i === etape) return;
    etape = i;
    textes.forEach((t, k) => t.classList.toggle('actif', k === i));
    onglets.forEach((b, k) => { b.classList.toggle('actif', k === i); b.setAttribute('aria-current', k === i ? 'step' : 'false'); });
    sfN.textContent = String(i + 1).padStart(2, '0');
  }
  function majSavoirFaire() {
    if (mobile()) { affiches.forEach((a) => (a.style.transform = '')); return; }
    const b = piste.getBoundingClientRect();
    const total = b.height - innerHeight;
    const p = clamp(-b.top / total, 0, 1) * 3;          // 0 → 3
    const vh = innerHeight;
    affiches.forEach((a, k) => {
      // chaque affiche monte du bas en se redressant ; la première est déjà là à l'arrivée
      const local = k === 0 ? clamp((-b.top + vh * 0.9) / (vh * 0.9), 0, 1) : clamp((p - k + 0.45) / 0.55, 0, 1);
      const e = 1 - Math.pow(1 - local, 3);
      const y = (1 - e) * vh * 1.15;
      const r = lerp(16 * (k % 2 ? -1 : 1), ANGLES[k], e);
      const recul = clamp(p - k - 0.6, 0, 1);            // l'affiche recouverte recule un peu
      a.style.transform = `translate(-50%, calc(-50% + ${y}px)) rotate(${r - recul * 2}deg) scale(${1 - recul * 0.06})`;
      a.style.filter = recul > 0 ? `brightness(${1 - recul * 0.45})` : '';
    });
    majEtape(clamp(Math.floor(p + 0.05), 0, 2));
  }
  onglets.forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    const haut = piste.getBoundingClientRect().top + scrollY;
    const y = haut + ((i + 0.35) / 3) * (piste.offsetHeight - innerHeight);
    lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: calme ? 'auto' : 'smooth' });
  }));
  majEtape(0);

  /* ---------- Mur de chiffres ---------- */
  const MOTS = [
    ['12', '12 ans'], ['340', 'projets'], ['(04)', 'Lyon'], ['0', 'modèle'], ['2', 'associés'],
    ['5', 'pays'], ['3', 'chats'], ['9', 'prix'], ['(01)', 'Paris'], ['1', 'vélo cargo'],
    ['48', 'heures'], ['7', 'personnes'], ['0', 'réunion le lundi'], ['14', 'rue Burdeau'],
  ];
  const lignes = [...document.querySelectorAll('.mur-ligne')];
  lignes.forEach((l, i) => {
    let h = '';
    for (let k = 0; k < 9; k++) {
      const [n, m] = MOTS[(i * 3 + k * 2) % MOTS.length];
      h += `<span class="mur-mot"><sup>${n}</sup>${m}</span>`;
    }
    l.innerHTML = h;
    l.setAttribute('aria-hidden', i ? 'true' : 'false');
  });
  const mur = document.querySelector('.mur');
  function majMur() {
    const b = mur.getBoundingClientRect();
    if (b.bottom < -50 || b.top > innerHeight + 50) return;
    const p = (innerHeight - b.top) / (innerHeight + b.height); // 0 → 1
    lignes.forEach((l, i) => {
      const v = +l.dataset.v;
      const max = l.scrollWidth - innerWidth;
      const x = v < 0 ? -p * max * 0.55 - (i * 37) % 200 : -(1 - p) * max * 0.55 - (i * 53) % 200;
      l.style.transform = `translate3d(${x}px,0,0)`;
    });
  }

  /* ---------- Avis ---------- */
  const marques = [...document.querySelectorAll('#avis-marques button')];
  const avis = [...document.querySelectorAll('.avis-un')];
  const barre = document.getElementById('avis-barre');
  const DUREE = 7000;
  let avisI = 0, avisT0 = performance.now(), avisVisible = false;
  function montrerAvis(i) {
    avisI = i; avisT0 = performance.now();
    avis.forEach((a, k) => a.classList.toggle('actif', k === i));
    marques.forEach((m, k) => { m.setAttribute('aria-selected', k === i ? 'true' : 'false'); m.tabIndex = k === i ? 0 : -1; });
  }
  marques.forEach((m, k) => m.addEventListener('click', () => montrerAvis(k)));
  montrerAvis(0);
  new IntersectionObserver(([e]) => { avisVisible = e.isIntersecting; avisT0 = performance.now(); }).observe(document.querySelector('.avis'));
  function majAvis(t) {
    if (!avisVisible || calme) return;
    const p = (t - avisT0) / DUREE;
    barre.style.transform = `scaleX(${clamp(p, 0, 1)})`;
    if (p >= 1) montrerAvis((avisI + 1) % avis.length);
  }

  /* ---------- En-tête : couleur selon la section dessous, se cache en descendant ---------- */
  const hd = document.getElementById('hd');
  const sections = [...document.querySelectorAll('[data-theme]')];
  let dernierY = scrollY;
  function majEntete() {
    const y = 36;
    let clair = false;
    for (const s of sections) { const b = s.getBoundingClientRect(); if (b.top <= y && b.bottom > y) { clair = s.dataset.theme === 'light'; break; } }
    hd.classList.toggle('clair', clair);
    const sy = scrollY;
    if (!menu.classList.contains('ouvert')) hd.classList.toggle('cache', sy > dernierY + 2 && sy > innerHeight * 0.8);
    if (sy < dernierY - 2) hd.classList.remove('cache');
    dernierY = sy;
  }

  /* ---------- Boucle commune liée au défilement ---------- */
  function tout(t) {
    majSavoirFaire();
    if (!calme) majMur();
    majEntete();
    majAvis(t);
    requestAnimationFrame(tout);
  }
  requestAnimationFrame(tout);
  if (calme) majMur();

  // le nom du pied de page remplit toute la largeur
  const piedNom = document.getElementById('pied-nom');
  function ajusterNom() {
    piedNom.style.fontSize = '100px';
    const w = [...piedNom.children].reduce((t, e) => t + e.getBoundingClientRect().width, 0) + parseFloat(getComputedStyle(piedNom.lastElementChild).marginLeft);
    const cs = getComputedStyle(piedNom);
    const dispo = piedNom.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    piedNom.style.fontSize = Math.floor(100 * dispo / w * 0.995) + 'px';
  }
  ajusterNom();
  document.fonts && document.fonts.ready.then(ajusterNom);

  addEventListener('resize', () => { majSavoirFaire(); majMur(); ajusterNom(); });

  /* ---------- Départ ---------- */
  const go = () => requestAnimationFrame(() => html.classList.add('pret'));
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
  requestAnimationFrame(boucleHero);
})();
````

## Check before you finish
- Open it at 390, 768, 1280 and 2000 px wide and scroll slowly from top to bottom: nothing overlaps, nothing jumps, nothing is empty.
- Check the console, the keyboard focus, and the page with reduced motion.
- Replace every placeholder (name, text, photos, links) before publishing.
