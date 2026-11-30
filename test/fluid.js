/* Curseur fluide (idée reprise d'Inspira UI « Fluid Cursor ») : une petite simulation de fluide en WebGL2,
   écrite pour Obtura. La souris (ou le doigt) pousse de l'encre bleu Obtura qui tourbillonne puis s'efface.
   Basse résolution pour rester léger ; coupé en mode calme ou si WebGL2 manque. */
(() => {
  const cv = document.getElementById('fluid'); if (!cv) return;
  const root = document.documentElement, calm = () => root.classList.contains('calm');
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) { cv.remove(); return; }
  gl.getExtension('OES_texture_float_linear');
  const touch = matchMedia('(hover: none)').matches;
  const SIM = touch ? 96 : 128;
  // qualité adaptative : on ne baisse la résolution de l'encre que si l'ordinateur n'arrive pas à suivre
  const LEVELS = [{ dye: touch ? 384 : 640, scale: .5, iter: 10 }, { dye: 448, scale: .4, iter: 8 }, { dye: 320, scale: .33, iter: 6 }];
  let lvl = 0, DYE = LEVELS[0].dye;

  const VS = `#version 300 es
  in vec2 p; out vec2 uv; out vec2 L; out vec2 R; out vec2 T; out vec2 B; uniform vec2 tx;
  void main(){ uv = p*.5+.5; L = uv-vec2(tx.x,0.); R = uv+vec2(tx.x,0.); T = uv+vec2(0.,tx.y); B = uv-vec2(0.,tx.y); gl_Position = vec4(p,0.,1.); }`;
  const head = `#version 300 es
  precision highp float; precision highp sampler2D; in vec2 uv; in vec2 L; in vec2 R; in vec2 T; in vec2 B; out vec4 o;`;
  const FS = {
    splat: head + `uniform sampler2D t; uniform float ar; uniform vec3 col; uniform vec2 pt; uniform float r;
      void main(){ vec2 d = uv-pt; d.x *= ar; vec3 s = exp(-dot(d,d)/r)*col; o = vec4(texture(t,uv).xyz+s,1.); }`,
    adv: head + `uniform sampler2D v; uniform sampler2D s; uniform vec2 tx; uniform float dt; uniform float dis;
      void main(){ vec2 c = uv - dt*texture(v,uv).xy*tx; float inb = step(0.,c.x)*step(c.x,1.)*step(0.,c.y)*step(c.y,1.); o = inb*texture(s,c)/(1.+dis*dt); }`,
    div: head + `uniform sampler2D v; void main(){ float l=texture(v,L).x, r=texture(v,R).x, t=texture(v,T).y, b=texture(v,B).y; o = vec4(.5*(r-l+t-b),0.,0.,1.); }`,
    curl: head + `uniform sampler2D v; void main(){ float l=texture(v,L).y, r=texture(v,R).y, t=texture(v,T).x, b=texture(v,B).x; o = vec4(.5*(r-l-t+b),0.,0.,1.); }`,
    vort: head + `uniform sampler2D v; uniform sampler2D c; uniform float k; uniform float dt;
      void main(){ float l=texture(c,L).x, r=texture(c,R).x, t=texture(c,T).x, b=texture(c,B).x, C=texture(c,uv).x;
        vec2 f = .5*vec2(abs(t)-abs(b), abs(r)-abs(l)); f /= length(f)+1e-4; f *= k*C; f.y *= -1.;
        o = vec4(texture(v,uv).xy + f*dt, 0., 1.); }`,
    pres: head + `uniform sampler2D p; uniform sampler2D d;
      void main(){ o = vec4((texture(p,L).x+texture(p,R).x+texture(p,T).x+texture(p,B).x-texture(d,uv).x)*.25,0.,0.,1.); }`,
    grad: head + `uniform sampler2D p; uniform sampler2D v;
      void main(){ vec2 g = vec2(texture(p,R).x-texture(p,L).x, texture(p,T).x-texture(p,B).x); o = vec4(texture(v,uv).xy-g,0.,1.); }`,
    clear: head + `uniform sampler2D t; uniform float k; void main(){ o = k*texture(t,uv); }`,
    show: head + `uniform sampler2D t; uniform vec3 brand;
      void main(){ vec3 d = texture(t,uv).rgb; float a = clamp(max(d.r,max(d.g,d.b)),0.,1.) * smoothstep(0.,.03,uv.x)*smoothstep(1.,.97,uv.x)*smoothstep(0.,.03,uv.y)*smoothstep(1.,.97,uv.y);
        float k = smoothstep(0.,.9,a) * .92; o = vec4(brand * k, k); }`,
  };
  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
  const vs = sh(gl.VERTEX_SHADER, VS), P = {};
  try { for (const k in FS) { const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS[k])); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
    const u = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(pr, i).name; u[nm] = gl.getUniformLocation(pr, nm); } P[k] = { pr, u }; } }
  catch (e) { cv.remove(); return; }

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(0);

  function fbo(w, h, ifmt, fmt) {
    gl.activeTexture(gl.TEXTURE0); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, gl.HALF_FLOAT, null);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t, f, w, h, bind(u) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); return u; } };
  }
  const dbl = (w, h, i, f) => { let a = fbo(w, h, i, f), b = fbo(w, h, i, f); return { w, h, get r() { return a; }, get w_() { return b; }, swap() { [a, b] = [b, a]; } }; };
  let vel, dye, divg, crl, prs;
  function size() {
    const W = innerWidth, H = innerHeight, ar = W / H;
    const sc = LEVELS[lvl].scale; DYE = LEVELS[lvl].dye; cv.width = Math.round(W * Math.min(devicePixelRatio, 1.5) * sc); cv.height = Math.round(H * Math.min(devicePixelRatio, 1.5) * sc);
    const sw = ar > 1 ? Math.round(SIM * ar) : SIM, sh2 = ar > 1 ? SIM : Math.round(SIM / ar);
    const dw = ar > 1 ? Math.round(DYE * ar) : DYE, dh = ar > 1 ? DYE : Math.round(DYE / ar);
    vel = dbl(sw, sh2, gl.RG16F, gl.RG); dye = dbl(dw, dh, gl.RGBA16F, gl.RGBA);
    divg = fbo(sw, sh2, gl.R16F, gl.RED); crl = fbo(sw, sh2, gl.R16F, gl.RED); prs = dbl(sw, sh2, gl.R16F, gl.RED);
  }
  size(); let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(size, 150); });

  function run(p, target, set) { gl.useProgram(p.pr); set(p.u); if (target) { gl.viewport(0, 0, target.w, target.h); gl.bindFramebuffer(gl.FRAMEBUFFER, target.f); }
    else { gl.viewport(0, 0, cv.width, cv.height); gl.bindFramebuffer(gl.FRAMEBUFFER, null); } gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); }

  const pts = []; let px = -1, py = -1, idle = 0;
  function push(x, y) {
    const nx = x / innerWidth, ny = 1 - y / innerHeight;
    if (px >= 0) { const dx = nx - px, dy = ny - py; if (dx * dx + dy * dy > 1e-7) pts.push([nx, ny, dx, dy]); }
    px = nx; py = ny; idle = 0;
  }
  addEventListener('pointermove', e => push(e.clientX, e.clientY), { passive: true });
  addEventListener('pointerdown', e => { px = e.clientX / innerWidth; py = 1 - e.clientY / innerHeight;
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; pts.push([px, py, Math.cos(a) * .02, Math.sin(a) * .02]); } }, { passive: true });
  window.fluidSplat = (x, y, dx, dy) => pts.push([x / innerWidth, 1 - y / innerHeight, dx, dy]);

  function splat(x, y, dx, dy) {
    const ar = cv.width / cv.height, r = 0.0011 * (ar > 1 ? 1 : 1.6);
    run(P.splat, vel.w_, u => { gl.uniform1i(u.t, vel.r.bind(0)); gl.uniform1f(u.ar, ar); gl.uniform2f(u.pt, x, y); gl.uniform3f(u.col, dx * 6000, dy * 6000, 0); gl.uniform1f(u.r, r); }); vel.swap();
    const k = Math.min(1, Math.hypot(dx, dy) * 40) * 0.5 + 0.15;
    run(P.splat, dye.w_, u => { gl.uniform1i(u.t, dye.r.bind(0)); gl.uniform1f(u.ar, ar); gl.uniform2f(u.pt, x, y); gl.uniform3f(u.col, k, k, k); gl.uniform1f(u.r, r * 1.2); }); dye.swap();
  }
  function step(dt) {
    const tx = [1 / vel.w, 1 / vel.h];
    const setTx = u => gl.uniform2f(u.tx, tx[0], tx[1]);
    run(P.curl, crl, u => { setTx(u); gl.uniform1i(u.v, vel.r.bind(0)); });
    run(P.vort, vel.w_, u => { setTx(u); gl.uniform1i(u.v, vel.r.bind(0)); gl.uniform1i(u.c, crl.bind(1)); gl.uniform1f(u.k, 22); gl.uniform1f(u.dt, dt); }); vel.swap();
    run(P.div, divg, u => { setTx(u); gl.uniform1i(u.v, vel.r.bind(0)); });
    run(P.clear, prs.w_, u => { setTx(u); gl.uniform1i(u.t, prs.r.bind(0)); gl.uniform1f(u.k, 0.8); }); prs.swap();
    for (let i = 0; i < LEVELS[lvl].iter; i++) { run(P.pres, prs.w_, u => { setTx(u); gl.uniform1i(u.p, prs.r.bind(0)); gl.uniform1i(u.d, divg.bind(1)); }); prs.swap(); }
    run(P.grad, vel.w_, u => { setTx(u); gl.uniform1i(u.p, prs.r.bind(0)); gl.uniform1i(u.v, vel.r.bind(1)); }); vel.swap();
    run(P.adv, vel.w_, u => { setTx(u); gl.uniform1i(u.v, vel.r.bind(0)); gl.uniform1i(u.s, vel.r.bind(0)); gl.uniform1f(u.dt, dt); gl.uniform1f(u.dis, 0.6); }); vel.swap();
    run(P.adv, dye.w_, u => { setTx(u); gl.uniform1i(u.v, vel.r.bind(0)); gl.uniform1i(u.s, dye.r.bind(1)); gl.uniform1f(u.dt, dt); gl.uniform1f(u.dis, 1.4); }); dye.swap();
  }
  let last = performance.now(), quiet = 9, cleared = true, slow = 0, busy = 0;
  gl.clearColor(0, 0, 0, 0);
  function frame(now) {
    const raw = (now - last) / 1000, dt = Math.min(0.016 * 2, raw); last = now;
    if (!calm() && !document.hidden) {
      const had = pts.length > 0;
      // au plus 4 touches d'encre par image : au-delà, on fusionne (même rendu, moins de calcul)
      if (pts.length > 4) { const m = pts.splice(0, pts.length - 3); let sx = 0, sy = 0; m.forEach(q => { sx += q[2]; sy += q[3]; }); const q = m[m.length - 1]; pts.unshift([q[0], q[1], sx, sy]); }
      while (pts.length) { const [x, y, dx, dy] = pts.shift(); splat(x, y, dx, dy); }
      quiet = had ? 0 : quiet + dt;
      if (quiet < 4) {   // après 4 s sans mouvement, l'encre a disparu : on arrête de calculer
        step(dt); cleared = false;
        run(P.show, null, u => { setTx2(u); gl.uniform1i(u.t, dye.r.bind(0)); gl.uniform3f(u.brand, 0.184, 0.27, 1.0); });
        // si l'image prend plus de 22 ms pendant plus d'une seconde, on passe à la qualité en dessous
        busy += raw; if (raw > .022) slow += raw; if (busy > 1.2) { if (slow / busy > .6 && lvl < LEVELS.length - 1) { lvl++; size(); } busy = slow = 0; }
      } else if (!cleared) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT); cleared = true; }
    }
    requestAnimationFrame(frame);
  }
  const setTx2 = u => u.tx && gl.uniform2f(u.tx, 1 / cv.width, 1 / cv.height);
  requestAnimationFrame(frame);
})();
