// Le petit écran rond du bouchon, dessiné en 2D puis posé sur la gourde.
const T = 512, B = '#ffffff', N = '#050607';
export class Ecran {
  constructor() {
    this.canvas = document.createElement('canvas'); this.canvas.width = this.canvas.height = T;
    this.c = this.canvas.getContext('2d'); this.change = true; this.cle = '';
  }
  // l'eau bue monte dans le disque ; les chiffres s'inversent quand elle les atteint
  dessiner({ mode, litres, but, jours, jour, onde = 0, nom }) {
    const cle = [mode, litres.toFixed(2), but.toFixed(2), jour, onde.toFixed(2), jours && jours.join(), nom].join('|');
    if (cle === this.cle) return; this.cle = cle; this.change = true;
    const c = this.c; c.setTransform(1,0,0,1,0,0); c.fillStyle = N; c.fillRect(0, 0, T, T);
    c.save(); c.beginPath(); c.arc(T/2, T/2, T/2 - 26, 0, 7); c.clip();
    if (mode === 'nom') this.nom(nom); else if (mode === 'semaine') this.semaine(jours, jour, but); else this.jour(litres, but, onde, mode);
    c.restore();
  }
  jour(l, but, onde, mode) {
    const c = this.c, f = Math.min(l / but, 1), y = T - 26 - (T - 52) * f;
    const eau = new Path2D(); eau.moveTo(0, T); eau.lineTo(0, y);
    for (let x = 0; x <= T; x += 16) eau.lineTo(x, f > 0 ? y + Math.sin(x/64 + onde*7)*onde*11 : T);
    eau.lineTo(T, T); eau.closePath();
    const texte = k => {
      c.fillStyle = k; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.font = '500 176px Livvic, sans-serif';
      c.fillText((mode === 'but' ? but : l).toFixed(2).replace('.', ','), T/2, 300);
      c.font = '500 40px Livvic, sans-serif';
      c.fillText(mode === 'but' ? 'litres par jour' : l >= but ? 'objectif atteint' : 'litres', T/2, 364);
    };
    texte(B); c.save(); c.clip(eau); c.fillStyle = B; c.fillRect(0, 0, T, T); texte(N); c.restore();
  }
  nom(n) {
    const c = this.c; c.fillStyle = B; c.textAlign = 'center';
    c.font = '500 50px Livvic, sans-serif'; c.fillText('Bonjour', T/2, 176);
    let t = 150; do { c.font = `500 ${t}px Livvic, sans-serif`; t -= 4; } while (c.measureText(n).width > 380);
    c.fillText(n, T/2, 256 + t*.34);
  }
  semaine(j, sel, but) {
    const c = this.c, l = 34, e = 50, x0 = T/2 - 3*e, bas = 352, h = 190;
    j.forEach((v, i) => {
      const x = x0 + i*e, a = Math.max(l, Math.min(v/3, 1)*h);
      c.globalAlpha = i === sel ? 1 : .42; c.fillStyle = B; c.beginPath(); c.roundRect(x - l/2, bas - a, l, a, l/2); c.fill();
    });
    c.globalAlpha = 1; c.fillStyle = B; c.textAlign = 'center'; c.font = '500 58px Livvic, sans-serif';
    c.fillText(j[sel].toFixed(2).replace('.', ',') + ' L', T/2, 428);
    c.globalAlpha = .5; c.setLineDash([3, 11]); c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = B; const yb = bas - but/3*h;
    c.beginPath(); c.moveTo(74, yb); c.lineTo(T - 74, yb); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
  }
}
