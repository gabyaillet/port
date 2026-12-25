// La gourde n'est pas un modèle 3D : c'est une formule. Chaque pixel suit un rayon
// à travers le verre, l'eau et l'air, et la lumière du soleil fait le même trajet
// jusqu'au sol. Unité : 1 = 10 cm.

const commun = `#version 300 es
precision highp float;
precision highp int;
uniform mat3 uR;        // gourde -> monde
uniform vec3 uT;        // position de la gourde
uniform vec4 uEau;      // plan de l'eau dans la gourde (normale, hauteur)
uniform float uEclate;  // 0 monté, 1 démonté
uniform float uTourne;  // angle de la turbine
uniform vec3 uSoleil;   // vers le soleil, monde

const float RAYON = .36;
const float PENTE = .62;
const vec3 N_ECRAN = vec3(0., .81387, .58104);   // normale du biais
const vec3 V_ECRAN = vec3(0., .58104, -.81387);  // vers le haut du biais
const vec3 C_BIAIS = vec3(0., 2.16, 0.);

float cyl(vec3 p, float r, float y0, float y1, float a){
  vec2 d = vec2(length(p.xz) - r, abs(p.y - .5*(y0+y1)) - .5*(y1-y0)) + a;
  return min(max(d.x,d.y),0.) + length(max(d,0.)) - a;
}
vec3 nCyl(vec3 p, float r, float y0, float y1, float a){
  float l = max(length(p.xz), 1e-5);
  float s = p.y - .5*(y0+y1);
  vec2 d = vec2(l - r, abs(s) - .5*(y1-y0)) + a;
  vec2 g = (d.x > 0. && d.y > 0.) ? normalize(d) : (d.x > d.y ? vec2(1,0) : vec2(0,1));
  return vec3(p.x/l*g.x, sign(s)*g.y, p.z/l*g.x);
}
float verre(vec3 p){ return cyl(p, RAYON, 0., 1.83, .045); }
float creux(vec3 p){ return cyl(p, .330, .085, 1.90, .05); }

float smax(float a, float b, float k){ float h = max(k - abs(a-b), 0.)/k; return max(a,b) + h*h*k*.25; }

vec3 decCorps(){ return vec3(0., uEclate*.62, 0.); }
vec3 decEcran(){ return vec3(0., uEclate*.62, 0.) + N_ECRAN*uEclate*.42; }

float dCorps(vec3 p){
  p -= decCorps();
  vec3 q = p - C_BIAIS;
  float biais = dot(q, N_ECRAN);
  float d = smax(length(p.xz) - RAYON, biais, .035);
  d = smax(d, 1.845 - p.y, .03);
  // le bec, en haut du biais
  float v = dot(q, V_ECRAN);
  float bec = length(vec2(q.x, v - .305)) - .043;
  d = smax(d, -max(bec, -biais - .10), .012);
  // le logement de l'écran
  float loge = max(length(vec2(q.x, v + .085)) - .287, -biais - .035);
  return max(d, -loge);
}
float dEcran(vec3 p){
  vec3 q = p - decEcran() - C_BIAIS;
  vec2 d = vec2(length(vec2(q.x, dot(q, V_ECRAN) + .085)) - .281, abs(dot(q, N_ECRAN) + .017) - .016) + .006;
  return min(max(d.x,d.y),0.) + length(max(d,0.)) - .006;
}
float dJoint(vec3 p){ return smax(cyl(p, .345, 1.80, 1.86, .012), -max(length(p.xz) - .275, 1.822 - p.y), .01); }
float dTurbine(vec3 p){
  p.y -= 1.98 + uEclate*.10;
  float l = length(p.xz);
  float bague = max(abs(l - .235) - .022, abs(p.y) - .07);
  float moyeu = max(l - .05, abs(p.y) - .08);
  float a = atan(p.z, p.x) + uTourne + p.y*5.;
  const float S = 6.2831853/7.;
  a = mod(a + .5*S, S) - .5*S;
  float pale = max(max(abs(sin(a)*l) - .013, l - .22), abs(p.y) - .055);
  return min(min(bague, moyeu), pale*.7) - .004;
}
float bouchon(vec3 p){
  float d = min(dCorps(p), dJoint(p));
  if(uEclate > .001) d = min(d, min(dEcran(p), dTurbine(p)));
  else d = min(d, dEcran(p));
  return d;
}
bool dansEau(vec3 p){ return dot(p, uEau.xyz) < uEau.w; }

// Avance jusqu'à la prochaine surface.
// zone : 0 dehors, 1 dans le verre, 2 dans le creux. Retour : 0 sorti, 1 verre dehors, 2 verre dedans, 3 eau, 4 bouchon
int avance(inout vec3 p, vec3 d, int zone, out float t){
  float tp = 1e9;
  if(zone == 2){
    float dn = dot(d, uEau.xyz);
    if(abs(dn) > 1e-5){ float q = (uEau.w - dot(p, uEau.xyz))/dn; if(q > 2e-4) tp = q; }
  }
  t = 0.;
  for(int i = 0; i < PAS; i++){
    vec3 q = p + d*t;
    float b = bouchon(q);
    float s, e = 1.5e-4 + t*2e-5; int k;
    if(zone == 0){ s = verre(q); k = 1; }
    else if(zone == 1){ float a = -verre(q), c = creux(q); if(a < c){ s = a; k = 1; } else { s = c; k = 2; } }
    else { s = -creux(q); k = 2; }
    if(b < s){ s = b; k = 4; }
    if(t + max(s,0.) >= tp){ t = tp; p += d*t; return 3; }
    if(s < e){ p = q; return k; }
    t += s;
    if(zone == 0 && t > 9.) return 0;
  }
  p += d*t;
  return zone == 0 ? 0 : 5;
}
vec3 normaleSurface(int k, vec3 p){
  if(k == 1) return nCyl(p, RAYON, 0., 1.83, .045);
  if(k == 2) return nCyl(p, .330, .085, 1.90, .05);
  return uEau.xyz;
}
float fresnel(float c, float n1, float n2){
  float s = n1/n2; float k = 1. - s*s*(1. - c*c);
  if(k <= 0.) return 1.;
  float ct = sqrt(k);
  float a = (n1*c - n2*ct)/(n1*c + n2*ct), b = (n1*ct - n2*c)/(n1*ct + n2*c);
  return .5*(a*a + b*b);
}
`;

