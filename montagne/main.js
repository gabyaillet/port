// Refuge Gaïa : vol en drone dans une vallée de montagne, panneau de randonnée, puis l'intérieur du refuge.
// Tout est généré en code (relief, sapins, refuge, textures) : aucun modèle à télécharger, la page reste légère.
import * as THREE from 'three';

const LITE = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const $ = s => document.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------- Bruit (relief, couleurs) ---------- */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return lerp(lerp(hash(ix, iy), hash(ix + 1, iy), u), lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v) * 2 - 1; }
const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x *= 2.03; y *= 2.03; a *= .5; } return s; };
const ridged = (x, y) => { let s = 0, a = .5, w = 1; for (let i = 0; i < 6; i++) { let n = 1 - Math.abs(noise(x, y)); n *= n * w; w = clamp(n * 1.6); s += n * a; x *= 2.1; y *= 2.1; a *= .5; } return s; };

/* ---------- Le relief réel : données d'altitude (Terrain Tiles) et image satellite (Sentinel-2 cloudless 2016, EOX) ---------- */
const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
const [DEMI, SATI] = await Promise.all([load('./relief.png'), load('./satellite.jpg')]);
const SIZE = 6664, DN = 512, SEG = LITE ? 220 : 380, CELL = SIZE / SEG;
const dem = (() => { const c = document.createElement('canvas'); c.width = c.height = DN; const x = c.getContext('2d'); x.drawImage(DEMI, 0, 0);
  const d = x.getImageData(0, 0, DN, DN).data, a = new Float32Array(DN * DN); let mn = 1e9; for (let i = 0; i < DN * DN; i++) { a[i] = d[i * 4] * 256 + d[i * 4 + 1]; mn = Math.min(mn, a[i]); } for (let i = 0; i < DN * DN; i++) a[i] -= mn; return a; })();
function DH(x, z) { const gx = clamp((x / SIZE + .5) * DN - .5, 0, DN - 1.001), gz = clamp((z / SIZE + .5) * DN - .5, 0, DN - 1.001), i = gx | 0, j = gz | 0, fx = gx - i, fz = gz - j;
  return lerp(lerp(dem[j * DN + i], dem[j * DN + i + 1], fx), lerp(dem[(j + 1) * DN + i], dem[(j + 1) * DN + i + 1], fx), fz); }
// on cherche un replat en fond de vallée, avec 700 m de pente douce au sud pour le sentier
const REF = (() => { let best = null, bc = 1e9;
  for (let x = -2000; x <= 2000; x += 40) for (let z = -2600; z <= 1400; z += 40) { const h0 = DH(x, z); let mx = 0, sum = 0;
    for (let k = 0; k < 14; k++) { const a = DH(x, z + k * 50), b = DH(x, z + k * 50 + 50); mx = Math.max(mx, Math.abs(b - a)); sum += Math.abs(b - a); }
    const sl = Math.abs(DH(x + 20, z) - DH(x - 20, z)) + Math.abs(DH(x, z + 20) - DH(x, z - 20)), side = Math.abs(DH(x + 25, z + 300) - DH(x - 25, z + 300));
    const c = mx * 1.5 + sum * .25 + sl * 3 + side * 1.5 + Math.max(0, h0 - 650) * .2; if (c < bc) { bc = c; best = { x, z }; } }
  return best; })();
const vx = z => REF.x + 18 * Math.sin((z - REF.z) * .006);                         // le sentier, vers le sud
const hRef = DH(REF.x, REF.z);
const N1 = SEG + 1, grid = new Float32Array(N1 * N1);
for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const x = -SIZE / 2 + i * CELL, z = -SIZE / 2 + j * CELL; grid[j * N1 + i] = lerp(DH(x, z), hRef, 1 - sstep(30, 110, Math.hypot(x - REF.x, z - REF.z))); }
function H(x, z) {   // hauteur du maillage (exactement le sol qu'on voit)
  const gx = clamp((x + SIZE / 2) / CELL, 0, SEG - 1e-3), gz = clamp((z + SIZE / 2) / CELL, 0, SEG - 1e-3), i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j;
  const a = grid[j * N1 + i], b = grid[j * N1 + i + 1], c = grid[(j + 1) * N1 + i], d = grid[(j + 1) * N1 + i + 1];
  return fx + fz < 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
}
// image satellite : on y peint la clairière du refuge, et on s'en sert pour savoir où pousse la forêt
const SN = SATI.width, satC = document.createElement('canvas'); satC.width = satC.height = SN; const satX = satC.getContext('2d'); satX.drawImage(SATI, 0, 0);
{ const px = (REF.x / SIZE + .5) * SN, pz = (REF.z / SIZE + .5) * SN, r = 110 / SIZE * SN, g = satX.createRadialGradient(px, pz, 0, px, pz, r);
  g.addColorStop(0, 'rgba(88,112,52,.85)'); g.addColorStop(1, 'rgba(88,112,52,0)'); satX.fillStyle = g; satX.fillRect(px - r, pz - r, 2 * r, 2 * r); }
const satD = satX.getImageData(0, 0, SN, SN).data;
const isForest = (x, z) => { const i = (((z / SIZE + .5) * SN | 0) * SN + ((x / SIZE + .5) * SN | 0)) * 4, r = satD[i], g = satD[i + 1], b = satD[i + 2]; return g >= r && g >= b && r + g + b < 200; };

