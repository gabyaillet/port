// Un tissu : grille de points (Verlet) simulée dans le repère du cintre.
// Le mouvement du cintre arrive sous forme d'accélérations, donc un tissu
// déplacé d'un coup ne peut jamais « exploser ».
import * as THREE from '../vendor/three.module.min.js';

export class Cloth {
  constructor(w, h, nx, ny, seed, gather = 0.95, wave = 0.028, folds = 2.5) {
    Object.assign(this, { w, h, nx, ny, seed, gather, wave, folds });
    const cols = nx + 1, rows = ny + 1, n = cols * rows;
    this.cols = cols; this.rows = rows; this.n = n;
    this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3);
    this.nor = new Float32Array(n * 3);
    this.dx = w / nx; this.dy = h / ny;
    const uv = new Float32Array(n * 2), idx = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i; uv[k * 2] = i / nx; uv[k * 2 + 1] = 1 - j / ny;
      if (i < nx && j < ny) idx.push(k, k + cols, k + 1, k + 1, k + cols, k + cols + 1);
    }
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', this.aP = new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', this.aN = new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -h / 2, 0), Math.hypot(w, h) * .62);
    this.reset();
  }
  pinZ(u) { return Math.sin(u * Math.PI * 2 * this.folds + this.seed) * this.wave; }
  reset() {
    const { cols, rows, p } = this;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 3, u = i / this.nx;
      p[k] = (u - .5) * this.w * (this.gather + (1 - this.gather) * j / rows * .5);
      p[k + 1] = -j * this.dy;
      p[k + 2] = this.pinZ(u) * (1 - .35 * j / rows);
    }
    this.q.set(p); this.normals();
  }
  // f : { ax, az, alpha, om, wind, t, touch:{x,y,vx,vy,r,s}|null }
  step(f) {
    const { cols, rows, p, q, dx, dy, nx, ny, n } = this, dt2 = 1 / 3600;
    const t = f.t, s = this.seed;
    for (let j = 1; j < rows; j++) {
      const fy = j / ny;
      for (let i = 0; i < cols; i++) {
        const k = (j * cols + i) * 3, x = p[k], y = p[k + 1], z = p[k + 2];
        const w = f.wind * (Math.sin(t * 1.7 + s + y * 2.1 + x * 1.3) + .6 * Math.sin(t * 3.1 + s * 2 - y * 3.7 + x * 4.1)) * fy;
        const ax = f.ax * fy + f.om * f.om * x * .6 - f.alpha * z;
        const az = f.az * fy + f.alpha * x + w;
        let vx = (x - q[k]) * .982, vy = (y - q[k + 1]) * .982, vz = (z - q[k + 2]) * .972;
        q[k] = x; q[k + 1] = y; q[k + 2] = z;
        p[k] = x + vx + ax * dt2; p[k + 1] = y + vy - 8.5 * dt2; p[k + 2] = z + vz + az * dt2;
      }
    }
    const m = f.touch;
    if (m) for (let k = cols * 3; k < n * 3; k += 3) {
      const ex = p[k] - m.x, ey = p[k + 1] - m.y, d2 = (ex * ex + ey * ey) / (m.r * m.r);
      if (d2 < 1) { const a = (1 - d2) * (1 - d2); p[k + 2] -= a * m.s; p[k] += a * m.vx; p[k + 1] += a * m.vy * .5; }
    }
    const diag = Math.hypot(dx, dy);
    for (let it = 0; it < 3; it++) {
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const a = j * cols + i;
        if (i < nx && j) this.link(a, a + 1, dx, 1);
        if (j < ny) {
          this.link(a, a + cols, dy, 1);
          if (i < nx) { this.link(a, a + cols + 1, diag, .35); this.link(a + 1, a + cols, diag, .35); }
        }
        if (i < nx - 1 && j) this.link(a, a + 2, dx * 1.985, .05);
        if (j < ny - 1) this.link(a, a + cols * 2, dy * 2, .12);
      }
    }
    // jamais plus long que le fil : garde le tissu ferme sans itérations en plus
    for (let j = 1; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 3, o = i * 3, max = j * dy * 1.012;
      const ex = p[k] - p[o], ey = p[k + 1] - p[o + 1], ez = p[k + 2] - p[o + 2], d = Math.sqrt(ex * ex + ey * ey + ez * ez);
      if (d > max) { const r = max / d; p[k] = p[o] + ex * r; p[k + 1] = p[o + 1] + ey * r; p[k + 2] = p[o + 2] + ez * r; }
    }
  }
  link(a, b, rest, stiff) {
    const p = this.p, c = this.cols; const ia = a * 3, ib = b * 3;
    const ex = p[ib] - p[ia], ey = p[ib + 1] - p[ia + 1], ez = p[ib + 2] - p[ia + 2];
    const d = Math.sqrt(ex * ex + ey * ey + ez * ez) || 1e-6;
    const wa = a < c ? 0 : 1, wb = b < c ? 0 : 1, ws = wa + wb; if (!ws) return;
    const r = (d - rest) / d * stiff / ws;
    p[ia] += ex * r * wa; p[ia + 1] += ey * r * wa; p[ia + 2] += ez * r * wa;
    p[ib] -= ex * r * wb; p[ib + 1] -= ey * r * wb; p[ib + 2] -= ez * r * wb;
  }
  normals() {
    const { cols, rows, p, nor } = this;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const l = (j * cols + (i ? i - 1 : i)) * 3, r = (j * cols + (i < cols - 1 ? i + 1 : i)) * 3;
      const u = ((j ? j - 1 : j) * cols + i) * 3, d = ((j < rows - 1 ? j + 1 : j) * cols + i) * 3;
      const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2];
      const bx = p[u] - p[d], by = p[u + 1] - p[d + 1], bz = p[u + 2] - p[d + 2];
      let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const m = Math.sqrt(x * x + y * y + z * z) || 1;
      const k = (j * cols + i) * 3; nor[k] = x / m; nor[k + 1] = y / m; nor[k + 2] = z / m;
    }
    this.aP.needsUpdate = true; this.aN.needsUpdate = true;
  }
}
