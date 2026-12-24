/* Le rendu, en WebGL 2 sans bibliothèque : soleil et ombres nettes, lumière indirecte précalculée,
   bille rouge qui éclaire ce qu'elle touche, sol qui reflète la nuit. */
import{LETTRES,REPERES,SOLEIL,RAYON}from'./monde.js?v=1';
const NX=54,NY=24,NZ=62,ORI=[-12.3,-1.4,-22],PAS=.46;
const n3=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const SOL=n3(SOLEIL);
export const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
export const vue=(p,c)=>{const z=n3(p.map((v,k)=>v-c[k])),x=n3(cx([0,1,0],z)),y=cx(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,p),-dot(y,p),-dot(z,p),1])};
export const persp=(f,a,n,l,dy=0)=>{const t=1/Math.tan(f*Math.PI/360);return new Float32Array([t/a,0,0,0,0,t,0,0,0,-dy,(l+n)/(n-l),-1,0,0,2*l*n/(n-l),0])};

const LUM=`
const vec3 SOL=vec3(${SOL.map(v=>v.toFixed(5))});
uniform highp sampler3D S0,S1;uniform highp sampler2DShadow OMB;uniform mat4 uOmb;uniform vec4 uB;uniform float nuit;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* ciel et rebond : premiers harmoniques, lus dans deux volumes */
vec2 sondes(vec3 p,vec3 n){vec3 t=(p+n*.36-vec3(${ORI.map(v=>v.toFixed(2))}))/(${PAS.toFixed(3)}*vec3(${NX}.,${NY}.,${NZ}.));t=clamp(t,.012,.988);vec4 a=texture(S0,t),b=texture(S1,t);
 return max(vec2(a.x+2.*dot(a.yzw-.5,n),b.x+2.*dot(b.yzw-.5,n)),vec2(.0));}
float soleil(vec3 p,vec3 n){vec4 q=uOmb*vec4(p+n*.03,1.);vec3 s=q.xyz*.5+.5;if(any(greaterThan(abs(s-.5),vec3(.5))))return 1.;s.z-=.0007;float o=0.;vec2 e=vec2(1./1536.);
 for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)-.5,float(i>>1)-.5);o+=texture(OMB,vec3(s.xy+d*e*1.1,s.z));}o*=.25;
 vec3 v=uB.xyz-p;float k=dot(v,SOL);if(k>0.)o*=smoothstep(uB.w-.05-.03*k,uB.w+.03+.05*k,length(v-SOL*k));return o;}
vec3 tonal(vec3 c){c*=1.06;return pow(clamp(c/(1.+max(c-.72,0.)*.55),0.,1.),vec3(.4545));}
const vec3 ROUGE=vec3(.86,.012,.006);
vec3 lueur(vec3 p,vec3 n){vec3 v=uB.xyz-p;float d2=dot(v,v),d=sqrt(d2);float f=uB.w*uB.w/max(d2,uB.w*uB.w*.9);return ROUGE*f*max(0.,.22+.78*dot(n,v/d))*mix(.95,2.6,nuit);}
float cache(vec3 p,vec3 n){vec3 v=uB.xyz-p;float d=length(v);return 1.-.85*max(0.,dot(n,v/d))*uB.w*uB.w/max(d*d,uB.w*uB.w);}
`;
const TETE=`#version 300 es
precision highp float;precision highp int;precision highp sampler3D;precision highp sampler2DShadow;
`;
const VS=TETE+`layout(location=0) in vec3 p;layout(location=1) in vec4 n;uniform mat4 VP;uniform vec4 uO;out vec3 vp,vn;flat out float vm;
void main(){vp=p;vn=n.xyz;vm=n.w;gl_Position=VP*vec4(p*uO.w+uO.xyz,1.);}`;
const FS=TETE+LUM+`in vec3 vp,vn;flat in float vm;uniform float plat,brume;uniform vec3 uC,fond;uniform vec4 uO;uniform float uS;uniform vec4 Pp[3];uniform vec4 Pd;uniform float Pn;uniform sampler2D I0,I1,I2;uniform float uD;out vec4 o;
float grise(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 n=normalize(vn);float m=floor(vm*255.+.5);vec3 oe=(uC-uO.xyz)/uO.w-vp;float de=length(oe);vec3 V=oe/de;
 bool lettre=m>2.5,noir=m>.5&&m<2.5;float ld=length(vp.xz+vec2(0.,1.3));if(!lettre&&plat>0.&&ld>uD)discard;bool dalle=m<.5&&n.y>.9&&abs(vp.y)<.02;
 float alb=noir?mix(.022,m>1.5?.17:.05,nuit):mix(.86,lettre?.88:.028,nuit);
 if(dalle){vec2 g=abs(fract(vp.xz/3.+vec2(.5,.0))-.5)*3.,w=fwidth(vp.xz)*.8+.008;float j=1.-min(smoothstep(0.,w.x+.006,g.x),smoothstep(0.,w.y+.006,g.y));alb*=1.-.22*j*exp(-de*.018);}
 vec2 s=sondes(vp,n);float ca=cache(vp,n);float nl=dot(n,SOL),so=nl>0.?soleil(vp,n)*nl:0.;
 float kc=mix(.80,.17,nuit),ks=mix(.60,.92,nuit);
 vec3 c=vec3(alb*(s.x*kc*ca+so*ks+s.y*ks*mix(.9,.35,nuit)*ca));
 c+=lueur(vp,n)*max(alb,.10)*mix(.55,1.1,nuit);
 /* sol verni : panneaux et bille s'y reflètent */
 if(dalle||(!noir&&nuit>0.&&n.y>.5)){vec3 r=reflect(-V,n);float fr=.03+.97*pow(1.-max(dot(n,V),0.),5.);float ref=0.;vec3 rc=vec3(0.);
  if(dalle)for(int i=0;i<3;i++){if(float(i)>=Pn)break;vec4 q=Pp[i];vec3 N=vec3(sin(q.w),0.,cos(q.w)),X=vec3(N.z,0.,-N.x);float dn=dot(r,N);if(dn>-.01)continue;float t=dot(q.xyz-vp,N)/dn;if(t<0.)continue;vec3 h=vp+r*t-q.xyz;vec2 uv=vec2(dot(h,X)/Pd.x+.5,.5-(h.y)/Pd.y);vec2 b=smoothstep(vec2(-.02*t-.01),vec2(.02*t+.01),uv)*smoothstep(vec2(-.02*t-.01),vec2(.02*t+.01),1.-uv);
   float L=1.5+t*.55;float g=i==0?grise(textureLod(I0,uv,L).rgb):i==1?grise(textureLod(I1,uv,L).rgb):grise(textureLod(I2,uv,L).rgb);rc+=g*g*b.x*b.y*exp(-t*.16);}
  vec3 bo=uB.xyz-vp;float tb=dot(bo,r);if(tb>0.){float db=length(bo-r*tb);rc=mix(rc,ROUGE*.75,1.-smoothstep(uB.w*.86,uB.w*1.06,db));}
  vec3 hh=normalize(SOL+V);float sp=pow(max(dot(n,hh),0.),90.)*so;
  c+=rc*mix(fr*.9,.10+fr,nuit)+sp*nuit*.10;}
 float br=1.-exp(-pow(length(uC-(vp*uO.w+uO.xyz))/(uS*brume),2.2));if(vp.y<-1.2&&m<.5)br=max(br,smoothstep(-2.,-26.,vp.y));
 vec3 e=mix(tonal(c),fond,br);
 e+=(hash(gl_FragCoord.xy)-.5)*.014;
 vec3 pl=lettre&&n.z>.93&&vp.z>-.3?vec3(.043):fond;e=mix(e,pl,plat);if(!lettre&&plat>0.)e=mix(e,fond,smoothstep(uD-2.5,uD,ld));o=vec4(e,1.);}`;
