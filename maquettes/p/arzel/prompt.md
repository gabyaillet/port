# SOLÈNE ARZEL, film director portfolio: exact recreation prompt

Build a one-page portfolio for a fictional French film director and cinematographer, **Solène Arzel**. The idea that drives everything: **she chooses the aspect ratio before the story, so the page takes the shape of each film**. Six films, six real cinema formats (1.66, 9:16, 1.33, 1.85, 2.39, 2.76). As the visitor scrolls, one single film frame changes ratio, size and place; the page colour changes with it; a giant, very condensed Didone title is always cut by the edge of the frame: dark ink outside the picture, white inside it. The film itself is a live WebGL image that remembers its last second: under the cursor is the present, further away is the past.

It must feel like a printed film poster that moves. No cards, no rounded corners, no shadows, no gradients, no icons, no arrows, no numbering, no uppercase labels.

## 1. Deliverable and constraints
- One `index.html`, CSS and JS inline, no library, no build step. Raw WebGL2.
- All visible copy is in French, exactly as given in the code below.
- Native, continuous scrolling. Never lock, snap or hijack it.
- Must work inside a same-origin iframe, muted videos only.
- Zero console errors. No text may overlap another text from 360 to 2560 px wide.

## 2. Assets (use these exact URLs, they allow cross-origin use)
Base: `https://gabyaillet.github.io/port/maquettes/p/arzel/`

| Film | Desktop video | Phone video | Poster | Stills |
|---|---|---|---|---|
| Marée basse, 1.66 | `films/maree.mp4` 1620×976 | `films/maree-tel.mp4` | `plans/maree-0.webp` | `plans/maree-1.webp` to `-6` |
| Givre, 9:16 | `films/givre.mp4` 864×1536 | `films/givre-tel.mp4` | `plans/givre-0.webp` | `plans/givre-1.webp` to `-6` |
| Dernier étage, 1.33 | `films/etage.mp4` 1440×1080 | `films/etage-tel.mp4` | `plans/etage-0.webp` | `plans/etage-1.webp` to `-6` |
| Cheval blanc, 1.85 | `films/cheval.mp4` 1760×952 | `films/cheval-tel.mp4` | `plans/cheval-0.webp` | `plans/cheval-1.webp` to `-6` |
| Sous-sol, 2.39 | `films/soussol.mp4` 1920×804 | `films/soussol-tel.mp4` | `plans/soussol-0.webp` | `plans/soussol-1.webp` to `-6` |
| La Caravane, 2.76 | `films/caravane.mp4` 1920×696 | `films/caravane-tel.mp4` | `plans/caravane-0.webp` | `plans/caravane-1.webp` to `-6` |

Each video is a silent 9 to 10 s loop at 24 fps, edited from three shots. They are placeholders made from Mixkit footage: replace them with your own films, keeping the same ratios and file names.

## 3. Fonts (Google Fonts, SIL Open Font License)
- **Imbue**, variable, `opsz 10..100, wght 100..900`. Every large text. Always `font-variation-settings:"opsz" 100`, weight 260 (200 for the giant numerals and the e-mail, 560 for the selected film in the list).
- **Schibsted Grotesk**, variable 400 to 700. All small text. Declare it in CSS under the family name `Schibsted`.
Self-host both as woff2, `font-display:block` for Imbue. Titles are measured in JS, so wait for Imbue before the first layout.

## 4. Colours (page / ink)
Opening `#f3e0d8` / `#4a1024`. Marée basse `#d98d86` / `#3a0b1c`. Givre `#a6d9e3` / `#082f3f`. Dernier étage `#7d3a2e` / `#f8e4d6`. Cheval blanc `#c9b5cf` / `#26163a`. Sous-sol `#9c0f33` / `#ffd9da`. La Caravane `#dfa25f` / `#3d1a08`. After the films: opening colours again, then end credits on `#17070d` with `#f3e0d8`. Inside the frame, titles are always `#ffffff`.

## 5. Structure
1. `#piste`, a tall track (1.3 viewport heights per film) holding `#scene`, a sticky full-viewport stage. Layers from back to front: ink titles, WebGL canvas, white titles clipped to the frame with `clip-path: inset()`, an invisible button covering the frame, the small text block, the film sheet, the top bar.
2. Top bar: name (hidden on the opening), six little rectangles drawn at the real ratios that act as the film navigation (the current one is filled), three links.
3. `#apropos`: a large statement, a short biography, four prizes.
4. `#index`: the six titles on the left; on the right the six frames nested on one centre at equal area. Hovering a title thickens it and opens its still inside its own outline.
5. `#generique`: end credits in two columns, then the e-mail address set exactly as wide as the screen.

## 6. Composition of each state
Seven states: the opening plus six films. For each, a frame rectangle, one or two title lines placed by baseline, and a text block. Titles are sized from measured widths so they always cross an edge of the frame. Desktop and phone have separate compositions. `compose(i)` in the code is the source of truth; do not simplify it into one repeated layout.

- Opening: frame centred, name across the full width through its middle.
- Marée basse: frame bleeds off the right edge, title crosses its bottom edge.
- Givre: tall frame, title comes from the left, its last letter enters the picture.
- Dernier étage: frame bleeds off the left edge, two lines set right cross its right edge.
- Cheval blanc: centred frame, first line crosses the left edge, second line crosses the right edge lower down.
- Sous-sol: frame sits on the bottom of the screen, title crosses its top edge.
- La Caravane: widest frame at the top, title crosses its bottom edge.

## 7. Motion
- **Loading, 3 s**: a 2 px slit opens for 0.5 s, then the frame tries 9:16, 2.76, 1.33, 2.39 for 0.27 s each and settles on 1.66 by 1.85 s. The name rises letter by letter from 1.35 s to 2.85 s.
- **Between films** (driven by scroll, in the 22 % to 88 % part of each step, cubic in-out): the centre of the frame is interpolated linearly, width and height logarithmically. Page colour follows; ink colour flips between 44 % and 56 %. Old letters leave upwards one after the other and are gone at 54 %, new letters rise from 46 %.
- **The picture changes through a moving slit**: ahead of the slit the next film is only one column of pixels stretched sideways, behind it the film is resolved. The stretched band is at most 62 % wide, and direction alternates at each film.
- **Time memory**: the last 40 frames (22 on phones) are kept in a texture array. Pointer over the picture: delay = `smoothstep(.04,.85,distance)` × 38 frames, eased in and out. Fast scrolling adds a delay that grows across the width.
- **Opening a film**: click the frame or "Voir le film". The same frame travels to the head of the sheet in 1.05 s while titles fade, then the text rises. The sheet scrolls and the live film scrolls with it. "Film suivant" plays the slit transition into the next film, in its own format. Escape, "Fermer" and the browser's back button close it. Each film has its own URL hash.
- Stills open with a left-to-right `clip-path` in 1.1 s and scale from 1.16 to 1 in 1.5 s, `cubic-bezier(.16,1,.3,1)`.

## 8. Phone
Below 760 px, or when width/height is under 0.8: two-line titles, own compositions, lighter videos, 22 remembered frames, pixel ratio capped at 1.75 (1.5 on desktop). The text block sits at the bottom. In the list, the nested frames are above the titles and follow the scroll. Below 520 px of height, only the genre and the button remain.

## 9. Reduced motion
Posters instead of videos, no loading sequence, no time memory, instant opening and closing. Everything stays readable.

## 10. Acceptance checklist
- Every title is cut by a frame edge and changes colour exactly on that edge, at every scroll position.
- Each of the six frames has its true ratio when at rest.
- No two states share the same composition.
- Only the film on screen and its neighbour ever play.
- The cursor visibly holds the present while the rest of the picture lags.
- Closing a sheet brings the frame back to its place on the stage.
- No horizontal scroll at 360, 390, 768, 1024, 1280, 1440, 1920 and 2560 px.

## 11. Reference code
Use this code as it is. Add only the document head, the two `@font-face` rules and the favicon.