// carte de lumière, passe 1 : l'ombre
const carteV = `#version 300 es
out vec2 v; void main(){ v = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(v*2.-1., 0., 1.); }`;
const ombreF = commun.replace('PAS', '60') + `
in vec2 v; out vec4 o;
uniform vec4 uCarte;   // centre xz, demi-longueurs
uniform vec2 uAxe;     // direction de l'ombre au sol
void main(){
  vec2 u = (v*2. - 1.)*uCarte.zw;
  vec3 m = vec3(uCarte.x + uAxe.x*u.x - uAxe.y*u.y, 0., uCarte.y + uAxe.y*u.x + uAxe.x*u.y);
  vec3 p = (m - uT)*uR, d = uSoleil*uR;
  float t = .004, s = 1.;
  for(int i = 0; i < 70; i++){
    vec3 q = p + d*t;
    float h = min(verre(q), bouchon(q));
    s = min(s, .5 + .5*h/(.004 + .018*t));
    if(s < 0. || t > 14.) break;
    t += clamp(abs(h), .006, .5);
  }
  s = clamp(s, 0., 1.);
  o = vec4(0., 0., 0., s*s*(3. - 2.*s));
}`;

// passe 2 : les photons, tirés depuis le soleil, trois couleurs
const photonV = commun.replace('PAS', '40') + `
uniform vec4 uCarte; uniform vec2 uAxe;
uniform vec3 uFC, uFA, uFB;    // faisceau : centre, axe long, axe court
uniform float uAire, uTaille, uGraine;
flat out vec3 vc;
float h11(uint n){ n = (n<<13U)^n; n = n*(n*n*15731U+789221U)+1376312589U; return float(n & 0x7fffffffU)/2147483647.; }
void main(){
  int c = gl_VertexID%3;                      // les trois couleurs partent du même point
  uint i = uint(gl_VertexID/3) + uint(uGraine);
  float a = float(i*3242174889u)/4294967296., b = float(i*2447445414u)/4294967296.;
  float flou = .006;
  vec3 dw = -normalize(uSoleil + flou*(vec3(h11(i+1u), h11(i+9001u), h11(i+50021u))*2. - 1.));
  vec3 pw = uFC + uFA*(a*2. - 1.) + uFB*(b*2. - 1.) + uSoleil*3.;
  vec3 p = (pw - uT)*uR, d = dw*uR;
  float dis = c == 0 ? -.012 : (c == 1 ? 0. : .016);
  float nV = 1.50 + dis, nE = 1.333 + dis*.7;
  float e = 1.; int zone = 0; bool ok = false, touche = false; float t;
  for(int k = 0; k < 9; k++){
    int s = avance(p, d, zone, t);
    if(s == 0){ ok = touche; break; }
    if(s >= 4) break;
    touche = true;
    vec3 n = normaleSurface(s, p);
    bool eau = zone == 2 && dansEau(p - d*4e-4);
    float n1 = zone == 0 ? 1. : zone == 1 ? nV : (eau ? nE : 1.), n2; int z2;
    if(s == 1){ z2 = zone == 0 ? 1 : 0; n2 = z2 == 1 ? nV : 1.; }
    else if(s == 2){ z2 = zone == 1 ? 2 : 1; n2 = z2 == 1 ? nV : (dansEau(p + d*4e-4) ? nE : 1.); }
    else { z2 = 2; n2 = eau ? 1. : nE; }
    if(dot(n, d) > 0.) n = -n;
    float F = fresnel(-dot(n, d), n1, n2);
    vec3 r = refract(d, n, n1/n2);
    if(F >= .999 || dot(r,r) < .5){ d = reflect(d, n); p += d*6e-4; }
    else { d = r; e *= 1. - F; zone = z2; p += d*6e-4; }
  }
  vec3 w = uR*p + uT, dd = uR*d;
  gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 1.; vc = vec3(0.);
  if(ok && dd.y < -.02){
    vec3 g = w - dd*(w.y/dd.y);
    vec2 r = g.xz - uCarte.xy;
    vec2 u = vec2(dot(r, uAxe), dot(r, vec2(-uAxe.y, uAxe.x)))/uCarte.zw;
    if(all(lessThan(abs(u), vec2(.995)))){
      gl_Position = vec4(u, 0., 1.);
      gl_PointSize = uTaille;
      vec3 k = c == 0 ? vec3(1.,0.,0.) : c == 1 ? vec3(0.,1.,0.) : vec3(0.,0.,1.);
      vc = k*e*uAire;
    }
  }
}`;
const photonF = `#version 300 es
precision highp float; flat in vec3 vc; out vec4 o;
void main(){ vec2 c = gl_PointCoord*2. - 1.; float g = max(0., 1. - dot(c,c)); o = vec4(vc*g*g*.95493, 0.); }`;

