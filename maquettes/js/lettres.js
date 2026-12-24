/* La volée de lettres. Une seule grille de caractères, entièrement calculée sur la carte graphique :
   elle est tour à tour une mer de texte, l'image d'un portfolio, une colonne qui tourne,
   la page du prompt, et le voile qui s'ouvre sur le vrai site. */

const GLYPHES=' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~éèàêçùôîûâëïöüÉÈÀÊÇ×−…œ°«»→≥'.padEnd(128).slice(0,128);
const RANG=new Map([...GLYPHES].map((c,i)=>[c,i]));
RANG.set('’',7);RANG.set('–',13);RANG.set('—',13);RANG.set('“',2);RANG.set('”',2);RANG.set('\t',0);RANG.set('\n',0);
const code=c=>RANG.get(c)??14;

const COMMUN=`#version 300 es
precision highp float;precision highp int;
float borne(float x){return clamp(x,0.,1.);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* chaque lettre part à son heure : d est son retard, entre 0 et 1 */
float heure(float t,float d,float e){return clamp(t*(1.+e)-d*e,0.,1.);}
float trouee(vec2 c,vec2 g,float t){vec2 k=(c+.5)/g-.5;float d=clamp(length(k*vec2(1.,g.y/g.x*1.67))*1.1,0.,1.)*.6+hash(c+7.)*.4;return heure(t,d,2.2);}
`;