### CSS
```css
:root{--fond:#f3e0d8;--encre:#4a1024;--m:28px;--ease:cubic-bezier(.16,1,.3,1)}
*{box-sizing:border-box;margin:0}
html{background:var(--fond);-webkit-text-size-adjust:100%;scrollbar-color:var(--encre) var(--fond)}
body{font:400 clamp(15px,.84vw,23px)/1.45 Schibsted,system-ui,sans-serif;color:var(--encre);background:var(--fond);overflow-x:clip;-webkit-font-smoothing:antialiased}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
a{color:inherit}
ul,dl,dd{padding:0;list-style:none}
:focus-visible{outline:2px solid currentColor;outline-offset:5px}
.didot{font-family:Imbue,Didot,serif;font-variation-settings:"opsz" 100;font-weight:260;line-height:.86;letter-spacing:-.005em}
.vh{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}

/* ---------- la scène collée, pendant que la page défile ---------- */
#piste{position:relative}
#scene{color:var(--encre);position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:var(--fond);contain:strict}
#toile{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.titres{position:absolute;inset:0;pointer-events:none;color:var(--encre)}
.titres.dehors{z-index:1}.titres.dedans{z-index:4;color:#fff}
.titre{position:absolute;inset:0;visibility:hidden}
.titre .l{position:absolute;left:0;top:0;white-space:pre;line-height:1;padding:.12em .1em .16em;margin:-.12em -.1em -.16em;overflow:hidden;transform-origin:0 0}
.titre .c{display:inline-block;will-change:transform}
#cadre{position:absolute;left:0;top:0;z-index:5;cursor:pointer;background:none}
#cadre:focus-visible{outline-offset:-6px;outline-color:#fff}
.info{position:absolute;z-index:6;width:236px;visibility:hidden;opacity:0}
.info h2{font:inherit;font-weight:700}
.info p{margin-top:8px}@media (hover:none),(max-width:1240px),(max-height:740px){.aide{display:none}}
.voir{display:inline-block;margin-top:14px;padding:11px 18px 12px;min-height:44px;font-weight:700;background:var(--encre);color:var(--fond);transition:background-size .5s var(--ease),color .3s;background-image:linear-gradient(var(--fond),var(--fond));background-repeat:no-repeat;background-size:100% 0;background-position:0 100%;box-shadow:inset 0 0 0 1.5px var(--encre)}
@media (hover:hover){.voir:hover{background-size:100% 100%;color:var(--encre)}}
.voir:active{transform:translateY(1px)}

/* ---------- barre du haut ---------- */
#haut{position:absolute;z-index:20;left:0;right:0;top:0;height:64px;padding:0 var(--m);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;pointer-events:none;color:var(--encre)}
#haut>*{pointer-events:auto}
#haut .nom{justify-self:start;font-weight:700;text-decoration:none;opacity:0;transition:opacity .4s}
#haut.nomme .nom{opacity:1}
#haut nav{justify-self:end;display:flex;gap:26px}
#haut nav a{text-decoration:none;font-weight:500;padding:12px 0;background:linear-gradient(currentColor,currentColor) no-repeat 0 calc(100% - 10px)/0 1.5px;transition:background-size .4s var(--ease)}
@media (hover:hover){#haut nav a:hover{background-size:100% 1.5px}}
#formats{display:flex;align-items:center;gap:9px;height:44px}
#formats button{height:44px;display:grid;place-items:center;padding:0 4px}
#formats i{display:block;height:var(--h);width:var(--l);box-shadow:inset 0 0 0 1.5px currentColor;background:linear-gradient(currentColor,currentColor) no-repeat 50% 100%/100% 0;transition:background-size .5s var(--ease),transform .4s var(--ease)}
#formats [aria-current=true] i{background-size:100% 100%}
@media (hover:hover){#formats button:hover i{transform:scale(1.18)}}
.fiche-ouverte #haut nav,.fiche-ouverte #haut .nom{visibility:hidden}

@media (max-height:520px){.info p{display:none}.voir{margin-top:8px}}

/* ---------- la fiche d'un film ---------- */
#fiche{position:absolute;inset:0;z-index:7;overflow-y:auto;overflow-x:clip;visibility:hidden;overscroll-behavior:contain}
#fiche.la{visibility:visible}
#fiche .place{margin:76px auto 0;pointer-events:none}
#fiche .corps{padding:0 var(--m) 0;opacity:0;transform:translateY(46px);transition:opacity .35s,transform .35s}
#fiche.lue .corps{opacity:1;transform:none;transition:opacity .8s .1s,transform 1.1s var(--ease)}
#fiche h2{font-size:clamp(92px,23vw,430px);margin:.1em 0 .16em -.02em;white-space:nowrap}
#fiche .deux{display:grid;grid-template-columns:repeat(12,1fr);gap:28px 24px;align-items:start}
#fiche .recit{grid-column:1/8;font-size:clamp(20px,1.75vw,29px);line-height:1.32;text-wrap:pretty;max-width:34em}
#fiche .recit p+p{margin-top:.8em}
#fiche .tech{grid-column:9/13}
.tech div{display:grid;grid-template-columns:104px 1fr;padding:9px 0;border-top:1.5px solid}
.tech div:last-child{border-bottom:1.5px solid}
.tech dt{opacity:.75}.tech dd{font-weight:500}
.pourquoi{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;margin:clamp(90px,12vw,190px) 0;align-items:end}
.pourquoi strong{grid-column:1/7;font-size:clamp(150px,27vw,520px);line-height:.72;font-weight:200}
.pourquoi p{grid-column:8/12;font-size:clamp(18px,1.4vw,22px);line-height:1.4;text-wrap:pretty}
.plans{display:grid;grid-template-columns:repeat(12,1fr);gap:clamp(24px,4.500vw,72px) 24px;align-items:start}
.plans figure{overflow:hidden}
.plans .im{overflow:hidden;background:color-mix(in srgb,var(--encre) 18%,transparent)}
.plans img{display:block;width:100%;height:auto;aspect-ratio:var(--r)}
.plans figcaption{margin-top:9px;font-size:14px}
.plans figure:nth-child(1){grid-column:1/13}.plans figure:nth-child(2){grid-column:1/6}.plans figure:nth-child(3){grid-column:7/13;margin-top:8vw}.plans figure:nth-child(4){grid-column:3/11}.plans figure:nth-child(5){grid-column:8/13}
.plans.haute figure:nth-child(1){grid-column:1/6}.plans.haute figure:nth-child(2){grid-column:7/10;margin-top:14vw}.plans.haute figure:nth-child(3){grid-column:10/13}.plans.haute figure:nth-child(4){grid-column:2/5}.plans.haute figure:nth-child(5){grid-column:6/12;margin-top:-12vw}
.suivant{display:block;width:100%;margin-top:clamp(90px,12vw,190px);padding:26px 0 44px;border-top:1.5px solid}
.suivant b{display:block;font-size:clamp(84px,17vw,320px);margin-top:.08em;white-space:nowrap;transition:font-weight .5s var(--ease)}
@media (hover:hover){.suivant:hover b{font-weight:520}}
#fermer{position:absolute;z-index:21;right:calc(var(--m) - 14px);top:10px;padding:0 14px;height:44px;font-weight:700;background:var(--fond);visibility:hidden;opacity:0;transition:opacity .3s}
.fiche-ouverte #fermer{visibility:visible;opacity:1}

/* ---------- après les films ---------- */
.papier{position:relative;z-index:2;background:#f3e0d8;color:#4a1024;--fond:#f3e0d8;--encre:#4a1024}
#apropos{padding:clamp(110px,15vw,240px) var(--m) clamp(100px,13vw,210px)}
#apropos .dit{font-size:clamp(50px,8.300vw,158px);line-height:.94;max-width:11.500em;text-wrap:balance;letter-spacing:0}
#apropos .deux{display:grid;grid-template-columns:repeat(12,1fr);gap:40px 24px;margin-top:clamp(60px,8vw,130px)}
#apropos .bio{grid-column:4/9;font-size:clamp(18px,1.400vw,22px);line-height:1.45}
#apropos .bio p+p{margin-top:1em}
#apropos .prix{grid-column:9/13}
.prix li{padding:9px 0;border-top:1.500px solid;display:grid;grid-template-columns:56px 1fr}.prix li:last-child{border-bottom:1.500px solid}
#index{padding:0 var(--m) clamp(100px,13vw,210px);display:grid;grid-template-columns:repeat(12,1fr);gap:24px;align-items:center}
#index ul{grid-column:1/7}
#index li button{display:flex;align-items:baseline;gap:18px;width:100%;padding:2px 0 6px}
#index li b{font-size:clamp(62px,8.600vw,160px);line-height:.98;transition:font-weight .5s var(--ease)}
#index li small{font-size:14px;white-space:nowrap}
#index li button.vu b{font-weight:560}
.gigogne{grid-column:7/13;position:relative;aspect-ratio:1;width:100%}
.gigogne span{position:absolute;left:50%;top:50%;width:var(--w);aspect-ratio:var(--r);transform:translate(-50%,-50%);box-shadow:0 0 0 1.500px #4a1024;transition:box-shadow .3s}
.gigogne img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 50%);transition:clip-path .8s var(--ease)}
.gigogne .vu{z-index:2}.gigogne .vu img{clip-path:inset(0)}
.gigogne .vignette{display:none}

/* ---------- générique de fin ---------- */
#generique{background:#17070d;color:#f3e0d8;--encre:#f3e0d8;--fond:#17070d;padding:clamp(110px,14vw,220px) var(--m) 34px;text-align:center;overflow:hidden}
#generique h2{font-size:clamp(72px,9vw,170px)}
.roule{display:grid;gap:30px;margin:clamp(60px,8vw,130px) auto;max-width:860px}
.roule div{display:grid;grid-template-columns:1fr 1fr;gap:26px;font-size:clamp(17px,1.500vw,22px);line-height:1.35}
.roule dt{text-align:right;opacity:.72}.roule dd{text-align:left;font-weight:500}
#ecrire{display:block;text-decoration:none;white-space:nowrap;font-size:13.600vw;line-height:1;margin:clamp(60px,9vw,150px) calc(var(--m)*-1) 0;font-weight:200;transition:font-weight .6s var(--ease)}
@media (hover:hover){#ecrire:hover{font-weight:420}}
.pied{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-top:clamp(40px,5vw,80px);font-size:14px}

@media (max-width:760px){
:root{--m:18px}
#haut{height:58px;grid-template-columns:1fr auto}
#haut nav a:first-child,#haut nav a:nth-child(2){display:none}
#haut nav{gap:0}
#formats{gap:3px;order:-1;margin-left:-4px;transform-origin:0 50%}
#formats button{padding:0 4px}
#haut .nom{display:none}
.tel .aide{display:none}
#fiche .place{margin-top:62px}
#fiche h2{font-size:min(30vw,132px);margin:.2em 0 .22em}
#fiche .recit,#fiche .tech{grid-column:1/13}
.pourquoi{margin:84px 0;align-items:start;gap:20px}.pourquoi strong{grid-column:1/13;font-size:58vw}.pourquoi p{grid-column:3/13}
.plans figure:nth-child(1),.plans figure:nth-child(3),.plans figure:nth-child(4){grid-column:1/13;margin-top:0}.plans figure:nth-child(2){grid-column:1/11}.plans figure:nth-child(5){grid-column:3/13}
.plans.haute figure:nth-child(1){grid-column:1/11}.plans.haute figure:nth-child(2){grid-column:1/7;margin-top:14vw}.plans.haute figure:nth-child(3){grid-column:7/13}.plans.haute figure:nth-child(4){grid-column:1/6;margin-top:0}.plans.haute figure:nth-child(5){grid-column:6/13;margin-top:12vw}
#apropos .bio{grid-column:1/13}#apropos .prix{grid-column:1/13}
#apropos .dit{font-size:15.500vw}
#index{display:flex;flex-direction:column-reverse;align-items:stretch;gap:34px}.gigogne{margin:0 auto;max-width:360px}
#index li button{justify-content:space-between}
#index li b{font-size:19vw}
.roule div{gap:16px}
#fermer{top:7px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01s!important;transition-delay:0s!important}}
```