// l'image
const imageF = commun.replace('PAS', '90') + `
in vec2 v; out vec4 o;
uniform vec4 uCarte; uniform vec2 uAxe; uniform float uPasses;
uniform sampler2D uLum, uEcranT;
uniform vec3 uOeil, uDr, uHa, uAv;
uniform vec4 uVue;      // demi-tailles, décalage
uniform vec2 uGigue;
uniform vec3 uFond, uBouchon, uSol, uCiel, uJoint;
uniform float uFen, uLueur, uNuit, uEcranE, uChaud;

float bloc(vec2 p, vec2 c, vec2 h, float e){
  vec2 d = abs(p - c) - h;
  return smoothstep(e, -e, d.x)*smoothstep(e, -e, d.y);
}
// le studio qui se reflète : une grande fenêtre à gauche, un liseré à droite
vec3 studio(vec3 d, float r){
  vec3 bas = uFond*.62*(uSol*.55 + uCiel), haut = uFond*(uSol*.42 + uCiel);
  vec3 c = mix(bas, haut, smoothstep(-.25 - r, .25 + r, d.y));
  c *= mix(1., .55, smoothstep(.2, 1., d.y));
  float e = .012 + r*.7;
  vec3 a = normalize(vec3(-.78, .42, .50)), b = normalize(cross(vec3(0,1,0), a)), h = cross(a, b);
  float q = dot(d, a);
  if(q > .05){
    vec2 p = vec2(dot(d, b), dot(d, h))/q;
    float w = bloc(p, vec2(-.245,.30), vec2(.21,.36), e) + bloc(p, vec2(.245,.30), vec2(.21,.36), e)
            + bloc(p, vec2(-.245,-.30), vec2(.21,.19), e) + bloc(p, vec2(.245,-.30), vec2(.21,.19), e);
    c += w*uFen*(uSol*.55 + uCiel*1.6)*mix(7.5, 1.7, min(r*2.5, 1.));
  }
  a = normalize(vec3(.93, .18, .10)); b = normalize(cross(vec3(0,1,0), a)); h = cross(a, b); q = dot(d, a);
  if(q > .05){ vec2 p = vec2(dot(d, b), dot(d, h))/q; c += bloc(p, vec2(0), vec2(.10, 1.1), e*2.)*uFen*(uSol*.4 + uCiel)*(r < .05 ? 6. : 2.); }
  float s = max(dot(d, uSoleil), 0.);
  c += uSol*(r < .05 ? 60.*smoothstep(.9992, .9998, s) + 1.2*pow(s, 600.) : 1.1*pow(s, 24.));
  return c;
}
float grain(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }
float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(grain(i), grain(i+vec2(1,0)), f.x), mix(grain(i+vec2(0,1)), grain(i+vec2(1,1)), f.x), f.y); }

vec3 sol(vec3 g, float dist){
  vec2 r = g.xz - uCarte.xy;
  vec2 u = vec2(dot(r, uAxe), dot(r, vec2(-uAxe.y, uAxe.x)))/uCarte.zw;
  vec4 l = vec4(0,0,0,1);
  vec2 b = smoothstep(1., .93, abs(u));
  if(b.x*b.y > 0.){ l = texture(uLum, u*.5 + .5); l.rgb *= uPasses; l = mix(vec4(0,0,0,1), l, b.x*b.y); }
  vec2 q = g.xz - uT.xz;
  float haut = max(uT.y, 0.);
  float ao = 1. - .62*exp(-max(length(q) - RAYON, 0.)*(5./(1. + haut*3.)))/(1. + haut*5.);
  float gr = 1. + .035*(bruit(g.xz*70.) + bruit(g.xz*160.) - 1.)*exp(-dist*.05);
  // la lumière de l'écran, la nuit
  float lu = uNuit*uLueur*.32*exp(-dot(q - vec2(0,.55), q - vec2(0,.55))*1.1);
  return uFond*gr*(uSol*(l.a + l.rgb) + uCiel*ao + vec3(.85,.93,1.)*lu);
}
// vu à travers le verre, le studio a des bords sombres : c'est ce qui dessine la matière
vec3 decorV(vec3 o3, vec3 d);
vec3 decor(vec3 o3, vec3 d){
  vec3 loin = uFond*(uSol + uCiel);
  vec3 c = loin*mix(1., .86, smoothstep(0., .7, d.y));
  if(d.y < -1e-3){
    float t = -o3.y/d.y;
    vec3 g = o3 + d*t;
    c = mix(sol(g, t), loin, smoothstep(9., 30., length(g.xz)));
  }
  return c;
}
vec3 decorV(vec3 o3, vec3 d){
  float c = dot(d.xz, normalize(uAv.xz))/max(length(d.xz), 1e-4);
  return decor(o3, d)*mix(.16, 1., smoothstep(-.35, .80, c))*mix(1., .55, smoothstep(.25, .8, d.y));
}
vec3 nBouchon(vec3 p){
  vec2 e = vec2(6e-4, -6e-4);
  return normalize(e.xyy*bouchon(p+e.xyy) + e.yyx*bouchon(p+e.yyx) + e.yxy*bouchon(p+e.yxy) + e.xxx*bouchon(p+e.xxx));
}
vec3 peindre(vec3 p, vec3 d){
  vec3 n = nBouchon(p);
  float a = dCorps(p), b = dEcran(p), c = dJoint(p), t = dTurbine(p);
  if(uEclate < .001) t = 1.;
  vec3 alb = uBouchon; float rug = .34, f0 = .04, metal = 0.; bool ecran = false;
  if(b < a && b < c && b < t){ ecran = true; }
  else if(c < a && c < t){ alb = uJoint; rug = .5; }
  else if(t < a){ alb = vec3(.86,.87,.88); rug = .16; metal = 1.; }
  vec3 nw = uR*n, dw = uR*d, r = reflect(dw, nw);
  // ombre propre
  vec3 ls = uSoleil*uR; float om = 1., k = .012;
  for(int i = 0; i < 26; i++){ float h = bouchon(p + n*.004 + ls*k); om = min(om, .5 + .5*h/(.006 + .03*k)); if(om < 0. || k > 2.) break; k += clamp(h, .012, .2); }
  om = clamp(om, 0., 1.); om = om*om*(3. - 2.*om);
  float ao = clamp(.35 + .65*bouchon(p + n*.07)/.07, 0., 1.);
  float nl = max(dot(nw, uSoleil), 0.);
  float F = f0 + (1. - f0)*pow(1. - max(-dot(n, d), 0.), 5.);
  vec3 lum = uSol*nl*om + uCiel*(.62 + .38*nw.y)*ao + uFond*(uSol*.5 + uCiel*.4)*(.5 - .5*nw.y)*.55*ao
    + (uSol*.42 + uCiel*.3)*ao*max(dot(nw, normalize(-uAv + vec3(0.,.5,0.))), 0.);
  if(ecran){
    vec3 q = p - decEcran() - C_BIAIS;
    vec2 u = vec2(q.x, dot(q, V_ECRAN) + .085)/.281;
    vec3 col = vec3(.010,.011,.013)*(1. + lum*2.);
    if(dot(n, N_ECRAN) > .9){ vec4 e = texture(uEcranT, vec2(u.x, -u.y)*.5 + .5); col += e.rgb*uEcranE; }
    return col + studio(r, .01)*F*.75;
  }
  if(metal > .5) return studio(r, rug)*alb*mix(.35, 1., om)*ao*1.1;
  vec3 col = alb*lum + studio(r, rug)*F*ao;
  vec3 h = normalize(uSoleil - dw); float nh = max(dot(nw, h), 0.);
  return col + uSol*om*nl*pow(nh, 60.)*.22;
}
vec3 tracer(vec3 o3, vec3 dw){
  // hors de la boîte : rien que le décor
  vec3 cb = uR*vec3(0., 1.25 + uEclate*.4, 0.) + uT;
  float R = 1.36 + uEclate*.55, bb = dot(o3 - cb, dw), cc = dot(o3 - cb, o3 - cb) - R*R, di = bb*bb - cc;
  if(di < 0.) return decor(o3, dw);
  float t0 = max(-bb - sqrt(di), 0.);
  vec3 p = (o3 + dw*t0 - uT)*uR, d = dw*uR;
  // cylindre englobant
  vec2 A = d.xz, B = p.xz; float qa = dot(A,A), qb = dot(A,B), qc = dot(B,B) - .46*.46;
  if(uEclate < .001 && qb*qb - qa*qc < 0.) return decor(o3, dw);
  vec3 col = vec3(0.), thr = vec3(1.); int zone = 0, tot = 0; float t; bool premier = true;
  for(int k = 0; k < 11; k++){
    int s = avance(p, d, zone, t);
    bool eau = zone == 2 && dansEau(p - d*4e-4);
    if(eau) thr *= exp(-t*vec3(.42,.11,.05)); else if(zone == 1) thr *= exp(-t*vec3(.42,.12,.22));
    if(s == 0) return col + thr*(premier ? decor(uR*p + uT, uR*d) : decorV(uR*p + uT, uR*d));
    if(s == 4) return col + thr*peindre(p, d);
    if(s == 5) break;
    vec3 n = normaleSurface(s, p);
    float n1 = zone == 0 ? 1. : zone == 1 ? 1.5 : (eau ? 1.333 : 1.), n2; int z2;
    if(s == 1){ z2 = zone == 0 ? 1 : 0; n2 = z2 == 1 ? 1.5 : 1.; }
    else if(s == 2){ z2 = zone == 1 ? 2 : 1; n2 = z2 == 1 ? 1.5 : (dansEau(p + d*4e-4) ? 1.333 : 1.); }
    else { z2 = 2; n2 = eau ? 1. : 1.333; }
    if(dot(n, d) > 0.) n = -n;
    float F = fresnel(-dot(n, d), n1, n2);
    vec3 r = refract(d, n, n1/n2);
    if(F >= .999 || dot(r,r) < .5){ d = reflect(d, n); p += d*6e-4; if(++tot > 2) break; }
    else {
      vec3 re = studio(uR*reflect(d, n), 0.);
      col += thr*F*re*(premier ? 1. : .8);
      thr *= 1. - F; d = r; zone = z2; p += d*6e-4;
    }
    premier = false;
    if(max(thr.x, max(thr.y, thr.z)) < .02) return col;
  }
  // lumière piégée entre les parois : une teinte douce plutôt qu'un fouillis de reflets
  vec3 w = uR*d;
  return col + thr*uFond*(uSol*.55 + uCiel)*mix(.35, .9, smoothstep(-.9, .5, w.y));
}
void main(){
  vec2 u = (v + uGigue)*2. - 1.;
  vec3 d = normalize(uAv + uDr*(u.x*uVue.x + uVue.z) + uHa*(u.y*uVue.y + uVue.w));
  vec3 c = tracer(uOeil, d);
  o = vec4(min(c, vec3(5.)), 1.);
}`;

