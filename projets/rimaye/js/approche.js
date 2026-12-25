// L'approche : silhouette -> laine -> montagne -> manteau clair.
// Un seul canvas WebGL2, sans bibliothèque. Le défilement donne la position, la matière ne bouge pas.
const racine = document.documentElement, zone = document.querySelector('.approche'), scene = zone.querySelector('.scene');
const cv = scene.querySelector('canvas'), tete = document.querySelector('.tete'), pieces = scene.querySelector('.pieces');
const centre = pieces.querySelector('.centre'), titre = scene.querySelector('h1');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const petit = matchMedia('(max-width: 820px)').matches;
const essai = new URLSearchParams(location.search).get('p');
const gl = calme ? null : cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });

const borne = x => Math.min(1, Math.max(0, x));
const pas = (a, b, x) => { const t = borne((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mel = (a, b, t) => a + (b - a) * t;
const NEIGE = [250 / 255, 250 / 255, 250 / 255];

const VS_IMG = `#version 300 es
uniform vec4 r;out vec2 uv;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1);uv=p;vec2 q=r.xy+p*r.zw;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1);}`;
const FS_IMG = `#version 300 es
precision highp float;uniform sampler2D t;uniform float a;in vec2 uv;out vec4 o;void main(){o=vec4(texture(t,uv).rgb,a);}`;
const VS_REL = `#version 300 es
precision highp float;uniform sampler2D tH;uniform mat4 M;uniform int N;uniform float amp;out vec3 w;out vec2 uv;
void main(){int i=gl_VertexID%(N+1),j=gl_VertexID/(N+1);uv=vec2(i,j)/float(N);w=vec3(uv.x*10.-5.,textureLod(tH,uv,0.).r*amp,uv.y*10.-5.);gl_Position=M*vec4(w,1);}`;
const FS_REL = `#version 300 es
precision highp float;uniform sampler2D tN,tR,tA,tF;uniform vec3 oeil,sol,blanc;uniform float elev,neige,a,brume,clair;in vec3 w;in vec2 uv;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float b(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fib(vec2 p){return texture(tF,p).r-.5;}
void main(){
 vec3 m=texture(tN,uv).rgb;float ao=texture(tA,uv).r,rel=texture(tR,uv).r;
 float d=length(oeil-w);vec3 V=(oeil-w)/d;
 vec2 q=uv*vec2(17.),q2=mat2(.8,.6,-.6,.8)*uv*43.;
 float f=fib(q)*.62+fib(q2)*.38;
 float pres=1.-smoothstep(2.2,7.,d);
 vec2 g=vec2(fib(q+vec2(.0025,0))-fib(q-vec2(.0025,0)),fib(q+vec2(0,.0025))-fib(q-vec2(0,.0025)));
 vec3 n=vec3(m.r*2.-1.,0.,m.g*2.-1.);n.y=sqrt(max(.04,1.-dot(n.xz,n.xz)));n=normalize(n-vec3(g.x,0,g.y)*.8*pres);
 // neige : posee en grains sur les cretes et les replats
 float gr=b(uv*190.)*.34+b(uv*460.)*.33+b(uv*1100.)*.23+b(uv*60.)*.10;
 float c=(rel-.5)*1.7+(n.y-.80)*1.5+(gr-.5)*1.5+(b(uv*11.)-.5)*.35;
 float s=smoothstep(-.03,.06,c+neige);
 s=max(s,smoothstep(.79,.85,b(uv*1300.)*.62+b(uv*3100.)*.38)*smoothstep(.40,.70,b(uv*42.))*.85*pres*(1.-smoothstep(-.8,-.45,neige)));
 float hz=m.b*1.2;float om=smoothstep(-.10,.13,elev-hz);
 vec3 L=normalize(vec3(sol.x*cos(elev),sin(elev),sol.z*cos(elev)));
 float dif=max(dot(n,L),0.);float enr=max((dot(n,L)+.35)/1.35,0.);
 float bord=pow(1.-max(dot(n,V),0.),3.);
 vec3 laine=vec3(.040,.0200,.0078)*(1.+f*2.4);
 vec3 cl=laine*(enr*om*3.1*vec3(1.06,1.,.92)+ao*.62*vec3(.80,.95,1.10))+vec3(.075,.058,.042)*bord*ao*(.35+.65*om)*(.7+f);
 vec3 ng=mix(vec3(.80,.85,.88),vec3(.70,.70,.705),clair)*(1.+f*mix(.10,.42,clair));
 vec3 cn=ng*(dif*om*mix(1.02,.55,clair)*vec3(1.03,1.,.96)+ao*mix(.40,.66,clair)*vec3(.88,.97,1.08));
 vec3 k=mix(cl,cn,s);
 k=k/(1.+max(k-.75,0.)*.55);k=pow(k,vec3(1./2.2));
 float bz=1.-exp(-pow(max(d-1.5,0.)*brume,1.7));bz=max(bz,smoothstep(2.6,4.8,max(abs(w.x),-w.z))*step(.001,brume));
 o=vec4(mix(k,blanc,bz),a);}`;

function prog(v, f) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o));
    gl.attachShader(p, o);
  }
  gl.linkProgram(p); const u = {};
  for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  return { p, u };
}
const image = async src => { const i = new Image(); i.decoding = 'async'; i.src = src; await i.decode(); return i; };
function texture(im, rep) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const w = rep ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
  const e = rep && gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  return { t, w: im.naturalWidth || im.width, h: im.naturalHeight || im.height };
}
let hauteur, HN;
function relief(im) { // hauteur 16 bits rangée dans rouge et vert
  const c = document.createElement('canvas'); HN = c.width = c.height = im.naturalWidth; const x = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' });
  x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, HN, HN).data, f = new Float32Array(HN * HN), ao = new Uint8Array(HN * HN);
  for (let i = 0; i < f.length; i++) { f[i] = (d[i * 4] * 256 + d[i * 4 + 1]) / 65535; ao[i] = d[i * 4 + 2]; }
  hauteur = f; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  const faire = (i, fo, ty, v) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, i, HN, HN, 0, fo, ty, v);
    for (const [k, z] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, z); return { t }; };
  return [faire(gl.R16F, gl.RED, gl.FLOAT, f), faire(gl.R8, gl.RED, gl.UNSIGNED_BYTE, ao)];
}
const AMP = 1.85;
const sol = (x, z) => { const i = Math.round(borne((x + 5) / 10) * (HN - 1)), j = Math.round(borne((z + 5) / 10) * (HN - 1)); return hauteur[j * HN + i] * AMP; };

