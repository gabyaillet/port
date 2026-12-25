import S from './shaders.js?v=1';

const norm = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const RC = .330, Y0 = .085, Y1 = 1.845;   // le creux de la gourde

// Hauteur de l'eau quand la gourde penche : on trie des points tirés dans le volume.
const NP = 4096, pts = new Float32Array(NP * 3), tri = new Float32Array(NP);
for (let i = 0; i < NP; i++) {
  const u = (i * .7548776662) % 1, w = (i * .5698402910) % 1, r = RC * Math.sqrt(u), a = w * 6.2831853;
  pts[i*3] = r * Math.cos(a); pts[i*3+1] = Y0 + (Y1 - Y0) * (i + .5) / NP; pts[i*3+2] = r * Math.sin(a);
}
export function planEau(n, plein) {
  const h = Y0 + (Y1 - Y0) * plein, k = Math.hypot(n[0], n[2]) / Math.max(n[1], 1e-4) * RC;
  if (n[1] > 0 && h - k > Y0 && h + k < Y1) return h * n[1];
  for (let i = 0; i < NP; i++) tri[i] = pts[i*3]*n[0] + pts[i*3+1]*n[1] + pts[i*3+2]*n[2];
  tri.sort();
  const x = Math.min(Math.max(plein, 0), 1) * (NP - 1), i = Math.floor(x);
  return tri[i] + ((tri[i+1] ?? tri[i]) - tri[i]) * (x - i) - (plein <= .002 ? .01 : 0);
}

