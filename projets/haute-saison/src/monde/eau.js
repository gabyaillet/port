// Le lac : reflet des montagnes, transparence, algues quand il souffre, glace l'hiver.
import * as THREE from 'three';
import { U, T, matiere } from './commun.js';
export function creerLac(relief, qualite) {
  const rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 0 }); rt.texture.generateMipmaps = false;
  const uRef = { value: rt.texture }, uRefM = { value: new THREE.Matrix4() };
  const m = matiere({ uniforms: { uRef, uRefM, uH: { value: relief.tH }, uSillages: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0)) } },
    vs: 'out vec3 vP; out vec4 vR; uniform mat4 uRefM; void main(){ vP=position; vR=uRefM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fs: /* glsl */`in vec3 vP; in vec4 vR; uniform sampler2D uRef,uH; uniform vec4 uSillages[6];
float vag(vec2 p){ float t=uTemps; return vn(p*.23+vec2(t*.25,t*.13))*.55+vn(p*.71-vec2(t*.4,-t*.27))*.3+vn(p*1.9+vec2(-t*.6,t*.5))*.15; }
void main(){ float fond=-texture(uH,vP.xz/T+.5).r; if(fond<-.02) discard;
  vec3 V=normalize(cameraPosition-vP); float dist=length(cameraPosition-vP), fin=1.-smoothstep(120.,900.,dist)*.8; float e=.6;
  float h0=vag(vP.xz), hx=vag(vP.xz+vec2(e,0)), hz=vag(vP.xz+vec2(0,e)); vec2 pe=vec2(h0-hx,h0-hz)/e*.34*fin*(1.-uGel);
  float ecume=0.; for(int i=0;i<6;i++){ vec4 s=uSillages[i]; if(s.w<.01) continue; vec2 q=vP.xz-s.xy, d=vec2(cos(s.z),sin(s.z)); float a=-dot(q,d), b=abs(dot(q,vec2(-d.y,d.x))); if(a>-1.&&a<46.){ float v=abs(b-a*.24); ecume+=s.w*exp(-v*v*1.4)*exp(-a*.05)*.75+s.w*exp(-b*b*.9)*exp(-a*.09)*.5; pe+=vec2(-d.y,d.x)*sin(v*3.-uTemps*5.)*exp(-a*.06)*exp(-v*.5)*.12*s.w; } }
  vec3 n=normalize(vec3(pe.x,1.,pe.y)); float fr=.02+.98*pow(1.-max(dot(V,n),0.),5.);
  vec2 ru=vR.xy/vR.w+pe*vec2(.10,.16); vec3 refl=texture(uRef,clamp(ru,vec2(.002),vec2(.998))).rgb;
  float p=uP.z, f=max(fond,0.); vec3 prof=mix(vec3(.010,.105,.115),vec3(.075,.085,.028),smoothstep(.15,.85,p)); vec3 bord=mix(vec3(.10,.33,.29),vec3(.20,.19,.07),smoothstep(.2,.85,p));
  vec3 lum=uCoulSoleil*max(uSoleil.y,0.)*plafond(vP+vec3(0,.5,0))*.42+uCiel*.55; vec3 corps=mix(bord,prof,1.-exp(-f*(.30+p*.8)))*lum;
  // nappes d'algues
  float al=smoothstep(.80-p*.52,1.02-p*.42,fbm(vP.xz*.035+uTemps*.004)+.3*exp(-f*.35))*smoothstep(.22,.5,p); vec3 cal=mix(vec3(.16,.22,.045),vec3(.25,.21,.09),vn(vP.xz*.4))*lum*1.1;
  corps=mix(corps,cal,al*.9); fr*=1.-al*.65; fr*=1.-p*.25;
  vec3 c=mix(corps,refl,clamp(fr*1.15,0.,1.)); vec3 H=normalize(uSoleil+V); float om=plafond(vP+vec3(0,1,0)); c+=uCoulSoleil*pow(max(dot(n,H),0.),420.)*2.2*om*(1.-al);
  c=mix(c,vec3(.8)*lum*1.5,clamp(ecume,0.,.8)*(1.-uGel)); c=mix(c,vec3(.62,.70,.70)*lum,smoothstep(.5,.0,f)*.28*(.5+.5*sin(uTemps*.9+vP.x*.2+fbm(vP.xz*.2)*8.))*(1.-uGel));
  if(uGel>.01){ float cr=fbm(vP.xz*.05), fi=smoothstep(.03,.0,abs(vn(vP.xz*.13+cr*2.)-.5))*.35; vec3 g=mix(vec3(.50,.62,.68),vec3(.88,.92,.96),smoothstep(.35,.62,cr))-fi*.2; g=mix(g,vec3(.60,.58,.50),p*.5); vec3 gl=eclaire(pow(g,vec3(2.2)),vec3(0,1,0),om*ombrePres(vP,vec3(0,1,0)),1.,.1); gl=mix(gl,refl,.12+fr*.35*(1.-smoothstep(.4,.6,cr))); c=mix(c,gl,smoothstep(.25,.6,uGel*1.25-.5*fbm(vP.xz*.02)-.012*f)); }
  sort=sortie(brume(c,vP)); if(uPasse!=0) discard; }` });
  const g = new THREE.PlaneGeometry(720, 340, 24, 12); g.rotateX(-Math.PI / 2); g.translate(-318, 0, 34); const lac = new THREE.Mesh(g, m); lac.matrixAutoUpdate = false;
  const cam = new THREE.PerspectiveCamera(); let k = 0;
  function reflet(r, scene, camera, cacher) {
    const s = r.getDrawingBufferSize(new THREE.Vector2()), f = qualite > 1 ? .5 : .33, w = Math.max(64, s.x * f | 0), h = Math.max(64, s.y * f | 0); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    if (U.uGel.value > .97 || (k++ % (qualite > 1 ? 1 : 2) && k > 3)) return;
    cam.projectionMatrix.copy(camera.projectionMatrix); cam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    // caméra miroir sous l'eau
    const M = new THREE.Matrix4().makeScale(1, -1, 1); cam.matrixAutoUpdate = false; cam.matrixWorldAutoUpdate = false;
    cam.matrixWorld.copy(M).multiply(camera.matrixWorld).multiply(new THREE.Matrix4().makeScale(1, -1, 1)); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    // l'image est à l'endroit pour la carte (deux symétries), il suffit de lire le reflet retourné
    uRefM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    const a = r.getRenderTarget(); lac.visible = false; cacher(false); U.uPasse.value = 2; r.setRenderTarget(rt); r.clear(); r.render(scene, cam); r.setRenderTarget(a); U.uPasse.value = 0; cacher(true); lac.visible = true;
  }
  return { lac, reflet, sillages: m.uniforms.uSillages.value };
}