const VSO=TETE+`layout(location=0) in vec3 p;uniform mat4 M;void main(){gl_Position=M*vec4(p,1.);}`;
const FSO=TETE+`void main(){}`;
/* la bille : laque rouge, une fine bande blanche pour la voir rouler */
const VSB=TETE+LUM+`uniform mat4 VP;uniform vec4 uO;out vec3 vn,vp;flat out vec4 eclat;
void main(){int i=gl_VertexID;const int U=56,W=36;int q=i/6,r=i%6;ivec2 c=ivec2(q%U,q/U)+ivec2[6](ivec2(0,0),ivec2(0,1),ivec2(1,0),ivec2(1,0),ivec2(0,1),ivec2(1,1))[r];
 float a=float(c.x)/float(U)*6.283185,b=float(c.y)/float(W)*3.141593;vn=vec3(cos(a)*sin(b),cos(b),sin(a)*sin(b));vp=uB.xyz+vn*uB.w;
 vec4 z=uOmb*vec4(uB.xyz+SOL*uB.w*1.02,1.);vec3 s=z.xyz*.5+.5;float o=0.;if(any(greaterThan(abs(s-.5),vec3(.49))))o=1.;else{for(int k=0;k<9;k++)o+=texture(OMB,vec3(s.xy+vec2(k%3-1,k/3-1)*.004,s.z-.002));o/=9.;}
 vec3 pt=uB.xyz;eclat=vec4(o,sondes(pt,vec3(0.,1.,0.)*uB.w).x,sondes(pt,vec3(0.,-1.,0.)).x,0.);gl_Position=VP*vec4(vp*uO.w+uO.xyz,1.);}`;
