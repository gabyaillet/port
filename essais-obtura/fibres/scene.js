/* Fibres Obtura : le rendu (WebGL 2 pur, une seule couleur, donc très léger). */
import * as G from './geo.js?v=1';
const { add, sub, mul, norm, cross, dot, len, mix } = G;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };

const COMMON = `#version 300 es
precision highp float;
uniform mat4 uVP; uniform vec3 uCam, uFwd; uniform vec2 uRes, uMouse; uniform float uT, uFocus, uPx, uGrow, uD0, uGain, uMOn, uBeat, uSig, uCalm, uFog, uHb; uniform vec4 uWave;
float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec3 disp(vec3 p, float s){ p *= 1. + uHb*exp(-dot(p,p)*.035); return p + s*.34*vec3(sin(p.y*.6+uT*.5), sin(p.z*.5+uT*.43+1.), sin(p.x*.55+uT*.37+2.)); }
/* la lumière qui court dans les fils : battement du logo, éclats, onde du clic */
float elec(vec3 P, float d, float sd){
  float D = d + uD0, e = 0.;
  float x = mod(uBeat - D, 64.); e += .9*exp(-x*.3);
  float y = mod(uT*(5.+8.*sd) + sd*173. - d, 46.); e += step(.72, sd)*2.6*exp(-y*.9);
  e *= uCalm;
  float z = uSig - D; e += z > 0. ? 1.1*exp(-z*.12) : 1.1*exp(z*1.2);
  float w = distance(P, uWave.xyz) - uWave.w; e += uWave.w > 0. ? 4.*exp(-w*w*1.)*exp(-uWave.w*.055) : 0.;
  return e;
}
/* reflet de la soie : il apparaît là où le fil est perpendiculaire à la lumière */
vec2 silk(vec3 T, vec3 P, float j){ vec3 V = normalize(uCam - P), t = normalize(T + (j - .5)*.16);
  vec3 L = normalize(V*.35 + vec3(-.45 + uMouse.x*.25*uMOn, .85, .25)), H = normalize(L + V), H2 = normalize(normalize(vec3(.8, -.25, -.3) + V*.3) + V);
  float a = dot(t, H), b = dot(t, H2); return vec2(pow(max(0., 1.-a*a), 46.) + .55*pow(max(0., 1.-b*b), 70.), pow(max(0., 1.-a*a), 7.)); }`;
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
  vec2 sk = silk(T, P, sd); e = e*(.1 + 1.5*sk.x + .34*sk.y + elec(P, d, sd)*.75*min(1., A.x*5.) + ex*.7) + tip*1.2*step(uGrow, 900.);
  e *= smoothstep(uGrow + .01, uGrow - .3, d);
  s += normalize(md + 1e-4)*vec2(uRes.y/uRes.x, 1.)*ex*.035*uCalm*(.25 + sd*.75);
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
float r1(float n){ return fract(sin(n*91.17)*47453.5453); }
void main(){
  // l'image est un tissage : 110 fils qui glissent, puis se rangent
  float X = (vU.x - .5)*1.9 + .5, Y = 1.-vU.y, N = 110., row = Y*N, id = floor(row), r = r1(id), aa = fwidth(row), tear = 1.-uOpen, dir = r1(id+7.) < .5 ? -1. : 1.;
  float x = X + dir*pow(tear, 1.5)*(.03 + r*.42) + tear*.004*sin(X*22. + id + uT*1.4), f = abs(fract(row) - .5)*2.;
  if (x < 0. || x > 1.) discard; float w = mix(.42 + .3*r, 1.02, smoothstep(.55, 1., uOpen - r*.12)); float gap = smoothstep(w + aa*2., w, f); gap = mix(gap, w, smoothstep(.4, 1., aa)); if (gap < .03) discard;
  float lum = uHas > .5 ? texture(uTex, vec2(x, Y)).r : .1, lin = pow(lum, 2.2), soie = .55 + .45*sin(fract(row)*3.1416);
  float c = lin*mix(.34*soie, 1.05, uOpen) + tear*(.05 + .22*r*r)*soie; vec2 b = min(vec2(x, Y), 1.-vec2(x, Y))*vec2(1.6, 1.); c += smoothstep(.003, .001, min(b.x, b.y))*uHov*.9;
  o = vec4(c*uFogA*(1.+uHov*.12), 0., 0., gap); }`;
const MF = COMMON.replace('uniform mat4 uVP; ', '').replace('uGrow, uD0', 'uGrow, uD0') + `
in vec2 vU; in vec3 vP; uniform sampler2D uTex; uniform float uFlash, uSolid, uFogA; out vec4 o;
float r1(float n){ return fract(sin(n*91.17)*47453.5453); } float n1(float x){ float i = floor(x), f = fract(x); return mix(r1(i), r1(i+1.), f*f*(3.-2.*f)); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); float a = i.x + i.y*57.; return mix(mix(r1(a), r1(a+1.), f.x), mix(r1(a+57.), r1(a+58.), f.x), f.y); }
float hgt(vec2 u){ float d = texture(uTex, u).r; return sqrt(max(0., d*(2.-d))); }
void main(){
  vec2 u = vec2(vU.x, 1.-vU.y); vec4 t = texture(uTex, u); if (t.g < .5) discard; float e = 1./150., d = t.r;
  vec2 g = vec2(texture(uTex, u+vec2(e,0.)).r - texture(uTex, u-vec2(e,0.)).r, texture(uTex, u-vec2(0.,e)).r - texture(uTex, u+vec2(0.,e)).r); float gl = length(g); g = gl > 1e-4 ? g/gl : vec2(1.,0.);
  vec2 hg = vec2(hgt(u+vec2(e,0.)) - hgt(u-vec2(e,0.)), hgt(u-vec2(0.,e)) - hgt(u+vec2(0.,e)))/(2.*e)*.135; vec3 N = normalize(vec3(-hg, 1.)), T = normalize(cross(N, vec3(g, 0.)));
  // les fils suivent les courbes de profondeur : le geste même du logo
  float x = (d + .012*n2(u*7.))*150., fw = fwidth(x), r = mix(r1(floor(x)), .5, smoothstep(.5, 1.6, fw)), th = mix(.35 + .65*sin(fract(x)*3.1416), .75, smoothstep(.35, 1.1, fw)), an = atan(u.y-.5, u.x-.5);
  vec2 sk = silk(T, vP, r); float streak = pow(n2(vec2(x*.3, an*2.2 + r*5. - uT*.12)), 2.6), nv = max(0., dot(N, normalize(uCam - vP)));
  float c = uSolid*th*(.05 + (.75*sk.x + .3*sk.y)*(.3 + .9*r) + .5*streak + .16*pow(1.-nv, 2.)) + uFlash*th*(.05 + .3*r)*(.5 + .5*nv);
  o = vec4(c*uFogA, 0., 0., smoothstep(.5, .62, t.g)); }`;
/* nappes de soie et visages */
const TV = COMMON + `
layout(location=0) in vec4 a0; layout(location=1) in vec4 aN; layout(location=2) in vec4 aA; out vec3 vN, vP, vL; out float vC, vK, vF, vG, vD, vQ, vA;
void main(){ vec3 P = disp(a0.xyz, aA.z); vP = P; vL = a0.xyz; vN = aN.xyz; vK = aN.w; vC = aA.x; vF = aA.y; vA = aA.w; vD = a0.w; vec4 c = uVP*vec4(P,1.); vQ = smoothstep(.5, 2.4, c.w); vG = exp(-max(0., c.w - 4.)*uFog)*uGain*smoothstep(uGrow + .5, uGrow - 1.5, a0.w); gl_Position = c; }`;
const TF = COMMON + `
in vec3 vN, vP, vL; in float vC, vK, vF, vG, vD, vQ, vA; out vec4 o;
float r1(float n){ return fract(sin(n*91.17)*47453.5453); } float n1(float x){ float i = floor(x), f = fract(x); return mix(r1(i), r1(i+1.), f*f*(3.-2.*f)); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); float a = i.x + i.y*57.; return mix(mix(r1(a), r1(a+1.), f.x), mix(r1(a+57.), r1(a+58.), f.x), f.y); }
void main(){
  vec3 V = normalize(uCam - vP); float col;
  if (vK > .5) { // visage : une peau sombre, les fils posés dessus font le reste
    float fr = n2(vL.xy*9. + vL.z*7.); if (vF > .01 && vF > .1 + .9*fr) discard;
    vec3 N = normalize(vN), L = normalize(V*.45 + vec3(-.35, .95, 0.)); float nv = clamp(dot(N, V), 0., 1.), df = clamp(dot(N, L)*.85 + .15, 0., 1.), cav = vC*2.-1.;
    col = (.01 + .3*pow(df, 1.8) + .3*pow(1.-nv, 2.6)*smoothstep(0., .25, nv) + .12*pow(clamp(dot(reflect(-L, N), V), 0., 1.), 20.))*(1. + cav*.7)*vA*(1. - smoothstep(0., .5, vF));
  } else {
    float x = vC*vF*1000. + 3.*n1(vD*.09), fw = fwidth(x), far = smoothstep(.45, 1.5, fw), id = floor(x), r = mix(r1(id), .5, far), th = mix(.25 + .75*sin(fract(x)*3.1416), .7, smoothstep(.3, 1.1, fw)), cl = n1(x*.11 + 9.);
    float cut = vA < .98 ? step(vA*1.05, r1(id*1.7 + 2.)) : 0.; if (cut > .5 && far < .35) discard; th *= mix(1., vA, far); // les fils s'arrêtent un par un
    if (vQ < .99 && r1(id*2.3) > vQ) discard; if (r1(id*3.1 + 5.) < .1*(1.-far)) discard; // jours entre les fils
    vec2 sk = silk(vN, vP, r); float s1 = n2(vec2(x*.21 + 40., vD*.16 - uT*.16 + r*2.)), s2 = n2(vec2(x*.045, vD*.07 + uT*.05));
    float light = .012 + .05*cl + (.85*sk.x + .2*sk.y)*(.2 + .8*r)*(.3 + .9*s2) + 1.05*pow(s1, 4.5)*(.3 + s2) + min(elec(vP, vD, .3 + .4*r), 3.)*(.03 + .22*r*r);
    float ed = smoothstep(0., .012, min(vC, 1.-vC)); col = light*th*mix(1.5, 1., ed);
  }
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
      if (s.k === 'img') { need(s.i); const m = s.m, a = m.tex ? ss((performance.now() - m.t0) / 600 + (v.still ? 1 : 0)) : 0; gl.bindTexture(gl.TEXTURE_2D, m.tex || blank); set(p, { uC: m.c, uX: mul(m.x, m.w * 1.9), uY: mul(m.y, m.h), uTex: 0, uHas: m.tex ? 1 : 0, uOpen: v.open[s.i] * a, uHov: v.hov === s.i ? 1 : 0, uFogA: fogA(m.c) * K * v.solid }); }
      else { gl.bindTexture(gl.TEXTURE_2D, markTex); const S = 32 * G.LK * (1 + (v.pulse - 1) * .85); set(p, { uC: [0, 0, 0], uX: [S, 0, 0], uY: [0, S, 0], uTex: 0, uFlash: v.flash * .6, uSolid: v.solid, uFogA: fogA([0, 0, 0]) * K }); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    /* fibres et points : lumière ajoutée */
    gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.depthFunc(gl.LESS); drawn = 0;
    for (const [k, va, n] of [['line', 'lv', 'ln'], ['dot', 'pv', 'pn']]) { const p = progs[k]; gl.useProgram(p); set(p, com); for (const c of L) if (c[va]) { set(p, { uD0: c.d0, uGrow: Math.min(c.grow, v.grow), uGain: c.gain * K * (k === 'line' ? .3 : .4) }); gl.bindVertexArray(c[va]); if (k === 'line') { gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, c.ln - 1); drawn += c.ln; } else gl.drawArrays(gl.POINTS, 0, c.pn); } }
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
