// Le trottoir la nuit, en WebGL2 : l'heure peinte au sol, la lumière des vitrines et leur reflet sur les dalles mouillées.
// La façade (vitrine et porte) reste en HTML, donc nette. Ici on en garde une petite copie, floutée par les mipmaps.
const VS = `#version 300 es
void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}`;

const COMMUN = `#version 300 es
precision highp float;
uniform vec2 T;            // taille de l'écran en pixels CSS
uniform float sol, hor, foc; // ligne du sol, horizon, distance du mur
uniform vec4 zone;         // partie de façade copiée : x, y, largeur, hauteur
uniform float lampe;
uniform sampler2D facade;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 lum(vec2 p,float l){return lin(textureLod(facade,(p-zone.xy)/zone.zw,l).rgb)*lampe;}
`;

// 1. lumière reçue par le sol, calculée en petit
const ECLAIRE = COMMUN + `
out vec4 o;
void main(){
  vec2 uv=gl_FragCoord.xy/vec2(128.,72.);
  float y=sol+1.+uv.y*(T.y-sol), s=(sol-hor)/(y-hor);
  vec2 g=vec2((uv.x-.5)*T.x*s, foc*(1.-s));
  vec3 e=vec3(0.);
  for(int i=0;i<12;i++)for(int j=0;j<8;j++){
    vec2 p=zone.xy+zone.zw*(vec2(i,j)+.5)/vec2(12.,8.);
    vec3 v=vec3(g.x-(p.x-T.x*.5),max(sol-p.y,0.),g.y+14.);
    float r2=dot(v,v)+500.;
    e+=lum(p,3.6)*v.y*v.z/(r2*r2);
  }
  e*=zone.z*zone.w/96./3.14;
  o=vec4(sqrt(e*.8),1.);
}`;

// 2. l'image entière
const IMAGE = COMMUN + `
uniform sampler2D chiffres, bruit, recu;
uniform vec4 v1, v2;       // vitrine et porte
uniform vec3 mur, dalle, peint;
uniform float nuit, ech, bord;
uniform vec3 glyphe;       // chasse chiffre, chasse deux-points, taille
uniform vec2 pose;         // début en profondeur, hauteur des chiffres
uniform int H[5];
out vec4 o;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float boite(vec2 p,vec4 r){vec2 q=abs(p-r.xy-r.zw*.5)-r.zw*.5;return max(q.x,q.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,0.)/ech; p.y=T.y-gl_FragCoord.y/ech;
  vec3 c;
  if(p.y<sol){
    c=lin(mur);
    vec3 halo=lum(p,5.2);
    float loin=min(boite(p,v1),boite(p,v2));
    c+=nuit*halo*.10*exp(-max(loin,0.)/70.);
    // embrasure : l'épaisseur du mur, éclairée de l'intérieur
    float e=smoothstep(bord+.6,bord-.6,loin);
    vec3 cadre=mix(vec3(.80,.82,.84),vec3(1.,.64,.30)*(.16+.84*lampe)*(.72+.28*smoothstep(bord,0.,loin)),nuit);
    c=mix(c,cadre,e);
    c*=1.-.35*nuit*smoothstep(10.,0.,sol-p.y)*(1.-e);
  }else{
    float s=(sol-hor)/(p.y-hor);
    vec2 g=vec2((p.x-T.x*.5)*s, foc*(1.-s));
    vec2 dx=dFdx(g), dy=dFdy(g);
    float pr=(p.y-sol)/(T.y-sol);
    // dalles
    vec2 t=vec2(330.,172.); float rang=floor((g.y+60.)/t.y);
    vec2 q=vec2(g.x+rang*137.+h1(vec2(rang,3.))*90.,g.y+60.);
    vec2 id=vec2(floor(q.x/t.x),rang), f=(q-id*t);
    vec2 dj=min(f,t-f); vec2 aa=vec2(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y)));
    float joint=max(1.-smoothstep(1.4,1.6+aa.x*1.2,dj.x),1.-smoothstep(1.4,1.6+aa.y*1.2,dj.y));
    float hs=h1(id), hs2=h1(id+7.3);
    vec4 b1=textureGrad(bruit,g/420.,dx/420.,dy/420.), b2=textureGrad(bruit,g/97.,dx/97.,dy/97.);
    float flaque=smoothstep(.42,.62,textureLod(bruit,g/1500.+.31,2.).b);
    vec3 recue=texture(recu,vec2(p.x/T.x,(p.y-sol-1.)/(T.y-sol))).rgb; recue=recue*recue/.8;
    vec3 base=lin(dalle)*(1.-nuit*.25*hs);
    c=mix(base,base*mix(.80,.62,nuit),joint);
    c+=recue*(.17+.09*hs)*(.6+.8*b2.a)*nuit;
    // reflet mouillé : image de la façade retournée, étirée et cassée par les dalles
    vec2 n=(b1.rg-.5)*mix(20.,3.,flaque)+(b2.rg-.5)*mix(15.,2.,flaque);
    vec2 m=vec2(p.x+n.x*(.25+pr)+(hs-.5)*9.*pr, 2.*sol-p.y+n.y*(1.+3.*pr)+(hs2-.5)*30.*pr);
    float flou=mix(2.6,1.1,flaque)+pr*1.3, pas=(5.+34.*pr)*mix(1.,.45,flaque);
    vec3 r=vec3(0.); float w=0.;
    for(int i=-3;i<=3;i++){float k=exp(-float(i*i)*.16);vec2 z=m+vec2((i&1)==0?1.6:-1.6,float(i)*pas);if(z.y<sol)r+=lum(z,flou)*k;w+=k;}
    r/=w; r/=1.+1.1*dot(r,vec3(.3,.6,.1)); w=1.;
    float mouille=mix(.42,.85,flaque)*(.75+.5*hs)*mix(1.,.62,pr);
    c+=r/w*mouille*nuit*(1.-joint*.8);
    c*=1.-joint*nuit*.45;
    // l'heure, peinte
    float lt=glyphe.x*4.+glyphe.y, sb=(sol-hor)/(T.y-hor), u=(p.x-T.x*.5)*mix(sb,s,.45)+lt*.5, v=(g.y-pose.x)/pose.y;
    if(u>0.&&u<lt&&v>0.&&v<1.){
      int k=0;float a=u,l=glyphe.x;
      for(int i=0;i<5;i++){l=i==2?glyphe.y:glyphe.x;if(a<l){k=i;break;}a-=l;}
      float cx=(a/l-.5)*l/glyphe.x*.8+.5; // chaque case de l'atlas garde 10 % de marge
      vec2 uv=vec2((float(H[k])+cx)/11.,v), gr=vec2(.8/11./glyphe.x,1./pose.y);
      float enc=textureGrad(chiffres,uv,dx*gr,dy*gr).r;
      enc=smoothstep(.30,.70,enc);
      enc*=1.-nuit*.38*smoothstep(.62,.84,b2.a*.6+b1.a*.5);
      vec3 pc=lin(peint)*(1.-.12*nuit*hs)+nuit*nuit*(recue*3.8+r/w*.2);
      c=mix(c,pc,enc);
    }
    c*=1.-.6*nuit*smoothstep(7.,0.,p.y-sol);
  }
  c=mix(c,1.-exp(-c*1.25),nuit);
  c=pow(max(c,0.),vec3(1./2.2));
  o=vec4(c+(h1(gl_FragCoord.xy)-.5)/255.,1.);
}`;

