/* Le géant : le rendu (WebGL 2 pur, une seule couleur). */
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => mul(a, 1 / (Math.hypot(...a) || 1));
const COM = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform vec3 uCam, uL; uniform vec2 uRes; uniform float uT, uFocus, uPx, uAp, uRev, uMOn, uCalm; uniform vec2 uMouse; uniform vec4 uWave;
vec3 vie(vec3 p, float s){ return p + s*vec3(sin(p.y*.5+uT*.4), .4*sin(p.x*.4+uT*.3), sin(p.x*.5+uT*.35+2.)); }
/* un grand projecteur dans le noir : il éclaire le dessus du corps et laisse le reste s'éteindre */
float spot(vec3 P){ vec3 d = P - uL; float l = length(d); return smoothstep(-9., 1.5, P.y)*.55 + 1.5*exp(-l*l*.012); }
/* au départ le corps sort du noir, du bas vers le haut ; ensuite un clic y fait courir une onde */
float vif(vec3 P, float s){ float r = smoothstep(uRev, uRev - 4., P.y + s*2.); float w = distance(P, uWave.xyz) - uWave.w; return r*(1. + 2.5*exp(-(P.y - uRev)*(P.y - uRev)*.5)*step(uRev, 30.)) *(1. + (uWave.w > 0. ? 5.*exp(-w*w*2.)*exp(-uWave.w*.09) : 0.)); }
float brume(float w){ return exp(-max(0., w - 9.)*.045); }`;
const LV = COM + `
layout(location=0) in vec3 a0; layout(location=1) in vec4 aN; layout(location=2) in vec4 aA; layout(location=3) in vec3 b0; layout(location=4) in vec4 bN; layout(location=5) in vec4 bA;
out float vV, vH, vE; uniform float uLod;
void main(){
  float u = float(gl_VertexID & 1), v = float(gl_VertexID >> 1)*2.-1.; gl_Position = vec4(2.,2.,2.,1.); vV = 0.; vH = 1.; vE = 0.;
  float kd = floor(aA.w*255. + .5); if (kd > 127.) return; float K = floor(kd/40. + .5), sw = K > 1.5 && K < 2.5 ? .05*uCalm : 0.;
  vec3 A = vie(a0.xyz, sw), B = vie(b0.xyz, sw), P = mix(A, B, u), N = mix(aN.xyz, bN.xyz, u), T = normalize(B - A);
  vec4 ca = uVP*vec4(A,1.), cb = uVP*vec4(B,1.); if (min(ca.w, cb.w) < .12) return; vec4 c = mix(ca, cb, u);
  vec2 d = (cb.xy/cb.w - ca.xy/ca.w)*uRes; float l = length(d); d = l > 1e-4 ? d/l : vec2(1.,0.);
  float w = mix(aA.x, bA.x, u)*.04*uPx/c.w, coc = min(40., abs(1./c.w - 1./uFocus)*uPx*uAp), px = max(w, .8), hw = px*.5 + .35 + coc;
  float al = min(1., w/.8)*px/(px + coc*2.);
  vec3 V = normalize(uCam - P), L = normalize(uL - P); float e = mix(aA.y, bA.y, u); e *= e*4.;
  if (K < 1.5) { float nv = dot(N, V), rim = pow(1. - clamp(abs(nv), 0., 1.), 2.2); vec3 H = normalize(L + V); float th = dot(T, H), si = pow(max(0., 1. - th*th), 30.);
    e *= (.07 + .6*pow(clamp(dot(N, L)*.75 + .25, 0., 1.), 1.5) + .75*si*clamp(dot(N, L) + .3, 0., 1.) + .3*rim)*smoothstep(-.35, .1, nv); 
    float y = mod(uT*(4. + 5.*aA.z) + aA.z*271. - aN.w*38., 40.); e *= 1. + uCalm*step(.9, aA.z)*7.*exp(-y*1.6); }
  e *= K < 1.5 ? spot(P) : .7; vec2 md = (c.xy/c.w - uMouse)*vec2(uRes.x/uRes.y, 1.); e *= vif(P, aA.z)*(1. + uMOn*1.6*exp(-dot(md, md)*16.))*uLod;
  vE = e*al*brume(c.w)*smoothstep(.12, 1.2, c.w); vV = v*(hw + 1.); vH = hw; vec2 s = c.xy/c.w + vec2(-d.y, d.x)*vV*2./uRes; gl_Position = vec4(s*c.w, c.z - .0004*c.w, c.w);
}`;
const LF = `#version 300 es
precision highp float; in float vV, vH, vE; out vec4 o;
void main(){ float a = abs(vV)/vH; o = vec4(vE*mix(clamp(vH - abs(vV) + .5, 0., 1.), exp(-a*a*2.6)*clamp(vH + 1. - abs(vV), 0., 1.), clamp((vH - 1.4)*.7, 0., 1.))); }`;
const PV = COM + `
layout(location=0) in vec4 a0; layout(location=1) in vec3 aA; out float vE, vS;
void main(){ vec3 P = aA.z > .5 ? a0.xyz + .6*vec3(sin(uT*.1+aA.y*40.), sin(uT*.08+aA.y*70.), sin(uT*.09+aA.y*20.)) : a0.xyz; vec4 c = uVP*vec4(P,1.); gl_PointSize = 1.; vS = 1.; vE = 0.; if (c.w < .5) { gl_Position = vec4(2.,2.,2.,1.); return; }
  float w = a0.w*2.*uPx/c.w, coc = min(60., abs(1./c.w - 1./uFocus)*uPx*uAp*2.6), px = max(w, 1.1), S = px + coc; vE = aA.x*vif(P, aA.y)*(aA.z > .5 ? .8 : .4 + spot(P))*min(1., w/1.1)*pow(px/S, 1.55)*brume(c.w)*smoothstep(.5, 2.4, c.w); vS = S; gl_PointSize = S + 2.; gl_Position = c; gl_Position.z -= .0004*c.w; }`;
const PF = `#version 300 es
precision highp float; in float vE, vS; out vec4 o;
void main(){ vec2 p = (gl_PointCoord - .5)*(vS + 2.); float r = length(p), R = vS*.5; o = vec4(vE*mix(clamp(R - r + .5, 0., 1.), smoothstep(R, R*.5, r), smoothstep(8., 24., vS))); }`;
const TV = COM + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; out vec3 vP, vN; out float vO, vW;
void main(){ vP = aP; vN = aN.xyz; vO = aN.w; gl_Position = uVP*vec4(aP, 1.); vW = gl_Position.w; }`;
const TF = COM + `
in vec3 vP, vN; in float vO, vW; out vec4 o;
void main(){ vec3 N = normalize(vN), V = normalize(uCam - vP), L = normalize(uL - vP); float nv = clamp(dot(N, V), 0., 1.), df = clamp(dot(N, L)*.75 + .25, 0., 1.);
  if (vO < 0.) { float cav = -vO; float k = smoothstep(0., .3, cav); o = vec4((.01 + .2*pow(df, 1.7) + .2*pow(1. - nv, 2.4)*smoothstep(0., .2, nv))*k*(.35 + cav)*vif(vP, .5)*brume(vW), 0., 0., 1.); return; }
  float c = (.012 + .16*pow(df, 1.6) + .16*pow(1. - nv, 2.4)*smoothstep(0., .2, nv))*pow(vO, 1.7)*spot(vP)*vif(vP, .5); o = vec4(c*brume(vW)*smoothstep(.1, 1., vW), 0., 0., 1.); }`;