// matrices
const moins = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norme = a => { const l = Math.hypot(...a); return a.map(x => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function camera(e, dir, haut, fov, asp) {
  const z = norme(dir.map(x => -x)), x = norme(croix(haut, z)), y = croix(z, x), f = 1 / Math.tan(fov / 2), n = .05, F = 40;
  const v = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1];
  const p = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (F + n) / (n - F), -1, 0, 0, 2 * F * n / (n - F), 0], m = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += p[k * 4 + r] * v[c * 4 + k]; m[c * 4 + r] = s; }
  return m;
}
// plan de vol : t, position x z, hauteur au-dessus de y=0, inclinaison (0 = droit dessous, 90 = horizon), cap
const VOL = [
  [0.00, 0.35, 1.55, 3.35, 0, 0],
  [0.20, 0.35, 1.85, 3.15, 14, 2],
  [0.48, 0.40, 3.55, 2.55, 60, 4],
  [0.68, 0.20, 3.85, 2.35, 70, -4],
  [0.84, 0.05, 2.35, 3.25, 48, -8],
  [1.00, 0.00, 0.60, 4.30, 0, -8]];
function vol(t) {
  let i = 0; while (i < VOL.length - 2 && t > VOL[i + 1][0]) i++;
  const a = VOL[Math.max(0, i - 1)], b = VOL[i], c = VOL[i + 1], d = VOL[Math.min(VOL.length - 1, i + 2)], dt = c[0] - b[0], u = borne((t - b[0]) / dt);
  return b.slice(1).map((v, k) => { k++;
    const m1 = i ? (c[k] - a[k]) / (c[0] - a[0]) * dt : 0, m2 = i < VOL.length - 2 ? (d[k] - b[k]) / (d[0] - b[0]) * dt : 0, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * c[k] + (u3 - u2) * m2; });
}