const SOMMETS=COMMUN+`
uniform vec2 G;            // colonnes, lignes
uniform float T,asp,D;     // temps, largeur sur hauteur, distance de la caméra
uniform vec4 E;            // l'écran : centre, demi-largeur, demi-hauteur
uniform float tete;uniform vec2 I;            // son inclinaison
uniform float passe,mer,page,plein,trou,charge,nait,fin,calme;
uniform vec4 X;            // la place finale quand on entre : centre et demi-tailles
uniform vec4 Q;            // la page : origine, largeur d'un signe, interligne
uniform vec2 QG;           // la page : signes par ligne, lignes
uniform vec3 M[6];         // la souris et ses dernières places
uniform vec3 C0,C1,C2;     // les trois lueurs sur la mer
uniform sampler2D A,B;uniform highp usampler2D KA,KB,KP;
out vec2 vg,vu;flat out float vL,vm,va;flat out uint vk;flat out vec3 vc;flat out float vt;

vec3 ecran(vec2 u){vec2 s=(u-.5)*2.;vec3 p=vec3(s.x*E.z,-s.y*E.w,0.);p.z=.10*E.z*s.x*s.x;
 float a=I.x,b=I.y;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;return p+vec3(E.xy,0.);}

float houle(vec2 p){float t=T*.55;return (sin(p.x*.9+t*1.1+sin(p.y*.5+t*.4)*1.3)*.5+sin(p.y*1.15-t*.9+p.x*.35)*.36+sin((p.x-p.y)*2.1+t*1.3)*.12);}

void main(){
 int id=gl_InstanceID,nx=int(G.x),vi=gl_VertexID;
 vec2 c=vec2(id%nx,id/nx),k=vec2(vi&1,vi>>1),u=(c+k)/G,m=(c+.5)/G;
 float r=hash(c+.5),r2=hash(c+19.7),r3=hash(c+51.3);
 vec2 cote=vec2(k.x-.5,.5-k.y);
 vt=T;
 /* 1. sa place dans l'image */
 vec3 P=ecran(u);
 /* d'abord l'image s'écrit, ensuite seulement les lettres s'en vont ; à l'arrivée, l'inverse */
 float q=heure(borne((passe-.17)/.66),mix(r,m.x,.60),.42);
 float L=smoothstep(0.,.5,heure(passe/.24,mix(r,m.x,.72),1.6))*(1.-smoothstep(.5,1.,heure((passe-.76)/.24,mix(r,m.x,.72),1.6)));
 float mel=smoothstep(.42,.58,q);vm=mel;
 vec3 ca=textureLod(A,m,0.).rgb,cb=textureLod(B,m,0.).rgb;
 vec3 fa=textureLod(A,vec2(.012,.30),0.).rgb,fb=textureLod(B,vec2(.012,.30),0.).rgb;
 float cle=.10+.90*mix(smoothstep(.08,.24,distance(ca,fa)),smoothstep(.08,.24,distance(cb,fb)),mel);
 float vis=1.;vec3 teinte=vec3(-1.);

 /* 2. la colonne qui tourne, entre deux portfolios */
 float w=smoothstep(0.,.40,q)*(1.-smoothstep(.60,1.,q)),fond=1.;
 if(w>0.){
  float et=min(1.,asp*1.4),ry=(1.02+.22*sin(c.y*.13+T*.3))*et,th=(m.x-.5)*6.2832+c.y*.055+(passe-.5)*3.6+T*.05;
  float lw=6.2832*1.02*et/G.x,lh=lw*1.72;
  vec3 ct=vec3(sin(th)*ry,(G.y*.5-c.y-.5)*lh+E.y*.3+(passe-.5)*.9,cos(th)*ry-1.25*et);
  vec3 d=vec3(cos(th),0.,-sin(th));
  vec3 V=ct+d*cote.x*lw*1.02+vec3(0.,cote.y*lw*1.67,0.);
  fond=mix(1.,.10+.90*smoothstep(-1.5,-.35,ct.z),w);
  P=mix(P,V,w);P+=vec3(r2-.5,r3-.5,r-.5)*vec3(.5,.5,.8)*sin(3.1416*w)*.7;
 }
 vis=mix(vis,mix(cle,max(cle,.62),w)*fond,L);

 /* 3. la mer de texte, au début et à la fin */
 if(mer>0.){
  float s=heure(borne((mer-.20)/.80),mix(r,1.-m.y,.6),.55),sw=s*s*(3.-2.*s);
  L=max(L,smoothstep(0.,.5,heure(mer/.26,mix(r,1.-m.y,.72),1.6)));vis=mix(vis,vis*cle,L);
  if(s>0.){
   float px=.112;vec2 sol=vec2((c.x+.5-G.x*.5)*px,1.55-(c.y+.5)*15.5/G.y);
   sol.x+=mod(c.y,2.)*px*.5;
   float h=houle(sol)*(calme>.5?.6:1.);vec3 ct=vec3(sol.x,-.86+h*.13,sol.y);
   float e=.05,hx=(houle(sol+vec2(e,0.))-h)/e*.13,hz=(houle(sol+vec2(0.,e))-h)/e*.13;
   vec3 dr=normalize(vec3(1.,hx,0.)),ha=normalize(vec3(0.,.34-hz,-1.));
   vec3 S=ct+dr*cote.x*px*.96+ha*cote.y*px*1.60;
   vec3 vol=vec3((r2-.5)*.7,.25+r3*.5,(r-.3)*.9)*sin(3.1416*sw);
   P=mix(P,S,sw)+vol*(fin>.5?.7:1.);
   float crete=smoothstep(-.5,.95,h),loin=smoothstep(-13.5,-3.,sol.y);
   vec2 l0=sol-vec2(-2.6+sin(T*.11)*1.2,-3.2+cos(T*.09)),l1=sol-vec2(.8+sin(T*.08+2.)*1.4,-6.5),l2=sol-vec2(3.2+cos(T*.1)*1.1,-3.8+sin(T*.07));
   vec3 lu=C0*exp(-dot(l0,l0)*.16)+C1*exp(-dot(l1,l1)*.10)+C2*exp(-dot(l2,l2)*.15);
   teinte=(vec3(.93,.88,.84)*(.10+.34*crete)+lu*(.35+.9*crete))*loin;
   vis=mix(vis,1.,sw);
   vis*=mix(1.,smoothstep(r*.7,r*.7+.3,nait),sw);
   vL=sw;
  }else vL=0.;
 }else vL=0.;
 float partMer=vL;

 /* 4. la souris : l'image redevient du texte sous elle */
 float so=0.;
 if(mer<1.&&page+plein<=0.){vec3 pm=ecran(m);vec4 z=vec4(pm.xy*D/(D-pm.z),0.,0.);for(int i=0;i<6;i++){float d=distance(z.xy,M[i].xy);so=max(so,M[i].z*(1.-smoothstep(.10,.30,d+(r-.5)*.10)));}
  so*=(1.-w)*(1.-partMer);P.z+=so*.10*(.4+r2);L=max(L,smoothstep(.05,.35,so));vis=mix(vis,max(vis*cle,.0),smoothstep(.05,.35,so));}

 /* passage à l'écran */
 float z=max(D-P.z,.05);vec2 n=P.xy*D/z;n.x/=asp;
 if(D-P.z<.12)vis=0.;
 if(page+plein<=0.)vis*=mix(1.,1.-smoothstep(tete-.07,tete,n.y),smoothstep(0.,.12,max(w,partMer))); // rien ne passe derrière le menu
 uint kk=mel<.5?texelFetch(KA,ivec2(c),0).r:texelFetch(KB,ivec2(c),0).r;

 /* 5. la page du prompt : les lettres vont se ranger en lignes */
 if(page>0.){
  int N=int(G.x*G.y),j=(id*37)%N,pc=int(QG.x);vec2 l=vec2(j%pc,j/pc);
  float s=heure(borne((page-.16)/.84),mix(r2,1.-m.x,.6),.6),sw=s*s*(3.-2.*s);
  bool la=l.y<QG.y;
  vec2 ct=Q.xy+vec2((l.x+.5)*Q.z,-(l.y+.5)*Q.w);
  vec2 cible=la?ct+cote*vec2(Q.z,Q.z*asp*1.6667):n+vec2(r-.5,r2-.5)*.5;
  n=mix(n,cible,sw)+vec2(r3-.5,r-.5)*vec2(.22,.30)*sin(3.1416*sw);
  L=max(L,smoothstep(0.,.5,heure(page/.3,mix(r,1.-m.x,.7),1.5)));vis=mix(mix(vis,vis*cle,L),la?1.:0.,sw);
  teinte=mix(max(textureLod(A,m,0.).rgb,.12),vec3(.91,.87,.83),sw);
  if(s>.45)kk=la?texelFetch(KP,ivec2(j%nx,j/nx),0).r:0u;
 }

 /* 6. on entre : l'image remplit la fenêtre, attend, puis s'ouvre lettre par lettre */
 if(plein>0.){
  float sw=smoothstep(0.,1.,heure(plein,length(u-.5)*.9,.5));
  vec2 pl=X.xy+(u-.5)*2.*vec2(X.z,-X.w);
  n=mix(n,pl,sw);
  float ch=smoothstep(r*.6,r*.6+.4,charge);L=max(L,ch);vis=mix(vis,mix(1.,max(cle,.30),ch),1.);
  if(ch>.5)kk=uint(33.+floor(hash(c+floor(T*(3.+r*5.)+r2*9.))*92.));
  if(trou>0.){float o=trouee(c,G,trou);L=max(L,smoothstep(0.,.25,o));vis*=1.-smoothstep(.45,1.,o);}
 }

 vL=L;vk=kk;vu=u;vg=k;va=vis;vc=teinte;
 if(teinte.x>=0.&&page<=0.&&partMer<1.){vc=mix(max(mix(ca,cb,mel),.05),teinte,partMer);}
 gl_Position=vis<.004?vec4(9.,9.,9.,1.):vec4(n,0.,1.);
}`;