const QV = COM + `
uniform vec3 uC, uX, uY; out vec2 vU; out float vW; void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vU = q; vec3 P = uC + uX*(q.x*2.-1.) + uY*(q.y*2.-1.); gl_Position = uVP*vec4(P, 1.); vW = gl_Position.w; }`;
const IF = COM + `
in vec2 vU; in float vW; uniform sampler2D uTex; uniform float uOpen, uHas, uHov; out vec4 o;
void main(){ vec2 p = (vU - .5)*vec2(3.2, 2.)*1.04; float k = uOpen, a = smoothstep(0., .55, k), b = smoothstep(.3, 1., k);
  vec2 hs = mix(vec2(mix(.03, .78, a)), vec2(1.6, 1.), b); float r = mix(hs.y, .012, b*b); vec2 q = abs(p) - hs + r; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r, w = fwidth(d);
  if (d > w) discard; vec2 uv = vec2(p.x/3.2 + .5, .5 - p.y/2.); float l = uHas > .5 ? pow(texture(uTex, uv).r, 2.2) : .05; l = .02 + l*1.25;
  float c = mix(1.4, l, smoothstep(.02, .3, k)); c += smoothstep(w*2.4, 0., -d)*(.25 + .75*uHov); o = vec4(c*(1. + uHov*.12)*brume(vW)*smoothstep(.2, 1.2, vW), 0., 0., 1.); }`;