/* ---------- Rendu ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: !LITE, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, LITE ? 1.25 : 1.5)); renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(), SKY = new THREE.Color(0xb4bcbe);
scene.background = SKY; scene.fog = new THREE.FogExp2(SKY, .00028);
{ const g = new THREE.SphereGeometry(9000, 24, 12), c = [], top = new THREE.Color(0x7f8c94), hor = new THREE.Color(0xc4cacb);
  for (let i = 0; i < g.attributes.position.count; i++) { const y = g.attributes.position.getY(i) / 9000; const k = new THREE.Color().copy(hor).lerp(top, clamp(y * 2.2)); c.push(k.r, k.g, k.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }))); }
const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .2, 14000);
scene.add(new THREE.HemisphereLight(0xd6dde0, 0x39402e, 1.35));
const sun = new THREE.DirectionalLight(0xfff4e6, 1.9); sun.position.set(-900, 650, 300); scene.add(sun, sun.target);
const SUN_DIR = sun.position.clone().normalize();
if (!LITE) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 900 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; }

/* ---------- Textures dessinées en code ---------- */
function tex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
const grain = tex(256, 256, (c, w, h) => { const d = c.createImageData(w, h); for (let i = 0; i < d.data.length; i += 4) { const v = 200 + Math.random() * 55; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); }, [SIZE / 6, SIZE / 6]);
grain.colorSpace = THREE.NoColorSpace;
const planks = (base, dir = 'h') => tex(512, 512, (c, w, h) => { const n = 10; for (let i = 0; i < n; i++) { const l = 0.85 + Math.random() * .3; c.fillStyle = `rgb(${base[0] * l | 0},${base[1] * l | 0},${base[2] * l | 0})`; dir === 'h' ? c.fillRect(0, i * h / n, w, h / n) : c.fillRect(i * w / n, 0, w / n, h);
  c.fillStyle = 'rgba(0,0,0,.35)'; dir === 'h' ? c.fillRect(0, i * h / n, w, 3) : c.fillRect(i * w / n, 0, 3, h);
  for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(0,0,0,${Math.random() * .08})`; dir === 'h' ? c.fillRect(Math.random() * w, i * h / n + Math.random() * h / n, 40 + Math.random() * 120, 1.5) : c.fillRect(i * w / n + Math.random() * w / n, Math.random() * h, 1.5, 40 + Math.random() * 120); } } });

/* ---------- Le sol : relief réel habillé de l'image satellite ---------- */
{
  const g = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, grid[k]); g.computeVertexNormals();
  const sat = new THREE.CanvasTexture(satC); sat.colorSpace = THREE.SRGBColorSpace; sat.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const bump = grain.clone(); bump.repeat.set(SIZE / 4, SIZE / 4); bump.needsUpdate = true;
  { const gm = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: sat, bumpMap: bump, bumpScale: 1.2, color: new THREE.Color(1.7, 1.62, 1.5) })); gm.receiveShadow = true; scene.add(gm); }
}

/* ---------- Le sentier ---------- */
const trailPts = []; for (let z = REF.z + 720; z >= REF.z + 5; z -= 12) trailPts.push(new THREE.Vector3(vx(z) + 6 * Math.sin(z * .03), 0, z));
trailPts.push(new THREE.Vector3(REF.x, 0, REF.z + 3.4));
const trail = new THREE.CatmullRomCurve3(trailPts);
{
  const n = 900, pos = [], idx = [], p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { trail.getPointAt(i / n, p); trail.getTangentAt(i / n, t); const sx = -t.z, sz = t.x, w = .75 + .2 * Math.sin(i * .7);
    for (const s of [-1, 1]) { const x = p.x + sx * w * s, z = p.z + sz * w * s; pos.push(x, H(x, z) + .08, z); }
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x8a7a5c, roughness: 1, map: grain, polygonOffset: true, polygonOffsetFactor: -2 })));
}
const distToTrail = (x, z) => Math.abs(x - vx(z)) - 6;

/* ---------- Vent : l'herbe et les branches ondulent (calculé par la carte graphique) ---------- */
const WIND = { value: 0 };
function sway(mat, amp) { mat.onBeforeCompile = sh => { sh.uniforms.uT = WIND; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
  float ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
  #else
  float ph = 0.;
  #endif
  float w = sin(uT * 1.3 + ph) * .6 + sin(uT * 2.9 + ph * 1.7) * .3, k = position.y * position.y;
  transformed.x += w * ${amp} * k; transformed.z += w * ${amp} * .5 * k;`); }; return mat; }
const near = (x, z) => z > REF.z - 140 && z < REF.z + 760 && Math.abs(x - vx(z)) < 260;      // zone vue de près par le drone