### Body markup
```html
<main>
<h1 class="vh">Solène Arzel, réalisatrice et cheffe opératrice</h1>
<div id="piste"><div id="scene">
<header id="haut"><a class="nom" href="#">Solène Arzel</a><div id="formats" role="group" aria-label="Aller à un film par son format"></div><nav aria-label="Principal"><a href="#index">Films</a><a href="#apropos">À propos</a><a href="#generique">Écrire</a></nav></header>
<div class="titres dehors didot" aria-hidden="true"></div>
<canvas id="toile" aria-hidden="true"></canvas>
<div class="titres dedans didot" aria-hidden="true"></div>
<button id="cadre" aria-label="Ouvrir le film"></button>
<div id="infos"></div>
<div id="fiche" role="dialog" aria-modal="true" aria-labelledby="fiche-titre" tabindex="-1"></div>
<button id="fermer">Fermer</button>
</div></div>

<section id="apropos" class="papier">
<p class="dit didot">Je choisis le format avant l'histoire. Un désert ne tient pas dans un carré, un visage n'a rien à faire de la largeur.</p>
<div class="deux"><div class="bio"><p>Solène Arzel réalise et cadre ses films elle-même. Elle a commencé comme pointeuse sur des documentaires en mer, d'où une préférence pour les tournages courts, les équipes de six personnes et la lumière qui ne se rattrape pas.</p><p>Elle travaille entre Douarnenez et Paris, en fiction, en clip et en publicité. Elle aime qu'on l'appelle avant l'écriture, quand le film n'est encore qu'une forme.</p></div>
<ul class="prix"><li><span>2025</span><span>Marée basse, prix de l'image, Festival des Deux Rives</span></li><li><span>2024</span><span>Dernier étage, meilleur film de danse, Nuits du Court</span></li><li><span>2024</span><span>Sous-sol, clip de l'année, Grand Écart</span></li><li><span>2023</span><span>La Caravane, sélection, Rencontres du Large</span></li></ul></div>
</section>
<section id="index" class="papier" aria-label="Tous les films"><ul></ul><div class="gigogne" aria-hidden="true"></div></section>
<section id="generique" class="papier">
<h2 class="didot">Avec, par ordre d'apparition</h2>
<dl class="roule"><div><dt>Réalisation et image</dt><dd>Solène Arzel</dd></div><div><dt>Assistant caméra</dt><dd>Yann Le Goff</dd></div><div><dt>Lumière</dt><dd>Maud Tessier<br>Idriss Kone</dd></div><div><dt>Montage</dt><dd>Clara Vidal</dd></div><div><dt>Étalonnage</dt><dd>Studio Pénombre</dd></div><div><dt>Production</dt><dd>Les Films du Môle</dd></div><div><dt>Et dans le rôle du prochain film</dt><dd>le vôtre</dd></div></dl>
<a id="ecrire" class="didot" href="mailto:solene@arzel.example">solene@arzel.example</a>
<div class="pied"><span>Douarnenez et Paris</span><span>Disponible à partir de mars 2027</span><a href="#">Revoir depuis le début</a></div>
</section>
</main>
```