const FSB=TETE+LUM+`in vec3 vn,vp;flat in vec4 eclat;uniform mat3 uR;uniform vec3 uC;uniform vec4 uO;uniform float plat;uniform vec3 fond;out vec4 o;
void main(){vec3 n=normalize(vn),V=normalize((uC-uO.xyz)/uO.w-vp);vec3 q=n*uR;float w=fwidth(q.y);float bande=1.-smoothstep(.055,.055+w*1.5,abs(q.y-.0));
 vec3 alb=mix(ROUGE,vec3(.85),bande);float nl=max(dot(n,SOL),0.);float am=mix(eclat.z*.6,eclat.y,.5+.5*n.y);
 vec3 c=alb*(am*mix(.85,.34,nuit)+nl*eclat.x*mix(.85,1.15,nuit)+mix(.0,.14,nuit));
 vec3 r=reflect(-V,n);float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.);
 float cie=mix(.95,.05,nuit)*eclat.y*1.1,ter=mix(.55,.02,nuit);float env=mix(ter,cie,smoothstep(-.06,.10,r.y));
 vec3 bx=normalize(vec3(-.55,.62,.55)),X=normalize(cross(bx,vec3(0.,1.,0.))),Y=cross(X,bx);vec2 h=vec2(dot(r,X),dot(r,Y))/max(dot(r,bx),.01);float sb=dot(r,bx)>0.?smoothstep(.34,.28,abs(h.x))*smoothstep(.22,.17,abs(h.y)):0.;
 c+=env*fr+sb*(.05+fr)*mix(7.,5.,nuit)*max(eclat.x,.35);
 vec3 e=tonal(c);e=mix(e,vec3(.945,.105,.05),plat);o=vec4(e,1.);}`;
/* les panneaux : noir et blanc, la couleur revient en cercle */
const VSP=TETE+`uniform mat4 VP;uniform vec4 uO,uP;uniform vec2 uT;out vec2 uv;out vec3 vw;void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1);uv=vec2(k.x,1.-k.y);vec2 q=(k-.5)*uT;vec3 p=uP.xyz+vec3(cos(uP.w)*q.x,q.y,-sin(uP.w)*q.x);vw=p;gl_Position=VP*vec4(p*uO.w+uO.xyz,1.);}`;
const FSP=TETE+LUM+`in vec2 uv;in vec3 vw;uniform vec4 uO,uP;uniform sampler2D I,J;uniform vec3 uK,uC,fond;uniform vec2 uT;uniform float mel,brume,uS,plat,uD;out vec4 o;
void main(){if(plat>0.&&length(vw.xz+vec2(0.,1.3))>uD)discard;vec3 c=texture(I,uv,-.4).rgb;if(mel>0.)c=mix(c,texture(J,uv).rgb,mel);float g=dot(c,vec3(.3,.59,.11));g=smoothstep(-.02,1.02,g);
 float d=length((uv-uK.xy)*uT);float k=1.-smoothstep(uK.z-.05-.12*uK.z*0.,uK.z,d);k*=step(.001,uK.z);
 float bord=k*smoothstep(uK.z-.10,uK.z-.03,d);
 vec3 e=mix(vec3(g),c,k);vec3 n=vec3(sin(uP.w),0.,cos(uP.w));float a=cache(vw,n);e*=mix(1.,a,.7);e+=lueur(vw,n)*.22;e=mix(e*.96,pow(e,vec3(.86))*.99,nuit);
 float br=1.-exp(-pow(length(uC-(vw*uO.w+uO.xyz))/(uS*brume),2.2));e=mix(e,fond,br*mix(1.,.65,nuit));e+=(hash(gl_FragCoord.xy)-.5)*.010;o=vec4(mix(e,fond,plat),1.);}`;