// développement : ton, anticrénelage en mouvement, grain
const sortieF = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uI; uniform vec2 uPx; uniform float uDoux, uExpo, uT0;
vec3 ton(vec3 c){
  c *= uExpo;
  float x = min(c.r, min(c.g, c.b)), of = x < .08 ? x - 6.25*x*x : .04; c -= of;
  float p = max(c.r, max(c.g, c.b)); const float a = .76;
  if(p > a){ float d = 1. - a, n = 1. - d*d/(p + d - a); c *= n/p; float g = 1. - 1./(.15*(p - n) + 1.); c = mix(c, vec3(n), g); }
  return pow(clamp(c, 0., 1.), vec3(1./2.2));
}
vec3 px(vec2 u){ return ton(texture(uI, u).rgb); }
float lu(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
void main(){
  vec3 m = px(v);
  if(uDoux > .5){
    float a = lu(px(v + vec2(-1,-1)*uPx)), b = lu(px(v + vec2(1,-1)*uPx)), c = lu(px(v + vec2(-1,1)*uPx)), d = lu(px(v + uPx)), e = lu(m);
    float mi = min(e, min(min(a,b),min(c,d))), ma = max(e, max(max(a,b),max(c,d)));
    if(ma - mi > .04){
      vec2 di = vec2(-((a+b)-(c+d)), (a+c)-(b+d));
      float r = 1./(min(abs(di.x),abs(di.y)) + max((a+b+c+d)*.03125, .0078));
      di = clamp(di*r, -8., 8.)*uPx;
      vec3 A = .5*(px(v + di*(-.16667)) + px(v + di*.16667)), B = A*.5 + .25*(px(v - di*.5) + px(v + di*.5));
      float l = lu(B); m = (l < mi || l > ma) ? A : B;
    }
  }
  float g = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453) - .5;
  o = vec4(m + g*.012, 1.);
}`;
const accumF = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uI; uniform float uP;
void main(){ o = vec4(texture(uI, v).rgb, uP); }`;

export default { carteV, ombreF, photonV, photonF, imageF, sortieF, accumF };