### JavaScript (at the end of the body)
```js
/* ================= les films ================= */
const FILMS=[
{k:'maree',nom:'Marée basse',l:['Marée','basse'],r:1.66,fmt:'1,66',an:2025,fond:'#d98d86',encre:'#3a0b1c',genre:'Court métrage, 14 min',pitch:'Une femme attend que la mer lui rende le chemin de l\'île.',recit:['Deux fois par mois, la mer découvre un banc de sable et l\'île redevient une presqu\'île. Anaïs a quarante minutes pour traverser, dire ce qu\'elle est venue dire, et revenir.','Le film dure le temps de la marée. On a tourné quatre soirs de suite, une seule prise par soir.'],pourquoi:'Un peu plus large qu\'un tableau, pas encore un panorama. Assez de mer pour s\'inquiéter, assez peu pour garder quelqu\'un dedans.',tech:[['Durée','14 minutes'],['Tournage','4 soirs, entre 20 h 50 et 21 h 30'],['Objectifs','25 et 50 mm'],['Lumière','Naturelle'],['Avec','Anaïs Morel']],leg:['Le chemin, second soir','Avant la descente','Plage nord','Anaïs Morel','Vingt minutes de plus que prévu']},
{k:'givre',nom:'Givre',l:['Givre'],r:9/16,fmt:'9:16',an:2025,fond:'#a6d9e3',encre:'#082f3f',genre:'Film de mode, 2 min',pitch:'Une robe d\'hiver, une seule personne, un écran tenu dans la main.',recit:['Une maison de maille voulait un film pour le téléphone, pas un film recadré pour le téléphone. On a donc couché la caméra et construit un décor de deux mètres de large.','Tout est fait au tournage : le bleu vient de la lumière, le givre est du sel posé au pinceau.'],pourquoi:'Un corps debout est vertical. Le format du téléphone est aussi celui des portraits en pied, il suffisait de le prendre au sérieux.',tech:[['Durée','2 minutes'],['Tournage','1 jour, en studio'],['Objectifs','85 mm, caméra couchée'],['Lumière','Tubes et sel'],['Avec','Lena Ostrova']],leg:['Le sel tient trois minutes','Rideau de pluie','Le collier','Gros plan','Répétition des mains']},
{k:'etage',nom:'Dernier étage',l:['Dernier','étage'],r:4/3,fmt:'1,33',an:2024,fond:'#7d3a2e',encre:'#f8e4d6',genre:'Film de danse, 9 min',pitch:'Un entrepôt avant travaux, une danseuse, le soleil par les fenêtres.',recit:['L\'immeuble devait être vidé le lundi. Noor a dansé le samedi et le dimanche, sans musique, en suivant les carrés de lumière qui avançaient sur le sol.','La chorégraphie est réglée sur le soleil. Quand il passe derrière le dernier pilier, le film s\'arrête.'],pourquoi:'Le format des films muets. Presque carré, il donne autant de place au plafond qu\'au sol, et une danseuse a besoin des deux.',tech:[['Durée','9 minutes'],['Tournage','2 jours'],['Objectifs','35 mm'],['Lumière','Soleil et fumée'],['Danse','Noor Hadid']],leg:['Entre deux piliers','Dimanche, 15 h 10','La salle entière','Première prise','Le dernier carré de lumière']},
{k:'cheval',nom:'Cheval blanc',l:['Cheval','blanc'],r:1.85,fmt:'1,85',an:2024,fond:'#c9b5cf',encre:'#26163a',genre:'Documentaire, 26 min',pitch:'Il dresse des chevaux qu\'il ne garde jamais plus d\'un été.',recit:['Mateo reçoit des chevaux difficiles en juin et les rend en septembre. Il leur parle peu, à nous encore moins. On a filmé tout l\'été depuis la clôture.','Le film suit le dernier de la saison, un cheval blanc qui ne veut pas partir.'],pourquoi:'La taille exacte d\'un cheval et de son cavalier, de profil, avec un peu de ciel devant eux pour savoir où ils regardent.',tech:[['Durée','26 minutes'],['Tournage','11 semaines'],['Objectifs','40 et 100 mm'],['Lumière','Aube et fin de jour'],['Avec','Mateo Ruiz']],leg:['Huitième semaine','Mateo, après le repas','Première sortie','Le retour','Il ne regarde jamais la caméra']},
{k:'soussol',nom:'Sous-sol',l:['Sous-','sol'],l1:['Sous-sol'],r:2.39,fmt:'2,39',an:2024,fond:'#9c0f33',encre:'#ffd9da',genre:'Clip, 4 min',pitch:'Elle est descendue chercher sa voiture. La chanson l\'attendait.',recit:['Un parking, une chanson de quatre minutes, un seul néon qui fonctionne. Le groupe voulait un clip de route ; il n\'y avait pas de budget pour la route.','La voiture ne démarre jamais. Tout ce qui bouge, c\'est la lumière.'],pourquoi:'Le format des grands films de route, enfermé dans un parking bas de plafond. La largeur fait tout le voyage.',tech:[['Durée','4 minutes'],['Tournage','2 nuits'],['Objectifs','Anamorphiques, 40 mm'],['Lumière','Un néon, deux feux arrière'],['Musique','Vera Kline']],leg:['Feu arrière','Troisième couplet','Niveau moins trois','Prise 9','La fin, avant la fin']},
{k:'caravane',nom:'La Caravane',l:['La','Caravane'],l1:['La Caravane'],r:2.76,fmt:'2,76',an:2023,fond:'#dfa25f',encre:'#3d1a08',genre:'Court métrage, 18 min',pitch:'Trois jours derrière des bêtes qui connaissent la route mieux que nous.',recit:['On devait raconter l\'histoire d\'un guide. Le guide a pris de l\'avance, on a suivi les dromadaires, et le film a changé de sujet.','Il n\'y a presque pas de dialogues. On entend les pas, le vent, et quelqu\'un qui demande si c\'est encore loin.'],pourquoi:'Le plus large de tous. Une bête entre par un bord et met huit secondes à sortir par l\'autre : c\'est cette durée-là que je voulais montrer.',tech:[['Durée','18 minutes'],['Tournage','3 jours, à pied'],['Objectifs','50 mm, un seul'],['Lumière','Naturelle'],['Avec','Personne, ou presque']],leg:['Le sable change de couleur à 17 h','Ils passent','Bivouac','Le retardataire','L\'ouverture du film']}];
const ETATS=[{f:0,fond:'#f3e0d8',encre:'#4a1024',l:['Solène','Arzel'],l1:['Solène Arzel']},...FILMS.map((x,i)=>({f:i,fond:x.fond,encre:x.encre,l:x.l,l1:x.l1}))],NB=ETATS.length;
const $=s=>document.querySelector(s),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,4);
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const scene=$('#scene'),piste=$('#piste'),cadre=$('#cadre'),fiche=$('#fiche'),haut=$('#haut'),racine=document.documentElement;
let W=0,H=0,tel=false,m=28;

/* ================= la page se compose autour du format =================
   chaque état : le rectangle du film, la place de chaque ligne du titre (ligne de base), la place du texte */
const large=(s,t)=>largeurs[s]*t/100;let largeurs={},asc=.9;
function compose(i){const E=ETATS[i],F=FILMS[E.f],r=F.r,L=tel||!E.l1?E.l:E.l1,B=W-2*m;let R,T=[],I;
 const cadreMax=(w,h)=>{const l=Math.min(w,h*r);return[l,l/r]},ligne=(s,w,hmax)=>Math.min(w/largeurs[s]*100,hmax);
 if(!tel){const y0=72,k=clamp(W*.0084,15,23)/15,bas=court=>H-m-(H<=520?78:court)*k;let w,h,s;
  if(i==0){[w,h]=cadreMax(B*.66,H*.62);s=ligne(L[0],B,H*.98);const b=H*.5+s*.33;R=[(W-w)/2,H*.5-h/2,w,h];T=[[(W-large(L[0],s))/2,b,s]];I=[m,H<=520?H-m-14:bas(156),bas(156)<H*.5+h/2+10&&H>520?R[0]-m-14:1e3]}
  if(i==1){s=ligne('Marée basse',B*.74,H*.62);[w,h]=cadreMax(W-m-270,H-m-6-s*.36-y0);R=[W-w,y0,w,h];const t2=large('Marée',s),y=Math.min(H-m-6,y0+h+s*.36);T=[[m,y,s],[m+t2+s*.2,y,s]];I=[m,y0+10]}
  if(i==2){[w,h]=cadreMax(W*.40,H-y0-m);R=[W*.60-w*.38,y0,w,h];s=ligne('Givre',R[0]-m+w*.44,H*1.02);T=[[m,H*.54+s*.36,s]];I=[R[0]+w+26,y0+4]}
  if(i==3){[w,h]=cadreMax(W*.58,H-y0-m);R=[0,H-m-h,w,h];s=Math.min(ligne('Dernier',W-m-w*.80,H*.50),ligne('étage',W-m-w*.80,H*.5),(bas(156)-y0-8)/1.54);const y=Math.max(y0+s*.74,H*.41);T=[[W-m-large('Dernier',s),y,s],[W-m-large('étage',s),y+s*.80,s]];I=[w+26,bas(150)]}
  if(i==4){[w,h]=cadreMax(W*.60,H*.66);R=[(W-w)/2,H*.5-h/2+18,w,h];s=Math.min(ligne('Cheval',W*.40,H*.56),ligne('blanc',W*.40,H*.56));T=[[m,R[1]+s*.60,s],[W-m-large('blanc',s),R[1]+h+s*.10,s]];I=[m,Math.min(bas(150),R[1]+s*.60+34),R[0]-m-14]}
  if(i==5){[w,h]=cadreMax(W,H*.70);R=[(W-w)/2,H-h,w,h];s=ligne('Sous-sol',W*.62,(H-h-y0+h*.24)/.72);T=[[W-m-large('Sous-sol',s),R[1]+h*.24,s]];I=[m,y0+4]}
  if(i==6){[w,h]=cadreMax(W,Math.min(H*.62,bas(150)-22-y0));R=[(W-w)/2,y0,w,h];s=ligne('La Caravane',B*.80,H*.66);const y=Math.min(H-m-6,y0+h+s*.46);T=[[W-m-large('La Caravane',s),y,s]];I=[m,Math.max(y0+h+22,Math.min(bas(150),y0+h+24))];if(large('La Caravane',s)>W-2*m-270){s=ligne('La Caravane',W-2*m-270,H*.66);T=[[W-m-large('La Caravane',s),Math.min(H-m-6,y0+h+s*.46),s]]}}
 }else{const y0=60;let w,h,s,s2;const bas=H-164;
  if(i==0){[w,h]=cadreMax(W,H*.3);s=Math.min(ligne('Solène',B,H*.34),ligne('Arzel',B,H*.34));const y=H*.41;R=[W-w,H*.42-h*.5,w,h];T=[[m,y-2,s],[W-m-large('Arzel',s),y+s*.80,s]];I=[m,H-120]}
  if(i==1){[w,h]=cadreMax(W-m*2.500,H*.36);R=[W-w,y0+8,w,h];s=Math.min(ligne('Marée',B,H*.27),ligne('basse',B,H*.27));T=[[m,R[1]+h+s*.42,s],[W-m-large('basse',s),R[1]+h+s*1.22,s]];I=[m,bas]}
  if(i==2){[w,h]=cadreMax(W*.74,H*.62);R=[W-w,y0+8,w,h];s=ligne('Givre',B,H*.40);T=[[m,R[1]+h+s*.20,s]];I=[m,bas]}
  if(i==3){[w,h]=cadreMax(W-m*2,H*.36);R=[0,y0+8,w,h];s=Math.min(ligne('Dernier',B,H*.27),ligne('étage',B,H*.27));T=[[W-m-large('Dernier',s),R[1]+h+s*.38,s],[m,R[1]+h+s*1.20,s]];I=[m,bas]}
  if(i==4){[w,h]=cadreMax(W,H*.32);s=Math.min(ligne('Cheval',B,H*.27),ligne('blanc',B,H*.27));R=[0,y0+s*.62,w,h];T=[[m,y0+s*.80,s],[W-m-large('blanc',s),R[1]+h+s*.50,s]];I=[m,bas]}
  if(i==5){[w,h]=cadreMax(W,H*.3);s=Math.min(ligne('Sous-',B,H*.29),ligne('sol',B,H*.29));R=[0,y0+s*.86,w,h];T=[[m,y0+s*.98,s],[W-m-large('sol',s),R[1]+h+s*.52,s]];I=[m,bas]}
  if(i==6){[w,h]=cadreMax(W,H*.3);s2=ligne('Caravane',B,H*.30);s=s2;R=[0,y0+s*.62,w,h];T=[[m,y0+s*.78,s],[m,R[1]+h+s*.62,s2]];I=[m,bas]}
  if(i>=4){const haut=T[0][1]-T[0][2]*.74-y0,basT=bas-14-T[1][1],d=Math.max(0,(basT-haut)/2);R[1]+=d;T[0][1]+=d;T[1][1]+=d}
 }
 return{R,T,I,L}}

/* ================= titres : une copie dehors, une copie dedans, découpée par le cadre ================= */
const poses=[];const couches=['.dehors','.dedans'].map(s=>$('.titres'+s));
function construitTitres(){for(const c of couches){c.innerHTML='';ETATS.forEach((E,i)=>{const L=tel||!E.l1?E.l:E.l1,d=document.createElement('div');d.className='titre';d.innerHTML=L.map(t=>`<span class="l">${[...t].map(x=>`<span class="c">${x==' '?'&nbsp;':x}</span>`).join('')}</span>`).join('');c.append(d)})}}
function mesure(){const s=document.createElement('span');s.className='didot';s.style.cssText='position:absolute;visibility:hidden;white-space:pre;font-size:100px;line-height:1;letter-spacing:0';document.body.append(s);for(const t of new Set(ETATS.flatMap(E=>[...E.l,...(E.l1||[])]).concat(FILMS.map(F=>F.nom)))){s.innerHTML=[...t].map(x=>`<span style="display:inline-block">${x==' '?'&nbsp;':x}</span>`).join('');largeurs[t]=s.getBoundingClientRect().width}const b=document.createElement('i');b.style.cssText='display:inline-block;width:1px;height:0';s.append(b);asc=(b.getBoundingClientRect().bottom-s.getBoundingClientRect().top)/100;s.remove()}
function placeTitres(){ETATS.forEach((E,i)=>{const P=poses[i]=compose(i);for(const c of couches){const L=c.children[i].children;P.T.forEach((t,j)=>{L[j].style.fontSize=t[2]+'px';L[j].style.left=t[0]+'px';L[j].style.top=t[1]-asc*t[2]+'px'})}const inf=$('#infos').children[i];inf.style.left=P.I[0]+'px';inf.style.top=P.I[1]+'px';if(tel)inf.style.width=Math.min(W-2*m,430)+'px';else inf.style.width=Math.min(P.I[2]||1e3,W-P.I[0]-m,15.8*clamp(W*.0084,15,23))+'px'})}
/* t : -1 pas encore entré, 0 en place, 1 sorti */
const dernier=[];
function bouge(i,t){const v=Math.abs(t)<.999;if(dernier[i]===t)return;dernier[i]=t;for(const c of couches){const d=c.children[i];d.style.visibility=v?'visible':'hidden';if(!v)continue;const cs=d.querySelectorAll('.c'),n=cs.length;cs.forEach((e,j)=>{const r=(t>0?j:n-1-j)/n*.45,q=io(clamp((Math.abs(t)-r)/.55));e.style.transform=q?`translateY(${(t>0?-1:1)*q*112}%)`:'none'})}
 const inf=$('#infos').children[i],o=clamp(1-Math.abs(t)*3.2);inf.style.opacity=o;inf.style.visibility=o>.01&&!ouverte?'visible':'hidden'}

/* ================= l'image et son retard : tout le rendu tient dans ce shader ================= */
const cv=$('#toile'),gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});
const VS='#version 300 es\nin vec2 p;out vec2 v;uniform vec4 R;void main(){v=p*.5+.5;v.y=1.-v.y;vec2 q=R.xy+v*R.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}';
const FS=`#version 300 es
precision highp float;precision highp sampler2DArray;
in vec2 v;out vec4 o;
uniform sampler2D A,B;uniform sampler2DArray HA,HB;   // image présente, et mémoire des dernières images
uniform vec3 mA,mB;                                    // tête de la mémoire, nombre d'images gardées, rapport largeur/hauteur du film
uniform float ratio,t,sens,survol,elan,N,grain;uniform vec2 souris;
vec2 couvre(vec2 u,float r){return ratio>r?vec2(u.x,(u.y-.5)*r/ratio+.5):vec2((u.x-.5)*ratio/r+.5,u.y);}
vec3 passe(sampler2DArray H,vec3 m,vec2 u,float d){float f=floor(d),k=fract(d);
 float a=mod(m.x-f+N*2.,N),b=mod(m.x-min(f+1.,m.y-1.)+N*2.,N);return mix(texture(H,vec3(u,a)).rgb,texture(H,vec3(u,b)).rgb,k);}