export async function creerNuit(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const prog = fs => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    }
    gl.linkProgram(p);
    const cache = {};
    return { p, u: n => cache[n] ??= gl.getUniformLocation(p, n) };
  };
  const A = prog(ECLAIRE), B = prog(IMAGE);
  gl.bindVertexArray(gl.createVertexArray());
  const tex = (unite, rep, mip) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unite); gl.bindTexture(gl.TEXTURE_2D, t);
    const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    return t;
  };
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');

  // unité 0 : la façade
  const FW = 256, FH = 128, fac = new OffscreenCanvas(FW, FH), fx = fac.getContext('2d', { alpha: false });
  tex(0, false, true);
  // unité 1 : les chiffres
  const CW = 192, CH = 320, ch = new OffscreenCanvas(CW * 11, CH), cx = ch.getContext('2d');
  await document.fonts.load('600 200px Overpass', '0123456789:');
  cx.fillStyle = '#000'; cx.fillRect(0, 0, ch.width, CH); cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic';
  // les chiffres remplissent la case en hauteur ; l'étirement se fait au sol
  cx.font = '600 100px Overpass';
  const m0 = cx.measureText('0'), corps = 100 * CH * .94 / (m0.actualBoundingBoxAscent + m0.actualBoundingBoxDescent);
  const chasse = m0.width / 100 * corps, plie = CW * .8 / chasse;
  '0123456789:'.split('').forEach((c, i) => { cx.save(); cx.translate((i + .5) * CW, CH * .97 - m0.actualBoundingBoxDescent / 100 * corps); cx.scale(plie, 1); cx.font = `600 ${corps}px Overpass`; cx.fillText(c, 0, 0); cx.restore(); });
  tex(1, false, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ch); gl.generateMipmap(gl.TEXTURE_2D);
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  // unité 2 : relief de la pierre, qui se répète sans raccord
  {
    const N = 256, g = octs => {
      const r = new Float32Array(N * N);
      octs.forEach(([k, amp, gr]) => {
        const G = new Float32Array(k * k); let z = gr; for (let i = 0; i < k * k; i++) { z = (z * 16807) % 2147483647; G[i] = z / 2147483647; }
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const a = x / N * k, b = y / N * k, i = a | 0, j = b | 0, u = a - i, v = b - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v), I = (i + 1) % k, J = (j + 1) % k;
          r[y * N + x] += amp * ((G[j * k + i] * (1 - su) + G[j * k + I] * su) * (1 - sv) + (G[J * k + i] * (1 - su) + G[J * k + I] * su) * sv);
        }
      });
      return r;
    };
    const h = g([[8, .3, 11], [16, .25, 23], [32, .2, 37], [64, .15, 51], [128, .1, 67]]), l = g([[4, .5, 91], [8, .3, 97], [16, .2, 101]]), d = new Uint8Array(N * N * 4);
    const c = v => Math.max(0, Math.min(255, v * 255));
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, a = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], b = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
      d[i * 4] = c(.5 + a * 3.2); d[i * 4 + 1] = c(.5 + b * 3.2); d[i * 4 + 2] = c(l[i]); d[i * 4 + 3] = c(h[i]);
    }
    tex(2, true, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  }
  // unité 3 : la lumière reçue
  const recu = tex(3, false, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 128, 72, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, recu, 0);

  let G = null;
  return {
    // g : mesures de la scène en pixels CSS
    taille(g) {
      const k = Math.min(devicePixelRatio || 1, g.tel ? 1.35 : 1.5, Math.sqrt(2.4e6 / (g.W * g.H)));
      canvas.width = Math.round(g.W * k); canvas.height = Math.round(g.H * k);
      const r = [g.v1, g.v2].filter(v => v[2] > 0), x0 = Math.min(...r.map(v => v[0])), y0 = Math.min(...r.map(v => v[1])), x1 = Math.max(...r.map(v => v[0] + v[2])), y1 = Math.max(...r.map(v => v[1] + v[3]));
      const mx = (x1 - x0) * .22, my = (y1 - y0) * .3;
      G = { ...g, k, zone: [x0 - mx, y0 - my, x1 - x0 + 2 * mx, y1 - y0 + 2 * my], v1: g.v1[2] > 0 ? g.v1 : g.v2, seules: r };
    },
    // sources : images ou vidéos à copier, dans l'ordre vitrine, porte
    copie(sources) {
      if (!G) return;
      const [zx, zy, zw, zh] = G.zone, X = FW / zw, Y = FH / zh;
      fx.fillStyle = '#000'; fx.fillRect(0, 0, FW, FH);
      G.seules.forEach((v, i) => {
        const s = sources[G.seules.length == 1 ? 1 : i], b = G.bord;
        fx.fillStyle = '#ffd49a'; fx.fillRect((v[0] - b - zx) * X, (v[1] - b - zy) * Y, (v[2] + 2 * b) * X, (v[3] + 2 * b) * Y);
        if (s) try { fx.drawImage(s, (v[0] - zx) * X, (v[1] - zy) * Y, v[2] * X, v[3] * Y); } catch {}
        fx.globalAlpha = .16; fx.fillStyle = '#ffd49a'; fx.fillRect((v[0] - zx) * X, (v[1] - zy) * Y, v[2] * X, v[3] * Y); fx.globalAlpha = 1;
      });
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fac); gl.generateMipmap(gl.TEXTURE_2D);
    },
    dessine({ nuit, lampe, mur, dalle, peint, heure }) {
      if (!G) return;
      const commun = P => {
        gl.useProgram(P.p); gl.uniform2f(P.u('T'), G.W, G.H); gl.uniform1f(P.u('sol'), G.sol); gl.uniform1f(P.u('hor'), G.hor); gl.uniform1f(P.u('foc'), G.foc);
        gl.uniform4fv(P.u('zone'), G.zone); gl.uniform1f(P.u('lampe'), lampe); gl.uniform1i(P.u('facade'), 0);
      };
      if (nuit > 0) { commun(A); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, 128, 72); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, null); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, recu);
      commun(B); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1i(B.u('chiffres'), 1); gl.uniform1i(B.u('bruit'), 2); gl.uniform1i(B.u('recu'), 3);
      gl.uniform4fv(B.u('v1'), G.v1); gl.uniform4fv(B.u('v2'), G.v2); gl.uniform1f(B.u('ech'), G.k); gl.uniform1f(B.u('bord'), G.bord);
      gl.uniform3fv(B.u('mur'), mur); gl.uniform3fv(B.u('dalle'), dalle); gl.uniform3fv(B.u('peint'), peint); gl.uniform1f(B.u('nuit'), nuit);
      gl.uniform3f(B.u('glyphe'), G.chasse, G.chasse * .46, 0); gl.uniform2f(B.u('pose'), G.pose, G.long);
      gl.uniform1iv(B.u('H[0]') ?? B.u('H'), [heure[0], heure[1], 10, heure[3], heure[4]].map(Number));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}
