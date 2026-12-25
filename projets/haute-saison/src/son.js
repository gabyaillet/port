// Sons fabriqués sur place : vent, oiseaux qui se taisent quand la vallée souffre, moteurs, cloche.
let x = null, sortie, vent, rumeur, actif = true, prochain = 0;
const bruitBlanc = () => { const b = x.createBuffer(1, x.sampleRate * 3, x.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .97 + (Math.random() * 2 - 1) * .03; d[i] = l * 9; } const s = x.createBufferSource(); s.buffer = b; s.loop = true; return s; };
export function reveiller() {
  if (x || !window.AudioContext) return; x = new AudioContext(); sortie = x.createGain(); sortie.gain.value = actif ? .8 : 0; sortie.connect(x.destination);
  const lit = (f, q) => { const s = bruitBlanc(), g = x.createGain(), t = x.createBiquadFilter(); t.type = 'bandpass'; t.frequency.value = f; t.Q.value = q; g.gain.value = 0; s.connect(t).connect(g).connect(sortie); s.start(); return { g, t }; };
  vent = lit(420, .5); rumeur = lit(95, .8);
}
export function couper(v) { actif = !v; if (x) sortie.gain.setTargetAtTime(actif ? .8 : 0, x.currentTime, .08); }
function note(f, d, v, type = 'sine', f2 = f, quand = 0) { if (!x || !actif) return; const t = x.currentTime + quand, o = x.createOscillator(), g = x.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(sortie); o.start(t); o.stop(t + d + .02); }
const G = [392, 440, 523, 587, 659, 784];
export const sons = {
  piece: e => { note(G[Math.min(5, e * 6 | 0)] * 2, .16, .07, 'triangle'); note(G[Math.min(5, e * 6 | 0)] * 4.02, .08, .025); },
  achat: () => { note(150, .16, .22, 'sine', 70); note(523, .2, .06, 'triangle', 523, .05); note(784, .3, .06, 'triangle', 784, .13); },
  non: () => note(170, .12, .08, 'triangle', 140), projet: () => [523, 659, 784, 1046].forEach((f, i) => note(f, .45, .06, 'triangle', f, i * .08)),
  cloche: () => { for (let i = 0; i < 3; i++) for (const [m, v, d] of [[1, .10, 2.2], [2.01, .05, 1.6], [2.76, .035, 1.1], [5.4, .015, .5]]) note(311 * m, d, v, 'sine', 311 * m, i * 1.1); },
  alerte: () => { note(233, .35, .1, 'triangle'); note(220, .5, .1, 'triangle', 215, .25); }, balai: () => { note(900, .09, .04, 'triangle', 1500); note(660, .14, .06, 'triangle', 880, .06); }, victoire: () => [392, 523, 659, 784, 1046, 1318].forEach((f, i) => note(f, 1, .07, 'triangle', f, i * .13)),
};
export function ambiance(e) {
  if (!x) return; const t = x.currentTime; vent.g.gain.setTargetAtTime(.10 + e.haut * .16 + (e.hiver ? .05 : 0), t, .6); vent.t.frequency.setTargetAtTime(330 + 160 * Math.sin(t * .23) + e.haut * 260, t, .8); rumeur.g.gain.setTargetAtTime(Math.min(.5, e.foule * .5), t, 1);
  if (t > prochain) { prochain = t + .5 + Math.random() * 3 * (1 + e.pol * 9) * (e.hiver ? 3 : 1); if (!e.nuit && Math.random() > e.pol * 1.25) { const f = 2300 + Math.random() * 1900, n = 2 + Math.random() * 5 | 0; for (let i = 0; i < n; i++) note(f * (1 + (Math.random() - .5) * .16), .07 + Math.random() * .07, .012 + Math.random() * .014, 'sine', f * (.8 + Math.random() * .5), i * .11); } }
}
