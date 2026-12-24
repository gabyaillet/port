/* Neurones Obtura : le rendu (WebGL 2 pur, une seule couleur, donc très léger). */
import * as G from './geo.js?v=4';
const { add, sub, mul, norm, cross, dot, len, mix } = G;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };

const COMMON = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform vec3 uCam, uFwd; uniform vec2 uRes, uMouse; uniform float uT, uFocus, uPx, uGrow, uD0, uGain, uMOn, uBeat, uSig, uCalm, uFog, uHb; uniform vec4 uWave;
float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec3 disp(vec3 p, float s){ p *= 1. + uHb*exp(-dot(p,p)*.035); return p + s*.34*vec3(sin(p.y*.6+uT*.5), sin(p.z*.5+uT*.43+1.), sin(p.x*.55+uT*.37+2.)); }
/* l'électricité : battement du coeur, trafic, signal suivi, onde du clic */
float elec(vec3 P, float d, float sd){
  float D = d + uD0, e = 0.;
  float x = mod(uBeat - D, 64.); e += 1.05*exp(-x*.55) + .5*exp(-x*.09);
  float y = mod(uT*(7.+9.*sd) + sd*173. - d, 34.); e += step(.55, sd)*4.5*exp(-y*3.2);
  e *= uCalm;
  float z = uSig - D; e += z > 0. ? 2.6*exp(-z*.16) : 2.6*exp(z*2.);
  float w = distance(P, uWave.xyz) - uWave.w; e += uWave.w > 0. ? 7.*exp(-w*w*1.4)*exp(-uWave.w*.055) : 0.;
  return e;
}`;
const LV = COMMON + `
layout(location=0) in vec4 a0; layout(location=1) in vec4 aT; layout(location=2) in float aD; layout(location=3) in vec4 aA;
layout(location=4) in vec4 b0; layout(location=5) in vec4 bT; layout(location=6) in float bD; layout(location=7) in vec4 bA;
out float vV, vH, vE; 
void main(){
  float u = float(gl_VertexID & 1), v = float(gl_VertexID >> 1)*2.-1.;
  vec4 A = mix(aA, bA, u); float d = mix(aD, bD, u), sd = aA.y, arc = step(.5, aA.w);
  gl_Position = vec4(2.,2.,2.,1.); vV = 0.; vH = 1.; vE = 0.;
  if (aT.w > .5 || d > uGrow + 1.) return;
  vec3 P = disp(mix(a0.xyz, b0.xyz, u), A.z), T = mix(aT.xyz, bT.xyz, u);
  float e = A.x;
  if (arc > .5) { // éclairs : chacun s'allume par à-coups, et tremble
    float slot = floor(uT*(2.2 + sd*3.) + sd*91.), on = step(.86, h1(slot + sd*317.)), fl = floor(uT*26.);
    on *= mix(.35, 1., h1(fl + sd*51.)) * uCalm; if (on < .01) return;
    float k = d*7. + sd*400. + fl; P += (vec3(h1(k), h1(k+1.7), h1(k+3.1)) - .5)*.16; e *= on*3.2;
  }
  vec4 c = uVP*vec4(P,1.), c2 = uVP*vec4(P + T*.05,1.), ca = uVP*vec4(a0.xyz,1.), cb = uVP*vec4(b0.xyz,1.);
  if (min(ca.w, cb.w) < .25) return;
  vec2 s = c.xy/c.w, dir = (c2.xy/c2.w - s)*uRes; float l = length(dir); dir = l > 1e-5 ? dir/l : vec2(1.,0.);
  float w = mix(a0.w, b0.w, u)*uPx/c.w, coc = min(26., abs(1./c.w - 1./uFocus)*uPx*.022), px = max(w, .95), hw = px + coc;
  float al = min(1., w/.95)*px/(px + coc*1.15);
  vec2 md = (s - uMouse)*vec2(uRes.x/uRes.y, 1.); float ex = uMOn*exp(-dot(md,md)*26.);
  float fog = exp(-max(0., c.w - 4.)*uFog)*smoothstep(.4, 2.2, c.w);
  float tip = exp(-abs(uGrow - d)*2.2)*step(d, uGrow);
  e = e*(.55 + elec(P, d, sd)*(.35 + .9*A.x)*min(1., A.x*5.) + ex*2.6) + tip*2.4*step(uGrow, 900.);
  e *= smoothstep(uGrow + .01, uGrow - .3, d);
  s += (vec2(h1(d*3.+floor(uT*22.)), h1(d*5.+floor(uT*22.)+3.))-.5)*ex*.012*uCalm*A.z;
  vE = e*al*fog*uGain; vV = v*(hw + 1.); vH = hw;
  vec2 nn = vec2(-dir.y, dir.x);
  gl_Position = vec4((s + nn*vV*2./uRes)*c.w, c.z, c.w);
}`;
const LF = `#version 300 es
precision highp float; in float vV, vH, vE; out vec4 o;
void main(){ float a = abs(vV)/vH; float hard = clamp(vH - abs(vV) + .5, 0., 1.), soft = exp(-a*a*2.6); o = vec4(vE*mix(hard, soft*clamp((vH+1.-abs(vV)),0.,1.), clamp((vH-1.2)*.8, 0., 1.))); }`;
const PV = COMMON + `
layout(location=0) in vec4 a0; layout(location=1) in float aD; layout(location=2) in vec4 aA; out float vE, vS;
void main(){
  gl_Position = vec4(2.,2.,2.,1.); gl_PointSize = 1.; vE = 0.; vS = 1.; if (aD > uGrow) return;
  float dustK = step(.5, aA.w); vec3 P = a0.xyz;
  if (dustK > .5 && aA.z > .5) P += vec3(sin(uT*.11+aA.y*40.), sin(uT*.09+aA.y*70.), sin(uT*.1+aA.y*20.))*.8; else P = disp(P, aA.z);
  vec4 c = uVP*vec4(P,1.); if (c.w < .5) return;
  float w = a0.w*uPx/c.w, coc = min(44., abs(1./c.w - 1./uFocus)*uPx*.04), px = max(w, 1.1), S = px + coc;
  float al = min(1., w/1.1)*pow(px/S, 1.75);
  vec2 s = c.xy/c.w, md = (s - uMouse)*vec2(uRes.x/uRes.y, 1.); float ex = uMOn*exp(-dot(md,md)*26.);
  float e = aA.x*mix(1.1 + elec(P, aD, aA.y)*1.5 + ex*4., .5 + ex, dustK*aA.z);
  vE = e*al*exp(-max(0., c.w - 4.)*uFog)*smoothstep(.5, 2.4, c.w)*uGain*smoothstep(uGrow, uGrow - .4, aD);
  vS = S; gl_PointSize = S + 2.; gl_Position = c;
}`;
const PF = `#version 300 es
precision highp float; in float vE, vS; out vec4 o;
void main(){ vec2 p = (gl_PointCoord - .5)*(vS + 2.); float r = length(p), R = vS*.5; float disc = clamp(R - r + .5, 0., 1.); float rim = mix(1., .72 + .5*smoothstep(R*.55, R*.95, r), clamp((vS-9.)*.12, 0., 1.)); o = vec4(vE*disc*rim); }`;
/* panneaux pleins : images des projets, corps du logo, corps des neurones */
const QV = COMMON + `
uniform vec3 uC, uX, uY; out vec2 vU; out vec3 vP;
void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1); vU = q; vec3 P = uC + uX*(q.x*2.-1.) + uY*(q.y*2.-1.); vP = P; gl_Position = uVP*vec4(P,1.); }`;
const IF = `#version 300 es
precision highp float; in vec2 vU; in vec3 vP; uniform sampler2D uTex; uniform float uOpen, uHas, uT, uHov, uFogA; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 uv = vec2(vU.x, 1.-vU.y); float N = 92.;
  float lum = uHas > .5 ? texture(uTex, uv).r : .12; float lin = pow(lum, 2.2);
  // l'image naît en fils horizontaux dont l'épaisseur suit la lumière, puis les fils se rejoignent
  float wob = sin(uv.x*17. + uT*.6)*.0016 + sin(uv.x*41. - uT*.4)*.0009;
  float row = (uv.y + wob*(1.-uOpen))*N, f = abs(fract(row) - .5)*2., aa = fwidth(row)*2.;
  float rl = uHas > .5 ? pow(textureLod(uTex, vec2(uv.x, (floor(row)+.5)/N), 1.5).r, 1.5) : .1;
  float th = mix(.05, .92, rl), thread = smoothstep(th + aa, th - aa, f)*(.16 + .6*rl);
  thread = mix(thread, (.3*rl+.05), clamp(aa*.9 - .35, 0., 1.));
  float front = uOpen*1.5 - .25 - (h(vec2(floor(row), 3.))*.22) ; float k = smoothstep(front + .02, front - .1, abs(uv.x - .5)*1.6 + abs(uv.y-.5)*.4);
  float edge = exp(-pow((abs(uv.x - .5)*1.6 + abs(uv.y-.5)*.4 - front)*22., 2.))*step(.02,uOpen)*step(uOpen,.98);
  float c = mix(thread*.7, lin*1.05, k) + edge*(.5 + rl)*1.1;
  vec2 b = min(vU, 1.-vU)*vec2(1.6, 1.); float bd = smoothstep(.004, .0015, min(b.x,b.y)); c += bd*(.35 + uHov*1.2);
  o = vec4(c*uFogA*(1.+uHov*.12), 0., 0., 1.); }`;
const MF = `#version 300 es
precision highp float; in vec2 vU; in vec3 vP; uniform sampler2D uTex; uniform float uT, uFlash, uSolid, uFogA; uniform vec2 uMouse; uniform vec3 uCam; out vec4 o;
float n3(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); 
 #define H(q) fract(sin(dot(q, vec2(127.1,311.7)))*43758.5453)
 return mix(mix(H(i),H(i+vec2(1,0)),f.x), mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x), f.y); }