const COULEUR=COMMUN+`
in vec2 vg,vu;flat in float vL,vm,va;flat in uint vk;flat in vec3 vc;flat in float vt;
uniform sampler2D A,B,F;out vec4 o;
void main(){
 vec3 c=vm<=0.?texture(A,vu).rgb:vm>=1.?texture(B,vu).rgb:mix(texture(A,vu).rgb,texture(B,vu).rgb,vm);
 float a=1.;
 if(vL>0.){
  vec2 cel=vec2(float(vk&15u),float(vk>>4));vec2 p=(cel+vg)/vec2(16.,8.);
  float g=textureGrad(F,p,dFdx(vg)/vec2(20.,10.),dFdy(vg)/vec2(20.,10.)).r;
  g=min(1.,g*1.18);a=mix(1.,g,vL);
  vec3 l=c;if(vc.x>=0.)l=vc;else{float y=dot(l,vec3(.3,.6,.1));l=l*(1.35+.5*(1.-y))+.07*(1.-y);}c=mix(c,l,vL);
 }
 a*=va;o=vec4(c*a,a);
}`;

const FOND_S=`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}`;
const FOND=COMMUN+`
uniform vec2 R,G;uniform vec3 nuit;uniform vec4 X;uniform float sol,trou,sm;uniform sampler2D H;out vec4 o;
void main(){vec2 v=gl_FragCoord.xy/R;float g=hash(gl_FragCoord.xy);
 vec3 c=nuit;
 /* la lumière que l'image jette autour d'elle */
 vec3 l=vec3(0.);for(int i=0;i<8;i++){float a=(float(i)+g*.5)*2.399,d=.035+.032*float(i);l+=textureLod(H,v+vec2(cos(a)*R.y/R.x,sin(a))*d,4.2).rgb;}
 c+=l/8.*.20;
 /* le sol la reflète, de plus en plus flou */
 float y=sol-v.y;if(y>0.&&sm<1.){vec3 r=vec3(0.);float b=y*.16+.004;for(int i=0;i<6;i++){float a=(float(i)+g)*1.047;r+=textureLod(H,vec2(v.x,sol+y)+vec2(cos(a)*R.y/R.x,sin(a)*1.6)*b,1.2+y*9.).rgb;}
  c+=r/6.*.30*exp(-y*7.5)*(1.-sm);}
 c+=(g-.5)/170.;
 float a=1.;
 if(trou>0.){vec2 n=(v*2.-1.-X.xy)/X.zw;vec2 ce=floor((vec2(n.x,-n.y)*.5+.5)*G);a=1.-smoothstep(.30,.75,trouee(ce,G,trou));}
 o=vec4(c*a,a);}`;