export class Moteur {
  constructor(canvas, ecran) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('webgl2');
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('16f');
    gl.getExtension('OES_texture_float_linear');
    this.canvas = canvas; this.ecran = ecran;
    this.mobile = matchMedia('(pointer: coarse)').matches;
    this.photons = this.mobile ? 90000 : 330000;
    this.echelle = Math.min(devicePixelRatio || 1, this.mobile ? 1.35 : 1.5);
    this.vao = gl.createVertexArray();
    this.n = 0; this.cle = ''; this.cleL = ''; this.temps = [];
    this.pret = this.compiler();
  }
  async compiler() {
    const gl = this.gl, par = gl.getExtension('KHR_parallel_shader_compile');
    const faire = (v, f) => {
      const p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
        const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); (p.sh ??= []).push(h);
      }
      gl.linkProgram(p); return p;
    };
    const L = { ombre: faire(S.carteV, S.ombreF), photon: faire(S.photonV, S.photonF), image: faire(S.carteV, S.imageF), sortie: faire(S.carteV, S.sortieF), accum: faire(S.carteV, S.accumF) };
    if (par) while (Object.values(L).some(p => !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR))) await new Promise(r => setTimeout(r, 30));
    for (const k in L) {
      const p = L[k];
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + ' ' + gl.getProgramInfoLog(p) + p.sh.map(h => gl.getShaderInfoLog(h)).join('\n'));
      p.u = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); p.u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
    }
    this.p = L;
    this.lum = this.cible(this.mobile ? 768 : 1280, this.mobile ? 384 : 640);
    this.texE = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.texE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    this.taille();
  }
  cible(w, h) {
    const gl = this.gl, t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  }
  taille() {
    if (!this.p) return;
    const gl = this.gl, L = this.canvas.clientWidth, H = this.canvas.clientHeight;
    let e = this.echelle; const max = this.mobile ? 9e5 : 2.6e6;
    if (L * H * e * e > max) e = Math.sqrt(max / (L * H));
    const w = Math.max(2, Math.round(L * e)), h = Math.max(2, Math.round(H * e));
    if (this.img && this.img.w === w && this.img.h === h) return;
    for (const c of [this.img, this.acc]) if (c) { gl.deleteTexture(c.t); gl.deleteFramebuffer(c.f); }
    this.canvas.width = w; this.canvas.height = h;
    this.img = this.cible(w, h); this.acc = this.cible(w, h); this.cle = '';
  }
  poser(p, o) {
    const gl = this.gl; gl.useProgram(p);
    for (const k in o) {
      const u = p.u[k]; if (!u) continue; const v = o[k];
      if (u[1] === gl.FLOAT) gl.uniform1f(u[0], v);
      else if (u[1] === gl.SAMPLER_2D) gl.uniform1i(u[0], v);
      else if (u[1] === gl.FLOAT_VEC2) gl.uniform2fv(u[0], v);
      else if (u[1] === gl.FLOAT_VEC3) gl.uniform3fv(u[0], v);
      else if (u[1] === gl.FLOAT_VEC4) gl.uniform4fv(u[0], v);
      else if (u[1] === gl.FLOAT_MAT3) gl.uniformMatrix3fv(u[0], false, v);
    }
  }
  plein() { this.gl.drawArrays(this.gl.TRIANGLES, 0, 3); }

  // e : état complet de la scène, voir app.js
  dessiner(e) {
    const gl = this.gl;
    if (!this.p) return false;
    gl.bindVertexArray(this.vao);
    const R = e.R, up = i => [R[i*3], R[i*3+1], R[i*3+2]], Y = up(1);
    const s = e.soleil, eauM = norm(e.vague);
    const eauL = [dot(eauM, up(0)), dot(eauM, up(1)), dot(eauM, up(2))];
    const scene = { uR: R, uT: e.T, uEau: [...eauL, planEau(eauL, e.plein)], uEclate: e.eclate, uTourne: e.tourne, uSoleil: s };
    // cadre de la carte de lumière : l'ombre de la sphère qui entoure la gourde
    const c = [0,1,2].map(i => e.T[i] + Y[i] * (1.25 + e.eclate * .4)), Rb = 1.32 + e.eclate * .5;
    const lon = Math.hypot(s[0], s[2]) || 1e-4, axe = [-s[0]/lon, -s[2]/lon];
    const cg = [c[0] - s[0]*c[1]/s[1], c[2] - s[2]*c[1]/s[1]], carte = [cg[0], cg[1], Rb/s[1] + .25, .95 + Math.abs(e.penche)*.75 + e.eclate*.1];
    const cleL = JSON.stringify([scene, carte]);
    // immobile, on continue d'envoyer des photons : la lumière s'affine
    const neuf = cleL !== this.cleL;
    if (neuf || (this.passes < 14 && this.n > 1)) {
      this.cleL = cleL; if (neuf) this.passes = this.tires = 0;
      const nb = neuf ? Math.round(this.photons*.45) : this.photons;   // en mouvement, moins de photons
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.lum.f); gl.viewport(0, 0, this.lum.w, this.lum.h); gl.disable(gl.BLEND);
      if (neuf) { this.poser(this.p.ombre, { ...scene, uCarte: carte, uAxe: axe }); this.plein(); }
      // faisceau perpendiculaire au soleil, ajusté au corps de la gourde
      let a = Y.map((y, i) => y - s[i]*dot(Y, s)); const la = Math.hypot(...a);
      a = la > .05 ? a.map(x => x/la) : norm(cross(s, [1,0,0])); const b = cross(s, a);
      const dl = la*.95 + .40, dc = .375, cc = [0,1,2].map(i => e.T[i] + Y[i]*.92);
      const aire = 4*dl*dc / (this.photons/3), texel = 4*carte[2]*carte[3] / (this.lum.w*this.lum.h), tp = this.mobile ? 5 : 6;
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      this.poser(this.p.photon, { ...scene, uCarte: carte, uAxe: axe, uFC: cc, uFA: a.map(x => x*dl), uFB: b.map(x => x*dc), uTaille: tp, uAire: aire/(texel*s[1])/(tp*tp*.25), uGraine: Math.ceil(this.tires/3) }); this.passes++; this.tires += nb;
      gl.drawArrays(gl.POINTS, 0, nb); gl.disable(gl.BLEND);
    }
    if (this.ecran.change) {
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.texE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, this.ecran.canvas); gl.generateMipmap(gl.TEXTURE_2D);
      this.ecran.change = false; this.cle = '';
    }
    // caméra : on cadre par la taille
    const asp = this.img.w / this.img.h, cam = e.cam, ty = Math.tan(cam.champ*Math.PI/360), haut = cam.cadre, dist = haut/2/ty;
    const az = cam.az*Math.PI/180, el = cam.el*Math.PI/180;
    const rec = [Math.sin(az)*Math.cos(el), Math.sin(el), Math.cos(az)*Math.cos(el)], av = rec.map(x => -x), dr = norm(cross(av, [0,1,0])), ha = cross(dr, av);
    const vue = { uOeil: cam.vise.map((x, i) => x + rec[i]*dist), uAv: av, uDr: dr, uHa: ha, uVue: [ty*asp, ty, -cam.dx*ty*asp, -cam.dy*ty] };
    this.vue = vue;
    const lum = { uFond: e.fond, uBouchon: e.bouchon, uJoint: e.joint, uSol: e.sol, uCiel: e.ciel, uFen: e.fen, uLueur: e.lueur, uNuit: e.nuit, uEcranE: e.ecranE };
    const cle = JSON.stringify([cleL, vue, lum, this.img.w, this.img.h]);
    if (cle !== this.cle) { this.cle = cle; this.n = 0; }
    if (this.n >= (this.mobile ? 12 : 20)) return false;
    const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f*(i % b); i = Math.floor(i/b); } return r; };
    const g = this.n ? [(halton(this.n, 2) - .5)/this.img.w, (halton(this.n, 3) - .5)/this.img.h] : [0, 0];
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.img.f); gl.viewport(0, 0, this.img.w, this.img.h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.lum.t);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.texE);
    this.poser(this.p.image, { ...scene, ...vue, ...lum, uCarte: carte, uAxe: axe, uPasses: this.photons/this.tires, uGigue: g, uLum: 0, uEcranT: 1 }); this.plein();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.img.t);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.acc.f);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    if (!this.n) gl.disable(gl.BLEND);
    this.poser(this.p.accum, { uI: 0, uP: 1/(this.n + 1) }); this.plein(); gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindTexture(gl.TEXTURE_2D, this.acc.t);
    this.poser(this.p.sortie, { uI: 0, uPx: [1/this.img.w, 1/this.img.h], uDoux: this.n < 3 ? 1 : 0, uExpo: e.expo }); this.plein();
    this.n++;
    return true;
  }
  // point de la gourde -> pixels de la page
  projeter(q, e) {
    const R = e.R, p = [0,1,2].map(i => R[i]*q[0] + R[3+i]*q[1] + R[6+i]*q[2] + e.T[i]);
    const v = this.vue, r = p.map((x, i) => x - v.uOeil[i]), z = dot(r, v.uAv);
    const x = (dot(r, v.uDr)/z - v.uVue[2])/v.uVue[0], y = (dot(r, v.uHa)/z - v.uVue[3])/v.uVue[1];
    return [(x*.5 + .5)*this.canvas.clientWidth, (.5 - y*.5)*this.canvas.clientHeight];
  }
  // baisse la définition si l'appareil peine
  mesurer(ms) {
    this.temps.push(ms); if (this.temps.length < 40) return;
    const t = this.temps.sort((a, b) => a - b)[20]; this.temps = [];
    if (t > 26 && this.echelle > .6) { this.echelle = Math.max(.6, this.echelle - .2); if (this.photons > 60000) { this.photons = Math.round(this.photons*.65); this.cleL = ''; } this.taille(); }
  }
}