let P1, P2, T = {}, idx, NB = 0, NM = petit ? 220 : 420, W, H, dpr, vis = true, cible = 0, pos = -1, sale = true;
let reso = petit ? 1.35 : 1.5;
function taille() { W = scene.clientWidth; H = scene.clientHeight; dpr = Math.min(devicePixelRatio || 1, reso); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); sale = true; }
function photo(tx, x, y, w, h, a) {
  gl.useProgram(P1.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx.t); gl.uniform1i(P1.u.t, 0);
  gl.uniform4f(P1.u.r, x / W, y / H, w / W, h / H); gl.uniform1f(P1.u.a, a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
// photo cadrée sur un point (fx, fy) posé en (cx, cy), largeur w
const viser = (tx, fx, fy, cx, cy, w, a) => { const h = w * tx.h / tx.w; photo(tx, cx - fx * w, cy - fy * h, w, h, a); return [cx - fx * w, cy - fy * h, w, h]; };
const zoom = (a, b, t) => Math.exp(mel(Math.log(a), Math.log(b), t));

// temps forts de l'approche
const A0 = .03, A1 = .26, B0 = .20, B1 = .42, R0 = .37, R1 = .86, C0 = .80;
function dessiner(p) {
  gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.SCISSOR_TEST); gl.clearColor(...NEIGE, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  const cs = getComputedStyle(scene), haut = +cs.getPropertyValue('--H'), cx = +cs.getPropertyValue('--cx'), by = +cs.getPropertyValue('--by');
  const plein = Math.max(W, H * 1.35);
  if (p < B1) { // 1. la silhouette
    const t = pas(A0, A1, p), k = haut * innerHeight / 3300, w0 = 4200 * k, fx = (825 + .455 * 2550) / 4200, fy = 2050 / 3450;
    const x0 = cx * W - 2074.5 * k + fx * w0, y0 = by * innerHeight - 3300 * k + fy * 3450 * k;
    const e = borne((p - A0) / (A1 - A0)), z = e * e * (2 - e);
    if (p < A1) viser(T.a, fx, fy, mel(x0, W / 2, t), mel(y0, H / 2, t), zoom(w0, plein * 6.8, z), 1);
  }
  if (p > B0 && p < B1) { // 2. le dos, la neige sur la laine
    const t = borne((p - B0) / (B1 - B0)), e = t * (2 - t) * .5 + t * .5, w = zoom(plein * 1.45, plein * 3.6, e);
    viser(T.b, mel(.46, .52, e), mel(.60, .36, e), W / 2, H / 2, w, pas(B0, B0 + .055, p));
  }
  if (p > R0 && p < .93) { // 3. la laine devient montagne
    const t = borne((p - R0) / (R1 - R0)), [x, z, y, inc, cap] = vol(t), i = inc * Math.PI / 180, c = cap * Math.PI / 180;
    const dir = [Math.sin(c) * Math.sin(i), -Math.cos(i), -Math.cos(c) * Math.sin(i)], up = [Math.sin(c) * Math.cos(i), Math.sin(i), -Math.cos(c) * Math.cos(i)];
    const e = [x, Math.max(y, sol(x, z) + .5), z], asp = W / H, fov = 2 * Math.atan(Math.tan(.36) * (asp < 1 ? 1.25 : 1));
    gl.useProgram(P2.p); const u = P2.u;
    [T.h, T.n, T.r, T.ao, T.f].forEach((tx, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, tx.t); });
    gl.uniform1i(u.tH, 0); gl.uniform1i(u.tN, 1); gl.uniform1i(u.tR, 2); gl.uniform1i(u.tA, 3); gl.uniform1i(u.tF, 4);
    gl.uniformMatrix4fv(u.M, false, camera(e, dir, up, fov, asp)); gl.uniform1i(u.N, NM); gl.uniform1f(u.amp, AMP);
    gl.uniform3f(u.oeil, ...e); const az = 215 * Math.PI / 180; gl.uniform3f(u.sol, Math.cos(az), 0, Math.sin(az)); gl.uniform3f(u.blanc, ...NEIGE);
    gl.uniform1f(u.elev, mel(1.05, .40, pas(0, .5, t)) + .75 * pas(.72, 1, t));
    gl.uniform1f(u.neige, mel(-1.12, -.16, pas(.02, .60, t)) + 2.6 * pas(.66, .96, t));
    gl.uniform1f(u.clair, pas(.72, 1, t)); gl.uniform1f(u.brume, mel(.0, .135, pas(.15, .5, t)) * (1 - pas(.75, 1, t)));
    gl.uniform1f(u.a, 1);
    const al = pas(R0, B1, p);
    gl.enable(gl.DEPTH_TEST);
    if (al < 1) { gl.colorMask(false, false, false, false); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.drawElements(gl.TRIANGLES, NB, gl.UNSIGNED_INT, 0); gl.colorMask(true, true, true, true); gl.depthFunc(gl.LEQUAL); gl.uniform1f(u.a, al); }
    else gl.depthFunc(gl.LESS);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.drawElements(gl.TRIANGLES, NB, gl.UNSIGNED_INT, 0);
    gl.disable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS);
  }
  if (p > C0) { // 4. on recule : le manteau clair prend sa place dans la gamme
    const s = scene.getBoundingClientRect(), r = centre.querySelector('.vue').getBoundingClientRect(), v = [r.left - s.left, r.top - s.top, r.width, r.height];
    const t = borne((p - C0) / (1 - C0)), z = pas(0, 1, t), im = T.c, fin = Math.max(v[2], v[3] * im.w / im.h), fh = fin * im.h / im.w, fx = .555, fy = .56;
    const X = v[0] + (v[2] - fin) / 2 + fx * fin, Y = v[1] + (v[3] - fh) / 2 + fy * fh, a = pas(C0, C0 + .05, p);
    if (a >= 1) { gl.clearColor(...NEIGE, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
    const c = pas(.35, 1, t), q = [mel(0, v[0], c), mel(0, v[1], c), mel(W, v[2], c), mel(H, v[3], c)];
    gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.round(q[0] * dpr), Math.round((H - q[1] - q[3]) * dpr), Math.round(q[2] * dpr), Math.round(q[3] * dpr));
    viser(im, fx, fy, mel(W / 2, X, z), mel(H / 2, Y, z), zoom(plein * 3.4, fin, z), a);
    gl.disable(gl.SCISSOR_TEST);
  }
}
// chaque mot du menu prend la couleur qui se lit sur l'image qui passe dessous
const mots = [...tete.children], couleur = new Uint8Array(4 * 160 * 60 * 4); let tour = 0;
function lisible(p) {
  if (p > .95 || p < .04) { mots.forEach(m => m.classList.remove('clair')); return; }
  if (tour++ % 5 && pos !== cible) return;
  const haut = scene.getBoundingClientRect().top;
  for (const m of mots) {
    const r = m.getBoundingClientRect(), w = Math.min(160, Math.round(r.width * dpr)), h = Math.min(60, Math.round(r.height * dpr));
    gl.readPixels(Math.round(r.left * dpr), Math.round(cv.height - (r.top - haut) * dpr - h), w, h, gl.RGBA, gl.UNSIGNED_BYTE, couleur);
    let s = 0; const n = w * h * 4; for (let i = 0; i < n; i += 16) s += couleur[i] * .3 + couleur[i + 1] * .59 + couleur[i + 2] * .11;
    const l = s / (n / 16); m.classList.toggle('clair', l < (m.classList.contains('clair') ? 135 : 112));
  }
}
function etats(p) {
  const y = scrollY, bas = zone.offsetTop + zone.offsetHeight - 60;
  lisible(p);
  tete.classList.toggle('pose', y > bas - innerHeight + 60);
  titre.style.opacity = 1 - borne((p - .015) / .05); titre.style.visibility = p > .066 ? 'hidden' : '';
  pieces.classList.toggle('vu', p > .9); pieces.classList.toggle('la', p > .982); pieces.classList.toggle('fini', p > .9985);
  cv.style.visibility = p > .9985 ? 'hidden' : '';
}
const lire = () => essai !== null ? +essai : borne((scrollY - zone.offsetTop) / (zone.offsetHeight - innerHeight));
let avant = 0, lent = 0;
function boucle(t) {
  if (!vis || document.hidden) { avant = 0; return; }
  const dt = Math.min(.1, (t - avant) / 1000 || .016); const reel = t - avant; avant = t;
  cible = lire(); if (pos < 0 || essai !== null) pos = cible;
  if (Math.abs(cible - pos) > .22) { pos = cible; sale = true; }
  const av = sale ? -2 : pos; pos += (cible - pos) * (1 - Math.exp(-dt * 9)); if (Math.abs(cible - pos) < .00015) pos = cible;
  if (sale || av !== pos) {
    dessiner(pos); etats(pos); sale = false;
    if (reel > 26 && reel < 200) lent++; else lent = Math.max(0, lent - .5);
    if (lent > 24 && reso > .8 && essai === null) { reso = Math.max(.8, Math.min(dpr, reso) - .2); lent = 0; taille(); }
  }
  requestAnimationFrame(boucle);
}
function centrer() { const s = pieces; if (s.scrollWidth > s.clientWidth + 4) s.scrollLeft = centre.offsetLeft - (s.clientWidth - centre.offsetWidth) / 2; }
function abandon() { racine.classList.remove('anime', 'pret'); racine.classList.add('calme'); tete.classList.add('pose'); centrer(); }

async function lancer() {
  const s = petit ? '-m' : '';
  const [a, b, c, h, n, r, f] = await Promise.all([`neige${s}`, `dos${s}`, `ceinture${s}`].map(x => image(`img/${x}.webp`)).concat(['relief-h.png', 'relief-n.webp', 'relief-r.webp', 'fibre.webp'].map(x => image('img/' + x))));
  P1 = prog(VS_IMG, FS_IMG); P2 = prog(VS_REL, FS_REL); gl.bindVertexArray(gl.createVertexArray());
  T.a = texture(a); T.b = texture(b); T.c = texture(c); T.n = texture(n); T.r = texture(r); T.f = texture(f, true); [T.h, T.ao] = relief(h);
  const I = new Uint32Array(NM * NM * 6); let k = 0;
  for (let j = 0; j < NM; j++) for (let i = 0; i < NM; i++) { const o = j * (NM + 1) + i; I.set([o, o + NM + 1, o + 1, o + 1, o + NM + 1, o + NM + 2], k); k += 6; }
  NB = k; idx = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW);
  taille(); centrer(); pos = lire(); dessiner(.6); dessiner(pos); etats(pos); racine.classList.add('pret');
  new ResizeObserver(() => { taille(); centrer(); if (vis) { dessiner(Math.max(0, pos)); } }).observe(scene);
  pieces.addEventListener('scroll', () => { sale = true; }, { passive: true });
  const go = () => { if (vis && !document.hidden && !avant) { requestAnimationFrame(boucle); } };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) go(); else { pos = lire(); etats(pos); } }).observe(zone);
  document.addEventListener('visibilitychange', go);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); abandon(); });
  racine.dataset.ok = 1;
}
if (!gl) abandon(); else lancer().catch(e => { console.warn(e); abandon(); });