export function creeLettres(cv,{tel,calme}){
 const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'});
 if(!gl)return null;
 const prog=(s,f)=>{const p=gl.createProgram();for(const[t,x]of[[gl.VERTEX_SHADER,s],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);gl.attachShader(p,o)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n'));
  const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k)}return{p,u}};
 const L=prog(SOMMETS,COULEUR),S=prog(FOND_S,FOND);
 gl.bindVertexArray(gl.createVertexArray());gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const cols=tel?64:168,ligs=tel?83:63,N=cols*ligs;
 const tex=(min,mag=min,type=gl.TEXTURE_2D)=>{const t=gl.createTexture();gl.bindTexture(type,t);gl.texParameteri(type,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(type,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(type,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(type,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};

 /* la casse : tous les caractères dans une image */
 const fonte=tex(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);
 {const cw=96,ch=160,c=document.createElement('canvas');c.width=cw*16;c.height=ch*8;const x=c.getContext('2d',{willReadFrequently:false});
  x.font='600 100px Martian';const av=x.measureText('M').width,t=100*cw/av*.94;x.font=`600 ${t}px Martian`;x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.fillRect(0,0,0,0);
  [...GLYPHES].forEach((g,i)=>x.fillText(g,(i%16+.5)*cw,((i>>4)+.5)*ch+t*.34));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D)}

 const carte=()=>{const t=tex(gl.NEAREST);return t};
 const poseCarte=(t,d)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8UI,cols,ligs,0,gl.RED_INTEGER,gl.UNSIGNED_BYTE,d)};
 const depuisTexte=s=>{const l=[...s.replace(/\s+/g,' ')],d=new Uint8Array(N);for(let i=0;i<N;i++){const k=code(l[i%l.length]);d[i]=k||(i*7)%5==0?k:16+(i*31)%80}return d};
 const page=carte();poseCarte(page,new Uint8Array(N));

 const images=[];
 const image=()=>{const o={t:tex(gl.LINEAR),k:carte(),w:0};gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([18,14,18,255]));poseCarte(o.k,depuisTexte('à la lettre '));images.push(o);return o};
 const poseImage=(o,src)=>{gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src)};

 /* une copie minuscule de l'image, pour la lumière et le reflet */
 const hw=tel?96:256,hh=tel?192:160,halo=tex(gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);gl.texStorage2D(gl.TEXTURE_2D,6,gl.RGBA8,hw,hh);
 const fbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,halo,0);

 const D=1/Math.tan(18*Math.PI/180);
 const lie=(i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)};
 function dessine(e){
  const u=L.u,W=cv.width,H=cv.height,asp=W/H;
  gl.useProgram(L.p);
  gl.uniform2f(u.G,cols,ligs);gl.uniform1f(u.T,calme?4:e.T);gl.uniform1f(u.asp,asp);gl.uniform1f(u.D,D);gl.uniform4fv(u.E,e.E);gl.uniform2fv(u.I,e.I);
  for(const k of['passe','mer','page','plein','trou','charge','nait','fin'])gl.uniform1f(u[k],e[k]);gl.uniform1f(u.tete,e.tete);gl.uniform1f(u.calme,calme?1:0);
  gl.uniform4fv(u.X,e.X);gl.uniform4fv(u.Q,e.Q);gl.uniform2fv(u.QG,e.QG);gl.uniform3fv(u.M,e.M);gl.uniform3fv(u.C0,e.lueurs[0]);gl.uniform3fv(u.C1,e.lueurs[1]);gl.uniform3fv(u.C2,e.lueurs[2]);
  lie(0,e.a.t);lie(1,e.b.t);lie(2,fonte);lie(3,e.a.k);lie(4,e.b.k);lie(5,page);
  gl.uniform1i(u.A,0);gl.uniform1i(u.B,1);gl.uniform1i(u.F,2);gl.uniform1i(u.KA,3);gl.uniform1i(u.KB,4);gl.uniform1i(u.KP,5);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,hw,hh);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);
  const s=S.u;gl.useProgram(S.p);lie(6,halo);gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(s.H,6);gl.uniform2f(s.R,W,H);gl.uniform2f(s.G,cols,ligs);gl.uniform3fv(s.nuit,e.nuit);gl.uniform4fv(s.X,e.X);gl.uniform1f(s.trou,e.trou);gl.uniform1f(s.sm,Math.min(1,e.mer+e.page+e.plein));
  gl.uniform1f(s.sol,(e.E[1]-e.E[3])*.5+.5-.012);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,3);
  gl.enable(gl.BLEND);gl.useProgram(L.p);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N);
 }
 return{gl,cols,ligs,D,image,poseImage,dessine,
  posePrompt:(o,s)=>poseCarte(o.k,depuisTexte(s)),
  posePage(lignes,pc){const d=new Uint8Array(N);lignes.forEach((l,y)=>{[...l].slice(0,pc).forEach((c,x)=>{const i=y*pc+x;if(i<N)d[i]=code(c)})});poseCarte(page,d)}};
}
