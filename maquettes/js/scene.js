// Portant : le convoyeur, les tissus, la toile qui se tisse, le rideau.
import * as T from '../vendor/three.module.min.js';
import { Cloth } from './cloth.js';

export const INK = '#2a1420', BG = '#b9cdb4', RED = '#f0441c';
const RY = 2.62, PITCH = 1.98, TOILE = new T.Vector3(17, 0, .6), TW = 3.2, TH = 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const small = () => innerWidth < 760;

/* ---------- le rail : polygone à coins arrondis, paramétré en mètres ---------- */
function makeRail() {
  const P = [[6.15, 0], [6.15, -2.3], [-5, -2.3], [-5, -4.6], [6.15, -4.6], [6.15, -6.9], [-7.4, -6.9], [-7.4, 0]], R = 1.14, pts = [];
  P.forEach((p, i) => {
    const a = P[(i + 7) % 8], b = P[(i + 1) % 8];
    const u = [Math.sign(p[0] - a[0]), Math.sign(p[1] - a[1])], v = [Math.sign(b[0] - p[0]), Math.sign(b[1] - p[1])];
    const c = [p[0] - u[0] * R + v[0] * R, p[1] - u[1] * R + v[1] * R];
    for (let k = 0; k <= 24; k++) { const t = k / 24 * Math.PI / 2; pts.push([c[0] - v[0] * R * Math.cos(t) + u[0] * R * Math.sin(t), c[1] - v[1] * R * Math.cos(t) + u[1] * R * Math.sin(t)]); }
  });
  const n = pts.length, acc = [0];
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; acc.push(acc[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = acc[n];
  const at = (s, o) => {
    s = ((s % L) + L) % L; let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; acc[m] <= s ? lo = m : hi = m; }
    const a = pts[lo], b = pts[(lo + 1) % n], d = acc[lo + 1] - acc[lo] || 1, t = (s - acc[lo]) / d;
    o.x = lerp(a[0], b[0], t); o.z = lerp(a[1], b[1], t); return o;
  };
  // abscisse du centre de la rangée de devant (x = 0, z = 0)
  let s0 = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; if (a[1] > -.01 && b[1] > -.01 && a[0] <= 0 && b[0] > 0) s0 = acc[i] - a[0]; }
  return { L, at, s0 };
}

/* ---------- matière des tissus ---------- */
const WEAVE = `
  vec2 thr = vMapUv * uSize * 150.;
  float wf = 1. - smoothstep(.25, .8, max(fwidth(thr.x), fwidth(thr.y)));
  float over = step(.5, fract((floor(thr.x) + floor(thr.y)) * .5));
  vec2 fr = abs(fract(thr) - .5) * 2.;
  float grain = mix(1. - fr.x * fr.x * .5, 1. - fr.y * fr.y * .5, over);
  diffuseColor.rgb *= mix(1., .86 + .2 * grain, wf * .75);`;
function clothMaterial(w, h, map, lining) {
  const m = new T.MeshStandardMaterial({ map, roughness: .95, side: T.DoubleSide, toneMapped: false });
  m.userData.u = { uSize: { value: new T.Vector2(w, h) }, uBack: { value: map }, uHas: { value: 0 }, uLin: { value: new T.Color(lining) } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.u);
    s.fragmentShader = 'uniform vec2 uSize; uniform sampler2D uBack; uniform float uHas; uniform vec3 uLin;\n' + s.fragmentShader.replace('#include <map_fragment>', `
      vec3 face = texture2D(map, vMapUv).rgb;
      vec3 dos = mix(mix(uLin, uLin * (.35 + face), .3), texture2D(uBack, vec2(1. - vMapUv.x, vMapUv.y)).rgb, uHas);
      vec3 col = gl_FrontFacing ? face : dos;
      vec2 e = vMapUv * uSize; vec2 b = min(e, uSize - e);
      float ed = min(b.x, b.y), aa = fwidth(ed);
      float run = b.x < b.y ? e.y : e.x;
      float st = (1. - smoothstep(.0014, .0014 + aa * 1.2, abs(ed - .017))) * step(.42, fract(run * 62.)) * (1. - smoothstep(.002, .006, aa));
      col = mix(col, mix(vec3(.93,.9,.82), vec3(.16,.08,.12), step(.45, dot(col, vec3(.33)))), st * .55);
      col *= mix(.8, 1., smoothstep(0., .02, ed));
      diffuseColor.rgb = col;` + WEAVE);
  };
  return m;
}