export async function creeRendu(cv,suffixe,etape){
 const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,x]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(t);gl.shaderSource(s,x);gl.compileShader(s);gl.attachShader(p,s)}gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n'));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k)}return{p,u}};
 const A=prog(VS,FS),O=prog(VSO,FSO),B=prog(VSB,FSB),P=prog(VSP,FSP);
 const vide=gl.createVertexArray();
 const ouvre=async i=>{const r=await fetch(`monde/${LETTRES[i].toLowerCase()}${suffixe}.bin?v=3`);if(!r.ok)throw new Error('monde '+r.status);const b=new Uint8Array(await r.arrayBuffer());
  return b[0]==31&&b[1]==139?new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):b};
 let faits=0;const bruts=await Promise.all(REPERES.map((_,i)=>ouvre(i).then(b=>{etape&&etape(++faits/6);return b})));
 /* ombres : une carte par lettre, dessinée une seule fois */
 const TO=1536,fbo=gl.createFramebuffer();const lv=vue(SOL.map(v=>v*30).map((v,k)=>v+[0,1,-8][k]),[0,1,-8]);
 const ext=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const x of[-11.4,11.4])for(const y of[-2.4,7.4])for(const z of[-21.6,6.6])for(let k=0;k<3;k++){const v=lv[k]*x+lv[4+k]*y+lv[8+k]*z+lv[12+k];ext[k]=Math.min(ext[k],v);ext[k+3]=Math.max(ext[k+3],v)}
 const or=new Float32Array(16);for(let k=0;k<2;k++){or[k*5]=2/(ext[k+3]-ext[k]);or[12+k]=-(ext[k+3]+ext[k])/(ext[k+3]-ext[k])}or[10]=-2/(ext[5]-ext[2]);or[14]=(ext[5]+ext[2])/(ext[5]-ext[2]);or[15]=1;const MO=mul(or,lv);
 gl.enable(gl.DEPTH_TEST);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 const L=bruts.map((b,i)=>{const d=new DataView(b.buffer,b.byteOffset),nv=d.getUint32(0,true),ni=d.getUint32(4,true);const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,b.subarray(8,8+nv*16),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(1);
  /* normale signée et matière non signée dans le même mot */
  const nm=new Uint8Array(nv*4);for(let k=0;k<nv;k++){for(let a=0;a<3;a++)nm[k*4+a]=b[8+k*16+12+a];nm[k*4+3]=b[8+k*16+15]}
  const nf=new Float32Array(nv*4);const di=new Int8Array(nm.buffer);for(let k=0;k<nv;k++){for(let a=0;a<3;a++)nf[k*4+a]=di[k*4+a]/127;nf[k*4+3]=nm[k*4+3]/255}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,nf,gl.STATIC_DRAW);gl.vertexAttribPointer(1,4,gl.FLOAT,false,16,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,b.slice(8+nv*16,8+nv*16+ni*4),gl.STATIC_DRAW);gl.bindVertexArray(null);
  const so=b.subarray(8+nv*16+ni*4),n=NX*NY*NZ,vol=[new Uint8Array(n*4),new Uint8Array(n*4)];for(let k=0;k<8;k++){let a=0;const V=vol[k>>2];for(let c=0;c<n;c++){a=(a+so[k*n+c])&255;V[c*4+(k&3)]=a}}
  const sondes=vol.map(v=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,t);gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA8,NX,NY,NZ,0,gl.RGBA,gl.UNSIGNED_BYTE,v);for(const e of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_3D,e,gl.LINEAR);for(const e of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,e,gl.CLAMP_TO_EDGE);return t});
  const omb=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,omb);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT16,TO,TO,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);for(const e of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,e,gl.LINEAR);for(const e of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,e,gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,omb,0);gl.drawBuffers([gl.NONE]);gl.viewport(0,0,TO,TO);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(O.p);gl.uniformMatrix4fv(O.u.M,false,MO);gl.bindVertexArray(vao);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.drawElements(gl.TRIANGLES,ni,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
  return{vao,ni,sondes,omb,o:[...REPERES[i].o,REPERES[i].s]}});
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 const texture=(c=[205,205,203])=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([...c,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 const pose=(t,src,mip)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(aniso)gl.texParameteri(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4)}};
 const neutre=texture();
 const lie=(u,i,t,k=gl.TEXTURE_2D)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(k,t);if(u)gl.uniform1i(u,i)};
 function commun(Q,l,e,b){const u=Q.u;gl.useProgram(Q.p);gl.uniformMatrix4fv(u.VP,false,e.VP);gl.uniform4fv(u.uO,l.o);gl.uniform4fv(u.uB,b);gl.uniform1f(u.nuit,e.nuit);gl.uniform1f(u.plat,e.plat);if(u.uD)gl.uniform1f(u.uD,Math.pow(1-e.plat,1.5)*36);gl.uniform3fv(u.uC,e.oeil);gl.uniform3fv(u.fond,e.fond);if(u.brume){gl.uniform1f(u.brume,e.brume);gl.uniform1f(u.uS,e.s)}
  if(u.S0){lie(u.S0,0,l.sondes[0],gl.TEXTURE_3D);lie(u.S1,1,l.sondes[1],gl.TEXTURE_3D)}if(u.OMB){lie(u.OMB,2,l.omb);gl.uniformMatrix4fv(u.uOmb,false,MO)}}
 /* pan : par lettre, liste de {x,y,z,a,W,H,t,j,mel,k} */
 function dessine(e){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...e.fond,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  L.forEach((l,i)=>{if(e.voir&&!e.voir[i])return;const b=[0,1,2].map(k=>(e.bille[k]-l.o[k])/l.o[3]);b.push(RAYON*e.bs/l.o[3]);const pan=e.pan[i]||[];
   commun(A,l,e,b);const u=A.u;gl.uniform1f(u.Pn,pan.length);if(pan.length){const q=new Float32Array(12);pan.forEach((p,k)=>q.set([p.x,p.y,p.z,p.a],k*4));gl.uniform4fv(u.Pp,q);gl.uniform4f(u.Pd,pan[0].W,pan[0].H,0,0)}
   for(let k=0;k<3;k++)lie(u['I'+k],3+k,pan[k]?pan[k].t:neutre);gl.enable(gl.CULL_FACE);gl.bindVertexArray(l.vao);gl.drawElements(gl.TRIANGLES,l.ni,gl.UNSIGNED_INT,0);gl.disable(gl.CULL_FACE);
   if(e.plat<1&&pan.length){commun(P,l,e,b);gl.bindVertexArray(vide);const w=P.u;for(const p of pan){gl.uniform4f(w.uP,p.x,p.y,p.z,p.a);gl.uniform2f(w.uT,p.W,p.H);gl.uniform1f(w.mel,p.mel||0);gl.uniform3fv(w.uK,p.k||[0,0,0]);lie(w.I,3,p.t);lie(w.J,4,p.j||p.t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}});
  const l=L[e.bi],b=[0,1,2].map(k=>(e.bille[k]-l.o[k])/l.o[3]);b.push(RAYON*e.bs/l.o[3]);commun(B,l,e,b);gl.uniformMatrix3fv(B.u.uR,false,e.rot);gl.uniform1f(B.u.plat,Math.max(e.plat,e.rougi||0));gl.bindVertexArray(vide);gl.drawArrays(gl.TRIANGLES,0,56*36*6)}
 /* de quelle clarté est le décor derrière un texte ? (lecture différée, sans bloquer la carte graphique) */
 const lus={};function clarte(cle,x,y,w,fait){let l=lus[cle]||(lus[cle]={b:gl.createBuffer(),n:0});if(l.f){const s=gl.clientWaitSync(l.f,0,0);if(s==gl.TIMEOUT_EXPIRED)return;gl.deleteSync(l.f);l.f=null;const d=new Uint8Array(l.w*4);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,l.b);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,d);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);let v=0;for(let k=0;k<d.length;k+=4)v+=d[k+1];fait(v/l.w/255)}
  w=Math.max(1,Math.round(w));l.w=w;gl.bindBuffer(gl.PIXEL_PACK_BUFFER,l.b);gl.bufferData(gl.PIXEL_PACK_BUFFER,w*4,gl.STREAM_READ);gl.readPixels(Math.round(x),Math.round(y),w,1,gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);l.f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()}
 return{gl,dessine,texture,pose,clarte}}