/* ---------- Les sapins : détaillés près du sentier, silhouettes au loin ---------- */
{
  // une branche d'épicéa : un rameau et ses aiguilles, dessinés une fois
  const branch = tex(128, 256, (c, w, h) => { c.lineCap = 'round';
    c.strokeStyle = '#3a2a1c'; c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, h); c.lineTo(w / 2, 6); c.stroke();
    for (let i = 0; i < 26; i++) { const y = h - 8 - i * (h - 16) / 26, L = (w * .46) * (1 - i / 34) * (.8 + Math.random() * .3);
      for (const sd of [-1, 1]) { c.strokeStyle = '#2d2418'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(w / 2, y); c.lineTo(w / 2 + sd * L, y - L * .55); c.stroke();
        for (let k = 0; k < 9; k++) { const t = k / 9, px = w / 2 + sd * L * t, py = y - L * .55 * t; c.strokeStyle = `hsl(${120 + Math.random() * 25},${30 + Math.random() * 20}%,${10 + t * 14 + Math.random() * 8}%)`; c.lineWidth = 1.4;
          for (const nd of [-1, 1]) { c.beginPath(); c.moveTo(px, py); c.lineTo(px + sd * 7 + nd * 3, py - 6 + nd * 4); c.stroke(); } } } } });
  branch.colorSpace = THREE.SRGBColorSpace;
  // le sapin : 14 étages de branches tombantes, plus sombres vers le tronc et le bas
  const pos = [], uv = [], col = [], idx = [];
  const quad = (a, b, c, d, ca, cb) => { const n = pos.length / 3; pos.push(...a, ...b, ...c, ...d); uv.push(0, 0, 1, 0, 1, 1, 0, 1); col.push(ca, ca, ca, cb, cb, cb, cb, cb, cb, ca, ca, ca); idx.push(n, n + 1, n + 2, n, n + 2, n + 3); };
  for (let k = 0; k < 15; k++) { const y = .1 + k * .06, r = .44 * Math.pow(1 - (y - .08) / .95, .95) + .03, nb = Math.max(4, Math.round(9 - k * .35));
    for (let b = 0; b < nb; b++) { const a = b / nb * 6.283 + k * 1.7 + Math.random() * .4, ca = Math.cos(a), sa = Math.sin(a), px = -sa, pz = ca, wt = r * .55, dr = r * (.35 + Math.random() * .2), sh = .45 + .55 * (k / 15);
      quad([px * .02, y + .03, pz * .02], [-px * .02, y + .03, -pz * .02], [ca * r - px * wt, y - dr, sa * r - pz * wt], [ca * r + px * wt, y - dr, sa * r + pz * wt], .35 * sh, .95 * sh); } }
  quad([-.03, .9, 0], [.03, .9, 0], [.03, 1.04, 0], [-.03, 1.04, 0], .8, 1);
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); fg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); fg.setIndex(idx); fg.computeVertexNormals();
  const fm = sway(new THREE.MeshLambertMaterial({ map: branch, vertexColors: true, alphaTest: .45, side: THREE.DoubleSide }), .015);
  const trunk = new THREE.CylinderGeometry(.012, .03, 1, 6); trunk.translate(0, .5, 0);
  // silhouettes au loin (deux plans croisés)
  const fir = tex(128, 256, (c, w, h) => { c.fillStyle = '#241a12'; c.fillRect(w / 2 - 3, h * .78, 6, h * .22);
    for (let i = 0; i < 38; i++) { const t = i / 37, y = h * .02 + t * h * .8, half = (w * .04 + t * w * .45) * (.8 + Math.random() * .35);
      c.fillStyle = `hsl(${118 + Math.random() * 30},${22 + Math.random() * 22}%,${6 + Math.random() * 13}%)`; c.beginPath(); c.moveTo(w / 2 + (Math.random() - .5) * 4, y - h * .045);
      c.lineTo(w / 2 - half, y + h * .05 + Math.random() * 6); c.quadraticCurveTo(w / 2, y + h * .02, w / 2 + half, y + h * .05 + Math.random() * 6); c.fill(); } });
  const q1 = new THREE.PlaneGeometry(1, 1); q1.translate(0, .5, 0); const q2 = q1.clone(); q2.rotateY(Math.PI / 2);
  const bb = new THREE.BufferGeometry(), cat = a => [...q1.attributes[a].array, ...q2.attributes[a].array];
  bb.setAttribute('position', new THREE.Float32BufferAttribute(cat('position'), 3)); bb.setAttribute('uv', new THREE.Float32BufferAttribute(cat('uv'), 2)); bb.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(8).fill([0, 1, 0]).flat(), 3)); bb.setIndex([0, 2, 1, 2, 3, 1, 4, 6, 5, 6, 7, 5]);
  const NN = LITE ? 900 : 3200, NF = LITE ? 6000 : 13000;
  const mN = new THREE.InstancedMesh(fg, fm, NN), mT = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: 0x3a2a1d }), NN), mF = new THREE.InstancedMesh(bb, new THREE.MeshLambertMaterial({ map: fir, alphaTest: .5, side: THREE.DoubleSide }), NF);
  mN.castShadow = mT.castShadow = true; mN.receiveShadow = true;
  mN.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: branch, alphaTest: .45 });
  const o = new THREE.Object3D(), c = new THREE.Color(); let kn = 0, kf = 0, tries = 0;
  while ((kn < NN || kf < NF) && tries++ < (NN + NF) * 40) {
    const close = kn < NN && Math.random() < .5, x = close ? vx(REF.z) + (Math.random() - .5) * 520 + 0 : REF.x + (Math.random() - .5) * 2600, z = close ? REF.z - 140 + Math.random() * 900 : REF.z - 600 + Math.random() * 2600, y = H(x, z);
    if (y > 780 || !isForest(x, z) || Math.hypot(x - REF.x, z - REF.z) < 70 || (z > REF.z - 60 && Math.abs(x - vx(z)) < 26 + 10 * fbm(z * .01, 1, 2))) continue;
    const sl = 1 - (H(x + 4, z) - y) ** 2 / 30 - (H(x, z + 4) - y) ** 2 / 30; if (sl < .4) continue;
    const ht = (12 + Math.random() * 20) * (1 - sstep(600, 780, y) * .5), wd = ht * (.8 + Math.random() * .3);
    if (near(x, z)) { if (kn >= NN) continue; o.position.set(x, y - .3, z); o.rotation.set(0, Math.random() * 6, 0); o.scale.set(wd, ht, wd); o.updateMatrix(); mN.setMatrixAt(kn, o.matrix); mT.setMatrixAt(kn, o.matrix);
      const v = .8 + Math.random() * .4; c.setRGB(v * (.95 + Math.random() * .1), v, v * .95); mN.setColorAt(kn++, c); }
    else { if (kf >= NF) continue; const w2 = ht * (.4 + Math.random() * .12); o.position.set(x, y - .4, z); o.rotation.set(0, Math.random() * 6, 0); o.scale.set(w2, ht, w2); o.updateMatrix(); mF.setMatrixAt(kf, o.matrix);
      const v = .75 + Math.random() * .5; c.setRGB(v, v, v); mF.setColorAt(kf++, c); }
  }
  mN.count = mT.count = kn; mF.count = kf; scene.add(mN, mT, mF);
}