float hgt(vec2 u){ float d = texture(uTex, u).r; return sqrt(max(0., d*(2.-d))); }
void main(){
  vec2 u = vec2(vU.x, 1.-vU.y); vec4 t = texture(uTex, u); float fray = n3(u*90.)*.5 + n3(u*31.)*.5; if (t.g < .5 || t.r < fray*.05) discard;
  float e = 1./170., d = t.r, H0 = hgt(u); vec2 g = vec2(hgt(u+vec2(e,0.)) - hgt(u-vec2(e,0.)), hgt(u-vec2(0.,e)) - hgt(u+vec2(0.,e)))/(2.*e)*.135;
  // du muscle : les fibres suivent les courbes de profondeur, donc le geste du logo, et se tressent
  float w1 = n3(u*7.), w2 = n3(u*19.+4.), k1 = n3(vec2(d*46. + w1*9., w2*2.5)), k2 = n3(vec2(d*120. + w1*16. + w2*5., w1*4.)), pit = n3(u*13. + w2);
  float fib = k1*.6 + k2*.4; g += vec2(dFdx(fib), dFdy(fib))*.9;
  vec3 N = normalize(vec3(-g, 1.)), V = normalize(uCam - vP), L = normalize(vec3(uMouse*1.2 + vec2(-.5,.8), .7));
  float fr = pow(1.-max(0., dot(N,V)), 2.), df = max(0., dot(N,L)), sp = pow(max(0., dot(reflect(-L,N),V)), 18.);
  float c = uSolid*(.035 + (.2 + .62*df)*pow(fib, 1.9)*(.45 + pit*.9) + fr*.26*fib + sp*.4*fib) + uFlash*pow(fib, 3.)*(.12 + H0*.7);
  o = vec4(c*uFogA, 0., 0., 1.); }`;
/* la chair : lumière rasante de microscope, grain, plis, transparence du noyau */
const TV = COMMON + `
layout(location=0) in vec4 a0; layout(location=1) in vec4 aN; layout(location=2) in vec4 aA; out vec3 vN, vP, vL; out float vC, vE, vK, vF, vG, vD, vQ;
void main(){ vD = aA.w; vec3 P = disp(a0.xyz, aA.z); vP = P; vL = a0.xyz; vN = aN.xyz; vK = aN.w; vC = aA.x; vF = aA.y; vE = elec(P, a0.w, .3); vec4 c = uVP*vec4(P,1.); vQ = smoothstep(.8, 3.4, c.w); vG = exp(-max(0., c.w - 4.)*uFog)*uGain*smoothstep(uGrow + .5, uGrow - 1.5, a0.w); gl_Position = c; }`;
const TF = `#version 300 es
precision highp float; in vec3 vN, vP, vL; in float vC, vE, vK, vF, vG, vD, vQ; uniform vec3 uCam; uniform float uT; out vec4 o;
float h(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){
  float K = step(.5, vK), a = n(vL*5.2), b = n(vL*17. + a*3.), c = n(vL*52.);
  if (vQ < .99 && vQ < b*.75 + c*.25) discard; // trop près : la matière se dissout au lieu de cacher la vue
  if (vF > .01 && vF > .12 + .88*b*.9 + .1*c) discard; // le cou s'effiloche
  float bump = (a*.5 + b*.34 + c*.16)*mix(1., .3, K); vec3 V = normalize(uCam - vP), N = normalize(vN);
  vec3 dx = dFdx(vP), dy = dFdy(vP); float hx = dFdx(bump), hy = dFdy(bump); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1); vec3 g = sign(det)*(hx*r1 + hy*r2); N = normalize(abs(det)*N - g*mix(.11, .05, K));
  float nv = clamp(dot(N, V), 0., 1.), rim = pow(1.-nv, 2.4)*smoothstep(0., .3, nv + .06);
  vec3 L = normalize(V*.45 + vec3(-.35, .95, 0.)); float df = clamp(dot(N, L)*.85 + .15, 0., 1.), sp = pow(clamp(dot(reflect(-L, N), V), 0., 1.), 22.);
  float cav = vC*2.-1., fold = pow(1.-abs(b*2.-1.), 5.);
  float tissue = .008 + .15*df*df*(.25 + a*.6 + b*.5 + c*.15) + rim*.55*(.45 + b) + sp*.1*c + fold*.04;
  float face = .012 + .42*pow(df, 1.7)*(.7 + .5*bump) + rim*.42*(.6 + .5*b) + sp*.13*(.5 + c) + clamp(cav, 0., 1.)*.06; face *= (1. + cav*.65)*vD;
  float col = mix(tissue*(.75 + .5*vC), face, K); col += min(vE, 3.)*(.035 + .07*rim + .06*fold)*(1. - .5*K);
  o = vec4(col*vG, 0., 0., 1.); }`;
const FV = `#version 300 es
out vec2 u; void main(){ u = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(u*2.-1., 0., 1.); }`;
const DF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex; uniform vec2 uP; uniform float uFirst; out vec4 o;
float s(vec2 d){ float c = texture(uTex, u + d*uP).r; return uFirst > .5 ? min(c, 6.)*smoothstep(.25, 1.5, c)+c*.1 : c; }
void main(){ o = vec4((s(vec2(0.))*4. + s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))/8.); }`;
const UF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex; uniform vec2 uP; out vec4 o;
void main(){ float c = 0.; c += texture(uTex, u+uP*vec2(-1.,0.)).r*2.+texture(uTex, u+uP*vec2(1.,0.)).r*2.+texture(uTex, u+uP*vec2(0.,1.)).r*2.+texture(uTex, u+uP*vec2(0.,-1.)).r*2.; c += texture(uTex, u+uP*vec2(-1.,-1.)).r+texture(uTex, u+uP*vec2(1.,1.)).r+texture(uTex, u+uP*vec2(-1.,1.)).r+texture(uTex, u+uP*vec2(1.,-1.)).r; o = vec4(c/12.); }`;
const CF = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uTex, uBl; uniform vec2 uRes; uniform float uT, uExp, uK, uText, uTall, uVert, uFl; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p, p.yx+33.33); return fract((p.x+p.y)*p.x); }
void main(){
  float c = texture(uTex, u).r*uK, b = texture(uBl, u).r*uK; vec2 p = u - .5;
  c = c + b*.17; c *= uExp*(1. + uFl*.35);
  c *= 1. - .62*smoothstep(.35, .95, length(p*vec2(1.05, 1.1)));
  // un coin plus sombre sous le texte, sans bord visible
  vec2 q = uVert > .5 ? vec2((u.x-.5)*.35, u.y)/vec2(1., .5*uTall) : (vec2(1.,0.) - u)/vec2(.56, .72*uTall);
  c *= 1. - uText*.965*smoothstep(1.05, .42, length(q));
  c *= (1. - .65*smoothstep(.13, 0., u.y))*(1. - .6*smoothstep(.9, 1., u.y));
  c = 1. - exp(-c*1.35); c = pow(c, 1./1.75);
  c += (h(gl_FragCoord.xy + fract(uT)*61.) - .5)*(.028 + .02*c);
  o = vec4(vec3(max(c, .012)), 1.); }`;

