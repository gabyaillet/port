# MARCHANDEAU, architect portfolio in white cardboard: exact recreation prompt

Build a one-page portfolio for a fictional architect, "Théo Marchandeau". The page is a drawing table seen from above. Four white cardboard models stand on it. Scrolling flies the camera from one model to the next; each model builds itself piece by piece when the camera arrives, and the sun turns with the hour of the day, so real shadows sweep across the table. The architect's name is printed on the table itself, in ink, so shadows fall on it.

Six stops: hero (model 1 assembling), Médiathèque de la Brume, Maison des sept murs, Thermes du Grand Rang, Rue des Tanneurs, contact (top-down plan view of the whole table).

## 1. Technical constraints
- One `index.html`, CSS and JS inline, no build step, no other library than Three.js 0.188 through an import map: `https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js`.
- No image, no 3D model file, no video. Everything is generated in code.
- All copy in French, exactly as written below. `lang="fr"`.

## 2. Fonts (Google Fonts, OFL)
- `Megrim` 400: titles only, with `-webkit-text-stroke:.018em currentColor` to thicken its hairlines.
- `Gidole` 400: everything else, 17px / 1.45.

## 3. Colours
| Token | Value | Use |
|---|---|---|
| table (page, fog, scene background) | #dfe3e4 | 3D table material is #c3cacd |
| ink | #1d2b3a | all text and plan lines |
| card face | #eceae4 | front faces |
| card edge | #d3c5ab | cut sides, kraft tone |
| orange | #ff5a1f (sides #d9480f) | ONE element per model, slider thumb, mail button |
| blue card | #2b4158 | pools, a few people |

## 4. Page structure
- `canvas` fixed, full viewport, z 0, `touch-action:pan-y`, `cursor:grab`.
- Fixed header, padding 22px 28px: "T. Marchandeau" left; "Projets", "Écrire" right (gap 28px).
- `main` above the canvas with `pointer-events:none`: hero 130vh, four project sections 190vh each with a sticky 100vh inner block, contact 100vh.
- Fixed title block at the bottom, 76px high, like the cartouche of an architect's drawing: background rgba(236,239,239,.94), 1px ink line on top, 7 cells separated by 1px lines, columns `1.5fr 1.2fr .6fr .8fr .7fr 1.9fr 1.25fr`. Cells: Projet, Lieu, Année, Surface, Échelle (13px label above a 17px value), then "Soleil, 9 h 42" with a range input from 7 to 20, then a button "Maquette / Soulever".
- Project title: Megrim clamp(46px, 6.6vw, 116px), line-height .88, max-width 7.2em, bottom left above the title block. Projects 2 and 4 are bottom right, right-aligned. Paragraph under it: max 27em, background rgba(214,219,221,.82), padding 8px 10px.

## 5. Copy
- Hero, top left under the header: "Architecte à Nantes. Je dessine peu et je découpe beaucoup : tout commence par du carton de deux millimètres."
- Médiathèque de la Brume (Saint-Nazaire, 2024, 4 100 m², 1:200): "Cinq plateaux de lecture, chacun tourné de neuf degrés pour suivre la lumière du fleuve. La cage orange porte tout le reste."
- Maison des sept murs (Noirmoutier, 2021, 210 m², 1:50): "Sept murs parallèles, pas une porte. On passe d'une pièce à l'autre par des arches de plus en plus basses."
- Thermes du Grand Rang (Dax, 2026, 16 400 m², 1:500): "Trois anneaux d'arcades autour d'un seul bassin. Plus on avance vers l'eau, plus le bruit de la ville baisse."
- Rue des Tanneurs (Nantes, 2019, 1 670 m², 1:100): "Vingt-deux logements en gradins. Chaque voisin du dessus offre une terrasse à celui du dessous."
- Contact: "Un terrain ?" (Megrim clamp(54px, 10vw, 170px)) and an orange button `mailto:atelier@marchandeau.example`.