/* ---------- L'herbe : des centaines de milliers de brins, qui ondulent ---------- */
{
  const pos = [], col = [];
  for (let b = 0; b < 7; b++) { const a = Math.random() * 6.283, ox = (Math.random() - .5) * .5, oz = (Math.random() - .5) * .5, ht = .55 + Math.random() * .45, bend = (Math.random() - .3) * .35, wd = .035 + Math.random() * .02;
    const dry = Math.random() < .18, tip = dry ? [.66, .6, .34] : [.42 + Math.random() * .12, .55 + Math.random() * .1, .2], base = [.13, .2, .07];
    const P = t => [ox + Math.cos(a) * bend * t * t, ht * t, oz + Math.sin(a) * bend * t * t], px = -Math.sin(a), pz = Math.cos(a);
    for (let s2 = 0; s2 < 3; s2++) { const t0 = s2 / 3, t1 = (s2 + 1) / 3, w0 = wd * (1 - t0), w1 = wd * (1 - t1), A = P(t0), B = P(t1);
      const L = [A[0] - px * w0, A[1], A[2] - pz * w0], R = [A[0] + px * w0, A[1], A[2] + pz * w0], L2 = [B[0] - px * w1, B[1], B[2] - pz * w1], R2 = [B[0] + px * w1, B[1], B[2] + pz * w1];
      const c0 = base.map((v, i) => v + (tip[i] - v) * t0), c1 = base.map((v, i) => v + (tip[i] - v) * t1);
      pos.push(...L, ...R, ...R2, ...L, ...R2, ...L2); col.push(...c0, ...c0, ...c1, ...c0, ...c1, ...c1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const m = sway(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .09);
  const NG = LITE ? 14000 : 52000, mG = new THREE.InstancedMesh(g, m, NG), o = new THREE.Object3D(), c = new THREE.Color(); mG.receiveShadow = true; let k = 0;
  while (k < NG) { const inC = Math.random() < .3, z = inC ? REF.z + (Math.random() - .5) * 150 : REF.z + Math.random() * 720, x = inC ? REF.x + (Math.random() - .5) * 170 : vx(z) + (Math.random() - .5) * 70;
    if ((Math.abs(x - REF.x) < 4.2 && Math.abs(z - REF.z) < 3.8) || Math.abs(x - vx(z) - 6 * Math.sin(z * .03)) < 1.1) continue;
    const sc = .55 + Math.random() * .7; o.position.set(x, H(x, z) - .03, z); o.rotation.set(0, Math.random() * 6, 0); o.scale.set(sc, sc * (.7 + Math.random() * .6), sc); o.updateMatrix(); mG.setMatrixAt(k, o.matrix);
    const v = .8 + Math.random() * .35; c.setRGB(v * (1 + Math.random() * .12), v, v * .9); mG.setColorAt(k++, c); }
  scene.add(mG);
}

/* ---------- Rochers ---------- */
{
  const rg = new THREE.IcosahedronGeometry(1, 3), rp = rg.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < rp.count; i++) { v.fromBufferAttribute(rp, i); const f = 1 + .35 * fbm(v.x * 1.6 + 3, v.z * 1.6 + v.y * 1.3, 3); v.multiplyScalar(f); v.y *= .62; if (v.y < -.2) v.y = -.2; rp.setXYZ(i, v.x, v.y, v.z); } rg.computeVertexNormals();
  const rc = []; for (let i = 0; i < rp.count; i++) { const y = rp.getY(i), n = .5 + .5 * fbm(rp.getX(i) * 4, rp.getZ(i) * 4, 2); const l = .42 + .22 * n + .12 * y; rc.push(l, l * .99, l * .95 + (y > .3 ? .0 : -.03)); }
  rg.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
  const NR = 300, mR = new THREE.InstancedMesh(rg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, map: grain, bumpMap: grain, bumpScale: 2 }), NR), o = new THREE.Object3D(); mR.castShadow = mR.receiveShadow = true; let r = 0;
  while (r < NR) { const z = REF.z - 80 + Math.random() * 760, x = vx(z) + (Math.random() < .5 ? -1 : 1) * (4 + Math.random() * 90); if (Math.hypot(x - REF.x, z - REF.z) < 14) continue;
    const sc = .3 + Math.random() ** 3 * 3.2; o.position.set(x, H(x, z) + sc * .05, z); o.rotation.set((Math.random() - .5) * .4, Math.random() * 6, (Math.random() - .5) * .4); o.scale.set(sc * (.8 + Math.random() * .5), sc, sc); o.updateMatrix(); mR.setMatrixAt(r++, o.matrix); }
  scene.add(mR);
}

/* ---------- Brume ---------- */
const mist = [];
{
  const t = tex(128, 128, (c, w) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
  const m = new THREE.SpriteMaterial({ map: t, transparent: true, opacity: .16, depthWrite: false, fog: true });
  for (let i = 0; i < (LITE ? 34 : 64); i++) { const s = new THREE.Sprite(m); const z = REF.z - 900 + Math.random() * 2600, side = Math.random() < .5 ? -1 : 1, x = vx(z) + side * (70 + Math.random() * 420); s.position.set(x, H(x, z) + 8 + Math.random() * 70, z); s.scale.setScalar(140 + Math.random() * 180); scene.add(s); mist.push(s); }
}

/* ---------- Le panneau de randonnée ---------- */
const SIGN_Z = REF.z + 300, signX = vx(SIGN_Z) + 3.2, SIGN = new THREE.Vector3(signX, H(signX, SIGN_Z), SIGN_Z);
{
  const g = new THREE.Group(); g.position.copy(SIGN);
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: .9 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, 2.6, 10), wood); pole.position.y = 1.3; g.add(pole);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .3, 10), new THREE.MeshStandardMaterial({ color: 0x3f8a6a })); cap.position.y = 2.5; g.add(cap);
  const board = (txt, sub, y, dir) => { const t = tex(512, 110, (c, w, h) => { c.fillStyle = '#e2b53d'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 0; i < 30; i++) c.fillRect(0, Math.random() * h, w, 1);
      c.fillStyle = '#2a2414'; c.font = '600 46px Schibsted Grotesk, Arial'; c.fillText(txt, dir > 0 ? 24 : 70, 58); c.font = '500 30px Schibsted Grotesk, Arial'; c.fillText(sub, dir > 0 ? 24 : 70, 96);
      c.font = '700 54px Arial'; c.fillText(dir > 0 ? '→' : '←', dir > 0 ? w - 70 : 12, 74); });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.25, .27, .035), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), new THREE.MeshStandardMaterial({ map: t, roughness: .8 })]);
    m.position.set(dir * .5, y, 0); g.add(m); };
  board('Refuge Gaïa', '30 s', 2.12, -1); board('Col des Brumes', '2 h 10', 1.78, 1);
  g.rotation.y = -.35; scene.add(g);
}

