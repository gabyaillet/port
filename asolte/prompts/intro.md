# THE CHARACTER WHO SAYS HELLO, a one-screen portfolio: exact recreation prompt

Build a one-screen portfolio. The placeholder name is **Camille Morel**. The idea that drives everything: **your animated double walks up to the visitor, stops and waves**. When they wave, the name appears letter by letter on both sides, a small bubble says "Salut !", and the few useful lines arrive.

The film and the page must be one single picture: same background colour, faded edges, no visible border at any size, and the character's head is never cut.

## Deliverable
- One `index.html`, CSS and JS inline, no library.
- All visible copy in French, exactly as in the code, with your own name and links.
- Must work inside a same-origin iframe, with zero console errors, and at 390 x 844, 844 x 390 and 2560 x 1300.

## How it behaves
1. The film plays once, without sound. If it cannot play, or with reduced motion, the last picture is shown and the page is complete at once.
2. At the end: first name in heavy sans on the left, last name in slanted serif on the right, two short texts at the bottom, tools and e-mail in the footer.
3. The bubble is placed from the position of the character's head in the last picture, so it stays next to it at every screen size.
4. "Rejouer" plays the arrival again. "Menu" opens a full dark page that grows as a circle from the button.

## The film
1920 x 1620, 3 to 4 seconds. The scene is in the lower 1080 lines; the 540 lines above only extend the background, so tall screens never show an edge. `https://gabyaillet.github.io/port/portfolios/intro-video/arrivee3.mp4` is a placeholder: **make your own character** with a video model (walks towards the camera, stops at half length, smiles, waves, plain beige studio background, fixed camera), then set `VE` to the position of the head in the last picture.

## Reference code
This is the working source. Rebuild from it exactly, then adapt the content to the person the site is for.