## 6. The models (1 unit = 1 cm of model)
Every piece is a flat `THREE.Shape` with holes, extruded .55 thick without bevel, two materials: face white, cut edge kraft. Each model stands on a 44 × 44 × .7 board. Models are at x = 0, 82, 164, 246. A 256px noise texture (values 244 to 255) gives paper grain. Materials: `MeshStandardMaterial`, roughness .96, double-sided.
1. **Médiathèque**: 6 square plates from 23 down to 20 units, 4.6 apart, each turned 9° more than the last, 7.2 square hole in the middle; 20 thin columns (radius .2) around each floor, a row of 1.5-deep vertical fins on one side; in the centre an orange square shaft 6.6 wide, 27.5 high, with door openings.
2. **Sept murs**: 7 parallel walls 32 long, 5 apart, about 5.5 to 9 high, each with one arched door of a different size, some with a strip window; wall 5 is orange; three roof plates at different heights, one with a square patio hole; a blue pool plate 9 × 3.4 outside.
3. **Thermes**: three rings of arched panels (radius 19 / 13.4 / 8, 30 / 22 / 14 panels, height 5 / 7.6 / 10.6), flat annular roofs, every other inner panel orange, blue disc in the middle.
4. **Tanneurs**: 7 storeys 3.6 high, footprint shrinking from 26 × 17 by 2.4 × 1.5 per level and shifted alternately left and right; window and door holes cut in the facades; front parapets; a few small orange awnings.
- Around each: 3 or 4 trees (two crossed discs on a thin trunk) and 3 or 4 flat cut-out people 3 units high, one of them orange.
- **Assembly**: each piece has an order 0 to 1. With b the build progress, t = clamp((b × 1.28 − order) / .28), eased 1 − (1 − t)³. Floors drop from 26 units above. Walls start flat on the board and swing up on their bottom edge (rotation.x from 88° to 0). Invisible while t = 0.
- **Soulever** button: every floor k rises by 5.2 × k units (damped, rate 3.4 per second), label becomes "Reposer", button turns ink-blue.

## 7. Ink printed on the table
Transparent planes lying at y = .03 with canvas textures and `receiveShadow`:
- the name "Théo Marchandeau" in Megrim, 84 units wide, in front of model 1 at z = 43 (two lines on portrait screens); it fades out over the first 40 % of the first camera move;
- around each model: the board outline, axis lines with circled A B C and 1 2 3, a dimension line with "22,00 m", "11,00 m", "110,00 m", "22,00 m".

## 8. Camera, sun, scroll
- PerspectiveCamera fov 26. Frame by size, not by distance: `D = max(h/2/tan(13°), w/2/tan(13°)/aspect) × (1 + .12 sin(πt))`.
- Stops (target x,y,z; width w; height h; azimuth; polar from vertical, in radians; hour):
```js

 {x:0,y:3,z:17,w:98,h:70,az:.0,po:.9,b:1,H:9.7},
 {x:0,y:11,z:0,w:86,h:50,az:.72,po:1.2,b:1,H:10.5,dx:-.2},
 {x:X[1],y:4,z:0,w:84,h:50,az:-.62,po:1.0,b:1,H:12.6,dx:.2},
 {x:X[2],y:4,z:0,w:88,h:54,az:.5,po:.86,b:1,H:15,dx:-.2},
 {x:X[3],y:12,z:0,w:80,h:52,az:-.5,po:1.22,b:1,H:16.4,dx:.2},
 {x:(X[0]+X[3])/2,y:0,z:58,w:345,h:120,az:0,po:.02,b:1,H:16.9}
```
- `dx` shifts the picture sideways with `setViewOffset` so the model never sits behind the title (off on portrait).
- Scroll to camera: inside each section the camera rests for the first 50 %, then moves with smoothstep. The value is damped `1 − exp(−5 dt)`. The project title fades out just after the camera starts to leave.
- Sun: DirectionalLight, azimuth `(h − 13.5)/7.4 × 1.75`, elevation `max(.16, .98 cos((h − 13.5)/7.6 × 1.45))`, colour from #ffb36b (low) to #fff6e8 (high), intensity 1.9 to 2.55, 2048 shadow map covering ±40 units (±136 for the last stop). HemisphereLight #eaf2ff / #b9b2a6, 1.2 to 1.35. Dragging the range input overrides the hour until the next project.
- Dragging the canvas turns the table (.006 rad per px); it returns slowly when released.
- Fog of the table colour from 1.15 D to 3 D hides the horizon.

## 9. Mobile (max-width 900px)
Title block becomes 104px high, 2 × 2 cells (Projet, Échelle, Soleil, Maquette). Title at the top, paragraph just above the title block, model in between. On portrait, the last stop turns 90° so the four models stack vertically. Pixel ratio capped at 1.5, 1024 shadow map. Lower the pixel ratio by .25 if more than half of 90 frames take over 26 ms.

## 10. Reduced motion
No damping, no intro: models follow the scroll directly.

## 11. Acceptance checklist
1. On load, model 1 assembles in about 2.6 s and its shadow crosses the table.
2. The name is clearly lying on the table in perspective, not floating over the page.
3. White faces are never burnt out: the card shows grain and grey shaded sides.
4. Cut edges are visibly beige, like real board.
5. Dragging the sun slider moves the shadows live.
6. "Soulever" separates the floors of the current model.
7. The last screen is a plan view with the four models in a row above "Un terrain ?".
8. No text overlaps another at 360, 390, 768, 1280, 1440 and 1920 px. No console error.