export async function createScene(canvas, opt) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('webgl2');
  const hf = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
  const q = opt.q, U = {};
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(p, sh); p['s' + t] = sh; } gl.linkProgram(p); p.u = {}; return p; };
  const progs = { line: prog(LV, LF), dot: prog(PV, PF), img: prog(QV, IF), mark: prog(QV, MF), flesh: prog(TV, TF), down: prog(FV, DF), up: prog(FV, UF), comp: prog(FV, CF) };
  for (const k in progs) { const p = progs[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + ' ' + gl.getProgramInfoLog(p) + gl.getShaderInfoLog(p['s' + gl.VERTEX_SHADER]) + gl.getShaderInfoLog(p['s' + gl.FRAGMENT_SHADER])); const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); p.u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; } }
  const set = (p, o) => { for (const k in o) { const u = p.u[k]; if (!u) continue; const v = o[k]; u[1] === gl.FLOAT ? gl.uniform1f(u[0], v) : u[1] === gl.FLOAT_VEC2 ? gl.uniform2f(u[0], v[0], v[1]) : u[1] === gl.FLOAT_VEC3 ? gl.uniform3f(u[0], v[0], v[1], v[2]) : u[1] === gl.FLOAT_VEC4 ? gl.uniform4f(u[0], v[0], v[1], v[2], v[3]) : u[1] === gl.FLOAT_MAT4 ? gl.uniformMatrix4fv(u[0], false, v) : gl.uniform1i(u[0], v); } };

  const rel = new Image(); rel.src = './logo-relief.png'; await rel.decode(); { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(rel, 0, 0); G.setField(x.getImageData(0, 0, 512, 512).data); }
  const world = await opt.build(q);
  /* ---- tampons ---- */
  const lb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, lb); gl.bufferData(gl.ARRAY_BUFFER, G.lines.u8.subarray(0, (G.lines.n + 1) * 28), gl.STATIC_DRAW);
  const pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, G.dots.u8.subarray(0, G.dots.n * 24), gl.STATIC_DRAW);
  const tb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tb); gl.bufferData(gl.ARRAY_BUFFER, G.verts.u8.subarray(0, G.verts.n * 24), gl.STATIC_DRAW); const ib = gl.createBuffer();
  { gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, G.tris.a.subarray(0, G.tris.n), gl.STATIC_DRAW); }
  const stats = { verts: G.verts.n, tris: G.tris.n / 3, points: G.lines.n, dots: G.dots.n };
  for (const c of G.chunks) {
    if (c.ln > 1) { c.lv = gl.createVertexArray(); gl.bindVertexArray(c.lv); gl.bindBuffer(gl.ARRAY_BUFFER, lb);
      for (let k = 0; k < 2; k++) { const o = (c.l0 + k) * 28, b = k * 4; [[4, gl.FLOAT, false, 0], [4, gl.BYTE, true, 16], [1, gl.FLOAT, false, 20], [4, gl.UNSIGNED_BYTE, true, 24]].forEach((a, i) => { gl.enableVertexAttribArray(b + i); gl.vertexAttribPointer(b + i, a[0], a[1], a[2], 28, o + a[3]); gl.vertexAttribDivisor(b + i, 1); }); } }
    if (c.tn) { c.tv = gl.createVertexArray(); gl.bindVertexArray(c.tv); gl.bindBuffer(gl.ARRAY_BUFFER, tb); [[4, gl.FLOAT, false, 0], [4, gl.BYTE, true, 16], [4, gl.UNSIGNED_BYTE, true, 20]].forEach((a, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, a[0], a[1], a[2], 24, a[3]); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); }
    if (c.pn) { c.pv = gl.createVertexArray(); gl.bindVertexArray(c.pv); gl.bindBuffer(gl.ARRAY_BUFFER, pb); const o = c.p0 * 24; [[4, gl.FLOAT, false, 0], [1, gl.FLOAT, false, 16], [4, gl.UNSIGNED_BYTE, true, 20]].forEach((a, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, a[0], a[1], a[2], 24, o + a[3]); }); }
  }
  G.lines.buf = G.lines.f = G.lines.i8 = G.lines.u8 = G.dots.buf = G.dots.f = G.dots.i8 = G.dots.u8 = G.verts.buf = G.verts.f = G.verts.i8 = G.verts.u8 = G.tris.a = null;
  const none = gl.createVertexArray(); gl.bindVertexArray(null);
  /* ---- textures ---- */
  const tex = (img, one) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, one ? gl.R8 : gl.RGBA8, one ? gl.RED : gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  const load = async (src, one) => { const im = new Image(); im.src = src; await im.decode(); return tex(im, one); };
  const markTex = tex(rel), blank = tex(new ImageData(1, 1));
  const need = i => { const m = world.images[i]; if (!m || m.st) return; m.st = 1; load(m.src, true).then(t => { m.tex = t; m.t0 = performance.now(); }, () => { m.st = 0; }); };
  /* ---- cibles ---- */
  let W = 0, H = 0, main = null, chain = [], scale = opt.dpr;
  const target = (w, h, depth) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, hf ? gl.R16F : gl.R8, w, h); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let r = null; if (depth) { r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); } return { t, f, r, w, h }; };
  const drop = x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); if (x.r) gl.deleteRenderbuffer(x.r); };
  function resize(s = scale) { scale = s; const w = Math.max(2, Math.round(innerWidth * s)), h = Math.max(2, Math.round((canvas.clientHeight || innerHeight) * s)); if (w === W && h === H) return; W = w; H = h; canvas.width = w; canvas.height = h; if (main) { drop(main); chain.forEach(drop); } main = target(w, h, true); chain = []; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); chain.push(target(a, b)); } }
  resize();

  const persp = (fy, as, n, f, sx, sy) => { const t = 1 / Math.tan(fy / 2); return [t / as, 0, 0, 0, 0, t, 0, 0, -sx, -sy, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]; };
  const mulM = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  let VP = null, drawn = 0, cam = null, reach = q < .6 ? 52 : 74;
  function render(v) { // v : pos, look, roll, sx, sy, t, focus, mouse, beat, sig, wave, text, open[], hov, grow
    const asp = W / H, hx = Math.tan(21.5 * Math.PI / 180), fy = 2 * Math.atan(Math.max(Math.tan(22.5 * Math.PI / 180), hx / asp));
    const f = norm(sub(v.look, v.pos)), r0 = norm(cross(f, [0, 1, 0])), u0 = cross(r0, f), cr = Math.cos(v.roll || 0), sr = Math.sin(v.roll || 0), r = add(mul(r0, cr), u0, sr), u = add(mul(u0, cr), r0, -sr), e = v.pos;
    VP = mulM(persp(fy, asp, .2, 160, v.sx, v.sy), [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, e), -dot(u, e), dot(f, e), 1]);
    cam = { e, f, r, u, ty: Math.tan(fy / 2), tx: Math.tan(fy / 2) * asp, sx: v.sx, sy: v.sy };
    const K = hf ? 1 : .22, px = H / Math.tan(fy / 2) * .5;
    const com = { uVP: VP, uCam: e, uFwd: f, uRes: [W, H], uMouse: v.mouse, uMOn: v.mOn, uT: v.t, uFocus: v.focus, uPx: px, uBeat: v.beat, uSig: v.sig, uCalm: v.calm, uWave: v.wave, uFog: .034, uHb: v.pulse - 1 };
    gl.bindFramebuffer(gl.FRAMEBUFFER, main.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
    const vis = (c, R) => { const d = sub(c, e), z = dot(d, f), l = len(d); if (l - R > reach || z < -R) return false; if (l < R) return true; const side = Math.sqrt(Math.max(0, l * l - z * z)), tanD = Math.hypot(Math.tan(fy / 2) * asp * (1 + Math.abs(v.sx)), Math.tan(fy / 2) * (1 + Math.abs(v.sy))); return side - z * tanD < R * Math.sqrt(1 + tanD * tanD); };
    const fogA = c => Math.exp(-Math.max(0, len(sub(c, e)) - 4) * .034) * ss((dot(sub(c, e), f) - .5) / 1.6);
    /* corps pleins, du plus loin au plus près */
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE); gl.depthFunc(gl.LEQUAL); gl.bindVertexArray(none);
    const solids = [];
    world.images.forEach((m, i) => { if (vis(m.c, 3.2) && dot(sub(m.c, e), f) > .7) { solids.push({ k: 'img', z: dot(sub(m.c, e), f), m, i }); } });
    if (vis([0, 0, 0], 5)) solids.push({ k: 'mark', z: dot(mul(e, -1), f) });
    solids.sort((a, b) => b.z - a.z);
    const L = G.chunks.filter(c => vis(c.c, c.r + .5));
    gl.disable(gl.BLEND); gl.useProgram(progs.flesh); set(progs.flesh, com); for (const c of L) if (c.tv) { set(progs.flesh, { uD0: c.d0, uGrow: Math.min(c.grow, v.grow), uGain: c.gain * K * v.solid }); gl.bindVertexArray(c.tv); gl.drawElements(gl.TRIANGLES, c.tn, gl.UNSIGNED_INT, c.t0 * 4); } gl.enable(gl.BLEND); gl.bindVertexArray(none);
    for (const s of solids) { const p = progs[s.k]; gl.useProgram(p); set(p, com); gl.activeTexture(gl.TEXTURE0);
      if (s.k === 'img') { need(s.i); const m = s.m, a = m.tex ? ss((performance.now() - m.t0) / 600 + (v.still ? 1 : 0)) : 0; gl.bindTexture(gl.TEXTURE_2D, m.tex || blank); set(p, { uC: m.c, uX: mul(m.x, m.w), uY: mul(m.y, m.h), uTex: 0, uHas: m.tex ? 1 : 0, uOpen: v.open[s.i] * a, uHov: v.hov === s.i ? 1 : 0, uFogA: fogA(m.c) * K * v.solid }); }
      else { gl.bindTexture(gl.TEXTURE_2D, markTex); const S = 32 * G.LK * (1 + (v.pulse - 1) * .85); set(p, { uC: [0, 0, 0], uX: [S, 0, 0], uY: [0, S, 0], uTex: 0, uFlash: v.flash, uSolid: v.solid, uFogA: fogA([0, 0, 0]) * K }); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    /* fibres et points : lumière ajoutée */
    gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.depthFunc(gl.LESS); drawn = 0;
    for (const [k, va, n] of [['line', 'lv', 'ln'], ['dot', 'pv', 'pn']]) { const p = progs[k]; gl.useProgram(p); set(p, com); for (const c of L) if (c[va]) { set(p, { uD0: c.d0, uGrow: Math.min(c.grow, v.grow), uGain: c.gain * K * (k === 'line' ? .2 : .75) }); gl.bindVertexArray(c[va]); if (k === 'line') { gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, c.ln - 1); drawn += c.ln; } else gl.drawArrays(gl.POINTS, 0, c.pn); } }
    /* halo */
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true); gl.bindVertexArray(none); gl.activeTexture(gl.TEXTURE0);
    gl.useProgram(progs.down); let src = main; chain.forEach((t, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.bindTexture(gl.TEXTURE_2D, src.t); set(progs.down, { uTex: 0, uP: [1 / src.w, 1 / src.h], uFirst: i || K < 1 ? 0 : 1 }); gl.drawArrays(gl.TRIANGLES, 0, 3); src = t; });
    gl.useProgram(progs.up); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = chain.length - 1; i > 0; i--) { const t = chain[i - 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, t.w, t.h); gl.bindTexture(gl.TEXTURE_2D, chain[i].t); set(progs.up, { uTex: 0, uP: [1 / chain[i].w, 1 / chain[i].h] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); const c = progs.comp; gl.useProgram(c); gl.bindTexture(gl.TEXTURE_2D, main.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, chain[0].t); set(c, { uTex: 0, uBl: 1, uRes: [W, H], uT: v.t, uExp: v.exp, uK: (1 / K), uText: v.text, uTall: v.tall || 1, uVert: asp < .85 ? 1 : 0, uFl: v.flash }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.activeTexture(gl.TEXTURE0);
  }
  const project = P => { const m = VP, w = m[3] * P[0] + m[7] * P[1] + m[11] * P[2] + m[15]; return [(m[0] * P[0] + m[4] * P[1] + m[8] * P[2] + m[12]) / w, (m[1] * P[0] + m[5] * P[1] + m[9] * P[2] + m[13]) / w, w]; };
  /* le point du monde sous un point de l'écran, à une distance donnée */
  const at = (x, y, d) => add(add(add(cam.e, cam.f, d), cam.r, (x - cam.sx) * cam.tx * d), cam.u, (y - cam.sy) * cam.ty * d);
  return { gl, at, world, render, resize, need, project, stats, get drawn() { return drawn; }, get scale() { return scale; }, get reach() { return reach; }, set reach(v) { reach = v; } };
}
const mod = (a, b) => ((a % b) + b) % b;
