/* Démos : les fonds */
(() => {
  const D = window.DEMOS, A = window.A, { h, clamp, lerp, rnd } = A;
  const canvas = (el) => { const cv = h('canvas', '', null, el); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; return cv; };
  const fit = (cv, el, s = 1) => { const d = Math.min(devicePixelRatio, 2) * s, w = Math.round(el.clientWidth * d), hh = Math.round(el.clientHeight * d); if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; } return d; };
  // petit moteur de shader plein écran (WebGL 1)
  const shader = (el, frag) => { const cv = canvas(el), gl = cv.getContext('webgl', { premultipliedAlpha: false }); if (!gl) { h('p', 'hint', 'WebGL indisponible', el); return null; }
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, mk(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, 'precision highp float;uniform vec2 R;uniform float T;uniform vec2 M;' + frag)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, 'R'), uT = gl.getUniformLocation(pr, 'T'), uM = gl.getUniformLocation(pr, 'M'); const ptr = A.ptr(el); let mx = .5, my = .5;
    let odd = false;
    return t => { odd = !odd; if (odd) return;   // fond lent : une image sur deux suffit, l'œil ne voit pas la différence
      fit(cv, el, .6); gl.viewport(0, 0, cv.width, cv.height); mx = lerp(mx, ptr.in ? ptr.nx : .5, .06); my = lerp(my, ptr.in ? 1 - ptr.ny : .5, .06); gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, t); gl.uniform2f(uM, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3); }; };
  const NOISE = 'vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p*=2.;a*=.5;}return v;}';

  // 1. Matière colorée qui coule (comme les cartes de lusion)
  D.matter = el => { const r = shader(el, NOISE + 'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*2.;float t=T*.15;vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*.6),fbm(p+3.*q+vec2(8.3,2.8)+(M-.5)*2.));float f=fbm(p+3.*r);vec3 c=mix(vec3(.06,.07,.2),vec3(.18,.27,1.),clamp(f*2.+.5,0.,1.));c=mix(c,vec3(.95,.94,.92),clamp(length(q)*1.4-.3,0.,1.)*.55);c=mix(c,vec3(.03),clamp(r.y*2.,0.,1.)*.4);gl_FragColor=vec4(c,1.);}');
    h('p', 'hint', 'Shader WebGL · la souris le pousse', el); return r && ((dt, t) => r(t)); };

  // 2. Orbe plasma
  D.plasma = el => { el.classList.add('dark'); const r = shader(el, NOISE + 'void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;float d=length(uv);float rr=.3;vec3 c=vec3(.12,.118,.106);float glow=.012/abs(d-rr)*.5;if(d<rr){vec2 p=uv/rr;float z=sqrt(1.-dot(p,p));float f=fbm(p*2.5/(z+.4)+T*.4)+fbm(p*5.-T*.3)*.5;float e=pow(1.-z,2.);c=mix(vec3(.05,.07,.3),vec3(.18,.27,1.),f+.6)+vec3(.6,.7,1.)*pow(max(f,0.),3.)*2.+e*vec3(.4,.5,1.);}c+=vec3(.18,.27,1.)*glow;gl_FragColor=vec4(c,1.);}');
    return r && ((dt, t) => r(t)); };

  // 3. Taches de couleur floues qui flottent (aurore)
  D.aurora = el => { const bs = ['#2f45ff', '#c9c6bf', '#1f1e1b', '#8f9bff'].map((c, i) => { const b = h('i', '', null, el); b.style.cssText = `position:absolute;width:60%;aspect-ratio:1;border-radius:50%;background:${c};filter:blur(50px);opacity:.75;left:${[0, 40, 20, 50][i]}%;top:${[0, 10, 50, 40][i]}%`; return b; });
    h('p', 'big', 'Aurore', el).style.cssText += ';position:relative;color:#fff;mix-blend-mode:difference';
    return (dt, t) => bs.forEach((b, i) => b.style.transform = `translate(${Math.sin(t * .5 + i * 2) * 60}px,${Math.cos(t * .4 + i) * 50}px) scale(${1 + Math.sin(t * .3 + i) * .2})`); };

  // 4. Grille de dalles et lumière qui passe entre (glow grid)
  D.glowgrid = el => { el.classList.add('dark'); const g = h('div', '', null, el); g.style.cssText = 'position:absolute;inset:8px;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(3,1fr);gap:6px;padding:6px;border-radius:14px;overflow:hidden;background:#1f1e1b';
    const glow = h('i', '', null, g); glow.style.cssText = 'position:absolute;left:0;top:0;width:80%;height:120%;border-radius:50%;background:radial-gradient(closest-side,#9aa6ff,#2f45ff 45%,rgba(47,69,255,.12) 80%,transparent);will-change:transform;pointer-events:none';
    for (let i = 0; i < 18; i++) { const t = h('i', '', null, g); t.style.cssText = 'position:relative;z-index:1;border-radius:10px;background:#1b1a18;transition:transform .4s'; if (i === 8) t.style.cssText += ';display:grid;place-items:center;background:#121110'; }
    const ptr = A.ptr(el); let x = 50, y = 50; return (dt, t) => { x = lerp(x, ptr.in ? ptr.nx * 100 : 50 + Math.sin(t * .6) * 30, .06); y = lerp(y, ptr.in ? ptr.ny * 100 : 50 + Math.cos(t * .8) * 25, .06); glow.style.transform = `translate(${(x / 100 * g.clientWidth).toFixed(1)}px,${(y / 100 * g.clientHeight).toFixed(1)}px) translate(-50%,-50%)`; }; };

  // 5. Rayons de lumière
  D.rays = el => { el.classList.add('dark'); const r = shader(el, 'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 o=vec2(.5+sin(T*.3)*.08,1.15);vec2 d=uv-o;float a=atan(d.x,-d.y);float l=0.;for(int i=0;i<6;i++){float fi=float(i);l+=pow(max(0.,sin(a*(9.+fi*3.)+T*(.2+fi*.07)+fi)),8.)*.25;}float fall=smoothstep(1.4,.1,length(d));vec3 c=vec3(.12,.118,.106)+vec3(.95,.92,.85)*l*fall*.8+vec3(.18,.27,1.)*fall*.12;c+=vec3(.9,.88,.8)*smoothstep(.25,0.,length(uv-vec2(.5,.06)))*.25;gl_FragColor=vec4(c,1.);}');
    h('p', 'big', 'Dans la lumière', el).style.cssText += ';position:relative;color:#f3f2ef;font-size:clamp(30px,4vw,50px);margin-top:120px'; return r && ((dt, t) => r(t)); };

  // 6. Ciel étoilé en profondeur
  D.stars = el => { el.classList.add('dark'); const cv = canvas(el), c = cv.getContext('2d'); const S = Array.from({ length: 400 }, () => ({ x: rnd(-1, 1), y: rnd(-1, 1), z: rnd(.05, 1) }));
    return dt => { const d = fit(cv, el), W = cv.width, H = cv.height; c.fillStyle = 'rgba(31,30,27,.35)'; c.fillRect(0, 0, W, H);
      S.forEach(s => { s.z -= dt * .25; if (s.z < .03) { s.z = 1; s.x = rnd(-1, 1); s.y = rnd(-1, 1); } const x = W / 2 + s.x / s.z * W * .3, y = H / 2 + s.y / s.z * H * .3, r = (1 - s.z) * 2.6 * d;
        c.fillStyle = s.x > .6 ? '#2f45ff' : '#f3f2ef'; c.beginPath(); c.arc(x, y, r, 0, 6.28); c.fill(); }); }; };

  // 7. Ombres de feuillage sur le mur (comme la page « qui sommes-nous »)
  D.leaves = el => { el.style.background = '#e8e7e4'; const cv = canvas(el), c = cv.getContext('2d'); const L = Array.from({ length: 40 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(20, 60), a: rnd(0, 6.28), s: rnd(.5, 1.5) }));
    const sp = document.createElement('canvas'); sp.width = 140; sp.height = 80; const sx = sp.getContext('2d'); sx.filter = 'blur(8px)'; sx.fillStyle = 'rgba(80,76,68,.22)'; sx.beginPath(); sx.ellipse(70, 40, 50, 22, 0, 0, 6.28); sx.fill();
    return (dt, t) => { fit(cv, el, .5); const W = cv.width, H = cv.height; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
      L.forEach(l => { const x = l.x * W + Math.sin(t * l.s + l.a) * 12, y = l.y * H + Math.cos(t * l.s * .8 + l.a) * 8, k = l.r / 100, a = l.a + Math.sin(t * .7 + l.a) * .3;
        c.setTransform(Math.cos(a) * k, Math.sin(a) * k, -Math.sin(a) * k, Math.cos(a) * k, x, y); c.drawImage(sp, -70, -40); }); c.setTransform(1, 0, 0, 1, 0, 0); }; };

  // 8. Lignes en vagues
  D.waves = el => { el.classList.add('dark'); const cv = canvas(el), c = cv.getContext('2d'); const ptr = A.ptr(el);
    return (dt, t) => { const d = fit(cv, el), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); c.lineWidth = 1.2 * d;
      for (let i = 0; i < 26; i++) { c.strokeStyle = i === 13 ? '#2f45ff' : `rgba(243,242,239,${.15 + i / 60})`; c.beginPath();
        for (let x = 0; x <= W + 12 * d; x += 12 * d) { const k = ptr.in ? Math.exp(-Math.pow((x / W - ptr.nx) * 4, 2)) * 40 * d : 0; const y = H * .2 + i * H * .025 + Math.sin(x / W * 6 + t + i * .3) * 20 * d + Math.sin(x / W * 13 - t * 1.3) * 6 * d - k; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }; };

  // 9. Image tramée (dithering)
  D.dither = el => { const cv = canvas(el), c = cv.getContext('2d'); const im = A.img(A.imgs[0]); const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; const ptr = A.ptr(el);
    h('p', 'hint', 'La souris change la taille des points', el); let lastS = 0;
    return () => { if (!im.complete) return; const S = ptr.in ? Math.round(2 + ptr.nx * 8) : 4; if (S === lastS && cv.width) return; lastS = S;
      const W = Math.round(el.clientWidth / S), H = Math.round(el.clientHeight / S); cv.width = W * S; cv.height = H * S; const o = document.createElement('canvas'); o.width = W; o.height = H; const ox = o.getContext('2d'); ox.drawImage(im, 0, 0, W, H); const px = ox.getImageData(0, 0, W, H).data;
      c.fillStyle = '#f3f2ef'; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = '#2f45ff';
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, l = (px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / 255; if (l < (B[(y % 4) * 4 + x % 4] + .5) / 16) c.fillRect(x * S, y * S, S, S); } }; };

  // 10. Image en caractères (ASCII)
  D.ascii = el => { el.classList.add('dark'); const pre = h('pre', '', null, el); pre.style.cssText = 'margin:0;font:9px/9px var(--mono);color:#f3f2ef;white-space:pre;letter-spacing:1px'; const im = A.img(A.imgs[1]); const CH = ' .:-=+*#%@'; let tt = 0;
    return (dt, t) => { tt -= dt; if (tt > 0 || !im.complete) return; tt = .08; const W = Math.floor(el.clientWidth / 6.4), H = Math.floor(el.clientHeight / 9); const o = document.createElement('canvas'); o.width = W; o.height = H; const ox = o.getContext('2d'); ox.drawImage(im, Math.sin(t) * 4 - 4, 0, W + 8, H); const px = ox.getImageData(0, 0, W, H).data;
      let s = ''; for (let y = 0; y < H; y++) { for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, l = (px[i] + px[i + 1] + px[i + 2]) / 765; s += CH[Math.min(9, Math.floor(l * 10 + (Math.random() < .02 ? 3 : 0)))]; } s += '\n'; } pre.textContent = s; }; };

  // 11. Globe en points
  D.globe = el => { el.classList.add('dark'); const cv = canvas(el), c = cv.getContext('2d'); const P = []; for (let i = 0; i < 900; i++) { const y = 1 - (i / 899) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
    const ptr = A.ptr(el); let ry = 0, rx = .3; return dt => { const d = fit(cv, el), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); ry += dt * .4 + (ptr.in ? ptr.vx * .002 : 0); const R = Math.min(W, H) * .38;
      P.forEach(([x, y, z]) => { const X = x * Math.cos(ry) - z * Math.sin(ry), Z = x * Math.sin(ry) + z * Math.cos(ry), Y = y * Math.cos(rx) - Z * Math.sin(rx), Z2 = y * Math.sin(rx) + Z * Math.cos(rx);
        if (Z2 < -.1) return; c.fillStyle = Z2 > .6 ? '#2f45ff' : `rgba(243,242,239,${.25 + Z2 * .7})`; c.fillRect(W / 2 + X * R, H / 2 + Y * R, 2 * d, 2 * d); }); }; };

  // 12. Grain de film
  D.grain = el => { A.img(A.concepts[2], 'pic', el).style.position = 'absolute'; const cv = canvas(el), c = cv.getContext('2d'); cv.style.mixBlendMode = 'overlay'; cv.style.opacity = '.55';
    const N = []; for (let k = 0; k < 6; k++) { const o = document.createElement('canvas'); o.width = 200; o.height = 140; const ox = o.getContext('2d'), id = ox.createImageData(200, 140); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } ox.putImageData(id, 0, 0); N.push(o); }
    let f = 0, tt = 0; return dt => { tt -= dt; if (tt > 0) return; tt = .05; A.size(cv, 400, 280); c.drawImage(N[f++ % 6], 0, 0, 400, 280); }; };

  // 13. Dégradé maillé animé (mesh) en CSS
  D.mesh = el => { const b = h('div', '', null, el); b.style.cssText = 'position:absolute;inset:-20%;background:radial-gradient(at 20% 30%,#2f45ff 0,transparent 45%),radial-gradient(at 80% 20%,#c9c6bf 0,transparent 50%),radial-gradient(at 60% 80%,#8f9bff 0,transparent 45%),radial-gradient(at 10% 90%,#1f1e1b 0,transparent 40%),#e8e7e4;filter:blur(30px)';
    h('p', 'big', 'Dégradé vivant', el).style.position = 'relative'; return (dt, t) => b.style.transform = `rotate(${t * 8}deg) scale(${1.1 + Math.sin(t * .5) * .1})`; };

  // 14. Lignes topographiques (courbes de niveau)
  D.topo = el => { const r = shader(el, NOISE + 'void main(){vec2 uv=gl_FragCoord.xy/R*vec2(R.x/R.y,1.);float f=fbm(uv*2.+vec2(T*.05,0.)+(M-.5))*6.;float l=abs(fract(f)-.5);float w=fwidth(f)*1.2;float line=smoothstep(w,0.,l-.0);vec3 c=mix(vec3(.953,.949,.937),vec3(.18,.27,1.),line*(mod(floor(f),4.)==0.?1.:.35));gl_FragColor=vec4(c,1.);}'.replace('fwidth(f)', '0.04'));
    return r && ((dt, t) => r(t)); };
})();
