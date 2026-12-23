// Obtura, la colline. Une seule scène en direct, pilotée par le défilement ; les textes restent dans la page.
// Source : src/ ; fichier servi : js/main.js (voir src/LISEZMOI.md).
import * as THREE from 'three';
import { SKY, TONE } from './glsl.js';
import { DEG, clamp01, ease, span, smooth, mix, damp, noiseTexture, track } from './util.js';
import { createClouds, pass } from './clouds.js';
import { createTrail } from './trail.js';
import { buildHill, buildTiles, groundY, CREST, EYE, HILL, FIELD } from './hill.js';
import { buildLogo } from './logo.js';
import { buildBusts, buildStars } from './space.js';
import { buildSnow } from './snow.js';
import { PROJECTS, SERVICES } from './data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, q = new URLSearchParams(location.search), DEBUG = q.has('debug');
const SMALL = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
const canvas = $('#gl');

/* ------------------------------------------------ départ : 3D si possible, sinon la page simple */
let renderer = null;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches || DEBUG) {
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: DEBUG }); } catch (e) { console.warn('3D indisponible, page simple', e); }
}
const plain = () => { root.classList.remove('live'); root.classList.add('plain'); };
$$('[data-page]').forEach(a => a.addEventListener('click', e => { // vers le devis : on traverse un voile du soir
  if (e.metaKey || e.ctrlKey || e.shiftKey || !root.classList.contains('live')) return;
  e.preventDefault(); const v = $('.veil'); v.classList.add('dusk', 'go'); setTimeout(() => { location.href = a.href; }, 430);
}));
addEventListener('pageshow', e => { if (e.persisted) $('.veil').classList.remove('go', 'dusk'); });
async function openGallery() { const g = await import('./galerie.js'); g.openGallery(); }
if (renderer) start().catch(e => { console.error(e); plain(); });
else { plain(); $$('[data-go=galerie]').forEach(a => a.addEventListener('click', e => { if (a.tagName === 'BUTTON') openGallery(); })); }

