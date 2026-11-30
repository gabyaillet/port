/* Effets sonores (idée reprise de bencho.dev) : tous fabriqués en direct avec Web Audio,
   sans aucun fichier son. Coupés par défaut, on les active au chargement ou avec le bouton du menu. */
(() => {
  let ctx = null, master = null, on = false, lastTick = 0;
  try { on = localStorage.getItem('obtura-sound') === 'on'; } catch (e) {}
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ctx = new C(); master = ctx.createGain(); master.gain.value = 0.32; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function tone(freq, { type = 'sine', a = 0.004, d = 0.08, peak = 0.4, slide = 0, delay = 0 } = {}) {
    const c = ac(); if (!c) return; const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t + a + d);
    env(g, t, a, peak, d); o.connect(g); g.connect(master); o.start(t); o.stop(t + a + d + 0.05);
  }
  function noise(dur, { f0 = 400, f1 = 3000, q = 1.2, peak = 0.25 } = {}) {
    const c = ac(); if (!c) return; const t = c.currentTime, n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = buf;
    f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur);
  }
  let holdO = null, holdG = null;
  const S = {
    get on() { return on; },
    set(v) { on = !!v; try { localStorage.setItem('obtura-sound', on ? 'on' : 'off'); } catch (e) {} if (on) ac(); document.dispatchEvent(new CustomEvent('sound-change')); },
    tick(p = 1) { if (!on) return; const n = performance.now(); if (n - lastTick < 35) return; lastTick = n; tone(2200 * p, { type: 'sine', d: 0.03, peak: 0.12 }); },
    hover() { if (!on) return; tone(1400, { type: 'triangle', d: 0.05, peak: 0.08 }); },
    pop() { if (!on) return; tone(620, { type: 'triangle', d: 0.12, peak: 0.45, slide: 0.45 }); tone(1240, { d: 0.05, peak: 0.1 }); },
    toggle(up) { if (!on) return; tone(up ? 660 : 880, { d: 0.07, peak: 0.25 }); tone(up ? 990 : 590, { d: 0.09, peak: 0.25, delay: 0.07 }); },
    whoosh() { if (!on) return; noise(0.7, { f0: 300, f1: 2600, peak: 0.22 }); },
    chime() { if (!on) return; [784, 988, 1319].forEach((f, i) => tone(f, { d: 0.5, peak: 0.22, delay: i * 0.09 })); },
    type() { if (!on) return; tone(1800 + Math.random() * 600, { type: 'square', d: 0.012, peak: 0.04 }); },
    holdStart() { if (!on) return; const c = ac(); if (!c) return; S.holdStop();
      holdO = c.createOscillator(); holdG = c.createGain(); holdO.type = 'sine'; const t = c.currentTime;
      holdO.frequency.setValueAtTime(220, t); holdO.frequency.exponentialRampToValueAtTime(880, t + 1.4);
      holdG.gain.setValueAtTime(0.0001, t); holdG.gain.exponentialRampToValueAtTime(0.15, t + 0.1);
      holdO.connect(holdG); holdG.connect(master); holdO.start(t); },
    holdStop() { if (!holdO || !ctx) return; const t = ctx.currentTime; holdG.gain.cancelScheduledValues(t); holdG.gain.setValueAtTime(holdG.gain.value, t);
      holdG.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); holdO.stop(t + 0.1); holdO = null; },
  };
  window.SFX = S;
})();