vec3 film(sampler2D S,sampler2DArray H,vec3 m,vec2 u,float d){u=couvre(u,m.z);vec3 n=texture(S,u).rgb;
 d=min(d,m.y-1.);if(d<.05)return n;return mix(n,passe(H,m,u,d),smoothstep(.05,1.2,d));}
void main(){vec2 u=v;
 // le retard : sous la souris le présent, plus loin le passé
 float loin=length((v-souris)*vec2(ratio,1.)/max(ratio,1.));
 float d=survol*smoothstep(.04,.85,loin)*(N-2.);
 // en défilant, le retard traverse l'image de gauche à droite
 d=max(d,abs(elan)*(elan>0.?v.x:1.-v.x)*(N-2.));
 vec3 c;
 if(t<=0.)c=film(A,HA,mA,u,d);
 else if(t>=1.)c=film(B,HB,mB,u,d);
 else{ // une fente passe : devant elle, le film suivant n'est encore qu'une colonne étirée
  float x=sens>0.?v.x:1.-v.x,l=.62*sin(t*3.14159);
  float e0=t*(1.+l)-l;float x0=clamp(e0,0.,1.);
  if(x<e0)c=film(B,HB,mB,u,d);
  else if(x<e0+l){float k=(x-e0)/l;float xs=clamp(x0+(x-e0)*.06*k,0.,1.);c=film(B,HB,mB,vec2(sens>0.?xs:1.-xs,u.y),d);}
  else c=film(A,HA,mA,u,d);
 }
 float g=fract(sin(dot(gl_FragCoord.xy+grain,vec2(12.9898,78.233)))*43758.5453);c+=(g-.5)*.035;
 o=vec4(c,1.);}`;
let P,U={},P2,U2={},fbo,NM=0,mw=640,mh=400,sansGL=!gl;
function prog(v,f,a){const p=gl.createProgram();for(const [ty,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);gl.useProgram(p);const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;a[k]=gl.getUniformLocation(p,k)}return p}
const fentes=[null,null];
function initGL(){P=prog(VS,FS,U);P2=prog('#version 300 es\nin vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}','#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D S;void main(){o=texture(S,v);}',U2);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);fbo=gl.createFramebuffer();gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 NM=tel?22:40;if(tel){mw=400;mh=320}
 for(let i=0;i<2;i++){const S=fentes[i]={film:-1,vu:0,tete:0,n:0,temps:-1,img:null};S.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,S.tex);par(gl.TEXTURE_2D);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([40,16,24,255]));
  S.mem=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,S.mem);par(gl.TEXTURE_2D_ARRAY);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,mw,mh,NM)}}
function par(k){for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(k,a,b)}
/* vidéos : seulement le film à l'écran et son voisin */
const vids=FILMS.map(()=>null),affiches=FILMS.map(()=>null);
function affiche(i){if(affiches[i])return;const im=affiches[i]=new Image();im.decoding='async';im.onload=()=>{im.pret=1};im.crossOrigin='anonymous';im.src=`https://gabyaillet.github.io/port/maquettes/p/arzel/plans/${FILMS[i].k}-0.webp`}
function video(i){if(vids[i]||reduit)return vids[i];const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='auto';v.crossOrigin='anonymous';v.src=`https://gabyaillet.github.io/port/maquettes/p/arzel/films/${FILMS[i].k}${tel?'-tel':''}.mp4?v=2`;v.nouvelle=0;if(v.requestVideoFrameCallback){const f=()=>{v.nouvelle=1;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}return vids[i]=v}
function charge(S,src){gl.bindTexture(gl.TEXTURE_2D,S.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)}
function garde(S){S.tete=(S.tete+1)%NM;S.n=Math.min(NM,S.n+1);gl.useProgram(P2);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,S.mem,0,S.tete);gl.viewport(0,0,mw,mh);gl.disable(gl.SCISSOR_TEST);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.tex);gl.uniform1i(U2.S,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function alimente(f,lit){const S=fentes[f%2];if(S.film!=f){S.film=f;S.n=0;S.temps=-1;S.aff=0;affiche(f)}
 const v=video(f);if(!S.aff&&affiches[f]&&affiches[f].pret&&S.temps<0){charge(S,affiches[f]);garde(S);S.aff=1}
 if(v&&lit&&v.paused&&!v.essai){v.essai=1;const p=v.play();p&&p.catch(()=>{}).finally(()=>setTimeout(()=>v.essai=0,400))}
 if(v&&v.readyState>=2&&(v.requestVideoFrameCallback?v.nouvelle||S.temps<0:v.currentTime!=S.temps)){v.nouvelle=0;S.temps=v.currentTime;charge(S,v);garde(S)}return S}

/* ================= état et boucle ================= */
let seg=1,ouverte=0,o=0,fi=0,suiv=null,entree=reduit?1:0,debut=0,cur=-1,T0=0,elan=0,py=0,survol=0,sm=[.5,.5],so=[.5,.5],dedans=false,dSouris=0,R=[0,0,1,1],teinte='';
function taille(){const w=innerWidth,h=scene.clientHeight||innerHeight;W=scene.clientWidth;H=h;const t=w<=760||W/H<.8;racine.classList.toggle('tel',t);if(t!=tel||!couches[0].children.length){tel=t;construitTitres()}m=w<=760?18:28;dernier.length=0;
 const q=Math.min(devicePixelRatio||1,tel?1.75:1.5);cv.width=Math.round(W*q);cv.height=Math.round(H*q);seg=H*1.3;piste.style.height=seg*(NB-1)+H*1.45+'px';placeTitres();if(ouverte)placeFiche()}
const couleur=(a,b,t)=>{const x=rgb(a),y=rgb(b);return`rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],t)))})`};
/* passer d'un format à l'autre : on interpole le centre, et la taille en logarithme */
function melange(a,b,t){const w=Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),t)),h=Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),t));return[lerp(a[0]+a[2]/2,b[0]+b[2]/2,t)-w/2,lerp(a[1]+a[3]/2,b[1]+b[3]/2,t)-h/2,w,h]}
const ESSAIS=[9/16,2.76,4/3,2.39,1.66];/* à l'ouverture, la fenêtre essaie les formats */
function ouvertureCadre(r,e){/* e en secondes */const cx=r[0]+r[2]/2,cy=r[1]+r[3]/2,a=r[2]*r[3];if(e>=1.85)return r;let w,h;if(e<.5){const k=io(clamp(e/.5));h=lerp(r[3]*.1,Math.sqrt(a/ESSAIS[0])*.8,k);w=2+k*3}else{const p=(e-.5)/.27,i=Math.min(4,Math.floor(p)),k=i>=4?out(clamp((e-1.58)/.27)):out(clamp((p-i)*1.25));const f=j=>j<0?[4,Math.sqrt(a/ESSAIS[0])*.8]:j>=4?[r[2],r[3]]:[Math.min(W,Math.sqrt(a*ESSAIS[j])*.86),Math.min(H*.9,Math.sqrt(a/ESSAIS[j])*.86)];const A=f(i-1),B=f(i);w=lerp(A[0],B[0],k);h=lerp(A[1],B[1],k)}h=Math.min(h,2*(cy-70));return[cx-w/2,cy-h/2,w,h]}
function boucle(n){requestAnimationFrame(boucle);if(document.hidden)return;const dt=Math.min(.05,(n-T0)/1000||.016);T0=n;
 const top=scene.getBoundingClientRect().top,visible=top>-H&&top<H;if(!visible){for(const v of vids)v&&!v.paused&&v.pause();return}
 const s=clamp(scrollY/seg,0,NB-1),i=Math.min(NB-2,Math.floor(s)),f=s-i,t=s>=NB-1?1:clamp((f-.22)/.66),te=io(t);
 const vy=(scrollY-py)/Math.max(dt,.008)/H;py=scrollY;elan+=(clamp(vy*.28,-1,1)-elan)*(1-Math.exp(-dt*(Math.abs(vy)>.05?9:3.2)));if(Math.abs(elan)<.002||reduit)elan=0;
 let A=ETATS[i],B=ETATS[i+1],fa=A.f,fb=B.f,tf=fa==fb?0:te,sens=i%2?1:-1;R=melange(poses[i].R,poses[i+1].R,te);
 let fondA=A.fond,fondB=B.fond,ea=A.encre,eb=B.encre,tc=te;
 const sort=clamp(t*1.85),entre=-1+clamp((t-.46)/.54);/* l'ancien titre est parti quand le nouveau arrive */
 /* ouverture */
 if(entree<1){if(!debut)debut=n;const e=(n-debut)/1000;R=ouvertureCadre(R,e);entree=e>3?1:Math.min(.999,e/3);if(i==0&&t==0)bouge(0,-1+clamp((e-1.35)/1.5));else bouge(0,i>0?1:sort)}
 if(entree<1){for(let k=1;k<NB;k++)bouge(k,k==i?sort:k==i+1?entre:k<i?1:-1)}else for(let k=0;k<NB;k++)bouge(k,k==i?sort:k==i+1?entre:k<i?1:-1);
 /* fiche ouverte : le cadre va se poser en tête de fiche, et suit son défilement */
 const vis=ouverte?1:0;if(o!=vis){o=reduit?vis:clamp(o+(vis?1:-1)*dt/1.05);if(!o){fiche.classList.remove('la');dernier.length=0}}
 if(o>0){const e=io(o),y=fiche.scrollTop;if(ouverte||o<1){R=melange(R,[RF[0],RF[1]-y,RF[2],RF[3]],e)}
  if(suiv){suiv.t=reduit?1:Math.min(1,suiv.t+dt/1.15);const k=io(suiv.t);R=melange([suiv.de[0],suiv.de[1],suiv.de[2],suiv.de[3]],[RF[0],RF[1],RF[2],RF[3]],k);fa=suiv.a;fb=fi;tf=k;sens=1;fondA=FILMS[fa].fond;fondB=FILMS[fb].fond;ea=FILMS[fa].encre;eb=FILMS[fb].encre;tc=k;if(suiv.t>=1){suiv=null;tf=1}}
  for(const c of couches)c.style.opacity=clamp(1-o*3.2)}else for(const c of couches)c.style.opacity=1;
 const cf=couleur(fondA,fondB,tc),ce=couleur(ea,eb,clamp((tc-.44)/.12));if(cf+ce!=teinte){teinte=cf+ce;scene.style.setProperty('--fond',cf);scene.style.setProperty('--encre',ce)}
 haut.style.transform=o>0?`translateY(${-Math.min(90,fiche.scrollTop*io(o))}px)`:'';
 const c=Math.round(s);if(c!=cur&&!ouverte){cur=c;marque(c)}
 /* souris : le présent est sous elle */
 const x=(so[0]-R[0])/R[2],yy=(so[1]-R[1])/R[3],dd=dedans&&x>0&&x<1&&yy>0&&yy<1&&!reduit&&entree>=1;if(dd){const k=1-Math.exp(-dt*7);sm[0]+=(x-sm[0])*k;sm[1]+=(yy-sm[1])*k}survol+=((dd?1:0)-survol)*(1-Math.exp(-dt*(dd?2.4:4)));if(survol<.004)survol=0;
 if(!o){cadre.style.transform=`translate(${R[0]}px,${R[1]}px)`;cadre.style.width=R[2]+'px';cadre.style.height=R[3]+'px'}
 couches[1].style.clipPath=`inset(${R[1]}px ${W-R[0]-R[2]}px ${H-R[1]-R[3]}px ${R[0]}px)`;
 if(sansGL)return;
 const SA=alimente(fa,tf<1);let SB=SA;if(fb!=fa){if(tf>0||f>.02)SB=alimente(fb,tf>0||f>.05);else if(!vids[fb])video(fb),affiche(fb)}
 vids.forEach((v,k)=>{if(v&&k!=fa&&k!=fb&&!v.paused)v.pause()});
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(R[1]>H||R[1]+R[3]<0)return;gl.useProgram(P);
 [[0,gl.TEXTURE_2D,SA.tex,U.A],[1,gl.TEXTURE_2D,SB.tex,U.B],[2,gl.TEXTURE_2D_ARRAY,SA.mem,U.HA],[3,gl.TEXTURE_2D_ARRAY,SB.mem,U.HB]].forEach(([k,ty,x,u])=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(ty,x);gl.uniform1i(u,k)});gl.activeTexture(gl.TEXTURE0);
 gl.uniform4f(U.R,R[0]/W,R[1]/H,R[2]/W,R[3]/H);gl.uniform3f(U.mA,SA.tete,Math.max(1,SA.n),FILMS[fa].r);gl.uniform3f(U.mB,SB.tete,Math.max(1,SB.n),FILMS[fb].r);gl.uniform1f(U.ratio,R[2]/R[3]);gl.uniform1f(U.t,tf);gl.uniform1f(U.sens,sens);gl.uniform1f(U.survol,survol);gl.uniform1f(U.elan,elan);gl.uniform1f(U.N,NM);gl.uniform1f(U.grain,reduit?0:Math.floor(n/42)%97);gl.uniform2f(U.souris,sm[0],sm[1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function marque(c){haut.classList.toggle('nomme',c>0);[...$('#formats').children].forEach((b,k)=>b.setAttribute('aria-current',c-1==k));cadre.setAttribute('aria-label','Ouvrir le film '+FILMS[ETATS[c].f].nom);cadre.dataset.f=ETATS[c].f}

/* ================= fiche ================= */
let RF=[0,0,1,1],retour=null;
function placeFiche(){const r=FILMS[fi].r,p=fiche.querySelector('.place'),y=tel?62:76,w=Math.min(W-(r>2?0:2*m),(H-y-(tel?90:64))*r),h=w/r;p.style.width=w+'px';p.style.height=h+'px';RF=[(W-w)/2,y,w,h];const B=W-2*m,N=FILMS[(fi+1)%FILMS.length].nom;fiche.querySelector('h2').style.fontSize=Math.min(tel?B*.5:W*.27,B/largeurs[FILMS[fi].nom]*98,H*.6)+'px';fiche.querySelector('.suivant b').style.fontSize=Math.min(tel?B*.4:W*.17,B/largeurs[N]*92)+'px'}
function ecrisFiche(){const F=FILMS[fi],N=FILMS[(fi+1)%FILMS.length];fiche.innerHTML=`<div class="place"></div><div class="corps"><h2 id="fiche-titre" class="didot">${F.nom}</h2><div class="deux"><div class="recit">${F.recit.map(x=>`<p>${x}</p>`).join('')}</div><dl class="tech"><div><dt>Genre</dt><dd>${F.genre.split(',')[0]}, ${F.an}</dd></div>${F.tech.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div><div class="pourquoi"><strong class="didot">${F.fmt}</strong><p>${F.pourquoi}</p></div><div class="plans${F.r<1?' haute':''}" style="--r:${F.r}">${F.leg.map((l,j)=>`<figure><div class="im"><img loading="lazy" decoding="async" src="https://gabyaillet.github.io/port/maquettes/p/arzel/plans/${F.k}-${j+2}.webp" alt="${F.nom}, ${l.toLowerCase()}"></div><figcaption>${l}</figcaption></figure>`).join('')}</div><button class="suivant"><span>Film suivant, au format ${N.fmt}</span><b class="didot">${N.nom}</b></button></div>`;
 fiche.querySelector('.suivant').onclick=()=>vaSuivant();placeFiche();
 if(!reduit){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ob.unobserve(e.target);e.target.firstElementChild.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:1100,easing:'cubic-bezier(.16,1,.3,1)'});e.target.querySelector('img').animate([{transform:'scale(1.16)'},{transform:'none'}],{duration:1500,easing:'cubic-bezier(.16,1,.3,1)'})}}),{root:fiche,threshold:.12});fiche.querySelectorAll('figure').forEach(x=>ob.observe(x))}}