async function start() {
/* ------------------------------------------------ le parcours, en hauteurs d'écran */
const T = { rise: 0.45, sea: 3.7, sky: 5, last: 8.4, gold: 9.3, space: 10.8, gone: 11.6, form: 11.4, formed: 13.2, fall: 14.3, hit: 14.95, back: 15.2, sky2: 17.1, under: 17.75, serv: 19.35, servEnd: 21.3, land: 23.1, end: 24.2 };
const GO = { accueil: 0, projets: T.sky + 0.35, studio: 13.7, services: 20.4, contact: T.end };
root.classList.add('live'); root.style.setProperty('--len', (T.end + 1) * 100 + 'vh');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const loadEl = $('#loader'); let shown = 0;
const load = v => { shown = Math.max(shown, v); loadEl.style.setProperty('--p', shown); };
const frame = () => new Promise(r => requestAnimationFrame(r));
load(0.08); await document.fonts.load('400 100px "Bagel Fat One"', 'é').catch(() => {}); await frame();

/* ------------------------------------------------ lumière et ciel : jour, heure dorée, coucher */
const C = (h, k = 1) => new THREE.Color(h).multiplyScalar(k), rgb = (r, g, b, k = 1) => new THREE.Color(r * k, g * k, b * k);
const LOOKS = [
  { top: C('#0a3391'), mid: C('#2a6fd0'), hor: C('#8fc1ec'), glow: C('#cfe4f5'), sun: new THREE.Vector3(-0.52, 0.66, 0.42), sunC: rgb(1, 0.93, 0.78, 2.7), amb: rgb(0.24, 0.38, 0.70, 0.52), cs: rgb(1, 0.965, 0.90, 0.92), ca: rgb(0.42, 0.60, 0.95, 0.40), cl: rgb(0.24, 0.38, 0.72, 0.44) },
  { top: C('#13307e'), mid: C('#6a76c6'), hor: C('#f2ae9c'), glow: C('#ffcf92'), sun: new THREE.Vector3(-0.72, 0.33, 0.56), sunC: rgb(1, 0.76, 0.50, 2.6), amb: rgb(0.34, 0.34, 0.58, 0.50), cs: rgb(1, 0.80, 0.58, 0.95), ca: rgb(0.62, 0.56, 0.78, 0.46), cl: rgb(0.36, 0.34, 0.60, 0.42) },
  { top: C('#1b1a52'), mid: C('#7d3668'), hor: C('#e27a4c'), glow: C('#ffb066'), sun: new THREE.Vector3(-0.80, 0.115, -0.60), sunC: rgb(1, 0.52, 0.27, 2.3), amb: rgb(0.44, 0.28, 0.50, 0.50), cs: rgb(1, 0.50, 0.34, 1.0), ca: rgb(0.62, 0.36, 0.52, 0.44), cl: rgb(0.34, 0.22, 0.44, 0.42) },
]; LOOKS.forEach(l => l.sun.normalize());
const NOW = { sun: LOOKS[0].sun.clone() }; for (const k of ['top', 'mid', 'hor', 'glow', 'sunC', 'amb', 'cs', 'ca', 'cl']) NOW[k] = LOOKS[0][k].clone();
const U = {
  uTime: { value: 0 }, uNoise: { value: noiseTexture() }, uWind: { value: new THREE.Vector2(0.5, -0.22) }, uField: null,
  uFieldB: { value: new THREE.Vector4(FIELD.x0, FIELD.z0, 1 / (FIELD.x1 - FIELD.x0), 1 / (FIELD.z1 - FIELD.z0)) },
  uImpact: { value: new THREE.Vector4(0, CREST.z, 99, 0) }, uLogo: { value: new THREE.Vector4(0, CREST.z, 50, 0) },
  uSun: { value: NOW.sun }, uTop: { value: NOW.top }, uMid: { value: NOW.mid }, uHor: { value: NOW.hor }, uGlow: { value: NOW.glow }, uSunC: { value: NOW.sunC }, uAmb: { value: NOW.amb },
  uHaze: { value: new THREE.Color() }, uSet: { value: 0 }, uSpace: { value: 0 }, uSnow: { value: 0 },
};
const field = createTrail(renderer, 256, 160), trail = createTrail(renderer, 192, 108);
field.rect.set(FIELD.x0, FIELD.z0, FIELD.x1 - FIELD.x0, FIELD.z1 - FIELD.z0); U.uField = field.uniform;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.autoClear = false; renderer.setClearColor(0, 0); // les tons sont posés à la fin
const clouds = createClouds(renderer, U), CV = clouds.uniforms;
CV.uCloudSun.value = NOW.cs; CV.uCloudAmb.value = NOW.ca; CV.uCloudLow.value = NOW.cl;
load(0.2); await frame();

const scene = new THREE.Scene(), over = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, 0.1, 2000); camera.rotation.order = 'YXZ';
const sunLight = new THREE.DirectionalLight(0xffffff, 1); scene.add(sunLight, sunLight.target);
const WHITE = new THREE.Color(1.9, 1.8, 1.85);
function setLook(k) {
  const [A, B, t] = k < 0.5 ? [LOOKS[0], LOOKS[1], k * 2] : [LOOKS[1], LOOKS[2], k * 2 - 1];
  for (const c in NOW) if (c !== 'sun') NOW[c].lerpColors(A[c], B[c], t);
  // le soleil du soir passe derrière la colline en faisant le tour par la gauche
  NOW.sun.lerpVectors(A.sun, B.sun, t); if (NOW.sun.length() < 0.7) NOW.sun.x -= 0.25; NOW.sun.normalize();
  U.uSet.value = k; U.uHaze.value.copy(NOW.hor).lerp(NOW.mid, 0.25);
  sunLight.color.copy(NOW.sunC).lerp(WHITE, 0.55 * k).multiplyScalar(0.75); sunLight.position.set(NOW.sun.x, Math.max(NOW.sun.y, 0.25), Math.max(NOW.sun.z, 0.35)); // le logo garde sa face éclairée
}
/* reflets : le même ciel, une grande boîte à lumière et le sol, filtrés une fois pour chaque moment */
const ENV = {};
{ const s = new THREE.Scene(), dome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { ...U, uGr: { value: new THREE.Color() } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${SKY} uniform vec3 uGr; varying vec3 vD; void main(){ vec3 d = normalize(vD); vec3 c = sky(vec3(d.x, max(d.y, 0.0), d.z)); gl_FragColor = vec4(mix(c, uGr, smoothstep(0.02, -0.10, d.y)), 1.0); }` })); s.add(dome);
  const box = (w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); return m; };
  const key = box(46, 26, -34, 44, 46), rim = box(10, 60, 62, 14, 22), pm = new THREE.PMREMGenerator(renderer), gr = dome.material.uniforms.uGr.value;
  const make = (n, k, sp, g, a, b) => { setLook(k); U.uSpace.value = sp; gr.setRGB(...g); key.material.color.setRGB(...a); rim.material.color.setRGB(...b); ENV[n] = pm.fromScene(s, 0.02).texture; };
  make('day', 0, 0, [0.26, 0.33, 0.20], [3.4, 3.3, 3.1], [1.1, 1.3, 1.7]);
  make('sky', 0.1, 0, [0.62, 0.70, 0.86], [3.2, 3.1, 3.0], [1.1, 1.3, 1.7]);
  make('space', 0.3, 1, [0.02, 0.03, 0.09], [1.7, 1.75, 1.9], [0.5, 0.35, 1.2]);
  make('set', 0.86, 0, [0.42, 0.34, 0.50], [3.6, 3.3, 3.3], [1.5, 0.7, 0.75]);
  U.uSpace.value = 0; setLook(0); scene.environment = ENV.day; pm.dispose(); renderer.setRenderTarget(null);
}
load(0.34); await frame();

/* ------------------------------------------------ les objets */
const hill = buildHill(U, SMALL), tiles = buildTiles(U), logo = buildLogo(U); scene.add(hill.group, tiles, logo);
const REST = new THREE.Vector3(0.05, CREST.y + logo.userData.half + 0.1, HILL.cz + 0.15), ROT = new THREE.Euler(-0.05, -0.36, 0.03);
load(0.5); await frame();
const busts = buildBusts(trail, SMALL), stars = buildStars(SMALL), snow = buildSnow(U, trail, SERVICES, SMALL);
over.add(stars.points, busts.points, snow.air, snow.setBlades(hill.bladePos, hill.bladeData));
load(0.66); await frame();

/* cartes des projets : un vrai cadre qui se courbe avec la vitesse */
const NP = PROJECTS.length, CW = 3.5, CH = CW * 538 / 1024, GAP = 7.5, SKY_Y = 67, cardX = i => (i % 2 ? 1 : -1) * 1.7, cardY = i => SKY_Y + 0.28 * Math.sin(i * 2.1);
const cardGeo = new THREE.PlaneGeometry(CW, CH, 32, 12);
const cards = PROJECTS.map((p, i) => {
  const m = new THREE.Mesh(cardGeo, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { map: { value: null }, uHas: { value: 0 }, uA: { value: 1 }, uBend: { value: 0 }, uHov: { value: 0 }, uHor: U.uHor, uSun: U.uSun },
    vertexShader: `uniform float uBend, uHov; varying vec2 vUv; varying vec3 vV, vN; void main(){ vUv = uv; vec3 p = position; float k = p.x / ${(CW / 2).toFixed(3)}; p.z += uBend * (k * k - 0.33) * 0.6 + uHov * 0.14; vN = normalize(mat3(modelMatrix) * vec3(-uBend * k * 0.7, 0.0, 1.0)); vec4 w = modelMatrix * vec4(p, 1.0); vV = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D map; uniform float uHas, uA, uHov; uniform vec3 uHor, uSun; varying vec2 vUv; varying vec3 vV, vN;
      void main(){ vec2 S = vec2(${CW.toFixed(3)}, ${CH.toFixed(3)}), a = abs(vUv - 0.5) * S - (S * 0.5 - 0.12); float d = length(max(a, 0.0)) + min(max(a.x, a.y), 0.0) - 0.12, w = fwidth(d);
        float al = 1.0 - smoothstep(-w, w * 0.2, d); if (al * uA < 0.004) discard; vec2 u = (vUv - 0.5) * (1.0 - 0.03 * uHov) + 0.5;
        vec3 c = uHas > 0.5 ? texture2D(map, u).rgb : uHor * 0.8; float f = pow(1.0 - abs(dot(normalize(vV), normalize(vN))), 3.0);
        c += uHor * f * 0.5; c = mix(c, vec3(1.0), smoothstep(-0.022 - w, -0.010, d) * 0.7);                 // reflet de vitre, liseré fin
        gl_FragColor = vec4(c, al * uA); }` }));
  m.position.set(cardX(i), cardY(i), 0); m.userData = { i, h: 0 }; m.visible = false; m.renderOrder = 3; scene.add(m); return m;
});
/* images et bustes : chargés après l'ouverture, ils n'allongent pas l'attente */
let assets = false;
function loadAssets() { if (assets) return; assets = true; const L = new THREE.TextureLoader();
  PROJECTS.forEach((p, i) => L.load(`img/${p.img}.webp`, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; renderer.initTexture(t); const u = cards[i].material.uniforms; u.map.value = t; u.uHas.value = 1; }));
  busts.load('data/bustes.bin').catch(() => {}); }

/* ------------------------------------------------ caméra et logo selon le défilement */
let aspect = 1, W = 1, H = 1, dist = 6.4, Z0 = 0, FOV = 35;
const F0 = -0.7, F1 = NP - 1 + 0.45, O0 = new THREE.Vector3(0, 1.25, 6.4), OH = EYE.clone().sub(REST), Cs = new THREE.Vector3(), Bc = new THREE.Vector3();
const focusAt = s => mix(F0, F1, clamp01((s - T.sky) / (T.last - T.sky)));
let aY, aZ, offK, lookK, cover, clear, base, thick;
function buildTracks() {
  Z0 = REST.z + O0.z - dist + F0 * GAP; const zE = Z0 - F1 * GAP + dist - O0.z; // les cartes s'éloignent devant nous
  aY = track([[T.rise, REST.y], [T.sea - 0.35, 30], [T.sky, SKY_Y - 0.6], [T.gold, SKY_Y - 0.6], [T.space, 150], [T.back - 0.1, 150], [T.sky2, 67], [T.under, 34.5], [T.serv, 30.5], [T.servEnd, 27.5], [T.land, REST.y]]);
  aZ = track([[T.sea, REST.z], [T.last, zE], [T.gold, zE], [T.space, REST.z]]);
  offK = track([[T.rise, 1], [T.rise + 2.4, 0], [T.serv + 0.4, 0], [T.land, 1]]);
  lookK = track([[T.last - 0.4, 0], [T.gold, 0.34], [T.space, 0.42], [T.fall, 0.74], [T.sky2, 0.9], [T.serv, 1]]);
  cover = track([[0.8, 0.43], [T.sea - 0.6, 1], [T.servEnd, 1], [T.land - 0.2, 0.66]]);
  base = track([[0.9, 22], [T.sea - 0.6, 40], [T.servEnd, 40], [T.land, 36]]); clear = track([[1, 1], [T.sea - 0.9, 0]]); thick = track([[0.9, 44], [T.sea - 0.6, 19], [T.servEnd, 19], [T.land, 26]]);
}
const aim = (f, t) => { const x = t.x - f.x, y = t.y - f.y, z = t.z - f.z; return { pitch: Math.atan2(y, Math.hypot(x, z)) / DEG, yaw: Math.atan2(-x, -z) / DEG }; };
function slalom(f) {
  const i = Math.floor(f), t = f - i, e = (1 - Math.cos(Math.PI * t)) / 2, cl = k => Math.min(NP - 1, Math.max(0, k)), xi = k => cardX(cl(k)) * (k < 0 || k > NP - 1 ? 0.5 : 1);
  const X = mix(xi(i), xi(i + 1), e), Y = mix(cardY(cl(i)), cardY(cl(i + 1)), e);
  return { x: X * 0.78, y: Y + 0.12, z: Z0 - f * GAP + dist, pitch: -4.2, yaw: -Math.atan2(X * 0.22, dist) / DEG, roll: (xi(i + 1) - xi(i)) * Math.sin(Math.PI * t) * 1.3 };
}
const A = new THREE.Vector3(), LP = { pos: new THREE.Vector3(), rot: new THREE.Euler(), s: 1, vis: true }, _a = new THREE.Vector3(), _b = new THREE.Vector3();
function logoAt(s) {
  A.set(REST.x, aY(s), aZ(s)); LP.pos.copy(A); LP.s = 1; LP.vis = true; LP.rot.copy(ROT);
  const sway = (a, b, k) => { const v = span(s, a, b); LP.rot.x += Math.sin(v * Math.PI) * 0.18 * k; LP.rot.y -= Math.sin(v * Math.PI * 2) * 0.38 * k; LP.rot.z -= Math.sin(v * Math.PI * 3) * 0.05 * k; };
  sway(T.rise, T.sea, 1); sway(T.gold, T.space, 1); sway(T.back, T.sky2, -0.8); sway(T.under, T.land, -1);
  if (s > T.sea - 0.5 && s < T.sea + 1.1) { const u = (s - T.sea + 0.5) / 1.6; LP.pos.y += u * u * 42; LP.pos.z -= u * 3; LP.rot.x -= u * 0.4; LP.rot.y += u * 0.8; }
  else if (s >= T.sea + 1.1 && s < T.last - 0.1) LP.vis = false;
  else if (s < T.gold && s >= T.last - 0.1) { const u = 1 - ease(span(s, T.last - 0.1, T.gold)); LP.pos.y += u * 9; LP.rot.x += u * 0.4; LP.rot.y += u * 1.5; }
  else if (s >= T.space && s < T.gone) { const u = span(s, T.space, T.gone), e = ease(u); LP.pos.y += 1.5 * e + 16 * Math.pow(u, 1.4); LP.pos.z -= 150 * Math.pow(u, 1.7); LP.rot.x -= e * 0.5; LP.rot.y += e * 1.4; LP.s = 1 - 0.85 * u * u * u; }
  else if (s >= T.gone && s < T.fall) LP.vis = false;
  else if (s >= T.fall && s < T.hit) { const w = span(s, T.fall, T.hit); LP.pos.y += 9 - 9.5 * Math.pow(w, 1.6); LP.rot.x += (1 - w) * 0.5; LP.rot.y += (1 - w) * 1.2; LP.rot.z += (1 - w) * 0.25; }
  else if (s >= T.hit && s < T.sky2) LP.pos.y -= mix(0.5, 6.5, clamp01((s - T.hit) / 0.35)) * (1 - ease(span(s, T.back + 0.5, T.sky2)));
  return LP;
}
const cam = { x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0 }, CHN = Object.keys(cam), CT = {};
function camAt(s) {
  const L = logoAt(s), k = ease(offK(s)); _a.copy(O0).lerp(OH, k).add(A);                 // caméra attachée au logo
  if (s > T.space && s < T.back) _a.copy(Cs);
  const lift = k, g = aim(_a, _b.copy(L.pos).setY(L.pos.y + lift)); let pitch = g.pitch;
  if (s > T.sea - 0.5 && s < T.sky + 0.2) pitch = mix(aim(_a, _b.copy(A)).pitch, 13, smooth(s, T.sea - 0.5, T.sea + 0.35)); // il file, on lève les yeux vers la nappe
  if (s > T.space && s < T.sky2) { const up = Math.min(28, pitch), flat = -0.9; pitch = s < T.gone ? up : mix(28, flat, smooth(s, T.gone - 0.02, T.gone + 0.75)); if (s > T.hit) pitch = mix(flat, Math.max(-52, g.pitch), smooth(s, T.hit + 0.1, T.back + 0.75)); }
  // sous la nappe, on lève un instant les yeux vers ce qu'on vient de traverser
  pitch += 9 * smooth(s, T.under - 0.35, T.under + 0.05) * (1 - smooth(s, T.under + 0.2, T.under + 0.9));
  Object.assign(CT, { x: _a.x, y: _a.y, z: _a.z, pitch, yaw: 0, roll: 0 });
  const w = smooth(s, T.sea, T.sky + 0.1) * (1 - smooth(s, T.last, T.gold - 0.1));
  if (w > 0) { const S = slalom(focusAt(s)); for (const c of CHN) CT[c] = mix(CT[c], S[c], w); }
  return CT;
}

/* ------------------------------------------------ défilement : la page reste native, la scène la suit en douceur */
const VMAX = 1.55; let sNow = 0, sGo = 0, wheelY = null, ready = false, writing = -1, speed = 0, slow = 1;
const maxY = () => root.scrollHeight - innerHeight, busy = () => bio.who >= 0 || panel.who >= 0;
addEventListener('wheel', e => {
  if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || root.classList.contains('gal-open')) return;
  e.preventDefault(); if (!ready) return; if (busy()) { closeBio(); closePanel(); return; }
  const d = Math.max(-260, Math.min(260, e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1))), y = scrollY, lead = 0.55 * innerHeight;
  wheelY = Math.max(0, Math.min(maxY(), y + lead, Math.max(y - lead, (wheelY ?? y) + d)));
}, { passive: false });
const KEYS = { ArrowDown: 0.12, ArrowUp: -0.12, PageDown: 0.85, PageUp: -0.85, ' ': 0.85 };
addEventListener('keydown', e => { // le clavier suit le même amorti que la molette
  if (!ready || e.ctrlKey || e.metaKey || e.altKey || root.classList.contains('gal-open') || (e.key === ' ' && e.target.closest?.('a,button'))) return;
  if (e.key === 'Home') { e.preventDefault(); return goTo('accueil'); }
  if (e.key === 'End') { e.preventDefault(); if (sNow < T.end - 1.6) return goTo('contact'); wheelY = maxY(); return; }
  const k = KEYS[e.key]; if (!k) return; e.preventDefault(); closeBio(); closePanel(); wheelY = Math.max(0, Math.min(maxY(), (wheelY ?? scrollY) + k * (e.shiftKey && e.key === ' ' ? -1 : 1) * innerHeight));
});
addEventListener('scroll', () => { if (Math.abs(scrollY - writing) > 2) wheelY = null; }, { passive: true }); // barre, clavier, doigt
function readScroll(dt) {
  slow += ((inText(sNow) ? 0.62 : 1) - slow) * damp(dt, 2.5); const lim = VMAX * slow * innerHeight * dt;
  if (wheelY !== null) { const d = wheelY - scrollY; if (Math.abs(d) < 0.6) wheelY = null; else { const st = Math.max(-lim, Math.min(lim, d * damp(dt, 7))); writing = scrollY + (Math.abs(st) < 0.6 ? Math.sign(d) * 0.6 : st); scrollTo(0, writing); } }
  sGo = Math.min(T.end, scrollY / innerHeight); const ls = VMAX * 1.6 * slow * dt; const p = sNow;
  sNow += Math.max(-ls, Math.min(ls, (sGo - sNow) * damp(dt, 9))); if (Math.abs(sGo - sNow) < 1e-4) sNow = sGo;
  speed += ((sNow - p) / Math.max(dt, 1e-3) - speed) * damp(dt, 8);
}
function goTo(name, instant) { // grand trajet : on passe derrière un nuage plutôt que de tout rembobiner
  const s = GO[name] ?? 0, y = name === 'contact' ? s * innerHeight : s * innerHeight; closeBio(); closePanel();
  if (!instant && Math.abs(s - sNow) < 1.6 && scrollY < T.end * innerHeight + 5) { wheelY = null; scrollTo({ top: y, behavior: 'smooth' }); return; }
  const jump = () => { wheelY = null; scrollTo(0, y); sNow = sGo = Math.min(T.end, s); snap = true; clouds.reset(); };
  if (instant) return jump(); const v = $('.veil'); v.classList.toggle('dusk', s > T.under); v.classList.add('go'); setTimeout(() => { jump(); setTimeout(() => v.classList.remove('go'), 140); }, 440);
}
$$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (a.dataset.go === 'galerie') openGallery(); else { goTo(a.dataset.go); history.replaceState(null, '', a.dataset.go === 'accueil' ? location.pathname : '#' + a.dataset.go); } }));

/* ------------------------------------------------ souris */
const mouse = new THREE.Vector2(0.5, 0.5), mN = new THREE.Vector2(), ray = new THREE.Raycaster(), eyeM = new THREE.Vector2(); let moved = -9;
addEventListener('pointermove', e => { mouse.set(e.clientX / innerWidth, e.clientY / innerHeight); mN.set(mouse.x * 2 - 1, 1 - mouse.y * 2); moved = clock; }, { passive: true });
const _c = new THREE.Vector3(0, HILL.cy, HILL.cz), _p2 = new THREE.Vector2();
function hitHill() { ray.setFromCamera(mN, camera); const o = _a.copy(ray.ray.origin).sub(_c), d = ray.ray.direction, b = o.dot(d), c = o.lengthSq() - (HILL.R + 0.32) ** 2, D = b * b - c; if (D < 0) return null; const t = -b - Math.sqrt(D); return t < 0 ? null : (_b.copy(ray.ray.origin).addScaledVector(d, t), t); }
let hovCard = null, hovBust = -1;
canvas.addEventListener('click', () => { if (panel.who >= 0) return closePanel(); if (bio.who >= 0) return closeBio(); if (hovBust >= 0) return openBio(hovBust); if (hovCard) open(PROJECTS[hovCard.userData.i].href, '_blank', 'noopener'); });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeBio(); closePanel(); } });

/* ------------------------------------------------ présentations : Gabriel et Arthur */
const people = $$('#studio article').map(el => ({ el, h: $('h3', el), more: $('.more', el) })), bio = { who: -1, shown: 0, k: 0, y: 0 };
people.forEach((p, i) => { $('button', p.h).addEventListener('click', () => openBio(i)); $('.back', p.more).addEventListener('click', closeBio); });
function openBio(i) { if (sNow < 12.7 || sNow > 14.2) return; bio.who = bio.shown = i; bio.y = scrollY; wheelY = null; }
function closeBio() { bio.who = -1; }
/* les services */
const panel = { who: -1, shown: 0, k: 0, y: 0 }, pEl = $('.panel'), servOpen = () => sNow > T.serv + 0.35 && sNow < T.servEnd - 0.15;
let svHov = -1;
const svB = SERVICES.map((S, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'w'; b.setAttribute('aria-label', S.name + ' : voir le détail'); $('#services').append(b);
  b.addEventListener('click', () => { if (!servOpen()) return; panel.who = panel.shown = k; panel.y = scrollY; wheelY = null; $('h3', pEl).textContent = S.name; $('.body', pEl).replaceChildren(...[...S.el.children].slice(1).map(n => n.cloneNode(true))); pEl.setAttribute('aria-hidden', 'false'); requestAnimationFrame(() => pEl.classList.add('on')); });
  const on = () => { svHov = k; }, off = () => { if (svHov === k) svHov = -1; }; b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off); b.addEventListener('focus', on); b.addEventListener('blur', off); return b; });
function closePanel() { panel.who = -1; pEl.classList.remove('on'); pEl.setAttribute('aria-hidden', 'true'); }
$('.back', pEl).addEventListener('click', closePanel);

/* ------------------------------------------------ textes de la page */
const L1 = $$('.hero .title i'), L2 = $$('.final .title i'), sub = $('.sub'), reach = $('.reach'), lines = $$('.lines i'), projEl = $('#projets'), reel = $('.reel'), pcat = $('.cat'), plink = $('#plink');
const TX = [[0.75, 3.35], [17.95, 19.3], [21.45, 22.75]], bts = $$('.bt').map((el, i) => ({ el, segs: $$('.s', el), t: TX[i] })), inText = s => TX.some(([a, b]) => s > a && s < b - 0.2);
const reelEls = PROJECTS.map(p => { const d = document.createElement('div'); d.textContent = p.name; d.style.transform = 'translateY(110%)'; reel.append(d); return d; });
const navA = $$('.top nav a[data-go]'); let proj = -1, titleT = -1, endT = 0, navNow = '';
const set = (el, k, v) => { if (el['_' + k] !== v) { el['_' + k] = v; el.style[k] = v; } };
function updateText(s, dt) {
  if (titleT >= 0) titleT += dt; const atEnd = s > T.land - 0.12, leave = span(s, 0.25, 1);
  L1.forEach((l, i) => set(l, 'transform', `translateY(${(atEnd ? -120 : (Math.pow(1 - clamp01((titleT - i * 0.07) / 0.95), 4) + ease(clamp01(leave * 1.6 - i * 0.1))) * -120).toFixed(1)}%)`));
  endT = atEnd ? endT + dt : Math.max(0, endT - dt * 3);
  L2.forEach((l, i) => set(l, 'transform', `translateY(${(Math.pow(1 - clamp01((endT - 0.15 - i * 0.055) / 1), 4) * -120).toFixed(1)}%)`));
  const hero = clamp01((titleT - 0.5) / 0.8) * (1 - leave); set(sub, 'opacity', hero.toFixed(3));
  const ground = Math.max(1 - span(s, 0.2, 1.1), span(s, T.land - 0.5, T.land)) * clamp01(titleT / 1.2);
  lines.forEach((l, i) => set(l, 'transform', (i < 2 ? 'scaleX(' : 'scaleY(') + ease(clamp01(ground * 1.7 - i * 0.2)).toFixed(4) + ')'));
  const e = ease(clamp01((endT - 1) / 0.8)); set(reach, 'opacity', e.toFixed(3)); set(reach, 'visibility', e > 0.01 ? 'visible' : 'hidden');
  let sh = 0;
  for (const x of bts) { const [a, b] = x.t, i = span(s, a, a + 0.45), o = span(s, b - 0.32, b), vis = i > 0 && o < 1; set(x.el, 'visibility', vis ? 'visible' : 'hidden'); if (!vis) continue; sh = Math.max(sh, ease(i) * (1 - o));
    x.el.style.transform = `translateY(calc(-50% + ${(((1 - ease(i)) * 0.7 - o * o * 1.15 - (span(s, a, b) - 0.5) * 0.06) * H).toFixed(1)}px))`;
    const n = x.segs.length, u = span(s, a + 0.4, b - 0.35) * n; x.segs.forEach((g, k) => set(g, 'opacity', (0.36 + 0.64 * clamp01((u - k + 0.12) / 0.24) * clamp01((k + 1.12 - u) / 0.24 + (k === n - 1 ? 9 : 0))).toFixed(3))); }
  const pv = smooth(s, T.sky - 0.15, T.sky + 0.25) * (1 - smooth(s, T.last - 0.1, T.last + 0.3)); set(projEl, 'opacity', pv.toFixed(3)); set(projEl, 'visibility', pv > 0.01 ? 'visible' : 'hidden');
  comp.uniforms.uShade.value = sh; comp.uniforms.uFL.value = Math.max(hero, pv * 0.5); comp.uniforms.uFR.value = Math.max(e, pv * 0.85); comp.uniforms.uDust.value = 0.30 * smooth(s, T.under - 0.5, T.serv + 1);
  if (pv > 0) { const i = Math.min(NP - 1, Math.max(0, Math.round(focusAt(s)))); if (i !== proj) { proj = i; reelEls.forEach((d, k) => { d.style.transform = `translateY(${k === i ? 0 : k < i ? -110 : 110}%)`; d.style.opacity = k === i ? 1 : 0; }); pcat.textContent = PROJECTS[i].cat; plink.href = PROJECTS[i].href; plink.setAttribute('aria-label', 'Voir le site ' + PROJECTS[i].name); } }
  const nav = s > T.sea + 0.6 && s < T.last + 0.4 ? 'galerie' : s > 12 && s < T.under + 1.6 ? 'studio' : s > T.serv - 0.1 && s < T.servEnd ? 'services' : atEnd ? 'contact' : '';
  if (nav !== navNow) { navNow = nav; navA.forEach(a => a.dataset.go === nav ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }
}

/* ------------------------------------------------ image finale */
const comp = pass(/* glsl */`
  varying vec2 vUv; ${SKY} ${TONE} uniform vec3 uSunC, uAmb;
  uniform sampler2D tScene, tDepth, tCloud; uniform mat4 uInvP, uCamW; uniform vec2 uCS, uRes; uniform float uGrain, uVig, uRidge, uShade, uFL, uFR, uDust, uSnow, uAsp, uTime; uniform vec3 uCam;
  uniform sampler2D uNoise; float vn1(float x){ float i = floor(x), f = x - i; f = f * f * (3.0 - 2.0 * f); return texture2D(uNoise, vec2((i + f + 0.5) / 256.0, 0.37)).r; }
  float hill(float a, float k, float s){ return (vn1(a * k + s) * 0.6 + vn1(a * k * 2.3 + s * 3.0) * 0.28 + vn1(a * k * 6.1 + s) * 0.12); }
  float vn2(vec2 p){ vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return texture2D(uNoise, (i + f + 0.5) / 256.0).g; }
  vec3 mist(){ return mix(mix(uHor, uMid, 0.18), vec3(0.150, 0.085, 0.225), uSet * 0.78); }
  // la vallée autour de la colline : prés, champs, bois et haies, noyés dans la brume au loin
  vec3 valley(vec3 rd){
    float t = (uCam.y + 23.0) / max(-rd.y, 1e-4); vec2 p = uCam.xz + rd.xz * t; float fade = exp(-t / 1150.0), px = t * t / (uCam.y + 23.0) * 0.0009;
    vec2 q = mat2(0.88, 0.47, -0.47, 0.88) * p + (vec2(vn2(p * 0.006), vn2(p * 0.006 + 40.0)) - 0.5) * 90.0, cell = vec2(78.0, 52.0), id = floor(q / cell), f = abs(fract(q / cell) - 0.5) * cell;
    vec3 r = texture2D(uNoise, (id + 0.5) / 256.0).rgb;
    vec3 c = mix(vec3(0.050, 0.120, 0.022), vec3(0.120, 0.190, 0.040), r.x); c = mix(c, vec3(0.330, 0.270, 0.090), step(0.74, r.y)); c = mix(c, vec3(0.200, 0.130, 0.060), step(0.90, r.z));
    c *= 0.85 + 0.3 * vn2(p * 0.05) + 0.12 * sin(r.x > 0.5 ? q.x * 1.4 : q.y * 1.4) * exp(-px * 2.0);
    float hedge = smoothstep(3.2 + px, 1.2, min(cell.x * 0.5 - f.x, cell.y * 0.5 - f.y) - vn2(p * 0.12) * 1.6), wood = smoothstep(0.60, 0.66, vn2(p * 0.011 + 9.0) * 0.7 + vn2(p * 0.05) * 0.3);
    c = mix(c, vec3(0.014, 0.045, 0.014) * (0.7 + 0.7 * vn2(p * 0.4)), max(hedge * 0.8 * exp(-px * 0.25), wood));
    c = c * (uSunC * 0.55 * (0.35 + 0.65 * smoothstep(0.2, 0.6, vn2(p * 0.008 - uTime * vec2(0.01, 0.004)))) + uAmb * 0.8); c = mix(c, vec3(0.50, 0.44, 0.62) * (0.8 + 0.3 * vn2(p * 0.05)) * (1.0 - max(hedge, wood) * 0.6), max(uDust, uSnow * 0.85)); c *= mix(vec3(1.0), vec3(0.56, 0.52, 1.0), uSet);
    return mix(mist(), c, pow(fade, 1.0 + 1.6 * uSet) * 0.92);
  }
  void main(){
    vec4 sc = texture2D(tScene, vUv), v = uInvP * vec4(vUv * 2.0 - 1.0, 0.5, 1.0); vec3 rd = normalize(mat3(uCamW) * v.xyz / v.w);
    float z = texture2D(tDepth, vUv).r; bool solid = z < 0.99999;
    // agrandissement des nuages : on ne mélange que les pixels du même côté du contour
    vec2 g = vUv * uCS - 0.5, b = floor(g), f = g - b; vec4 near = vec4(0.0), far = vec4(0.0); float wn = 1e-4, wf = 1e-4;
    for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i & 1), float(i >> 1)), u = (b + o + 0.5) / uCS; float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) + 0.002; vec4 s = texture2D(tCloud, u);
      if (texture2D(tDepth, u).r < 0.99999) { near += s * w; wn += w; } else { far += s * w; wf += w; } }
    near /= wn; far = wf > 0.001 ? far / wf : texture2D(tCloud, vUv);
    vec3 bg = vec3(0.0);
    if (sc.a < 0.999) {
      bg = sky(rd);
      if (uRidge > 0.01 && rd.y < 0.2) { // au loin : trois lignes de collines, puis la vallée
        float a = atan(rd.x, -rd.z) * 6.0; vec3 g = bg;
        for (int i = 0; i < 3; i++){ float k = float(i), y = 0.040 - k * 0.016 + (hill(a, 1.1 + k * 0.7, 7.0 + k * 19.0) - 0.5) * (0.066 - k * 0.013);
          vec3 c = mix(mix(uHor, uMid, 0.55 - k * 0.12) * (0.78 - k * 0.14), mist() * (1.35 - k * 0.2), uSet * 0.7); c = mix(c, vec3(0.05, 0.11, 0.045) * (uSunC + uAmb), (0.08 + k * 0.17) * (1.0 - uSet * 0.7)); c = mix(c, vec3(0.5, 0.42, 0.6), uSnow * (0.1 + k * 0.12));
          c = mix(c, mist(), smoothstep(0.02, -0.05, rd.y - y) * 0.7); g = mix(g, c, smoothstep(-0.0009, 0.0009, y - rd.y)); }
        if (rd.y < 0.0) g = mix(g, valley(rd), smoothstep(-0.004, -0.022, rd.y));
        bg = mix(bg, g, uRidge);
      }
      bg = bg * (1.0 - far.a) + far.rgb;
    }
    vec3 c = sc.rgb * (1.0 - near.a) + near.rgb * sc.a + bg * (1.0 - sc.a);
    vec2 q = vUv - 0.5; c *= 1.0 - uVig * smoothstep(0.35, 0.95, length(q * vec2(1.05, 0.9)));
    c *= 1.0 - uShade * 0.55 * smoothstep(0.62, 0.0, vUv.x);
    c *= mix(vec3(1.0), mix(vec3(0.30, 0.46, 0.80), vec3(0.42, 0.34, 0.52), uSet), max(uFL * smoothstep(0.42, 0.05, length(vUv * vec2(1.0, 1.25))), uFR * smoothstep(0.50, 0.05, length((vec2(1.0, 0.0) - vUv) * vec2(1.0, 0.85)))) * 0.85); c = toSRGB(tone(c));
    c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy + uGrain, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0;  // casse les bandes des dégradés
    gl_FragColor = vec4(c, 1.0);
  }`, { ...U, tScene: { value: null }, tDepth: { value: null }, tCloud: { value: null }, uInvP: CV.uInvP, uCamW: CV.uCamW, uCam: CV.uCam, uCS: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2() }, uGrain: { value: 0 }, uVig: { value: 0.2 }, uRidge: { value: 1 }, uShade: { value: 0 }, uFL: { value: 0 }, uFR: { value: 0 }, uDust: { value: 0 }, uAsp: { value: 1 } });

/* ------------------------------------------------ qualité : mesurée au départ, ajustée en route */
const Q = [{ d: 1.75, c: 0.5, st: 60, g: 1, ms: 4 }, { d: 1.5, c: 0.42, st: 54, g: 1, ms: 4 }, { d: 1.25, c: 0.36, st: 46, g: 0.8, ms: 4 }, { d: 1, c: 0.34, st: 40, g: 0.6, ms: 4 }, { d: 0.85, c: 0.3, st: 34, g: 0.42, ms: 2 }, { d: 0.7, c: 0.26, st: 26, g: 0.3, ms: 0 }];
let lvl = SMALL ? 3 : 1, rt = null, dpr = 1, clock = 0; if (q.has('q')) lvl = +q.get('q');
function setQuality(l) { lvl = Math.max(0, Math.min(Q.length - 1, l)); clouds.setQuality(Q[lvl].st); hill.setDensity(Q[lvl].g); resize(); }
function resize() {
  W = innerWidth; H = innerHeight; aspect = W / H; const o = Q[lvl]; dpr = DEBUG ? 1 : Math.min(devicePixelRatio || 1, o.d); dpr = Math.min(dpr, 2400 / W);
  renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); const w = canvas.width, h = canvas.height;
  if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
  rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: o.ms, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType), minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.NearestFilter;
  const k = Math.min(o.c, 960 / w); clouds.resize(Math.round(w * k), Math.round(h * k));
  comp.uniforms.tScene.value = rt.texture; comp.uniforms.tDepth.value = snow.u.uDepth.value = rt.depthTexture; comp.uniforms.uCS.value.set(...clouds.size); snow.u.uRes.value.set(w, h);
  FOV = aspect < 0.8 ? 50 : aspect < 1.2 ? 42 : 35; camera.fov = FOV; camera.aspect = aspect; camera.updateProjectionMatrix();
  dist = Math.max(6.2, CW * 0.59 / (Math.tan(FOV * DEG / 2) * aspect)); buildTracks(); cards.forEach((c, i) => { c.position.z = Z0 - i * GAP; });
  Cs.set(REST.x, 150, REST.z).add(O0); Bc.set(REST.x, Cs.y - 0.1, REST.z); busts.points.position.copy(Bc);
  const wh = 2 * O0.z * Math.tan(FOV * DEG / 2), ww = wh * aspect, head = Math.min(wh * 0.24, ww / 5.2), gap = Math.min(wh * 0.38, ww * 0.25);
  busts.u.uHead.value = head; busts.u.uFigA.value.set(-gap, 0.35 * head + 0.05, 0); busts.u.uFigB.value.set(gap, 0.35 * head + 0.05, 0);
  trail.rect.set(0, 0, aspect, 1); comp.uniforms.uAsp.value = aspect;
}
addEventListener('resize', () => { resize(); clouds.reset(); });

/* ------------------------------------------------ une image */
const intro = { t: -0.35, on: true }, spring = { y: 0, v: 0 }, hit = { age: 99, k: 0 }, LC = { pos: new THREE.Vector3(), rot: new THREE.Euler(), s: 1 }; let snap = true, air = false, viewX = 0, logoSide = 0;
const lag = { form: 0, rel: 0, land: 0, cover: 0 }, _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _z = new THREE.Vector3(), _w = new THREE.Vector3();
function land(k) { hit.age = 0; hit.k = k; spring.v -= 0.9 * k; if (titleT < 0) titleT = 0; }
function step(dt) {
  clock += dt; U.uTime.value = clock; readScroll(dt); const s = DEBUG && window.__s != null ? (sNow = window.__s) : sNow;
  /* caméra et logo */
  const tc = camAt(s), kd = snap ? 1 : damp(dt, 9); for (const c of CHN) cam[c] += (tc[c] - cam[c]) * kd;
  if (intro.on) { // ouverture : le logo descend dans l'herbe, la caméra avec lui
    intro.t += dt; const u = clamp01(intro.t / 1.9), e = 0.5 - 0.5 * Math.cos(Math.PI * u);
    if (s > 0.3) { intro.on = false; if (titleT < 0) titleT = 3; }
    else { LP.pos.copy(REST); LP.pos.y += 4.6 * (1 - e); LP.rot.set(ROT.x + Math.sin(u * Math.PI) * 0.18, ROT.y + (1 - e) * 0.9, ROT.z); LP.vis = true; LP.s = 1;
      _a.copy(EYE); _a.y += 1.5 * (1 - e); const g = aim(_a, _b.copy(LP.pos).setY(LP.pos.y + e)); Object.assign(cam, { x: _a.x, y: _a.y, z: _a.z, pitch: g.pitch, yaw: 0, roll: 0 }); if (u >= 1) { intro.on = false; land(0.5); } snap = true; }
  }
  if (LP.vis) { const k = snap || !logo.visible ? 1 : kd; LC.pos.lerp(LP.pos, k); LC.s += (LP.s - LC.s) * k; for (const c of 'xyz') LC.rot[c] += (LP.rot[c] - LC.rot[c]) * k; } logo.visible = LP.vis;
  if (!intro.on) snap = false;
  const above = LC.pos.y - REST.y; if (above > 0.6) air = true; else if (air && above < 0.05) { air = false; if (s > T.land - 1) land(0.9); }
  for (let n = Math.ceil(dt * 240), h = dt / n; n-- > 0;) { spring.v += (-spring.y * 120 - spring.v * 11) * h; spring.y += spring.v * h; }
  hit.age += dt; const wob = hit.age < 1.6 ? Math.exp(-hit.age * 4.5) * hit.k : 0;
  eyeM.x += (mouse.x - 0.5 - eyeM.x) * damp(dt, 3.5); eyeM.y += (mouse.y - 0.5 - eyeM.y) * damp(dt, 3.5);
  camera.position.set(cam.x, cam.y + spring.y * 0.3, cam.z); camera.rotation.set((cam.pitch - eyeM.y * 1.5) * DEG, (cam.yaw - eyeM.x * 2.4) * DEG, cam.roll * DEG);
  logo.position.copy(LC.pos); logo.position.y += 0.07 * wob * Math.abs(Math.sin(hit.age * 13)); logo.rotation.copy(LC.rot); logo.rotation.z += Math.sin(hit.age * 16) * wob * 0.06; logo.rotation.y += eyeM.x * 0.12; logo.scale.setScalar(LC.s);
  /* le logo se range à droite pendant les textes et les services */
  const side = W > 900 ? Math.max(smooth(s, 0.7, 1.5) * (1 - smooth(s, 3, 3.6)), smooth(s, T.under + 0.05, T.under + 0.8) * (1 - smooth(s, 22.3, T.land - 0.05))) : 0, vx = side * 0.2 * W;
  if (Math.abs(vx - viewX) > 0.02) { viewX = vx; vx > 0.05 ? camera.setViewOffset(W, H, -vx, 0, W, H) : camera.clearViewOffset(); }
  camera.updateMatrixWorld();
  /* moment du jour, espace, nuages */
  const cy = camera.position.y, k = lookK(s); if (Math.abs(k - U.uSet.value) > 1e-4) setLook(k);
  const sp = smooth(cy, 82, 126); U.uSpace.value = sp; const dim = 1 - 0.86 * sp; NOW.cs.lerpColors(...csPair(k, 'cs')).multiplyScalar(dim); NOW.cs.lerp(_col.setRGB(0.15, 0.19, 0.40), sp * 0.85); NOW.ca.lerpColors(...csPair(k, 'ca')).multiplyScalar(1 - 0.8 * sp); NOW.cl.lerpColors(...csPair(k, 'cl')).multiplyScalar(1 - 0.8 * sp);
  CV.uCover.value = cover(s); CV.uBase.value = base(s); CV.uThick.value = thick(s); CV.uClear.value = s < 9 ? clear(s) : 0;
  const env = sp > 0.4 ? ENV.space : k > 0.6 ? ENV.set : cy > 40 ? ENV.sky : ENV.day; if (scene.environment !== env) scene.environment = env;
  comp.uniforms.uRidge.value = 1 - smooth(cy, 38, 48); comp.uniforms.uGrain.value = (CV.uFrame.value % 16) * 7.3;
  /* herbe */
  const low = cy < 36; hill.group.visible = tiles.visible = low; const still = clock - moved;
  if (low) { const t = still < 0.7 && !busy() ? hitHill() : null; field.update(dt, t !== null ? _p2.set(_b.x, _b.z) : null, 0.48 + (t || 0) * 0.035, 1 - span(still, 0.3, 0.7), 3); tiles.userData.frame(clock); }
  const hA = Math.max(0, logo.position.y - REST.y); U.uImpact.value.set(REST.x, REST.z, hit.age, hit.k); U.uLogo.value.set(logo.position.x, logo.position.z, logo.visible ? hA : 50, logo.visible ? clamp01(1 - hA / 0.5) : 0);
  U.uWind.value.set(0.5, -0.22).multiplyScalar(1 + Math.min(1, Math.abs(speed) * 0.5));
  /* cartes */
  const f = focusAt(s), sky = s > T.sky - 0.9 && s < T.last + 0.6; hovCard = null;
  cards.forEach((c, i) => { const u = c.material.uniforms, past = Math.max(0, f - i - 0.06), a = sky ? (i >= f ? clamp01(1.9 - (i - f) * 0.42) : (past < 0.6 ? 1 : 0)) * smooth(s, T.sky - 0.9, T.sky - 0.2) * (1 - smooth(s, T.last - 0.05, T.last + 0.35)) : 0; c.visible = a > 0.004; if (!c.visible) return;
    u.uA.value = a; c.position.x = cardX(i) * (1 + past * 2.4) + Math.sign(cardX(i)) * past * past * 34;  
    c.position.y = cardY(i) + Math.sin(clock * 0.7 + i * 2) * 0.035; u.uBend.value += (Math.max(-1, Math.min(1, speed * 0.45)) - u.uBend.value) * damp(dt, 6); });
  if (sky && !root.classList.contains('gal-open')) { ray.setFromCamera(mN, camera); hovCard = ray.intersectObjects(cards.filter(c => c.visible && c.material.uniforms.uA.value > 0.5), false)[0]?.object || null; }
  cards.forEach((c, i) => { const D = c.userData; D.h += ((hovCard === c ? 1 : 0) - D.h) * damp(dt, 8); c.material.uniforms.uHov.value = D.h; c.rotation.set(-D.h * eyeM.y * 0.16, -cardX(i) * 0.1 + D.h * eyeM.x * 0.22, 0); });
  /* espace */
  const inSpace = sp > 0.002; stars.points.visible = busts.points.visible = inSpace; hovBust = -1;
  if (inSpace) { stars.points.position.copy(camera.position); stars.u.uA.value = sp; stars.u.uT.value = busts.u.uT.value = clock; stars.u.uPR.value = busts.u.uPR.value = dpr * Math.max(1, H / 900);
    busts.k += ((busts.full ? 1 : 0) - busts.k) * damp(dt, 3); busts.u.uAlpha.value = sp * smooth(cy, 108, 146) * busts.k; busts.u.uForm.value = span(s, T.form, T.formed); busts.u.uBreak.value = s > T.fall && logo.visible ? clamp01((Bc.y + 1.6 - logo.position.y) / 8) : 0; busts.u.uHit.value.set(logo.position.x - Bc.x, Math.max(logo.position.y - Bc.y, -3) + 0.4, 0); }
  updateBio(s, dt, sp); updateSnow(s, dt, side);
  if (inSpace || snow.words.visible) trail.update(dt, still < 0.7 ? _p2.set(mouse.x * aspect, 1 - mouse.y) : null, 0.085, 1 - span(still, 0.3, 0.7), 0.5);
  updateText(s, dt); canvas.classList.toggle('hit', !!hovCard || (hovBust >= 0 && bio.who < 0));
}
const csPair = (k, c) => k < 0.5 ? [LOOKS[0][c], LOOKS[1][c], k * 2] : [LOOKS[1][c], LOOKS[2][c], k * 2 - 1];
function updateBio(s, dt, sp) {
  if (bio.who >= 0 && (Math.abs(scrollY - bio.y) > 60 || s < 12.6 || s > 14.25)) closeBio();
  bio.k += ((bio.who >= 0 ? 1 : 0) - bio.k) * damp(dt, 3.4); if (bio.who < 0 && bio.k < 0.001) bio.k = 0; const z = ease(bio.k); busts.u.uSolo.value.set(z, bio.shown); const show = span(s, 12.75, 13.15) * (1 - span(s, 14.2, 14.45)) * (1 - ease(clamp01(bio.k * 2)));
  for (let i = 0; i < 2; i++) { const fig = i ? busts.u.uFigB.value : busts.u.uFigA.value, hd = busts.u.uHead.value; _z.copy(Bc).add(fig);
    if (show > 0.01) { _w.copy(_z); const n = _w.project(camera), x = (n.x + 1) / 2, y = (1 - n.y) / 2; if (Math.abs(mouse.x - x) * aspect < 0.17 && Math.abs(mouse.y - y - 0.03) < 0.23) hovBust = i; }
    const h = people[i].h; set(h, 'visibility', show > 0.01 ? 'visible' : 'hidden'); if (show > 0.01) { _w.copy(Bc).add(fig); _w.y -= 1.62 * hd; _w.project(camera); h.style.transform = `translate(-50%,0) translate(${((_w.x + 1) / 2 * W).toFixed(1)}px,${((1 - _w.y) / 2 * H).toFixed(1)}px)`; h.style.opacity = show.toFixed(3); }
    const v = i === bio.shown ? clamp01((bio.k - 0.45) / 0.4) : 0, m = people[i].more; set(m, 'visibility', v > 0.01 ? 'visible' : 'hidden'); if (v > 0.01) { m.style.opacity = v.toFixed(3); m.style.transform = `translateY(calc(-50% + ${((1 - v) * 22).toFixed(1)}px))`; } }
  if (z > 0) { const i = bio.shown, fig = i ? busts.u.uFigB.value : busts.u.uFigA.value, hd = busts.u.uHead.value, d = hd * 3.6, wide = Math.tan(FOV * DEG / 2) * d * aspect; _z.copy(Bc).add(fig); _w.set(_z.x + (W > 900 ? (i ? -1 : 1) * wide * 0.42 : 0), _z.y - (W > 900 ? 0.15 : 0.7) * hd, _z.z + d); camera.position.lerp(_w, z); camera.rotation.x = mix(camera.rotation.x, 0, z); camera.updateMatrixWorld(); }
}
function updateSnow(s, dt, side) {
  const u = snow.u; if (panel.who >= 0 && (!servOpen() || Math.abs(scrollY - panel.y) > 60)) closePanel();
  const down = s > T.hit + 0.2, sea = CV.uBase.value - 3, toLand = span(s, T.land - 0.75, T.land + 0.05), kl = snap ? 1 : damp(dt, 3.2);
  lag.form += (span(s, T.serv, T.serv + 0.75) - lag.form) * (snap ? 1 : damp(dt, 2.6)); lag.rel += (span(s, T.servEnd - 0.1, T.servEnd + 0.75) - lag.rel) * kl; lag.land += (toLand - lag.land) * (snap ? 1 : damp(dt, 2.4)); lag.cover += (span(s, T.land - 0.6, T.land + 0.35) - lag.cover) * (snap ? 1 : damp(dt, 1.8));
  u.uForm.value = lag.form; u.uRel.value = lag.rel; u.uLand.value = lag.land; U.uSnow.value = ease(lag.cover); snow.words.visible = lag.form > 0.002; u.uSea.value = down ? sea : 90;
  u.uWarm.value = down ? 0 : 1; u.uAlpha.value = down ? smooth(camera.position.y, sea + 1, sea - 5) : 0.75 * (1 - smooth(camera.position.y, 3, 9)) * clamp01(titleT); snow.air.visible = u.uAlpha.value > 0.003;
  u.uCam.value.copy(camera.position); camera.getWorldDirection(u.uF.value); u.uR.value.setFromMatrixColumn(camera.matrixWorld, 0); u.uUp.value.setFromMatrixColumn(camera.matrixWorld, 1); u.uFall.value = -camera.position.y * 0.35;
  const back = ease(lag.form) * (1 - ease(clamp01(lag.rel * 2.2))); if (back > 0.001) logo.position.addScaledVector(u.uF.value, back * 3).addScaledVector(u.uR.value, back * (aspect > 1 ? 0.9 : 0));
  panel.k += ((panel.who >= 0 ? 1 : 0) - panel.k) * damp(dt, 2.8); if (panel.who < 0 && panel.k < 0.001) panel.k = 0; const z = ease(panel.k); u.uZoom.value = z;
  const D = 7, hh = Math.tan(FOV * DEG / 2) * D, hw = hh * aspect, px = H / (2 * hh), cx = -side * 0.2 * W / px, big = Math.max(...snow.ratios), h = Math.min(hh * 0.2, hw * 1.02 / big), on = lag.form > 0.35 && lag.rel < 0.2 && servOpen() && panel.who < 0; u.uWide.value = Math.min(1.2, aspect);
  let chosen = 0;
  SERVICES.forEach((S, k) => { const w = h * snow.ratios[k], left = -hw + Math.max(20, W * 0.045) / px, x = left + w / 2 + cx, y = (0.57 - k * 0.385) * hh + Math.sin(clock * 0.45 + k) * 0.03; u.uW.value[k].set(x, y, h, (panel.shown === k ? 1 : 1 - z) * (svHov >= 0 && svHov !== k && panel.who < 0 ? 0.38 : 1));
    const b = svB[k]; set(b, 'visibility', on ? 'visible' : 'hidden'); if (on) { b.style.width = (w * px).toFixed(0) + 'px'; b.style.height = (h * 1.6 * px).toFixed(0) + 'px'; b.style.transform = `translate(${((left + hw) * px).toFixed(1)}px,${(H / 2 - (y + h * 0.8) * px).toFixed(1)}px)`; }
    if (k === panel.shown) { _w.copy(camera.position).addScaledVector(u.uF.value, D).addScaledVector(u.uR.value, x).addScaledVector(u.uUp.value, y); chosen = w; } });
  let fov = FOV; if (z > 0) { logo.position.addScaledVector(u.uF.value, z * 6).addScaledVector(u.uR.value, z * 9); const V = Math.min(hw, chosen * 1.1); _z.copy(_w).addScaledVector(u.uR.value, V * 0.47 - cx * (V / hw)); _m.lookAt(camera.position, _z, camera.up); camera.quaternion.slerp(_q.setFromRotationMatrix(_m), z); fov = mix(FOV, Math.min(FOV, 2 * Math.atan(V / aspect / D) / DEG), z); }
  if (Math.abs(camera.fov - fov) > 1e-3) { camera.fov = fov; camera.updateProjectionMatrix(); } camera.updateMatrixWorld();
  u.uPx.value = H * dpr / (2 * Math.tan(camera.fov * DEG / 2));
}
function draw(dt) {
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  clouds.render(camera, rt.depthTexture, dt); comp.uniforms.tCloud.value = clouds.texture;
  comp.render(renderer, null); renderer.render(over, camera);
}

/* ------------------------------------------------ boucle */
const _col = new THREE.Color(); let last = 0, ema = 0, tQ = 0, ups = 0; const footEl = $('.foot'), topEl = $('.top'); let topOff = false;
function loop(now) {
  const raw = (now - last) / 1000; last = now; const dt = Math.min(0.1, Math.max(raw, 0.001));
  const ft = footEl.getBoundingClientRect().top, hide = ft < topEl.offsetHeight; if (hide !== topOff) { topOff = hide; topEl.classList.toggle('off', hide); }
  if (window.__galFull || ft <= 0) { readScroll(dt); return; } // rien à voir : la scène se repose
  step(dt); draw(dt);
  if (DEBUG || raw > 0.25) return; ema += (raw - ema) * 0.05; tQ += raw; // saccade durable : un cran de moins ; vraie marge : un cran de plus
  if (tQ > 1.6 && ema > 1 / 46 && lvl < Q.length - 1) { setQuality(lvl + 1); ema = 1 / 60; tQ = -0.8; ups = 9; }
  else if (tQ > 5 && ema < 1 / 58 && lvl > 0 && ups < 1 && devicePixelRatio >= Q[lvl].d) { setQuality(lvl - 1); tQ = -1; ups++; }
}
addEventListener('visibilitychange', () => { if (!ready || DEBUG) return; last = performance.now(); renderer.setAnimationLoop(document.hidden ? null : loop); });

setQuality(lvl); step(0.001); load(0.8); await frame();
for (const x of [snow.words, snow.air, busts.points, stars.points]) x.visible = true; cards.forEach(c => c.visible = true);
await Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(over, camera)]).catch(() => {}); draw(0.016); load(0.92); await frame();
if (!DEBUG) { // banc d'essai : quelques images chronométrées, carte graphique synchronisée
  const gl = renderer.getContext(), px = new Uint8Array(4), t0 = performance.now(); let n = 0; do { step(0.001); draw(0.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); n++; } while (n < 6 && performance.now() - t0 < 900);
  const ms = (performance.now() - t0) / n; if (!q.has('q')) setQuality(lvl + (ms > 90 ? 4 : ms > 45 ? 3 : ms > 26 ? 2 : ms > 14 ? 1 : 0));
}
load(1); intro.t = -0.35; titleT = -1; hit.age = 99; snap = true;
const want = location.hash.slice(1); if (GO[want] && want !== 'accueil') goTo(want, true); else scrollTo(0, 0);
await new Promise(r => setTimeout(r, 180)); ready = true; root.classList.add('on'); clouds.reset(); last = performance.now();
window.requestIdleCallback ? requestIdleCallback(loadAssets, { timeout: 700 }) : setTimeout(loadAssets, 200); if (q.has('galerie') || want === 'galerie') openGallery();
if (DEBUG) { loadAssets(); Object.assign(window, { __step: step, __draw: draw, __goTo: goTo, __T: T, __snap: () => { snap = true; clouds.reset(); }, __cam: camera, __logo: logo, __bio: openBio, __U: U, __CV: CV, __info: renderer.info, __serv: k => svB[k].click(), __ready: true }); }
else renderer.setAnimationLoop(loop);
}