### index.html
````html
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Camille Morel · Portfolio</title>
<meta name="description" content="Camille Morel, étudiant en BUT informatique à une école d’ingénieurs et cofondateur d'Studio Exemple.">
<meta name="theme-color" content="#c8bfb5">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap">
<style>
  :root { --bg: #c8bfb5; --ink: #1c1b18; --mid: #4f514c; --glass: rgba(246,247,244,.58); --ease: cubic-bezier(.2,.8,.2,1); --pad: clamp(18px, 3.2vw, 44px); --pos: 52% 50%; }
  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; overflow: hidden; background: radial-gradient(ellipse 30% 46% at 50% 30%, #d4cfc4 50%, rgba(212,207,196,0) 100%), radial-gradient(ellipse 85% 100% at 50% 72%, #dad4cb, #d2cbc1 58%, #c6beb3); color: var(--ink); font: 15px/1.45 'Inter Tight', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
  a { color: inherit; text-decoration: none; } button { font: inherit; color: inherit; cursor: pointer; }
  /* ordre des couches : vidéo (fond) → grand nom → personnage découpé (la tête passe devant le nom) → interface */
  /* vidéo un peu plus petite (personnage réduit), bords fondus dans le fond de la page */
  /* vidéo réduite, posée en bas ; ses bords gauche, droit et haut se fondent dans le fond */
  #cam { position: fixed; inset: 0; transform: scale(.72); transform-origin: 50% 100%; }
  /* au-dessus de la vidéo, sa toute première ligne de pixels (le fond, sans cheveux) est étirée jusqu'en haut de l'écran : aucun bord visible, aucune mèche coupée */
  /* fondu sur les côtés de la vidéo elle-même (et de son prolongement), quelle que soit la largeur de l'écran */
  #vid { -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent), linear-gradient(transparent, #000 26%); -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent), linear-gradient(transparent, #000 26%); mask-composite: intersect; }
  /* la vidéo garde toujours toute sa hauteur (jamais rognée en haut, même sur écran très large) */
  #vid { position: absolute; bottom: 0; left: 50%; height: 150%; width: auto; max-width: none; transform: translateX(-50%); }




  /* le nom de part et d'autre du personnage, comme avant : « Camille » en gras à gauche, « Morel » en italique à droite */
  .name { position: fixed; z-index: 3; left: var(--pad); right: var(--pad); top: 40%; margin: 0; display: flex; justify-content: space-between; align-items: baseline; pointer-events: none; transform: translateY(-50%); }
  .name .ln:first-child { font: 700 clamp(52px, 7.4vw, 132px)/.9 'Inter Tight', sans-serif; letter-spacing: -.055em; }
  .name .ln:last-child { font: italic 400 clamp(58px, 8.2vw, 148px)/.9 'Instrument Serif', serif; letter-spacing: -.02em; }
  .name .ln { display: inline-block; overflow: hidden; vertical-align: top; padding: .02em .03em .08em; }
  .name i { display: inline-block; font-style: normal; transform: translateY(105%); transition: transform 1.1s var(--ease); transition-delay: calc(var(--k) * 35ms); }
  .done .name i { transform: none; }
  .ui > * { opacity: 0; transition: opacity .9s var(--ease) .5s, transform 1s var(--ease) .5s; z-index: 3; }
  .done .ui > * { opacity: 1; transform: none !important; }
  .top { position: fixed; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; padding: 18px var(--pad); transform: translateY(-14px); }
  .logo { display: flex; align-items: center; gap: 10px; font-weight: 600; }
  .logo b { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--ink); color: #f3f1ea; font: 400 17px 'Anton', sans-serif; }
  .clock { display: none !important; font-size: 13px; color: var(--mid); font-variant-numeric: tabular-nums; display: flex; align-items: center; gap: 8px; }
  .clock i { width: 7px; height: 7px; border-radius: 50%; background: #4f9a5f; animation: live 2s infinite; }
  @keyframes live { 0% { box-shadow: 0 0 0 0 rgba(79,154,95,.5); } 70% { box-shadow: 0 0 0 7px rgba(79,154,95,0); } }
  .menu { justify-self: end; display: flex; align-items: center; gap: 12px; height: 46px; padding: 0 16px 0 20px; border: 1px solid rgba(255,255,255,.6); border-radius: 999px; background: var(--glass); backdrop-filter: blur(14px) saturate(1.3); -webkit-backdrop-filter: blur(14px) saturate(1.3); font-weight: 500; box-shadow: 0 8px 24px -14px rgba(0,0,0,.35); }
  .menu b { position: relative; width: 18px; height: 10px; }
  .menu b::before, .menu b::after { content: ''; position: absolute; left: 0; right: 0; height: 1.8px; border-radius: 2px; background: currentColor; transition: transform .45s var(--ease), top .45s var(--ease); }
  .menu b::before { top: 0; } .menu b::after { top: 8px; }
  .open .menu b::before { top: 4px; transform: rotate(45deg); } .open .menu b::after { top: 4px; transform: rotate(-45deg); }
  .bio { position: fixed; bottom: 96px; width: min(22vw, 320px); font-size: 16px; color: var(--mid); transform: translateY(16px); }
  .bio.l { left: var(--pad); } .bio.r { right: var(--pad); text-align: right; }
  .bio b { display: block; margin-bottom: 6px; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--ink); font-weight: 600; }
  .hello { position: fixed; padding: 9px 15px; border-radius: 18px 18px 4px 18px; background: #fff; font-weight: 600; box-shadow: 0 10px 30px -12px rgba(0,0,0,.35); transform: scale(.6) translateY(10px); transform-origin: 100% 100%; transition: opacity .5s 1s, transform .7s cubic-bezier(.3,1.6,.5,1) 1s !important; }
  .foot { position: fixed; left: var(--pad); right: var(--pad); bottom: 22px; display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; transform: translateY(14px); }
  .tools { display: flex; gap: 6px; flex-wrap: wrap; }
  .tools span { padding: 7px 12px; border-radius: 999px; background: var(--glass); border: 1px solid rgba(255,255,255,.55); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); font-size: 13px; }
  .mail { display: flex; align-items: center; gap: 10px; padding: 12px 18px; border-radius: 999px; background: var(--ink); color: #f3f1ea; font-weight: 500; white-space: nowrap; transition: transform .3s var(--ease); }
  .mail:hover { transform: translateY(-2px) !important; }
  .replay { position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); border: 0; background: none; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #f3f1ea; text-shadow: 0 1px 6px rgba(0,0,0,.4); }
  .done .replay { transform: translateX(-50%) !important; opacity: .85; }
  .panel { position: fixed; inset: 0; z-index: 4; display: grid; grid-template-columns: 1.2fr 1fr; align-items: end; gap: 40px; padding: 110px var(--pad) 40px; background: var(--ink); color: #f1eee6; clip-path: circle(0 at calc(100% - 70px) 41px); transition: clip-path .9s var(--ease); }
  .open .panel { clip-path: circle(160% at calc(100% - 70px) 41px); }
  .open .top { z-index: 5; }
  .panel nav a { display: flex; align-items: baseline; gap: 18px; font: 400 clamp(46px, 7.5vw, 112px)/1.02 'Anton', sans-serif; text-transform: uppercase; opacity: 0; transform: translateY(40px); transition: opacity .5s, transform .8s var(--ease), color .2s; }
  .panel nav a small { font: 500 12px 'Inter Tight', sans-serif; letter-spacing: .12em; color: #8d897f; transform: translateY(-2.6em); }
  .panel nav a:hover { color: #8fb0d6; }
  .open .panel nav a { opacity: 1; transform: none; transition-delay: calc(.3s + var(--i) * .06s); }
  .panel aside { color: #a8a397; opacity: 0; transition: opacity .6s .6s; } .open .panel aside { opacity: 1; }
  .panel aside p { margin: 0 0 14px; } .panel aside b { color: #f1eee6; font-weight: 500; }
  @media (max-width: 760px) {
    .clock { display: none; } .top { grid-template-columns: 1fr auto; }
    .name { top: 96px; transform: none; } .name .ln:first-child { font-size: 15vw; } .name .ln:last-child { font-size: 16.5vw; margin-top: 8vw; }
    .bio { display: none; }
    .foot { flex-direction: row; justify-content: center; bottom: 16px; } .tools { display: none; } .mail { padding: 10px 16px; font-size: 14px; }
    .replay { bottom: auto; top: 30px; left: auto; right: 130px; transform: none; color: var(--mid); text-shadow: none; } .done .replay { transform: none !important; }
    .panel { grid-template-columns: 1fr; align-content: center; }
  }
  @media (prefers-reduced-motion: reduce) { .name i, .ui > *, .panel, .panel nav a { transition: none !important; } }
</style>
</head>
<body>
<div id="cam"><video id="vid" poster="https://gabyaillet.github.io/port/portfolios/intro-video/arrivee3-debut.jpg" muted playsinline preload="auto" aria-hidden="true"><source src="https://gabyaillet.github.io/port/portfolios/intro-video/arrivee3.mp4" type="video/mp4"><source src="https://gabyaillet.github.io/port/portfolios/intro-video/arrivee3.webm" type="video/webm"></video></div>
<h1 class="name" aria-label="Camille Morel"><span class="ln" aria-hidden="true">Camille</span> <span class="ln" aria-hidden="true">Morel</span></h1>

<div class="ui">
  <header class="top">
    <a class="logo" href="./"><b>C</b>Camille Morel</a>
    <span class="clock"><i></i>Lyon, <span id="time">--:--</span></span>
    <button class="menu" id="menu" type="button" aria-expanded="false" aria-controls="panel">Menu <b aria-hidden="true"></b></button>
  </header>
  <p class="bio l"><b>Portfolio 2026</b>Étudiant en BUT informatique intégré à une école d’ingénieurs. Je conçois et je code des sites web.</p>
  <p class="bio r"><b>Studio Exemple</b>Cofondateur d'Studio Exemple, studio web à Lyon, avec Sacha Petit.</p>
  <span class="hello" id="hello">Salut !</span>
  <footer class="foot">
    <div class="tools" aria-label="Outils"><span>HTML / CSS</span><span>JavaScript</span><span>PHP / SQL</span><span>Photoshop</span><span>Illustrator</span></div>
    <a class="mail" href="mailto:hello@example.com">hello@example.com <i>↗</i></a>
  </footer>
  <button class="replay" id="replay" type="button">Rejouer</button>
</div>

<div class="panel" id="panel" aria-label="Menu">
  <nav>
    <a href="#" style="--i:0"><small>01</small>Portfolio actuel</a>
    <a href="https://gabyaillet.github.io/port/projets/magasin/index.html" style="--i:1"><small>02</small>La boutique 3D</a>
    <a href="https://gabyaillet.github.io/port/projets/montagne/" style="--i:2"><small>03</small>Refuge Gaïa</a>
    <a href="mailto:hello@example.com" style="--i:3"><small>04</small>Contact</a>
  </nav>
  <aside><p><b>Camille Morel</b><br>BUT informatique intégré à une école d’ingénieurs</p><p><b>Studio Exemple</b><br>Création et maintenance de sites web</p><p>Instagram et TikTok : Studio Exemple Web</p></aside>
</div>

<script>
(() => {
  const root = document.documentElement, vid = document.getElementById('vid'), hello = document.getElementById('hello');
  let k = 0; document.querySelectorAll('.name .ln').forEach(s => { s.innerHTML = [...s.textContent].map(c => `<i style="--k:${k++}">${c}</i>`).join(''); });
  const cam = document.getElementById('cam');
  // repères sur la dernière image de la vidéo (1920 x 1080) pour placer la bulle « Salut ! »
  const VE = { x: 990, y: 357, d: 132 }, BE = { x: 657, y: 392, d: 160 }; let SC = .72;
  // la vidéo fait 1920 x 1620 : les 540 lignes du haut prolongent le fond (pas de bord visible), la scène est dans les 1080 du bas
  function fit() { SC = innerWidth < innerHeight ? .5 : .72; cam.style.transform = `scale(${SC})`; const W = innerWidth, H = innerHeight, s = (H / 1080) * SC, ox = W / 2 - 960 * s, oy = H - (H / 2 + 540 * (H / 1080)) * SC - 0;
    const top = H - H * SC + (H - 1080 * (H / 1080)) / 2 * SC;   // haut de la vidéo affichée
    const ex = ox + VE.x * s, ey = top + VE.y * s, k = VE.d * s / BE.d;
        hello.style.left = Math.max(12, ex - BE.x * k + 150 * k - 110) + 'px'; hello.style.top = Math.max(70, ey - BE.y * k + 380 * k) + 'px'; }
  function end() { fit(); root.classList.add('done'); }
  function play() { root.classList.remove('done', 'open'); vid.currentTime = 0; vid.play().catch(end); }
  vid.addEventListener('ended', end); vid.addEventListener('error', end, true); addEventListener('resize', fit); fit();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vid.addEventListener('loadeddata', () => { vid.currentTime = vid.duration - .05; end(); }, { once: true }); } else play();
  document.getElementById('replay').addEventListener('click', play);
  const tick = () => { document.getElementById('time').textContent = new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }); }; tick(); setInterval(tick, 10000);
  const mb = document.getElementById('menu'); mb.addEventListener('click', () => { const o = root.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { root.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
})();
</script>
</body>
</html>
````

## Check before you finish
- No border between the film and the page at any size, and the hair is never cut.
- The bubble never covers the face or the name.
- Replace the character, the name, the texts and the links before publishing.