const FV = `#version 300 es
out vec2 u; void main(){ u = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(u*2.-1., 0., 1.); }`;
const DF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex; uniform vec2 uP; uniform float uFirst; out vec4 o; float s(vec2 d){ float c = texture(uTex, u + d*uP).r; return uFirst > .5 ? min(c, 5.)*smoothstep(.3, 1.6, c) : c; }
void main(){ o = vec4((s(vec2(0.))*4. + s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.)))/8.); }`;
const UF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex; uniform vec2 uP; out vec4 o; float s(float x, float y){ return texture(uTex, u + uP*vec2(x, y)).r; }
void main(){ o = vec4(((s(-1.,0.)+s(1.,0.)+s(0.,1.)+s(0.,-1.))*2. + s(-1.,-1.)+s(1.,1.)+s(-1.,1.)+s(1.,-1.))/12.); }`;
const CF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex, uBl; uniform float uT, uExp, uText, uVert; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x); }
void main(){ float c = texture(uTex, u).r + texture(uBl, u).r*.07; c *= uExp*(1. - .5*smoothstep(.4, 1., length((u-.5)*1.1)));
  vec2 q = uVert > .5 ? vec2((u.x-.5)*.35, u.y/.5) : (vec2(1.,0.) - u)/vec2(.54, .66); c *= 1. - uText*smoothstep(1.1, .4, length(q)); c *= 1. - .55*smoothstep(.14, 0., u.y);
  c = 1.12*c/(1. + c*.85); c = pow(c, 1./1.9); c += (h(gl_FragCoord.xy + fract(uT)*61.) - .5)*(.022 + .02*c); o = vec4(vec3(max(c, .01)), 1.); }`;

export function rendu(canvas, D, dpr) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('webgl2'); gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); p.u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); p.u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; } return p; };
  const pr = { l: prog(LV, LF), p: prog(PV, PF), t: prog(TV, TF), i: prog(QV, IF), d: prog(FV, DF), u: prog(FV, UF), c: prog(FV, CF) };
  const set = (p, o) => { gl.useProgram(p); for (const k in o) { const u = p.u[k], v = o[k]; if (!u) continue; u[1] === gl.FLOAT ? gl.uniform1f(u[0], v) : u[1] === gl.FLOAT_VEC2 ? gl.uniform2fv(u[0], v) : u[1] === gl.FLOAT_VEC3 ? gl.uniform3fv(u[0], v) : u[1] === gl.FLOAT_VEC4 ? gl.uniform4fv(u[0], v) : u[1] === gl.FLOAT_MAT4 ? gl.uniformMatrix4fv(u[0], false, v) : gl.uniform1i(u[0], v); } };
  const buf = (d, t = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }, vao = f => { const v = gl.createVertexArray(); gl.bindVertexArray(v); f(); gl.bindVertexArray(null); return v; }, at = (i, n, st, o, dv) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, st, o); if (dv) gl.vertexAttribDivisor(i, 1); };
  const lb = buf(new Uint8Array(D.B)), np = D.P.length / 7, vp = vao(() => { buf(D.P); at(0, 4, 28, 0); at(1, 3, 28, 16); }), none = gl.createVertexArray();
  for (const c of D.chunks) c.v = vao(() => { gl.bindBuffer(gl.ARRAY_BUFFER, lb); for (let k = 0; k < 2; k++) [[3, gl.FLOAT, false, 0], [4, gl.BYTE, true, 12], [4, gl.UNSIGNED_BYTE, true, 16]].forEach((a, i) => { const j = k * 3 + i; gl.enableVertexAttribArray(j); gl.vertexAttribPointer(j, a[0], a[1], a[2], 20, (c.a + k) * 20 + a[3]); gl.vertexAttribDivisor(j, 1); }); });
  const ni = D.I.length, vt = vao(() => { buf(D.M); at(0, 3, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 16, 12); buf(D.I, gl.ELEMENT_ARRAY_BUFFER); }); D.B = D.P = D.M = D.I = null;
  /* images des projets, chargées à l'approche */
  const blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array(1));
  const need = async i => { const m = D.images[i]; if (!m || m.st) return; m.st = 1; try { const im = new Image(); im.src = m.src; await im.decode(); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE); m.t0 = performance.now(); m.tex = t; } catch { m.st = 0; } };
  const tg = (w, h, z) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R16F, w, h); for (const a of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, a, gl.LINEAR); for (const a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let r = null; if (z) { r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); } return { t, f, r, w, h }; };
  const drop = x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); if (x.r) gl.deleteRenderbuffer(x.r); }; let W, H, M, CH, VP, cam, fin = 1; const resize = (s = dpr) => { dpr = s; if (M) { drop(M); CH.forEach(drop); } W = canvas.width = Math.round(innerWidth * dpr); H = canvas.height = Math.round((canvas.clientHeight || innerHeight) * dpr); M = tg(W, H, 1); CH = []; let a = W, b = H; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); CH.push(tg(a, b)); } }; resize();
  function draw(v) {
    const as = W / H, ty = Math.max(Math.tan((v.fov || 46) * Math.PI / 360), .42 / as), tx = ty * as, f = norm(sub(v.look, v.pos)), r0 = norm(cross(f, [0, 1, 0])), u0 = cross(r0, f), cr = Math.cos(v.roll || 0), sr = Math.sin(v.roll || 0), r = add(mul(r0, cr), u0, sr), u = add(mul(u0, cr), r0, -sr), e = v.pos, n = .1, F = 200;
    const V = [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1], Pm = [1 / tx, 0, 0, 0, 0, 1 / ty, 0, 0, -(v.sx || 0), -(v.sy || 0), (F + n) / (n - F), -1, 0, 0, 2 * F * n / (n - F), 0], _ = (VP = new Float32Array(16), 0); for (let c = 0; c < 4; c++) for (let q = 0; q < 4; q++) for (let k = 0; k < 4; k++) VP[c * 4 + q] += Pm[k * 4 + q] * V[c * 4 + k];
    const com = { uVP: VP, uCam: e, uL: v.L || [4, 13, 9], uRes: [W, H], uT: v.t || 0, uFocus: v.focus, uPx: H / ty / 2, uAp: v.ap ?? .006, uRev: v.rev ?? 99, uMOn: v.mOn || 0, uMouse: v.mouse || [0, 0], uCalm: v.calm ? 0 : 1, uWave: v.wave || [0, 0, 0, 0] }; cam = { e, f, r, u, tx, ty, sx: v.sx || 0, sy: v.sy || 0 };
    const vis = c => { const d = sub(c.c, e), z = dot(d, f), R = c.r + .6; if (z < -R) return 0; const px = Math.abs(dot(d, r) + cam.sx * tx * z) - z * tx, py = Math.abs(dot(d, u) + cam.sy * ty * z) - z * ty; return px < R * Math.hypot(1, tx) && py < R * Math.hypot(1, ty) ? 1 : 0; };
    gl.bindFramebuffer(gl.FRAMEBUFFER, M.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    set(pr.t, com); gl.bindVertexArray(vt); gl.drawElements(gl.TRIANGLES, ni, gl.UNSIGNED_INT, 0);
    gl.bindVertexArray(none); gl.activeTexture(gl.TEXTURE0); D.images.forEach((m, i) => { const k = v.open?.[i] || 0; if (k < .001 || !vis({ c: m.c, r: 1.6 })) return; need(i); const a = m.tex ? (v.still ? 1 : Math.min(1, (performance.now() - m.t0) / 500)) : 0; gl.bindTexture(gl.TEXTURE_2D, m.tex || blank); set(pr.i, { ...com, uC: m.c, uX: mul(m.x, m.w * 1.04), uY: mul(m.y, m.h * 1.04), uTex: 0, uHas: m.tex ? 1 : 0, uOpen: k * a, uHov: v.hov === i ? 1 : 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
    /* de loin, une partie des brins suffit : on en dessine moins, un peu plus clairs */
    set(pr.l, com); let dn = 0; for (const c of D.chunks) if (vis(c)) { const z = Math.max(0, Math.hypot(...sub(c.c, e)) - c.r), k = Math.max(.22, Math.min(1, 11 / (z + 1)) * fin), n = Math.max(2, c.n * Math.min(1, k) | 0); gl.uniform1f(pr.l.u.uLod[0], Math.pow(c.n / n, .62)); gl.bindVertexArray(c.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n - 1); dn += n; } api.drawn = dn;
    set(pr.p, com); gl.bindVertexArray(vp); gl.drawArrays(gl.POINTS, 0, np);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(none); gl.activeTexture(gl.TEXTURE0); let s = M; const go = (t, x) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.bindTexture(gl.TEXTURE_2D, x.t); };
    CH.forEach((t, i) => { go(t, s); set(pr.d, { uTex: 0, uP: [1 / s.w, 1 / s.h], uFirst: i ? 0 : 1 }); gl.drawArrays(gl.TRIANGLES, 0, 3); s = t; }); gl.enable(gl.BLEND); for (let i = 5; i > 0; i--) { go(CH[i - 1], CH[i]); set(pr.u, { uTex: 0, uP: [1 / CH[i].w, 1 / CH[i].h] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.bindTexture(gl.TEXTURE_2D, M.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, CH[0].t); set(pr.c, { uTex: 0, uBl: 1, uT: v.t || 0, uExp: v.exp || 1, uText: v.text ?? 0, uVert: as < .85 ? 1 : 0 }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  const project = P => { const m = VP, w = m[3] * P[0] + m[7] * P[1] + m[11] * P[2] + m[15]; return [(m[0] * P[0] + m[4] * P[1] + m[8] * P[2] + m[12]) / w, (m[1] * P[0] + m[5] * P[1] + m[9] * P[2] + m[13]) / w, w]; };
  const at3 = (x, y, d) => add(add(add(cam.e, cam.f, d), cam.r, (x - cam.sx) * cam.tx * d), cam.u, (y - cam.sy) * cam.ty * d);
  const api = { gl, draw, resize, need, project, at: at3, drawn: 0, get scale() { return dpr; }, get fin() { return fin; }, set fin(v) { fin = v; } }; return api;
}
