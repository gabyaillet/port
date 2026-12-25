// Assemble la vallée et la fait vivre selon l'état de la partie.
import * as THREE from 'three';
import { U, T, LOCAL, couches, hasard, lisse, mel } from './commun.js';
import { creerRelief } from './relief.js';
import { creerCiel } from './ciel.js';
import { creerLac } from './eau.js';
import { creerForet } from './arbres.js';
import { MODELES, Serie, matiereBati, instancier } from './batir.js';
import * as O from './objets.js';
import { creerGens } from './gens.js';
import { dresserPlan, Trace } from './plan.js';
import { bruit } from './bruit.js';

const LAC = [-300, 40];
export async function creerMonde(canvas, qualite, avance, qui) {
  const r = new THREE.WebGLRenderer({ canvas, context: canvas.getContext('webgl2', { alpha: false, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance' }), antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.info.autoReset = false;
  const aniso = Math.min(qualite > 1 ? 8 : 4, r.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene(); scene.matrixWorldAutoUpdate = true;
  const cam = new THREE.PerspectiveCamera(38, 1, 1.2, 9000);
  avance(.05); const relief = await creerRelief(qualite, aniso); avance(.35);
  const H = relief.hauteur, plan = dresserPlan(H); avance(.42);
  const { RUES, LIFTS, PISTES, SENTIERS, REFUGES, LOTS, fixes } = plan;
  scene.add(relief.horizon, relief.blocs);

  // ---- où poussent les arbres
  function densite(x, z) {
    const y = H(x, z), p = plan.pente(x, z), n = bruit(x * .011, z * .011), n2 = bruit(x * .045 + 9, z * .045); let d = lisse(.40, .62, n + .16 + p * .55) * (.7 + .5 * n2);
    d *= lisse(345, 285, y + n2 * 60) * lisse(1.02, .72, p) * lisse(1.6, 3.4, y); const v = Math.hypot((x - 270) / 300, (z - 75) / 140); d *= lisse(.75, 1.15, v + (n - .5) * .5) + .035; if (x > 330 && z > 120 && z < 420 && y < 40) d *= .25;
    if (d > .004) { const q = plan.dRue(x, z); if (q < 3.5) d = 0; if (plan.dSeg(x, z) < 6 && z > 190) d *= .5; }
    return { d: d * .95, y, reserve: y > 20 && y < 270 && p < .8 && v > 1 && Math.abs(n - .42) < .16 };
  }
  // ---- masques peints
  const gM = relief.cMonde.getContext('2d'), gL = relief.cLocal.getContext('2d'), kM = 1024 / T, kL = 2048 / LOCAL.l;
  { const im = gM.createImageData(1024, 1024); for (let j = 0; j < 1024; j += 4) for (let i = 0; i < 1024; i += 4) { const d = Math.min(1, densite(i / kM - T / 2, j / kM - T / 2).d * 1.15) * 255; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { const k = ((j + b) * 1024 + i + a) * 4; im.data[k] = d; im.data[k + 3] = 255; } } gM.putImageData(im, 0, 0); gM.filter = 'blur(3px)'; gM.drawImage(relief.cMonde, 0, 0); gM.filter = 'none'; }
  gL.fillStyle = '#000'; gL.fillRect(0, 0, 2048, 2048);
  const ligne = (g, t, l, col, monde) => { const k = monde ? kM : kL, ox = monde ? -T / 2 : LOCAL.x, oz = monde ? -T / 2 : LOCAL.z; g.globalCompositeOperation = 'lighter'; g.strokeStyle = col; g.lineCap = g.lineJoin = 'round'; g.lineWidth = l * k; g.beginPath(); t.p.forEach((p, i) => g[i ? 'lineTo' : 'moveTo']((p[0] - ox) * k, (p[1] - oz) * k)); g.stroke(); g.globalCompositeOperation = 'source-over'; };
  const rond = (g, x, z, rad, col, monde) => { const k = monde ? kM : kL, ox = monde ? -T / 2 : LOCAL.x, oz = monde ? -T / 2 : LOCAL.z, X = (x - ox) * k, Z = (z - oz) * k, d = g.createRadialGradient(X, Z, 0, X, Z, rad * k); d.addColorStop(0, col); d.addColorStop(.62, col); d.addColorStop(1, '#000'); g.globalCompositeOperation = 'lighter'; g.fillStyle = d; g.beginPath(); g.arc(X, Z, rad * k, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; };
  RUES.forEach((q, i) => { ligne(gL, q.t, q.l + 2.4, '#000050'); ligne(gL, q.t, q.l, q.m === 'p' ? '#00ff00' : '#ff0000'); }); rond(gL, plan.place[0], plan.place[1], 21, '#00ff00');
  avance(.45);

  const [foret, tb, tbn] = await Promise.all([creerForet(relief, qualite, densite, aniso), couches('a/b', [0, 1, 2, 3, 4, 5, 6, 7], 512, aniso), couches('a/b', [0, 1, 2, 3, 4, 5, 6, 7].map(i => i + 'n'), 512, aniso)]); avance(.65);
  scene.add(foret.mesh);
  const mBati = matiereBati(tb, tbn), mInst = instancier(mBati);
  const eau = creerLac(relief, qualite); scene.add(eau.lac); const ciel = creerCiel(); scene.add(ciel.dome);

  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), UN = new THREE.Vector3(1, 1, 1), HAUT = new THREE.Vector3(0, 1, 0);
  const mat = (x, y, z, ry = 0, s = 1) => M4.compose(V.set(x, y, z), Q.setFromAxisAngle(HAUT, ry), UN.clone().multiplyScalar(s));
  const series = {}; const serie = (nom, geo, max) => { if (!series[nom]) { series[nom] = new Serie(geo(), mInst, max); scene.add(series[nom].mesh); } return series[nom]; };

  // ---- bâtiments
  const chantiers = [], obstacles = [];
  function batir(type, i, lot, anime) {
    const v = i % MODELES[type].length, s = serie('b' + type + v, () => MODELES[type][v]().geo(), type === 'gite' || type === 'logement' ? 14 : 10), y = Math.max(lot.y, H(lot.x, lot.z)) + .1;
    const k = s.poser(mat(lot.x, y, lot.z, lot.r), anime ? .001 : 1, (i * .37 + lot.x * .01) % 1); if (k < 0) return;
    rond(gL, lot.x, lot.z, lot.e + 3, '#000090'); masquesSales = true; foret.couper(lot.x, lot.z, lot.e + 3); obstacles.push([lot.x, lot.z, lot.e * .72]); lot.pose = 1;
    if (anime) chantiers.push({ s, k, t: 0, lot });
  }
  let masquesSales = true;
  batir('eglise', 0, fixes.eglise); batir('mairie', 0, fixes.mairie); fixes.fermes.forEach((f, i) => batir('ferme', i, f));

  // ---- remontées
  const gCable = new THREE.BufferGeometry(); gCable.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); const lignesCable = [];
  const remontees = [];
  function remontee(type, i) {
    const [b, h] = LIFTS[type][i], gros = type === 'telecabine', hp = type === 'teleski' ? 6 : type === 'telesiege' ? 9.5 : 15, br = type === 'teleski' ? 1.1 : type === 'telesiege' ? 2.2 : 3, dx = h[0] - b[0], dz = h[1] - b[1], l = Math.hypot(dx, dz), ry = Math.atan2(dx, dz), n = Math.max(2, Math.round(l / (gros ? 78 : 46)));
    const g = serie('gare' + (gros ? 1 : 0), () => O.gare(gros), 24), py = serie('pyl' + type, () => O.pylone(hp, br), 60), hg = gros ? 6.2 : 4; g.poser(mat(b[0], H(b[0], b[1]) + .2, b[1], ry + Math.PI), 1); g.poser(mat(h[0], H(h[0], h[1]) + .2, h[1], ry), 1);
    const P = [[b[0], H(b[0], b[1]) + hg, b[1]]]; for (let k = 1; k < n; k++) { const t = k / n, x = b[0] + dx * t, z = b[1] + dz * t, y = H(x, z); py.poser(mat(x, y, z, ry), 1); P.push([x, y + hp - .4, z]); foret.couper(x, z, 4); } P.push([h[0], H(h[0], h[1]) + hg, h[1]]);
    // câbles qui pendent un peu entre deux pylônes
    const C = []; for (let k = 0; k < n; k++) for (let q = 0; q < 8; q++) { const t = q / 8, a = P[k], c = P[k + 1]; C.push([mel(a[0], c[0], t), mel(a[1], c[1], t) - 4 * t * (1 - t) * (gros ? 3 : 1.4), mel(a[2], c[2], t)]); } C.push(P[n]); const nx = dz / l, nz = -dx / l;
    for (const s of [-1, 1]) for (let k = 0; k < C.length - 1; k++) lignesCable.push(C[k][0] + nx * br * s, C[k][1], C[k][2] + nz * br * s, C[k + 1][0] + nx * br * s, C[k + 1][1], C[k + 1][2] + nz * br * s);
    gCable.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lignesCable), 3)); gCable.computeBoundingSphere();
    const S = [0]; for (let k = 1; k < C.length; k++) S.push(S[k - 1] + Math.hypot(C[k][0] - C[k - 1][0], C[k][1] - C[k - 1][1], C[k][2] - C[k - 1][2]));
    const nb = Math.round(S[S.length - 1] * 2 / (gros ? 34 : type === 'telesiege' ? 17 : 13)), sv = serie('v' + type, type === 'teleski' ? O.perche : gros ? O.cabine : O.siege, type === 'telecabine' ? 90 : 260), ids = []; for (let k = 0; k < nb; k++) { const id = sv.poser(mat(0, -50, 0), 1); if (id >= 0) { sv.V.array[id * 4 + 2] = gros ? [3, 0, 4][k % 3] : 0; ids.push(id); } }
    for (let t = 0; t < 1; t += .012) foret.couper(b[0] + dx * t, b[1] + dz * t, gros ? 7 : 5.5);
    remontees.push({ type, C, S, L: S[S.length - 1], nx, nz, br, sv, ids, ry, v: gros ? 7 : type === 'teleski' ? 4 : 5 });
    const pi = PISTES.find(p => p.type === type && p.i === i); if (pi) { ligne(gM, pi.t, pi.l, '#00ff00', true); masquesSales = true; pi.ouverte = 1; for (let s = 0; s < pi.t.l; s += 6) { const q = pi.t.a(s); foret.couper(q[0], q[1], pi.l * .56); } }
  }
  const mCable = new THREE.ShaderMaterial({ vertexShader: 'void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(.05,.055,.065,1.);}' }), cable = new THREE.LineSegments(gCable, mCable); cable.frustumCulled = false; scene.add(cable);

  // ---- lac
  const pontons = [[-44, 62, -Math.PI / 2], [-60, 112, -Math.PI / 2 - .25], [-62, 0, -Math.PI / 2 + .35], [-150, 148, Math.PI + .1]]; const surPonton = [];
  function rive(x, z, a) { let q = 0; const dx = Math.sin(a), dz = Math.cos(a); while (H(x, z) > .15 && q++ < 90) { x += dx; z += dz; } while (H(x, z) < .3 && q++ < 200) { x -= dx * .5; z -= dz * .5; } return [x, z]; }
  const nbBarques = []; const bateaux = [], plages = [[-34, 24], [-42, 88], [-52, -32], [-84, 146]], tentes = [];
  const actions = {
    gite: i => batir('gite', i, LOTS.gite[i], anim), logement: i => batir('logement', i, LOTS.logement[i], anim), auberge: i => batir('auberge', i, LOTS.auberge[i], anim), commerce: i => batir('commerce', i, LOTS.commerce[i], anim), hotel: i => batir('hotel', i, LOTS.hotel[i], anim), residence: i => batir('residence', i, LOTS.residence[i], anim), palace: i => batir('palace', i, LOTS.palace[i], anim), service: i => batir('service', i, LOTS.service[i], anim),
    parking: i => { batir('parking', i, LOTS.parking[i], anim); const l = LOTS.parking[i], v = serie('voitureP', O.voiture, 170), c = Math.cos(l.r), s = Math.sin(l.r), R = hasard(i + 40); for (let k = 0; k < 24; k++) if (R() < .86) { const x = -14.7 + (k % 12) * 2.66, z = k < 12 ? 7.2 : -7.2, id = v.poser(mat(l.x + x * c + z * s, l.y + .3, l.z - x * s + z * c, l.r + (k < 12 ? 0 : Math.PI)), 1); if (id >= 0) v.V.array[id * 4 + 2] = R() * 8 | 0; } },
    epuration: i => { if (i === 0 && LOTS.epuration[0]) batir('epuration', 0, LOTS.epuration[0], anim); }, chaufferie: i => { if (i === 0 && LOTS.chaufferie[0]) batir('chaufferie', 0, LOTS.chaufferie[0], anim); },
    sentier: i => { const t = SENTIERS[i % SENTIERS.length]; if (!t) return; ligne(gL, t, 2.1, '#0000e0'); masquesSales = true; t.ouvert = 1; for (let s = 0; s < t.l; s += 4) { const q = t.a(s); foret.couper(q[0], q[1], 2.4); } },
    refuge: i => { const p = REFUGES[i]; batir('refuge', i, { x: p[0], z: p[1], e: 9, y: H(p[0], p[1]), r: Math.atan2(-p[0] + 50, 60 - p[1]) }, anim); },
    teleski: i => remontee('teleski', i), telesiege: i => remontee('telesiege', i), telecabine: i => remontee('telecabine', i),
    canons: i => { const p = PISTES.filter(q => q.ouverte), s = serie('canon', O.canon, 40); for (let k = 0; k < 6; k++) { const t = p[(i + k) % Math.max(1, p.length)]; if (!t) return; const q = t.t.a(t.t.l * (.15 + k * .13)); const x = q[0] + q[3] * t.l * .5, z = q[1] - q[2] * t.l * .5; s.poser(mat(x, H(x, z), z, k), 1); } },
    ponton: i => { const p = pontons[i], [x, z] = rive(...p), s = serie('ponton', () => O.ponton(20), 6); s.poser(mat(x - Math.sin(p[2]) * 3, 0, z - Math.cos(p[2]) * 3, p[2]), 1); surPonton.push([x, z, p[2]]); },
    barques: i => { for (let k = 0; k < 4; k++) { const s = serie('barque', () => O.barque(false), 24), id = s.poser(mat(0, -20, 0), 1); bateaux.push({ s, id, a: k * 1.6 + i, r: .35 + (k * .17 + i * .11) % .5, v: .012 + k * .003, lent: 1 }); } },
    plage: i => { const [x, z] = plages[i]; rond(gM, x, z, 26, '#0000ff', true); masquesSales = true; foret.couper(x, z, 26); const s = serie('parasol', O.parasol, 80), R = hasard(i + 3); for (let k = 0; k < 18; k++) { const a = R() * 6.28, d = R() * 19, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (H(X, Z) < .5 || plan.dRue(X, Z) < 1.5) continue; const id = s.poser(mat(X, H(X, Z), Z, R() * .6 - 1.9), 1); if (id >= 0) s.V.array[id * 4 + 2] = [5, 3, 4, 7][k % 4]; } plages[i].ouverte = 1; },
    camping: i => { const c = [[28, 22], [40, 160], [6, -48], [-190, 186]][i], s = serie('tente', O.tente, 130), R = hasard(i + 11); foret.couper(c[0], c[1], 24); rond(gL, c[0], c[1], 22, '#000048'); masquesSales = true; let n = 0; for (let k = 0; k < 90 && n < 28; k++) { const a = R() * 6.28, d = Math.sqrt(R()) * 26, X = c[0] + Math.cos(a) * d, Z = c[1] + Math.sin(a) * d; if (H(X, Z) < 1.2 || plan.dRue(X, Z) < 2 || plan.pente(X, Z) > .4 || !plan.boise(X, Z)) continue; n++; const id = s.poser(mat(X, H(X, Z) - .05, Z, R() * 6, 1.15), 1); if (id >= 0) s.V.array[id * 4 + 2] = [5, 4, 7, 6, 3][R() * 5 | 0]; } },
    moteur: i => { for (let k = 0; k < 2; k++) { const s = serie('horsbord', () => O.barque(true), 8), id = s.poser(mat(0, -20, 0), 1); bateaux.push({ s, id, a: k * 3 + i * 1.3, r: .55 + .1 * ((i + k) % 3), v: .1 + .02 * k, moteur: 1 }); } },
    thermes: i => { const [x, z, a] = [[-96, 182, Math.PI - .15], [-14, -86, -2.2]][i]; batir('thermes', i, { x, z, e: 17, y: Math.max(1.4, H(x, z)), r: a }, anim); },
    roseliere: i => { const s = serie('roseau', O.roseaux, 240), R = hasard(i + 70); let n = 0; for (let k = 0; k < 900 && n < 26; k++) { const a = (.15 + i * .78 + R() * .7), d = .7 + R() * .45, X = LAC[0] + Math.cos(a) * 270 * d, Z = LAC[1] + Math.sin(a) * 120 * d, h = H(X, Z); if (h > .25 || h < -1) continue; n++; s.poser(mat(X, -.1, Z, R() * 6, .8 + R() * .5), 1); } },
    filtration: i => { const s = serie('bassin', O.bassin, 8), x = 6 + (i % 3) * 15, z = 118 + (i / 3 | 0) * 12 + (i % 3) * 5; s.poser(mat(x, H(x, z) + .1, z, .35), 1); },
    reboisement: (i, n) => foret.replanter(n / 6), agents() { }, gardes() { }, ramassage() { }, berges() { },
  };
  let anim = false; const poses = {}; let pret = false;
  function synchroniser(n, a = true) { anim = a; const neufs = []; for (const id in n) { poses[id] ??= 0; while (poses[id] < n[id]) { actions[id]?.(poses[id], poses[id] + 1); poses[id]++; neufs.push(id); } } return neufs; }
  function ouEst(id, i) { const L = LOTS[id]; if (L?.[i]) return [L[i].x, L[i].z, L[i].e * 5 + 45]; if (id === 'refuge') return [...REFUGES[i], 90]; if (LIFTS[id]) { const [b, h] = LIFTS[id][i]; return [(b[0] * .6 + h[0] * .4), (b[1] * .6 + h[1] * .4), 260]; } if (id === 'sentier') { const t = SENTIERS[i % SENTIERS.length], q = t.a(t.l * .3); return [q[0], q[1], 220]; } if (id === 'plage') return [...plages[i], 110]; if (id === 'ponton') return [pontons[i][0] - 14, pontons[i][1], 100]; if (id === 'thermes') return [...[[-96, 182], [-14, -86]][i], 120]; return null; }

  // lampadaires le long des rues pavées
  { const s = serie('lampe', O.lampadaire, 90); for (const q of RUES.slice(1, 4)) for (let d = 10; d < q.t.l; d += 26) { const p = q.t.a(d), g = (d / 26 | 0) % 2 ? 1 : -1, x = p[0] - p[3] * (q.l / 2 + .7) * g, z = p[1] + p[2] * (q.l / 2 + .7) * g; if (Math.hypot(x - plan.place[0], z - plan.place[1]) > 16) s.poser(mat(x, H(x, z), z), 1); } }

  // ---- circulation, passants, skieurs
  const nV = [40, 70, 110][qualite], autos = serie('voiture', O.voiture, nV), AU = []; { const R = hasard(8); for (let i = 0; i < nV; i++) { const id = autos.poser(mat(0, -60, 0), 1); autos.V.array[id * 4 + 2] = R() * 8 | 0; AU.push({ id, s: R() * RUES[0].t.l, sens: i % 2 ? 1 : -1, v: 9 + R() * 3, q: 0 }); } }
  const foule = await creerGens('foule', [70, 130, 240][qualite], aniso); foule.forEach(f => scene.add(f.mesh)); avance(.82);
  const maires = {}; async function maire(sexe) { if (!maires[sexe]) { const [m] = await creerGens(sexe, 1, aniso); scene.add(m.mesh); maires[sexe] = m; } for (const k in maires) maires[k].mesh.visible = k === sexe; return maires[sexe]; }
  const nG = foule.length * foule[0].max, GENS = []; { const R = hasard(21); for (let i = 0; i < nG; i++) GENS.push({ c: i % 4, a: R(), b: R(), d: R(), e: R(), s: R() * 1000, sens: R() < .5 ? 1 : -1, k: R() }); }
  const sacs = serie('sac', O.sac, 260), SACS = []; { const R = hasard(31); for (let i = 0; i < 260; i++) { const l = i % 3; let x, z, q = 0; do { if (l === 0) { const t = RUES[R() * RUES.length | 0].t.a(R() * 480), o = (R() < .5 ? -1 : 1) * (4 + R() * 5); x = t[0] - t[3] * o; z = t[1] + t[2] * o; } else if (l === 1) { const S = SENTIERS[R() * 3 | 0].a(R() * 500), o = (R() - .5) * 14; x = S[0] - S[3] * o; z = S[1] + S[2] * o; } else { const a = R() * 6.28; x = LAC[0] + Math.cos(a) * 275; z = LAC[1] + Math.sin(a) * 118; for (let k = 0; k < 40 && H(x, z) < .4; k++) { x += Math.cos(a) * 2; z += Math.sin(a) * 2; } } } while ((H(x, z) < .3 || H(x, z) > 330) && q++ < 20); const id = sacs.poser(mat(x, H(x, z) - .04, z, R() * 6, .9 + R() * .8), 0); sacs.V.array[id * 4 + 2] = [1, 1, 0, 4][R() * 4 | 0]; SACS.push({ id, x, z, l }); } }

  // ---- ombres du soleil autour de ce que l'on regarde
  const om = new THREE.WebGLRenderTarget(qualite > 0 ? 2048 : 1024, qualite > 0 ? 2048 : 1024, { depthBuffer: true }); om.depthTexture = new THREE.DepthTexture(om.width, om.width, THREE.UnsignedIntType); om.depthTexture.compareFunction = THREE.LessEqualCompare; om.depthTexture.minFilter = om.depthTexture.magFilter = THREE.LinearFilter; const leurre = new THREE.WebGLRenderTarget(2, 2); leurre.depthTexture = new THREE.DepthTexture(2, 2, THREE.UnsignedIntType); leurre.depthTexture.compareFunction = THREE.LessEqualCompare; r.setRenderTarget(leurre); r.clear(); r.setRenderTarget(null); U.uOmbreT.value = om.depthTexture;
  const oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 1400), sansOmbre = [relief.blocs, relief.horizon, eau.lac, ciel.dome, cable]; let tOmbre = 0;
  function ombres(c, ray) {
    const e = Math.max(60, Math.min(330, ray * 1.15)), s = U.uSoleil.value; oc.left = oc.bottom = -e; oc.right = oc.top = e; oc.updateProjectionMatrix(); const y = H(c.x, c.z), pas = 2 * e / om.width; oc.position.set(c.x, y, c.z).addScaledVector(s, 700); oc.lookAt(c.x, y, c.z); oc.updateMatrixWorld();
    const p = new THREE.Vector3(c.x, y, c.z).applyMatrix4(oc.matrixWorldInverse), dx = p.x - Math.round(p.x / pas) * pas; oc.translateX(dx); oc.updateMatrixWorld(); U.uOmbreM.value.multiplyMatrices(oc.projectionMatrix, oc.matrixWorldInverse);
    sansOmbre.forEach(o => o.visible = false); U.uPasse.value = 1; U.uOmbreOn.value = 0; U.uOmbreT.value = leurre.depthTexture; r.setRenderTarget(om); r.clear(); r.render(scene, oc); r.setRenderTarget(null); U.uPasse.value = 0; U.uOmbreOn.value = 1; U.uOmbreT.value = om.depthTexture; sansOmbre.forEach(o => o.visible = true);
  }

  // ---- caméra : on glisse, on tourne, on zoome, jamais sous terre
  const C = { x: 150, z: 90, y: 20, d: 330, a: .62, p: .34, X: 150, Z: 90, D: 330, A: .62, P: .34 }, vol = { t: 1 };
  const taille = { w: 0, h: 0, dpr: 1 };
  function dimension(w, h, dpr) { taille.w = w; taille.h = h; taille.dpr = dpr; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 52 : 38; cam.updateProjectionMatrix(); }
  function viser(x, z, d, a, p) { C.X = x; C.Z = z; if (d) C.D = d; if (a !== undefined) { let e = (a - C.A) % 6.2832; if (e > 3.1416) e -= 6.2832; if (e < -3.1416) e += 6.2832; C.A += e; } if (p) C.P = p; }
  const decal = { x: 0, y: 0 };
  function camera(dt, suivi) {
    if (suivi) { C.X = suivi.x; C.Z = suivi.z; } C.X = Math.max(-620, Math.min(760, C.X)); C.Z = Math.max(-420, Math.min(640, C.Z)); C.D = Math.max(suivi ? 9 : 34, Math.min(suivi ? 60 : 720, C.D)); C.P = Math.max(suivi ? .10 : .13, Math.min(1.25, C.P));
    const k = 1 - Math.exp(-dt * (suivi ? 7 : 4.2)); C.x += (C.X - C.x) * k; C.z += (C.Z - C.z) * k; C.d += (C.D - C.d) * k; C.a += (C.A - C.a) * k; C.p += (C.P - C.p) * k; const y0 = Math.max(0, H(C.x, C.z)) + (suivi ? 2 : 4); C.y += (y0 - C.y) * k;
    const cx = C.x - Math.sin(C.a) * Math.cos(C.p) * C.d, cz = C.z + Math.cos(C.a) * Math.cos(C.p) * C.d; let cy = C.y + Math.sin(C.p) * C.d; cy = Math.max(cy, H(cx, cz) + (suivi ? 1.6 : 9), 1.6); cam.position.set(cx, cy, cz); cam.lookAt(C.x, C.y, C.z); cam.clearViewOffset(); if (decal.x || decal.y) cam.setViewOffset(taille.w, taille.h, decal.x, decal.y, taille.w, taille.h); cam.near = Math.max(.35, C.d * .02); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function sol(px, py) { v2.set(px / taille.w * 2 - 1, 1 - py / taille.h * 2); ray.setFromCamera(v2, cam); const o = ray.ray.origin, d = ray.ray.direction; let t = 0; for (let i = 0; i < 400; i++) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, h = Math.max(0, H(x, z)); if (y < h + .05) return [x, z]; t += Math.max(.4, (y - h) * .55); if (t > 3000) return null; } return null; }
  const pv = new THREE.Vector3(); function ecran(x, y, z) { pv.set(x, y, z).project(cam); return pv.z > 1 ? null : [(pv.x * .5 + .5) * taille.w, (.5 - pv.y * .5) * taille.h, cam.position.distanceTo(V.set(x, y, z))]; }

  // ---- une image
  const w = U.uSaison.value, A4 = [0, 0, 0, 0]; let P3 = [.05, .04, .04], tour = 0, fluxV = 0, ralenti = 1, tb0 = 0;
  const NEIGE = [[60, 330], [420, 470], [420, 230], [40, -140]];       // limite de la neige : début, fin de saison
  let leger = 0;
  function image(dt, e) {   // e : { saison, f, P, V, H, maire, ... }
    U.uTemps.value += dt; tour++;
    // saisons en fondu
    const f = e.f, s = e.saison, q = lisse(.0, .16, f); for (let i = 0; i < 4; i++) w.setComponent(i, 0); w.setComponent((s + 3) % 4, (1 - q)); w.setComponent(s, w.getComponent(s) + q);
    const n0 = NEIGE[s], pn = NEIGE[(s + 3) % 4][1]; let nl = mel(n0[0], n0[1], lisse(.05, 1, f)); nl = mel(pn, nl, lisse(0, .12, f)); if (s === 3) nl += (1 - (e.neige ?? 1)) * 150; U.uNeige.value = nl;
    U.uGel.value = s === 3 ? lisse(.12, .4, f) : s === 0 ? 1 - lisse(.0, .18, f) : 0;
    for (let i = 0; i < 3; i++) P3[i] += (e.P[i] - P3[i]) * Math.min(1, dt * .8); U.uP.value.set(...P3); const pm = P3[0] * .6 + P3[1] * .25 + P3[2] * .15, sm = Math.pow(Math.max(0, pm - .14), 1.25) * 1.25;
    const nuit = ciel.regler((f + .13) % 1, w, sm, e.gris || 0); relief.ombres(r, tour < 3);
    if (masquesSales) { relief.tMonde.needsUpdate = relief.tLocal.needsUpdate = true; masquesSales = false; }
    for (let i = chantiers.length - 1; i >= 0; i--) { const c = chantiers[i]; c.t += dt / 1.5; c.s.pousse(c.k, Math.min(1, c.t)); if (c.t >= 1) chantiers.splice(i, 1); }

    // voitures : d'autant plus nombreuses que le village attire
    const na = Math.min(nV, e.V <= 0 ? 0 : Math.round(3 + 11 * Math.log10(1 + e.V * (e.voitures ?? 1)) * (e.voitures ?? 1))), R0 = RUES[0].t, bouchon = lisse(nV * .5, nV, na);
    for (const a of AU) { if (a.id >= na) { if (a.vu !== 0) { a.vu = 0; autos.pousse(a.id, 0); } continue; } if (a.vu !== 1) { a.vu = 1; autos.pousse(a.id, 1); } a.s += a.sens * a.v * dt * (1 - bouchon * (.45 + .5 * Math.max(0, Math.sin(a.s * .02 + U.uTemps.value * .3)))); if (a.s < 0) a.s = R0.l; if (a.s > R0.l) a.s = 0; const p = R0.a(a.s, A4), o = -1.55 * a.sens, x = p[0] - p[3] * o, z = p[1] + p[2] * o, dx = p[2] * a.sens, dz = p[3] * a.sens, y = H(x, z), y1 = H(x + dx * 1.4, z + dz * 1.4), y2 = H(x - dx * 1.4, z - dz * 1.4); Q.setFromEuler(EU.set(-Math.atan2(y1 - y2, 2.8), Math.atan2(dx, dz), 0, 'YXZ')); M4.compose(V.set(x, (y1 + y2) / 2 + .08, z), Q, UNI); autos.bouger(a.id, M4); }
    // cabines et sièges
    for (const L of remontees) { const actif = L.type === 'teleski' ? s === 3 || (s === 0 && f < .2) : 1; if (!actif && L.gele) continue; L.gele = !actif; L.t = ((L.t || 0) + dt * L.v) % (2 * L.L); L.ids.forEach((id, k) => { let d = (L.t + k * 2 * L.L / L.ids.length) % (2 * L.L), g = 1; if (d > L.L) { d = 2 * L.L - d; g = -1; } let j = 1; while (j < L.S.length - 1 && L.S[j] < d) j++; const t = (d - L.S[j - 1]) / (L.S[j] - L.S[j - 1]), a = L.C[j - 1], b = L.C[j]; L.sv.bouger(id, mat(mel(a[0], b[0], t) + L.nx * L.br * g, mel(a[1], b[1], t), mel(a[2], b[2], t) + L.nz * L.br * g, L.ry + (g < 0 ? Math.PI : 0))); }); }
    // bateaux
    const gel = U.uGel.value > .3; let sg = 0; for (const b of bateaux) { const m = b.moteur && e.sansMoteur; if (gel || (m && b.moteur)) { b.s.bouger(b.id, mat(0, -30, 0)); continue; } b.a += b.v * dt * (b.moteur ? 1 : 1); const X = LAC[0] - 0 + Math.cos(b.a) * 205 * b.r * 1.05 + 25, Z = LAC[1] + Math.sin(b.a) * 78 * b.r * 1.1 + Math.sin(b.a * 2.3) * 8, dx = -Math.sin(b.a) * 205 * b.r, dz = Math.cos(b.a) * 78 * b.r, ry = Math.atan2(dx, dz); Q.setFromEuler(EU.set(b.moteur ? -.09 : 0, ry, Math.sin(U.uTemps.value * 1.4 + b.a * 9) * .05, 'YXZ')); M4.compose(V.set(X, -.12 + Math.sin(U.uTemps.value * 1.1 + b.id) * .05, Z), Q, UNI); b.s.bouger(b.id, M4); if (b.moteur && sg < 6) { const l = Math.hypot(dx, dz); eau.sillages[sg++].set(X - dx / l * 2, Z - dz / l * 2, Math.atan2(dz, dx), 1); } } while (sg < 6) eau.sillages[sg++].w = 0;

    // passants
    foule.forEach(g => g.debut()); const ng = Math.min(nG, Math.round(6 + 58 * Math.log10(1 + e.V * .35 + e.H * .1) * lisse(0, 40, e.V + 12) * mel(1, .25, nuit))), pistes = PISTES.filter(p => p.ouverte), sents = SENTIERS.filter(p => p.ouvert), hiver = s === 3 || (s === 0 && f < .15), T0 = U.uTemps.value;
    for (let i = 0; i < ng; i++) { const g = GENS[i], fo = foule[g.c], u = g.a; let x, z, ry;
      if (hiver && pistes.length && u < .42) { const p = pistes[g.b * pistes.length | 0], L = p.t.l, d = (T0 * (7 + g.d * 5) + g.s * 9) % L, q = p.t.a(d, A4), o = Math.sin(d * .11 + g.e * 6) * p.l * .32, c = Math.cos(d * .11 + g.e * 6) * p.l * .32 * .11; x = q[0] - q[3] * o; z = q[1] + q[2] * o; ry = Math.atan2(q[2] - q[3] * c, q[3] + q[2] * c); fo.mettre(x, H(x, z), z, ry, 15, 15, 0, 1.3, g.k); continue; }
      if (!hiver && sents.length && u < .34) { const p = sents[g.b * sents.length | 0].l ? sents[g.b * sents.length | 0] : sents[0], L = p.l; let d = (T0 * 1.7 * (.8 + g.d * .4) + g.s * 7) % (2 * L), sn = 1; if (d > L) { d = 2 * L - d; sn = -1; } const q = p.a(d, A4); x = q[0] + (g.e - .5); z = q[1] + (g.d - .5); marche(fo, x, z, Math.atan2(q[2] * sn, q[3] * sn), T0 + g.s, 1.3, g.k); continue; }
      if (s === 1 && surPonton.length && u < .42) { const p = surPonton[g.b * surPonton.length | 0], a = 17 + g.d * 7, b = (g.e - .5) * (a > 18 ? 5.6 : 2); x = p[0] + Math.sin(p[2]) * a + Math.cos(p[2]) * b; z = p[1] + Math.cos(p[2]) * a - Math.sin(p[2]) * b; fo.mettre(x, .84, z, g.k * 6, 14, 14, 0, 1.25, g.k); continue; }
      if (s === 1 && plages[0].ouverte && u < .56) { const L = plages.filter(p => p.ouverte), p = L[g.b * L.length | 0], a = g.d * 6.28, d = 5 + g.e * 16; x = p[0] + Math.cos(a) * d; z = p[1] + Math.sin(a) * d; const h = H(x, z); if (h > -.7) { fo.mettre(x, h, z, g.k * 6, 14, 14, 0, 1.25, g.k); } continue; }
      const c = g.b < .3 ? RUES[0] : RUES[1 + (g.b * 97 | 0) % 5], L = Math.min(c.t.l, c === RUES[0] ? 520 : 1e9), dep = c === RUES[0] ? c.t.l - 560 : 0; let d = (T0 * 1.6 * (.75 + g.d * .5) + g.s * 11) % (2 * L), sn = 1; if (d > L) { d = 2 * L - d; sn = -1; } const q = c.t.a(dep + d, A4), o = (g.e < .5 ? -1 : 1) * (c.m === 'p' ? g.e * c.l * .45 : c.l * .5 + .9); x = q[0] - q[3] * o; z = q[1] + q[2] * o;
      if (g.d < .16) { fo.mettre(x, H(x, z) + .04, z, g.k * 6.28, 14, 14, 0, 1.25, g.k); continue; } marche(fo, x, z, Math.atan2(q[2] * sn, q[3] * sn), T0 * 1 + g.s, 1.25, g.k); }
    foule.forEach(g => g.fin());
    // le maire
    if (e.maire) { const m = e.maire, o = maires[m.sexe]; if (o) { o.debut(); let f0 = 16, f1 = 16, t = 0; if (m.salut > 0) { const k = (1 - m.salut) * 25; f0 = 16 + Math.min(25, k | 0); f1 = Math.min(41, f0 + 1); t = k % 1; } else if (m.marche > .02) { const k = m.pas % 16; f0 = k | 0; f1 = (f0 + 1) % 16; t = k - f0; } o.mettre(m.x, H(m.x, m.z) + .05, m.z, m.r, f0, f1, t, 1.35, 0); o.fin(); } }
    // déchets
    if (tour % 20 === 1) for (const c of SACS) { const k = e.P[c.l], vu = (c.id / 3 | 0) / 87 < Math.max(.04, Math.pow(Math.max(0, k - .12), 1.3) * 1.15) ? 1 : 0; if (c.pris && U.uTemps.value - c.quand > 45) c.pris = 0; if (c.vu !== vu && !c.pris) { c.vu = vu; sacs.pousse(c.id, vu); } if (!vu) c.pris = 0; }

    camera(dt, e.suivi ? e.maire : null); foret.uOeil.value.copy(cam.position); foret.uPres.value = e.suivi ? C.d * .55 : C.d * .42; r.info.reset();
    if (--tOmbre <= 0 || e.net) { tOmbre = leger ? 10 : qualite > 1 ? 1 : 3; if (nuit < .98 || tour < 5) ombres({ x: C.x, z: C.z }, C.d); }
    if (cam.position.x - 0 < 700 && C.x < 420 && (!leger || tour % 3 === 0 || e.net)) eau.reflet(r, scene, cam, v => { relief.horizon.visible = v || true; ciel.dome.visible = true; cable.visible = v; foule.forEach(g => g.mesh.visible = v && g.n > 0); if (series.voiture) series.voiture.mesh.visible = v; });
    r.setRenderTarget(null); r.clear(); r.render(scene, cam);
  }
  const EU = new THREE.Euler(), UNI = new THREE.Vector3(1, 1, 1);
  function marche(fo, x, z, ry, t, ta, k) { const p = (t * 13.5) % 14, a = p | 0; fo.mettre(x, H(x, z) + .04, z, ry, a, (a + 1) % 14, p - a, ta, k); }
  const libre = (x, z) => { if (H(x, z) < .5 || plan.pente(x, z) > 1.1) return false; for (const o of obstacles) if (Math.hypot(o[0] - x, o[1] - z) < o[2]) return false; return true; };
  function prendre(i) { const c = SACS[i]; if (!c || !c.vu || c.pris) return false; c.pris = 1; c.quand = U.uTemps.value; c.vu = 0; sacs.pousse(c.id, 0); return true; }
  await maire(qui || 'elle'); avance(.9);
  return { eco: v => { leger = v; }, r, scene, cam, C, H, plan, image, dimension, viser, sol, ecran, decal, synchroniser, ouEst, maire, libre, SACS, prendre, taille, foret, compiler: () => r.compileAsync ? r.compileAsync(scene, cam) : null, LAC, relief, U };
}