/* ---------- Le refuge (extérieur et intérieur) ---------- */
const FY = H(REF.x, REF.z) + .25, W = 7, D = 6, WH = 2.7;   // largeur, profondeur, hauteur des murs
const refuge = new THREE.Group(); refuge.position.set(REF.x, FY, REF.z); scene.add(refuge);
const wallOut = new THREE.MeshStandardMaterial({ map: planks([92, 58, 38]), roughness: .95 });
const wallIn = new THREE.MeshStandardMaterial({ map: planks([196, 150, 98]), roughness: .9 });
const floorM = new THREE.MeshStandardMaterial({ map: planks([150, 108, 66], 'v'), roughness: .85 });
const box = (w, h, d, mat, x, y, z, parent = refuge) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; };
{
  const T = .18, dw = 1.15, dh = 2.1;
  // murs en rondins croisés aux angles, ouverts pour la porte et les fenêtres
  const bark = tex(256, 128, (c, w, h) => { c.fillStyle = '#6b4a30'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${Math.random() < .5 ? '30,18,10' : '150,110,70'},${Math.random() * .35})`; c.fillRect(Math.random() * w, Math.random() * h, 20 + Math.random() * 70, 1 + Math.random() * 2); }
    for (let i = 0; i < 6; i++) { const x = Math.random() * w, y = Math.random() * h; c.fillStyle = 'rgba(40,24,12,.7)'; c.beginPath(); c.ellipse(x, y, 5, 3, 0, 0, 6.3); c.fill(); } }, [3, 1]);
  const R = .14, logG = new THREE.CylinderGeometry(R, R, 1, 14, 1); logG.rotateZ(Math.PI / 2);
  { const n = logG.attributes.normal, lc = []; for (let i = 0; i < n.count; i++) { const k = Math.abs(n.getX(i)) > .9 ? .85 : .3 + .7 * Math.pow(Math.max(0, 1 - Math.abs(n.getY(i)) * .9), 1.2) * (n.getY(i) > 0 ? 1 : .7); lc.push(k, k, k); } logG.setAttribute('color', new THREE.Float32BufferAttribute(lc, 3)); }   // rondin bien arrondi : sombre en haut et en bas
  const runs = [], add = (a, b, y, along, at) => { if (b - a > .05) runs.push([a, b, y, along, at]); };
  const win = (y, a, b, lo, hi) => y > lo && y < hi ? [[a, -.55 + .2], [.55 + .2, b]] : [[a, b]];
  for (let i = 0; ; i++) { const y = R + i * R * 1.96; if (y > WH) break;
    add(-W / 2 - .28, W / 2 + .28, y, 'x', -D / 2);                                                           // fond
    if (y < dh) { add(-W / 2 - .28, -dw / 2, y, 'x', D / 2); add(dw / 2, W / 2 + .28, y, 'x', D / 2); } else add(-W / 2 - .28, W / 2 + .28, y, 'x', D / 2);   // façade et porte
    const ys = y + R * .98; if (ys < WH) for (const sx of [-1, 1]) for (const [a, b] of win(ys, -D / 2 - .28, D / 2 + .28, 1.05, 1.95)) add(a, b, ys, 'z', sx * W / 2); }
  const mLog = new THREE.InstancedMesh(logG, new THREE.MeshStandardMaterial({ map: bark, roughness: .95, color: 0xc49a6c, vertexColors: true }), runs.length), oL = new THREE.Object3D();
  runs.forEach(([a, b, y, al, at], i) => { const m = (a + b) / 2; al === 'x' ? oL.position.set(m, y, at) : oL.position.set(at, y, m); oL.rotation.set(0, al === 'x' ? 0 : Math.PI / 2, (Math.random() - .5) * .01); oL.scale.set(b - a, 1, 1); oL.updateMatrix(); mLog.setMatrixAt(i, oL.matrix); });
  mLog.castShadow = mLog.receiveShadow = true; refuge.add(mLog);
  const stone = tex(256, 128, (c, w, h) => { c.fillStyle = '#5d5a55'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 22) for (let x = -(y % 44); x < w; x += 34 + Math.random() * 20) { const l = 85 + Math.random() * 55; c.fillStyle = `rgb(${l},${l - 3},${l - 8})`; c.beginPath(); c.roundRect(x + 2, y + 2, 30 + Math.random() * 16, 18, 6); c.fill(); } }, [6, 1]);
  const base = box(W + .7, .45, D + .7, new THREE.MeshStandardMaterial({ map: stone, roughness: 1 }), 0, -.2, 0); base.castShadow = base.receiveShadow = true;
  box(W - .2, .05, D - .2, floorM, 0, .03, 0);                                                               // plancher
  // toit à deux pans, avec débord
  const shingle = tex(512, 512, (c, w, h) => { c.fillStyle = '#2b2622'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 20 - 20; x < w; x += 40) { const l = 60 + Math.random() * 40; c.fillStyle = `rgb(${l + 10},${l},${l - 8})`; c.fillRect(x + 1, y + 1, 38, 30); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(x, y + 27, 40, 5); } }, [3, 3]);
  const roofM = new THREE.MeshStandardMaterial({ roughness: .9, map: shingle }), ang = .55, half = (W / 2 + .7) / Math.cos(ang);
  for (const s of [-1, 1]) { const r = box(half, .16, D + 1.4, roofM, s * (W / 2 + .7) / 2, WH + Math.tan(ang) * (W / 2 - .7) / 2 + .08, 0); r.rotation.z = -s * ang; r.castShadow = r.receiveShadow = true; }
  const gable = new THREE.Shape(); gable.moveTo(-W / 2, 0); gable.lineTo(W / 2, 0); gable.lineTo(0, Math.tan(ang) * W / 2); gable.closePath();
  for (const z of [-D / 2, D / 2]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(gable), new THREE.MeshStandardMaterial({ map: planks([92, 58, 38]), side: THREE.DoubleSide })); m.position.set(0, WH, z); refuge.add(m); }
  const ceil = new THREE.MeshStandardMaterial({ map: planks([170, 125, 80], 'v'), side: THREE.DoubleSide });
  for (const s of [-1, 1]) { const c = box(W / 2 / Math.cos(ang), .02, D - .2, ceil, s * W / 4, WH + Math.tan(ang) * W / 4 - .1, 0); c.rotation.z = -s * ang; }
  box(.5, 1.4, .5, new THREE.MeshStandardMaterial({ color: 0x55504a }), 1.8, WH + 1.6, -1);               // cheminée
  const door = box(dw, dh, .06, new THREE.MeshStandardMaterial({ map: planks([110, 70, 45], 'v') }), dw / 2, dh / 2, D / 2 + .05); door.geometry.translate(dw / 2, 0, 0); door.position.x = -dw / 2; door.rotation.y = -1.9;  // porte ouverte
  // fenêtres : un rectangle lumineux dehors, la vue sur la montagne dedans
  const view = tex(512, 384, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c9d3d8'); g.addColorStop(1, '#eef2f3'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7d8a92'; c.beginPath(); c.moveTo(0, h * .75); [[.12, .4], [.25, .55], [.42, .22], [.58, .5], [.75, .3], [.9, .55], [1, .45]].forEach(([x, y]) => c.lineTo(x * w, y * h)); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    c.fillStyle = '#f7f9fa'; c.beginPath(); c.moveTo(.32 * w, .32 * h); c.lineTo(.42 * w, .22 * h); c.lineTo(.5 * w, .34 * h); c.lineTo(.44 * w, .3 * h); c.lineTo(.39 * w, .36 * h); c.fill();
    c.beginPath(); c.moveTo(.68 * w, .38 * h); c.lineTo(.75 * w, .3 * h); c.lineTo(.82 * w, .4 * h); c.fill(); c.fillStyle = '#2f3b2c'; c.fillRect(0, h * .82, w, h * .18); });
  const frame = new THREE.MeshStandardMaterial({ color: 0x3b2618 });
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * (W / 2), 1.5, .2); g.rotation.y = -s * Math.PI / 2; refuge.add(g);
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), new THREE.MeshBasicMaterial({ map: view })); inner.position.z = .1; g.add(inner);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), new THREE.MeshStandardMaterial({ color: 0xffc27a, emissive: 0xff9a40, emissiveIntensity: .7 })); outer.position.z = -.1; outer.rotation.y = Math.PI; g.add(outer);
    for (const [w, h, x, y] of [[1.25, .08, 0, .44], [1.25, .08, 0, -.44], [.08, .9, .6, 0], [.08, .9, -.6, 0], [.05, .8, 0, 0]]) box(w, h, .26, frame, x, y, 0, g); }
}
/* l'intérieur */
const IN = {};
{
  const dark = new THREE.MeshStandardMaterial({ color: 0x5a3c26, roughness: .8 }), pine = new THREE.MeshStandardMaterial({ map: planks([186, 140, 88], 'v'), roughness: .8 });
  box(1.8, .07, .95, pine, .5, .78, -.7); for (const [x, z] of [[-.3, -1.1], [1.3, -1.1], [-.3, -.3], [1.3, -.3]]) box(.07, .76, .07, dark, x, .38, z);           // table
  for (const z of [-1.45, .05]) { box(1.7, .06, .32, pine, .5, .46, z); box(.06, .44, .28, dark, -.25, .22, z); box(.06, .44, .28, dark, 1.25, .22, z); }        // bancs
  // poêle et tuyau
  const iron = new THREE.MeshStandardMaterial({ color: 0x1c1c1c, roughness: .6, metalness: .5 });
  const stove = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .8, 18), iron); stove.position.set(-2.7, .4, -2.2); refuge.add(stove);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.6, 10), iron); pipe.position.set(-2.7, 2, -2.2); refuge.add(pipe);
  const fire = box(.22, .14, .02, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), -2.7, .35, -1.88);
  // lits superposés
  const blanket = new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 1 }), blanket2 = new THREE.MeshStandardMaterial({ color: 0x3e4d5c, roughness: 1 });
  for (const [y, m] of [[.45, blanket], [1.45, blanket2]]) { box(2, .08, .9, dark, 2.35, y, -2.4); box(1.9, .14, .82, m, 2.35, y + .11, -2.4); box(.4, .1, .6, new THREE.MeshStandardMaterial({ color: 0xe8e2d4 }), 3.05, y + .22, -2.4); }
  for (const x of [1.36, 3.34]) box(.07, 1.9, .07, dark, x, .95, -1.98);
  // étagère, bocaux, lanterne
  box(1.6, .05, .3, pine, -.2, 1.75, -2.75); for (let i = 0; i < 5; i++) { const j = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .2, 12), new THREE.MeshStandardMaterial({ color: [0xc9a35a, 0x9fb07a, 0xb5654a, 0xe0d6c0, 0x7a8c9a][i], roughness: .4 })); j.position.set(-.85 + i * .3, 1.88, -2.72); refuge.add(j); }
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd9a0 })); lamp.position.set(.5, 2.1, -.7); refuge.add(lamp);
  box(.01, .5, .01, iron, .5, 2.4, -.7);
  const warm = new THREE.PointLight(0xffb36b, LITE ? 9 : 12, 10, 1.6); warm.position.set(.5, 2.05, -.7); refuge.add(warm);
  const stoveL = new THREE.PointLight(0xff7a30, 3, 4, 2); stoveL.position.set(-2.6, .5, -1.7); refuge.add(stoveL);
  IN.fire = fire; IN.stoveL = stoveL;
  // 1. la plante : un edelweiss en pot sur la table
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .14, 14), new THREE.MeshStandardMaterial({ color: 0xa8583a })); pot.position.set(.95, .88, -.55); refuge.add(pot);
  const felt = new THREE.MeshStandardMaterial({ color: 0xf1efe6, roughness: 1 }), leaf = new THREE.MeshStandardMaterial({ color: 0x7f8f6a, roughness: 1 });
  for (let f = 0; f < 3; f++) { const fx = .95 + (f - 1) * .05, fz = -.55 + (f % 2) * .04, fy = 1.02 + f * .03; box(.008, fy - .95, .008, leaf, fx, (fy + .95) / 2, fz);
    for (let p = 0; p < 7; p++) { const pt = new THREE.Mesh(new THREE.ConeGeometry(.012, .06, 4), felt); pt.position.set(fx + Math.cos(p) * .025, fy, fz + Math.sin(p) * .025); pt.rotation.set(Math.PI / 2, 0, -p + Math.PI / 2); pt.rotation.order = 'YXZ'; pt.rotation.y = -p; pt.rotation.x = 1.3; refuge.add(pt); }
    const ctr = new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd9c46a })); ctr.position.set(fx, fy + .005, fz); refuge.add(ctr); }
  // 2. le guide : une affiche au mur du fond
  const poster = tex(512, 700, (c, w, h) => { c.fillStyle = '#efe6d2'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f2a22'; c.fillRect(30, 30, w - 60, 380);
    c.fillStyle = '#e9edf0'; c.beginPath(); c.moveTo(30, 410); c.lineTo(170, 170); c.lineTo(250, 280); c.lineTo(340, 120); c.lineTo(w - 30, 410); c.fill();
    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(318, 168, 10, 0, 6.3); c.fill(); c.fillRect(314, 176, 8, 26); c.strokeStyle = '#c0392b'; c.lineWidth = 3; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(60, 400); c.lineTo(170, 260); c.lineTo(300, 200); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#1f2a22'; c.font = 'italic 56px Instrument Serif, Georgia'; c.fillText('Guide de', 40, 490); c.fillText('haute montagne', 40, 548); c.font = '500 26px Schibsted Grotesk, Arial'; c.fillText('Courses glaciaires · Alpinisme', 40, 610); c.fillText('Renseignez-vous au refuge', 40, 648); });
  const ps = new THREE.Mesh(new THREE.PlaneGeometry(.7, .96), new THREE.MeshStandardMaterial({ map: poster, roughness: .9 })); ps.position.set(1.1, 1.55, -2.89 + .01); refuge.add(ps);
  // 3. l'équipement : corde, piolet, casque au mur de gauche
  const rope = new THREE.Mesh(new THREE.TorusGeometry(.22, .035, 8, 40), new THREE.MeshStandardMaterial({ color: 0x2c6fb8, roughness: .8 })); rope.position.set(-1.85, 1.5, -2.84); refuge.add(rope);
  const rope2 = rope.clone(); rope2.scale.setScalar(.85); rope2.position.x += .03; rope2.rotation.x = .3; refuge.add(rope2);
  const axe = new THREE.Group(); axe.position.set(-1.25, 1.35, -2.82); axe.rotation.set(0, Math.PI / 2, .15); refuge.add(axe);
  box(.035, .7, .035, new THREE.MeshStandardMaterial({ color: 0x2a2a2a, metalness: .6, roughness: .4 }), 0, 0, 0, axe); box(.04, .05, .32, new THREE.MeshStandardMaterial({ color: 0xb8bcc0, metalness: .9, roughness: .3 }), 0, .34, .06, axe);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 10, 0, 6.3, 0, 1.6), new THREE.MeshStandardMaterial({ color: 0xe0b020, roughness: .4 })); helmet.position.set(-1.55, .95, -2.6); refuge.add(helmet);
  box(.8, .04, .4, pine, -1.55, .85, -2.65); box(.05, .8, .05, dark, -1.9, .42, -2.5); box(.05, .8, .05, dark, -1.2, .42, -2.5);
  // 4. la neige : chaussures et raquettes enneigées près de la porte
  const snow = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 1 });
  for (const x of [-1.45, -1.2]) { box(.13, .14, .3, new THREE.MeshStandardMaterial({ color: 0x4a3a2c }), x, .1, -.05); const s = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), snow); s.scale.set(1, .5, 1.6); s.position.set(x, .18, -.05); refuge.add(s); }
  const pile = new THREE.Mesh(new THREE.SphereGeometry(.35, 14, 10, 0, 6.3, 0, 1.4), snow); pile.scale.set(1.2, .35, .8); pile.position.set(-1.9, .05, .25); refuge.add(pile);
  const shoe = new THREE.Mesh(new THREE.TorusGeometry(.18, .02, 6, 24), new THREE.MeshStandardMaterial({ color: 0xc2401f })); shoe.scale.set(1, 1.8, 1); shoe.position.set(-2.95, .55, .9); shoe.rotation.y = Math.PI / 2; refuge.add(shoe);
  IN.spots = [[.95, 1.1, -.55], [1.1, 1.55, -2.85], [-1.55, 1.55, -2.78], [-1.33, .45, -.05]].map(p => new THREE.Vector3(...p));
}

/* ---------- Le trajet du drone ---------- */
const at = (z, up, dx = 0) => { const x = vx(z) + dx; return new THREE.Vector3(x, Math.max(H(x, z), H(x, z + 20), H(x, z - 20), H(x + 8, z), H(x - 8, z)) + up, z); };
const DOOR = new THREE.Vector3(REF.x, FY + 1.6, REF.z + D / 2), INSIDE = new THREE.Vector3(REF.x - .3, FY + 1.62, REF.z + 2.1);
const path = new THREE.CatmullRomCurve3([
  at(REF.z + 1900, 520, -260), at(REF.z + 1300, 230, -90), at(REF.z + 900, 50, -20), at(REF.z + 700, 4),
  at(SIGN_Z + 40, 2.2, -.8), at(SIGN_Z, 2, -1.4), at(SIGN_Z - 40, 2.6), at(REF.z + 100, 3.4),
  new THREE.Vector3(REF.x, FY + 1.8, REF.z + 22), new THREE.Vector3(REF.x, FY + 1.65, REF.z + 9), DOOR, INSIDE], false, 'centripetal');
const L = path.getLength(), ROOM_LOOK = new THREE.Vector3(REF.x + .2, FY + 1.05, REF.z - 2.6);
let s = 0, done = false, inside = false, introT = 0, t0 = performance.now();
const P = new THREE.Vector3(), A = new THREE.Vector3(), look = new THREE.Vector3(), lookS = new THREE.Vector3();
function speed(pos) {   // vite en altitude, au ralenti devant le panneau et à la porte
  const alt = pos.y - H(pos.x, pos.z); let v = clamp(46 + alt * .7, 46, 240);
  v *= lerp(.2, 1, sstep(5, 45, pos.distanceTo(SIGN))); v *= lerp(.08, 1, sstep(1, 22, pos.distanceTo(DOOR)));
  return Math.max(v * sstep(0, .4, introT + .02), 1.1);
}
function place(u) {
  path.getPointAt(u, P); const alt = P.y - H(P.x, P.z); path.getPointAt(Math.min(1, u + clamp(alt * 1.4, 28, 450) / L), A);   // plus on est haut, plus on regarde loin
  const ds = P.distanceTo(SIGN), dd = P.distanceTo(DOOR);
  look.copy(A);
  look.lerp(new THREE.Vector3(SIGN.x, SIGN.y + 1.8, SIGN.z), (1 - sstep(6, 40, ds)) * .85);        // on regarde le panneau en passant
  look.lerp(ROOM_LOOK, 1 - sstep(2, 14, dd));                                                   // puis la pièce
  if (lookS.lengthSq() === 0) lookS.copy(look); lookS.lerp(look, .08);
  camera.position.copy(P); camera.lookAt(lookS);
}

/* ---------- Les points d'information ---------- */
const INFO = [
  { k: 'La plante', t: 'L\'edelweiss', b: '<p>Petite fleur couverte de poils blancs, qui pousse sur les pelouses et rochers calcaires, en général entre 1 800 et 3 000 m. Elle fleurit de juillet à septembre.</p><p>Son duvet la protège du froid, du vent et des ultraviolets, très forts en altitude.</p>', w: 'Elle est protégée dans de nombreuses régions : on la regarde, on la photographie, on ne la cueille pas.' },
  { k: 'Le guide', t: 'Guide de haute montagne', b: '<p>En France, c\'est un métier réglementé : un diplôme d\'État, préparé à l\'ENSA de Chamonix, reconnu à l\'international par l\'UIAGM.</p><p>Il est le seul autorisé à emmener des clients, contre rémunération, sur les glaciers, en alpinisme et en ski hors-piste. Il connaît le terrain, la météo et l\'état de la neige.</p>', w: 'Pour une première course sur glacier ou un sommet que vous ne connaissez pas, partez avec un guide.' },
  { k: 'L\'équipement', t: 'Le sac de course', b: '<ul><li>Chaussures rigides compatibles crampons, crampons et piolet</li><li>Baudrier, casque, corde et mousquetons</li><li>Trois couches de vêtements : respirante, chaude, coupe-vent</li><li>Lunettes de catégorie 4, crème solaire, lampe frontale, eau</li><li>Sur la neige : détecteur de victimes d\'avalanche (DVA), pelle et sonde</li></ul>', w: 'Un équipement ne protège que si l\'on sait s\'en servir : entraînez-vous avant la course.' },
  { k: 'La neige', t: 'Le risque d\'avalanche', b: '<p>Avant de partir, lisez le bulletin d\'estimation du risque d\'avalanche (BERA) de Météo-France. Il utilise l\'échelle européenne de 1 (faible) à 5 (très fort).</p><p>Beaucoup d\'accidents graves arrivent au niveau 3, « marqué », qu\'on a tendance à sous-estimer. Neige fraîche et vent forment des plaques fragiles.</p>', w: 'Toujours le trio DVA, pelle, sonde, et un itinéraire choisi selon le bulletin du jour.' },
];
const pts = [...document.querySelectorAll('.pt')], card = $('#card'), cardIn = $('#card-in'), seen = new Set();
pts.forEach(b => b.addEventListener('click', () => { const d = INFO[+b.dataset.i]; cardIn.innerHTML = `<p class="k">${d.k}</p><h3>${d.t}</h3>${d.b}<p class="why"><b>Pourquoi c'est important :</b> ${d.w}</p>`; card.classList.add('on'); b.classList.add('seen'); seen.add(b.dataset.i); $('#count').textContent = `${seen.size} / 4 découverts`; }));
$('#close').addEventListener('click', () => card.classList.remove('on'));
addEventListener('keydown', e => { if (e.key === 'Escape') card.classList.remove('on'); });
$('#skip').addEventListener('click', () => { s = L - .01; });
$('#replay').addEventListener('click', () => { s = 0; introT = 0; done = inside = false; document.body.classList.remove('inside'); card.classList.remove('on'); $('#bar').classList.remove('gone'); $('#title').classList.remove('out'); lookS.set(0, 0, 0); t0 = performance.now(); });

/* ---------- La boucle ---------- */
let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
const V = new THREE.Vector3(), clock = new THREE.Clock(); let yaw = 0, pitch = 0;
renderer.compile(scene, camera);
renderer.setAnimationLoop(() => {
  const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime; WIND.value = t;
  if (!inside) { sun.target.position.copy(camera.position); sun.position.copy(camera.position).addScaledVector(SUN_DIR, 450); } introT += dt;
  if (performance.now() - t0 > 2200) $('#title').classList.add('out');
  if (!done) { path.getPointAt(s / L, P); s = Math.min(L, s + speed(P) * dt); place(s / L); $('#prog').style.transform = `scaleX(${(s / L).toFixed(4)})`;
    if (s >= L) { done = true; inside = true; document.body.classList.add('inside'); $('#bar').classList.add('gone'); } }
  else { // dans le refuge : la vue suit un peu la souris
    yaw = lerp(yaw, -mx * .5, .05); pitch = lerp(pitch, -my * .25, .05); camera.position.copy(INSIDE); lookS.copy(ROOM_LOOK).sub(INSIDE);
    lookS.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw); lookS.y += pitch * 2; camera.lookAt(lookS.add(INSIDE)); }
  mist.forEach((m, i) => { m.position.x += Math.sin(t * .05 + i) * .06; });
  IN.stoveL.intensity = 2.6 + Math.sin(t * 7) * .4 + Math.sin(t * 13) * .3;
  if (inside) pts.forEach((b, i) => { V.copy(IN.spots[i]).add(refuge.position).project(camera); const vis = V.z < 1 && Math.abs(V.x) < 1.05 && Math.abs(V.y) < 1.05;
    b.style.visibility = vis ? 'visible' : 'hidden'; b.style.transform = `translate(${((V.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - V.y) / 2 * innerHeight).toFixed(1)}px)`; });
  renderer.render(scene, camera);
});
window.drone = { get s() { return s; }, set s(v) { s = v; lookS.set(0, 0, 0); }, L, near: q => { let b = 0, bd = 1e9; for (let i = 0; i <= 2000; i++) { const d = path.getPointAt(i / 2000).distanceTo(q === 'sign' ? SIGN : DOOR); if (d < bd) { bd = d; b = i / 2000; } } return b * L; }, duration: () => { let T = 0, x = 0; const q = new THREE.Vector3(); const it = introT; introT = 9; while (x < L - .02) { path.getPointAt(x / L, q); const v = speed(q); x += v / 60; T += 1 / 60; } introT = it; return T; }, clearance: () => { let m = 1e9; for (let i = 0; i <= 3000; i++) { const q = path.getPointAt(i / 3000); if (q.distanceTo(DOOR) > 12) m = Math.min(m, q.y - H(q.x, q.z)); } return m; } };   // accès de test : avancer le vol
// écran en hauteur (téléphone) : on élargit le champ pour garder toute la pièce et les 4 points
function fit() { const a = innerWidth / innerHeight; camera.aspect = a; camera.fov = a < 1 ? Math.min(100, 2 * Math.atan(Math.tan(37 * Math.PI / 180) / a) * 180 / Math.PI) : 58; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); }
fit(); addEventListener('resize', fit);