function cale(k){/* la page se range sous la fiche, sur le bon film */const y=piste.offsetTop+seg*(k+1);racine.style.scrollBehavior='auto';scrollTo(0,y);py=y}
function ouvre(k,hist=true){if(ouverte)return;retour=document.activeElement;fi=k;cale(k);entree=1;ouverte=1;elan=0;racine.classList.add('fiche-ouverte');racine.style.overflow='hidden';ecrisFiche();fiche.scrollTop=0;fiche.classList.add('la');setTimeout(()=>{fiche.classList.add('lue');fiche.focus({preventScroll:true})},reduit?0:720);[...$('#infos').children].forEach(x=>x.style.visibility='hidden');marque(k+1);if(hist)history.pushState({f:k},'','#'+FILMS[k].k)}
function ferme(hist=true){if(!ouverte||suiv)return;ouverte=0;fiche.classList.remove('lue');racine.classList.remove('fiche-ouverte');racine.style.overflow='';RF=[RF[0],RF[1],RF[2],RF[3]];cur=-1;if(hist)history.pushState({},'',location.pathname+location.search);retour&&retour.focus&&retour.focus({preventScroll:true})}
function vaSuivant(k=(fi+1)%FILMS.length,hist=true){if(suiv)return;const de=[RF[0],Math.max(RF[1]-fiche.scrollTop,-RF[3]*1.02),RF[2],RF[3]],a=fi;fiche.classList.remove('lue');setTimeout(()=>{fi=k;cale(k);ecrisFiche();fiche.scrollTop=0;suiv={a,t:0,de};marque(k+1);setTimeout(()=>{fiche.classList.add('lue');fiche.focus({preventScroll:true})},reduit?0:820)},reduit?0:260);if(hist)history.pushState({f:k},'','#'+FILMS[k].k)}
addEventListener('popstate',()=>{const k=FILMS.findIndex(x=>'#'+x.k==location.hash);if(k>=0)ouverte?vaSuivant(k,false):ouvre(k,false);else ferme(false)});
addEventListener('keydown',e=>{if(!ouverte)return;if(e.key=='Escape')ferme();if(e.key=='ArrowRight')vaSuivant();if(e.key=='Tab'){const l=[...fiche.querySelectorAll('button,a'),$('#fermer')],p=l.indexOf(document.activeElement);e.preventDefault();l[(p+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});
$('#fermer').onclick=()=>ferme();cadre.onclick=()=>ouvre(+cadre.dataset.f||0);

/* ================= contenus construits ================= */
$('#infos').innerHTML=ETATS.map((E,i)=>{const F=FILMS[E.f];return i?`<div class="info"><h2>${F.genre}</h2><p>${F.pitch}</p><button class="voir" data-f="${E.f}">Voir le film</button></div>`:`<div class="info" style="${''}"><h2>Réalisatrice et cheffe opératrice</h2><p>Six films, six formats. La page prend la forme de chacun.</p><p class="aide">Passez sur l\'image : sous la souris le présent, autour, le film a une seconde de retard.</p></div>`}).join('');
$('#infos').onclick=e=>{const b=e.target.closest('.voir');b&&ouvre(+b.dataset.f)};
$('#formats').innerHTML=FILMS.map(F=>{const h=Math.sqrt(290/F.r);return`<button aria-label="${F.nom}, format ${F.fmt}" title="${F.nom}, ${F.fmt}"><i style="--h:${h.toFixed(1)}px;--l:${(h*F.r).toFixed(1)}px"></i></button>`}).join('');
[...$('#formats').children].forEach((b,k)=>b.onclick=()=>{if(ouverte){if(k!=fi)vaSuivant(k);return}scrollTo({top:piste.offsetTop+seg*(k+1),behavior:reduit?'auto':'smooth'})});
const liste=$('#index ul'),gig=$('.gigogne');
liste.innerHTML=FILMS.map((F,k)=>`<li><button data-f="${k}"><b class="didot">${F.nom}</b><small>${F.fmt}, ${F.an}</small></button></li>`).join('');
gig.innerHTML=FILMS.map(F=>{const w=Math.min(100,Math.sqrt(F.r*.36)*100);return`<span style="--r:${F.r};--w:${w.toFixed(1)}%"><img loading="lazy" src="https://gabyaillet.github.io/port/maquettes/p/arzel/plans/${F.k}-2.webp" alt=""></span>`}).join('');
const montre=k=>{[...gig.children].forEach((x,j)=>x.classList.toggle('vu',j==k));liste.querySelectorAll('button').forEach((x,j)=>x.classList.toggle('vu',j==k))};montre(0);
liste.querySelectorAll('button').forEach((b,k)=>{b.onpointerenter=b.onfocus=()=>montre(k);b.onclick=()=>ouvre(k)});
/* sur téléphone, c'est le film le plus proche du milieu de l'écran qui se montre */
if(matchMedia('(hover:none)').matches)addEventListener('scroll',()=>{const r=liste.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)montre(clamp(Math.floor((innerHeight*.62-r.top)/r.height*FILMS.length),0,FILMS.length-1))},{passive:true});

addEventListener('pointermove',e=>{so=[e.clientX,e.clientY-scene.getBoundingClientRect().top];if(!dedans){dedans=true;sm=[clamp((so[0]-R[0])/R[2]),clamp((so[1]-R[1])/R[3])]}clearTimeout(dSouris);if(e.pointerType=='touch')dSouris=setTimeout(()=>dedans=false,900)},{passive:true});
document.addEventListener('pointerleave',()=>dedans=false);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');e.preventDefault();const y=h=='#'?0:$(h).getBoundingClientRect().top+scrollY;scrollTo({top:y,behavior:reduit?'auto':'smooth'})}));
let to;addEventListener('resize',()=>{clearTimeout(to);to=setTimeout(()=>{if(scene.clientWidth!=W||Math.abs(scene.clientHeight-H)>2){const k=scrollY/seg;taille();if(k<NB)scrollTo(0,k*seg)}},120)});
/* courrier : une ligne exactement large comme l'écran */
function courrier(){const a=$('#ecrire');a.style.fontSize='100px';a.style.display='inline-block';const w=a.getBoundingClientRect().width;a.style.display='';a.style.fontSize=(document.documentElement.clientWidth-2*m)/w*100+'px'}
document.fonts.load('260 100px Imbue','Solène').finally(()=>{tel=innerWidth<=760||innerWidth/innerHeight<.8;mesure();if(gl)initGL();taille();courrier();addEventListener('resize',courrier);affiche(0);py=scrollY;
 const k=FILMS.findIndex(x=>'#'+x.k==location.hash);if(k>=0){history.replaceState({},'',location.pathname+location.search);ouvre(k)}
 if(sansGL){cadre.style.background='center/cover url(https://gabyaillet.github.io/port/maquettes/p/arzel/plans/maree-1.webp)'}
 requestAnimationFrame(boucle)});
```