export class Scene {
  constructor(canvas, items) {
    this.items = items; this.n = items.length;
    this.mob = small();
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setClearColor(0, 0); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.autoClear = false;
    this.dpr = Math.min(devicePixelRatio || 1, this.mob ? 1.6 : 1.75); this.slow = 0;
    const sc = this.sc = new T.Scene(); this.fog = sc.fog = new T.Fog(BG, 8, 19);
    this.cam = new T.PerspectiveCamera(30, 1, .1, 60);
    this.st = { k: -7, kT: -1.3, cue: null, open: 0, openT: 0, sel: -1, flip: 0, flipT: 0, weave: 0, weaveT: 0, text: 0, textT: 0 };
    this.lights(); this.buildRail(); this.buildGarments(); this.buildToile(); this.buildCurtain();
    this.ptr = { x: 0, y: 0, vx: 0, vy: 0, on: false, sx: 0, sy: 0 }; this.time = 0; this.acc = 0;
    this.ray = new T.Raycaster(); this.tm = new T.Matrix4(); this.tv = new T.Vector3(); this.tr = { o: new T.Vector3(), d: new T.Vector3() };
    this.camP = new T.Vector3(); this.camT = new T.Vector3(); this.cueNow = null;
    this.resize();
  }
  lights() {
    const sc = this.sc;
    this.hemi = new T.HemisphereLight('#ffffff', '#dfe6da', 1.75); sc.add(this.hemi);
    const d = this.sun = new T.DirectionalLight('#fff8ee', 1.75); d.castShadow = true; const s = d.shadow;
    s.mapSize.setScalar(this.mob ? 1024 : 2048); s.camera.left = -7; s.camera.right = 7; s.camera.top = 6; s.camera.bottom = -5; s.camera.near = 1; s.camera.far = 24; s.bias = -.004; s.normalBias = 0; s.radius = 5;
    sc.add(d, d.target);
    const floor = new T.Mesh(new T.PlaneGeometry(70, 40), new T.ShadowMaterial({ color: '#33503f', opacity: .3 })); floor.rotation.x = -Math.PI / 2; floor.position.set(6, 0, -2); floor.receiveShadow = true; sc.add(floor);
    // studio pour le métal
    const st = new T.Scene(); st.add(new T.Mesh(new T.SphereGeometry(30, 16, 12), new T.MeshBasicMaterial({ color: '#4d6353', side: T.BackSide })));
    const pan = (w, h, i, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); st.add(m); };
    pan(16, 6, 5, -8, 15, 9); pan(2, 20, 8, 16, 3, 7); pan(3, 20, 3, -18, 0, 2); pan(30, 5, .05, 0, -12, 6);
    const pm = new T.PMREMGenerator(this.r); this.env = pm.fromScene(st, .03).texture; pm.dispose();
    this.chrome = new T.MeshStandardMaterial({ color: '#e6e6e2', metalness: 1, roughness: .14, envMap: this.env, envMapIntensity: 1 });
    this.paint = new T.MeshPhysicalMaterial({ color: RED, roughness: .35, clearcoat: 1, clearcoatRoughness: .08, envMap: this.env, envMapIntensity: .75 });
  }
  buildRail() {
    const R = this.rail = makeRail(), o = {};
    class C extends T.Curve { getPoint(t, v = new T.Vector3()) { R.at(t * R.L, o); return v.set(o.x, RY, o.z); } }
    const tube = new T.Mesh(new T.TubeGeometry(new C(), 420, .03, 12, true), this.paint); tube.castShadow = true; this.sc.add(tube);
    const rods = new T.InstancedMesh(new T.CylinderGeometry(.009, .009, 5, 8), this.chrome, 14), m = new T.Matrix4();
    for (let i = 0; i < 14; i++) { R.at(R.s0 + (i + .5) * R.L / 14, o); m.makeTranslation(o.x, RY + 2.5, o.z); rods.setMatrixAt(i, m); } this.sc.add(rods); rods.frustumCulled = false;
    const bar = new T.Mesh(new T.CylinderGeometry(.03, .03, 3.7, 16), this.paint); bar.rotation.z = Math.PI / 2; bar.position.set(TOILE.x, RY - .02, TOILE.z); this.sc.add(bar);
    for (const x of [-1.5, 1.5]) { const p = new T.Mesh(new T.CylinderGeometry(.009, .009, 5, 8), this.chrome); p.position.set(TOILE.x + x, RY + 2.5, TOILE.z); this.sc.add(p); }
  }
  buildGarments() {
    // la suite du convoyeur : chaque pièce, puis ses autres tissus (écrans, téléphone)
    const L = this.rail.L, seq = this.seq = this.items.flatMap((it, item) => (it.vues || []).slice(0, 4).map((v, vue) => ({ it, item, v, vue }))), M = seq.length;
    this.slots = Math.max(1, Math.round(L / PITCH / M)) * M; if (L / this.slots < 1.45) this.slots = M; this.pitch = L / this.slots;
    for (const q of seq) q.mat = clothMaterial(q.v.w, q.v.h, q.v.tex, q.it.lining); this.mats = this.items.map((_, i) => seq.find(q => q.item === i).mat);
    this.stops = seq.map((q, i) => i);
    this.g = [];
    const S = this.slots, G = a => new T.InstancedMesh(...a, S);
    this.iBar = G([new T.CylinderGeometry(.011, .011, 1, 12).rotateZ(Math.PI / 2), this.chrome]);
    this.iStem = G([new T.CylinderGeometry(.006, .006, .1, 8), this.chrome]);
    this.iHook = G([new T.TorusGeometry(.043, .006, 8, 22, Math.PI * 1.45).rotateZ(-Math.PI * .5), this.chrome]);
    this.iClip = new T.InstancedMesh(new T.BoxGeometry(.07, .055, .034), this.chrome, S * 2);
    for (const m of [this.iBar, this.iStem, this.iHook, this.iClip]) { m.frustumCulled = false; m.castShadow = m !== this.iStem; this.sc.add(m); }
    const nx = this.mob ? 12 : 16, ny = this.mob ? 16 : 22;
    for (let i = 0; i < S; i++) {
      const { it, item, v, vue, mat } = seq[i % M], grp = new T.Group(), seed = (i * 2.399) % 6.28;
      const c = new Cloth(v.w, v.h, nx, ny, seed, .955, .026, v.w > 1 ? 2.5 : 1.5), mesh = new T.Mesh(c.geo, mat);
      mesh.castShadow = mesh.receiveShadow = true; mesh.position.y = -.215; grp.add(mesh);
      const tag = new T.Mesh(new T.PlaneGeometry(.1, .17).translate(0, -.1, 0), new T.MeshStandardMaterial({ map: it.tag, roughness: .8, side: T.DoubleSide, toneMapped: false })); tag.position.set(v.w / 2 + .012, -.2, .035); tag.castShadow = true; grp.add(tag);
      grp.rotation.order = 'YXZ'; this.sc.add(grp);
      this.g.push({ i, item, vue, grp, mesh, tag, c, it: v, th: 0, vth: 0, px: 0, pz: 0, vx: 0, vz: 0, ry: 0, om: 0, ax: 0, az: 0, al: 0, first: true, calm: 0 });
      for (let q = 0; q < 90; q++) c.step({ ax: 0, az: 0, alpha: 0, om: 0, wind: .25, t: q / 60 }); c.normals();
    }
  }
  buildToile() {
    const c = this.tc = new Cloth(TW, TH, 26, 16, 1.3, .97, .035, 4.5);
    const u = this.tu = { uText: { value: null }, uA: { value: null }, uB: { value: null }, uW: { value: 0 }, uT: { value: 0 }, uSize: { value: new T.Vector2(TW, TH) } };
    const m = new T.MeshStandardMaterial({ roughness: .95, side: T.DoubleSide, toneMapped: false, map: this.items[0].tex });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.fragmentShader = 'uniform sampler2D uText,uA,uB; uniform float uW,uT; uniform vec2 uSize;\n' + s.fragmentShader.replace('#include <map_fragment>', `
        vec2 q = vMapUv; float R = 110., S = 26.;
        float row = floor((1. - q.y) * R), pr = clamp((uW * (R + S) - row) / S, 0., 1.);
        float ux = mod(row, 2.) < .5 ? q.x : 1. - q.x;
        float on = step(ux, pr) * step(.0001, pr);
        vec3 txt = texture2D(uText, q).rgb, raw = vec3(.93, .915, .87);
        float ln = floor((1. - q.y) * 30.); float w = clamp(uT * 34. - ln, 0., 1.);
        vec3 base = mix(mix(raw, txt, step(q.x, w)), texture2D(uA, q).rgb, step(1.5, uT));
        vec3 im = texture2D(uB, q).rgb;
        float fy = fract((1. - q.y) * R), fresh = 1. - smoothstep(0., 1., (uW * (R + S) - row - S * .6) / (S * 1.6));
        float warp = step(.5, fract(q.x * 88. + mod(row, 2.) * .5));
        im *= mix(1., mix(.72, 1.12, sin(fy * 3.1416)) * mix(.86, 1.06, warp), fresh);
        diffuseColor.rgb = mix(base, im, on);
        vec2 e = q * uSize, b = min(e, uSize - e); diffuseColor.rgb *= mix(.82, 1., smoothstep(0., .022, min(b.x, b.y)));` + WEAVE.replace('150.', '110.'));
    };
    const mesh = this.toile = new T.Mesh(c.geo, m); mesh.position.set(TOILE.x, RY - .16, TOILE.z); mesh.castShadow = mesh.receiveShadow = true; this.sc.add(mesh);
    const im = new T.InstancedMesh(new T.TorusGeometry(.055, .008, 8, 24), this.chrome, 9), mm = new T.Matrix4();
    for (let i = 0; i < 9; i++) { mm.makeRotationY(Math.PI / 2); mm.setPosition(TOILE.x + (i / 8 - .5) * TW * .955, RY - .075, TOILE.z); im.setMatrixAt(i, mm); } this.sc.add(im);
    for (let q = 0; q < 120; q++) c.step({ ax: 0, az: 0, alpha: 0, om: 0, wind: .3, t: q / 60 }); c.normals();
    // les fils qui arrivent des deux côtés
    const K = 28, seg = 10, pos = [], idx = [];
    for (let k = 0; k < K; k++) for (let s = 0; s <= seg; s++) for (const e of [-1, 1]) { pos.push(s / seg, e, k); if (s < seg && e > 0) { const a = pos.length / 3 - 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx);
    const fm = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uB: u.uB, uW: u.uW, uTime: { value: 0 } }, vertexShader: `
      uniform sampler2D uB; uniform float uW, uTime; varying vec3 vC; varying float vE;
      void main(){ float R=110., S=26., k=position.z, head=uW*(R+S); float row=floor(head)-k; float pr=clamp((head-row)/S,0.,1.);
        float side = mod(row,2.)<.5 ? 1. : -1.; float u = side>0.? pr : 1.-pr; float v = 1.-(row+.5)/R;
        float ok = step(0.,row)*step(row,R-1.)*step(pr,.999)*step(.001,uW);
        vC = texture2D(uB, vec2(clamp(u,.01,.99), v)).rgb * .92; float s=position.x;
        // le fil entre du côté d'où il vient et file hors de l'image
        vec3 a=vec3((u-.5)*${TW * .97}, (v-1.)*${TH}., .05); vec3 b=vec3(-side*(2.05+.35*fract(k*.618)), 1.9, .1+.5*fract(k*.37));
        vec3 e=vec3(-side*${TW / 2}, a.y, .06); float c=.45; vec3 p = s<c ? mix(a,e,s/c) : mix(e,b,(s-c)/(1.-c));
        float o=max(0.,(s-c)/(1.-c)); p.x += side*sin(o*3.1416)*(-.22+.03*sin(uTime*5.+k)); vec2 w = s<c ? vec2(0.,1.) : normalize(vec2(1.,.35)); p.xy += w*position.y*.0042;
        vE=ok; gl_Position=projectionMatrix*modelViewMatrix*vec4(p*mix(0.,1.,ok),1.); }`.replaceAll('2..', '2.'), fragmentShader: `varying vec3 vC; varying float vE; void main(){ if(vE<.5) discard; gl_FragColor=vec4(vC,1.);
 #include <colorspace_fragment>
      }` });
    this.fils = new T.Mesh(g, fm); this.fils.position.copy(mesh.position); this.fils.frustumCulled = false; this.sc.add(this.fils);
  }
  buildCurtain() {
    this.cs = new T.Scene(); this.co = new T.OrthographicCamera(-1, 1, 1, -1, -5, 5); this.curtain = 0;
    this.cu = { uC: { value: 0 }, uA: { value: 1 }, uTime: { value: 0 }, uCol: { value: new T.Color('#c8300f') } };
    const g = new T.PlaneGeometry(1, 2, 220, 24).translate(.5, 0, 0);
    for (const side of [-1, 1]) {
      const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...this.cu, uS: { value: side } }, vertexShader: `
        uniform float uC,uA,uS,uTime; varying float vN; varying vec2 vU; 
        void main(){ float u=position.x, y=position.y; vU=vec2(u,y); float n=max(5.,uA*7.);
          float eff=uC-.45*uC*(1.-uC)*(.5-.5*y);
          float ph=u*6.2832*n + sin(y*1.3+u*9.)*.35; float amp=mix(1.25,.75,uC);
          float x=1.04-(1.-u)*eff*1.06; x+=cos(ph)*.006*uC;
          vN=sin(ph)*amp + .25*sin(ph*2.3+y*2.)*(.6-.4*y); gl_Position=projectionMatrix*modelViewMatrix*vec4(x*uS, y*1.05, 0.,1.); }`,
        fragmentShader: `uniform vec3 uCol; uniform float uS; varying float vN; varying vec2 vU;
        void main(){ float n=clamp(vN,-1.3,1.3); float l=.5+.5*sin(n*1.2); float rim=pow(1.-abs(sin(n*1.2)),3.);
          vec3 c=uCol*mix(.16,.95,l*l) + vec3(1.,.55,.4)*pow(l,8.)*.12 - rim*.02; c*=mix(.72,1.05,smoothstep(-1.,1.,vU.y)); c*=mix(.55,1.,smoothstep(0.,.03,vU.x));
          gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
        }` });
      const me = new T.Mesh(g, m); me.frustumCulled = false; this.cs.add(me);
    }
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.W = w; this.H = h; this.mob = small();
    this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.cu.uA.value = w / h;
  }
  /* ---------- plans de caméra : cible, angle, ce qui doit tenir à l'écran ---------- */
  cues() {
    const m = this.mob || this.W / this.H < .8, it = this.items[Math.max(0, this.st.sel)] || this.items[0], T0 = TOILE, vh = Math.max((it.h + .3) / .5, 1.5 * this.H / this.W);
    return m ? {
      hero: { x: .2, y: 2.15, z: -1.2, yaw: -.42, pitch: .16, h: 5.6, w: 3.3 },
      rail: { x: 0, y: 1.42, z: 0, yaw: 0, pitch: .02, h: 2.9, w: 1.72 },
      open: { x: 0, y: 2.76 - vh / 2, z: .6, yaw: 0, pitch: 0, h: vh, w: .1 },
      toile: { x: T0.x, y: .72, z: T0.z, yaw: 0, pitch: .02, h: 4.4, w: 3.5 },
      liste: { x: T0.x, y: -3.4, z: T0.z, yaw: 0, pitch: .02, h: 4.4, w: 3.5 },
      fin: { x: -.2, y: 2.9, z: -1.6, yaw: .42, pitch: .16, h: 6.4, w: 3.6 },
    } : {
      hero: { x: .8, y: 2.62 + clamp((this.W / this.H - 1.6) * .8, 0, .4), z: -1.6, yaw: -.42, pitch: .13, h: 4.7, w: 6.2 },
      rail: { x: 0, y: 1.66, z: 0, yaw: .1, pitch: .03, h: 2.75, w: 2.2 },
      open: { x: .82, y: 2.4 - it.h * .5 + .02, z: .6, yaw: 0, pitch: 0, h: Math.max(2.05, it.h * 1.22), w: 3.3 },
      toile: { x: T0.x - 1.28, y: 1.52, z: T0.z, yaw: -.1, pitch: .02, h: 2.9, w: 5.9 },
      liste: { x: T0.x - 1.28, y: 1.52, z: T0.z, yaw: -.1, pitch: .02, h: 2.9, w: 5.9 },
      fin: { x: -.2, y: 2.75, z: -1.6, yaw: .45, pitch: .16, h: 5.2, w: 7 },
    };
  }
  setView(a, b, t) { this.view = [a, b, t]; }
  updateCamera(dt) {
    const C = this.cues(), [a, b, t] = this.view || ['hero', 'hero', 0], q = {}, o = ss(0, 1, this.st.open);
    for (const k in C.hero) q[k] = lerp(lerp(C[a][k], C[b][k], t), C.open[k], o);
    const n = this.cueNow; if (!n) this.cueNow = { ...q }; else for (const k in q) n[k] += (q[k] - n[k]) * (1 - Math.exp(-dt * 5));
    const c = this.cueNow, f = Math.tan(this.cam.fov * Math.PI / 360), d = Math.max(c.h / 2 / f, c.w / 2 / f / this.cam.aspect);
    const yaw = c.yaw + this.ptr.x * -.045 * (1 - o * .7), pitch = c.pitch + this.ptr.y * -.018;
    this.cam.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d);
    this.cam.lookAt(c.x, c.y, c.z); this.cam.updateMatrixWorld();
    this.fog.near = lerp(d + 1.2, d + .5, o); this.fog.far = lerp(d + 11, d + 2.3, o);
    const lx = c.x; this.sun.position.set(lx - 3.4, 9, 6.5); this.sun.target.position.set(lx, 1, -.8);
  }
  slotS(g) { const S = this.slots; let d = g.i - this.st.k; d = ((d + S / 2) % S + S) % S - S / 2; return d; }
  frontSlot(item) { let best = null, bd = 1e9; for (const g of this.g) if (g.item === item && !g.vue) { const d = Math.abs(this.slotS(g)); if (d < bd) bd = d, best = g; } return best; }
  place(dt) {
    const o = {}, a = {}, st = this.st, op = ss(0, 1, st.open), R = this.rail, m = this.tm, M = new T.Matrix4();
    for (const g of this.g) {
      let d = this.slotS(g); const sel = g === this.selG;
      let s = d * this.pitch; if (op && !sel) s += Math.sign(d || 1) * op * (d > 0 ? 3.2 : 1);
      s += R.s0; R.at(s, o); R.at(s + .04, a);
      let ry = Math.atan2(-(a.z - o.z), a.x - o.x), x = o.x, z = o.z, y = RY;
      if (sel) { z += op * .62; y += Math.sin(op * Math.PI) * .07 - op * .0; ry += st.flip * Math.PI; }
      const I = Math.max(dt, 1 / 120);
      if (g.first) { g.px = x; g.pz = z; g.ry = ry; g.first = false; }
      const vx = (x - g.px) / I, vz = (z - g.pz) / I; let dr = ry - g.ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); const om = dr / I;
      const wx = clamp((vx - g.vx) / I, -26, 26), wz = clamp((vz - g.vz) / I, -26, 26), al = clamp((om - g.om) / I, -30, 30);
      const cy = Math.cos(ry), sy = Math.sin(ry), e = 1 - Math.exp(-I * 14);
      g.ax += (-(wx * cy - wz * sy) - g.ax) * e; g.az += (-(wx * sy + wz * cy) - g.az) * e; g.al += (al - g.al) * e;
      g.px = x; g.pz = z; g.vx = vx; g.vz = vz; g.ry = ry; g.om = om; g.speed = Math.hypot(vx, vz);
      g.vth += (g.ax * -.55 - g.th * 26 - g.vth * 2.2) * I; g.th = clamp(g.th + g.vth * I, -.35, .35);
      g.grp.position.set(x, y, z); g.grp.rotation.set(0, ry, -g.th); g.tag.rotation.set(0, .25, g.th * 2.2); g.grp.updateMatrixWorld();
      const w = g.it.w, W = g.grp.matrixWorld;
      M.makeScale(w * .99, 1, 1).setPosition(0, -.2, 0); this.iBar.setMatrixAt(g.i, m.multiplyMatrices(W, M));
      M.makeTranslation(0, -.15, 0); this.iStem.setMatrixAt(g.i, m.multiplyMatrices(W, M));
      M.makeTranslation(0, -.062, 0); this.iHook.setMatrixAt(g.i, m.multiplyMatrices(W, M));
      for (const e2 of [0, 1]) { M.makeTranslation((e2 - .5) * w * .78, -.212, 0); this.iClip.setMatrixAt(g.i * 2 + e2, m.multiplyMatrices(W, M)); }
    }
    for (const q of [this.iBar, this.iStem, this.iHook, this.iClip]) q.instanceMatrix.needsUpdate = true;
  }
  pointer(x, y, on = true) { const p = this.ptr, nx = x / this.W * 2 - 1, ny = -(y / this.H * 2 - 1); if (on && p.on) { p.vx += nx - p.x; p.vy += ny - p.y; } p.x = nx; p.y = ny; p.on = on; }
  local(obj) { // point du pointeur dans le plan du tissu
    const { o, d } = this.tr; this.ray.setFromCamera(this.ptr, this.cam); const m = this.tm.copy(obj.matrixWorld).invert();
    o.copy(this.ray.ray.origin).applyMatrix4(m); d.copy(this.ray.ray.direction).transformDirection(m); if (Math.abs(d.z) < 1e-4) return null;
    const t = -o.z / d.z; return t > 0 ? { x: o.x + d.x * t, y: o.y + d.y * t, t, f: d.z < 0 ? 1 : -1 } : null;
  }
  pick() { let best = null, bt = 1e9; for (const g of this.g) { if (g.pz < -.8 && !(g === this.selG)) continue; const l = this.local(g.mesh); if (l && Math.abs(l.x) < g.it.w / 2 && l.y < .1 && l.y > -g.it.h && l.t < bt) { bt = l.t; best = g; } } return best; }
  simulate() {
    const st = this.st, p = this.ptr, wind = this.calm ? 0 : .22, sp = clamp(Math.hypot(p.vx * this.W, p.vy * this.H) / 40, 0, 1);
    const tz = 1.5; const touch = l => p.on && sp > .01 && l ? { x: l.x, y: l.y, vx: clamp(p.vx * .5, -.03, .03), vy: clamp(p.vy * .4, -.03, .03), r: .34, s: .012 * sp * l.f } : null;
    const far = this.cueNow && this.cueNow.x > 11;
    for (const g of this.g) {
      if (g.speed > .25) g.calm = 100; else if (g.calm > 0) g.calm--;
      if (far || !(g.pz > -.9 || g.calm > 0 || (this.tick + g.i) % 3 === 0)) continue;
      g.c.step({ ax: g.ax * .7, az: g.az * .4, alpha: g.al * .6, om: Math.min(5, Math.abs(g.om)), wind: wind * (1 + Math.min(6, g.speed * 1.2)), t: this.time, touch: g.pz > -.8 ? touch(this.local(g.mesh)) : null }); g.dirty = true;
    }
    if (this.cueNow && this.cueNow.x > 5) { this.tc.step({ ax: 0, az: 0, alpha: 0, om: 0, wind: wind * 1.6 + (st.weave > .01 && st.weave < .97 ? .5 : 0), t: this.time, touch: touch(this.local(this.toile)) }); this.tDirty = true; }
    this.tick = (this.tick || 0) + 1; p.vx *= .8; p.vy *= .8;
  }
  frame(dt) {
    dt = Math.min(dt, .05); this.time += dt; const st = this.st;
    st.k += (st.kT - st.k) * (1 - Math.exp(-dt * (this.kRate || 5.5)));
    const sp = (k, r) => { const d = st[k + 'T'] - st[k]; st[k] += Math.sign(d) * Math.min(Math.abs(d), dt * r); };
    sp('open', 1.15);
    { // retournement : ressort doux, le tissu suit avec retard
      const acc = (st.flipT - st.flip) * 34 - (this.vf || 0) * 9.5; this.vf = (this.vf || 0) + acc * dt; st.flip += this.vf * dt; if (Math.abs(this.vf) < 1e-4 && Math.abs(st.flipT - st.flip) < 1e-4) st.flip = st.flipT;
    }
    if (!st.openT && st.open < .001) { this.selG = null; }
    this.updateCamera(dt); this.place(dt);
    this.acc += dt; let n = 0; while (this.acc >= 1 / 60 && n < 2) { this.simulate(); this.acc -= 1 / 60; n++; } if (this.acc > 1 / 30) this.acc = 0;
    for (const g of this.g) if (g.dirty) { g.c.normals(); g.dirty = false; } if (this.tDirty) { this.tc.normals(); this.tDirty = false; }
    this.tu.uW.value = st.weave; this.tu.uT.value = st.text; this.fils.material.uniforms.uTime.value = this.time; this.fils.visible = st.weave > .001 && st.weave < .999;
    const r = this.r; r.clear(); r.render(this.sc, this.cam);
  }
drawCurtain(canvas) { // le rideau a son propre canvas, au-dessus de la page
    if (!this.cr) { this.cr = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); this.cr.setClearColor(0, 0); }
    const z = this.W + 'x' + this.H; if (this.cz !== z) { this.cz = z; this.cr.setPixelRatio(Math.min(1.5, devicePixelRatio || 1)); this.cr.setSize(this.W, this.H, false); }
    this.cu.uC.value = this.curtain; this.cr.render(this.cs, this.co);
  }
  govern(ms) { // baisse la définition si l'appareil peine
    this.slow = ms > 26 ? this.slow + 1 : Math.max(0, this.slow - .5); if (this.slow > 45 && this.dpr > .95) { this.dpr = Math.max(.9, this.dpr - .25); this.slow = 0; this.resize(); }
  }
}
export { T, ss, clamp, lerp };
