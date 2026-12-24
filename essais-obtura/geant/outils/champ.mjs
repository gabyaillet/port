/* Fabrique champ.bin. À relancer après chaque changement de l'anatomie dans corps.js : node outils/champ.mjs */
import { champ, PRES } from '../corps.js'; import zlib from 'node:zlib'; import fs from 'node:fs';
const { F, AX, AY, AZ, D, O, h } = champ(), N = F.length, d = new Int16Array(N); let near = 0;
for (let q = 0; q < N; q++) { const v = Math.max(-1.2, Math.min(1.7, F[q])); d[q] = Math.round(v / .004); if (Math.abs(d[q]) >= PRES) d[q] = Math.sign(v) * Math.max(PRES, Math.round(v / .04) * 10); else near++; }
const out = Buffer.alloc(32 + N * 2 + near * 3); D.forEach((x, i) => out.writeInt32LE(x, i * 4)); O.forEach((x, i) => out.writeFloatLE(x, 12 + i * 4)); out.writeFloatLE(h, 24); out.writeInt32LE(near, 28);
let p = 0, k = 0; const last = [0, 0, 0]; for (let q = 0; q < N; q++) { const e = d[q] - p, x = e << 1 ^ e >> 31; p = d[q]; out[32 + q] = x & 255; out[32 + N + q] = x >> 8 & 255; if (Math.abs(d[q]) < PRES) { const l = Math.hypot(AX[q], AY[q], AZ[q]) || 1; [AX, AY, AZ].forEach((A, j) => { const v = Math.round(A[q] / l * 100); out[32 + N * 2 + near * j + k] = v - last[j] & 255; last[j] = v; }); k++; } }
fs.writeFileSync(new URL('../champ.bin', import.meta.url), zlib.gzipSync(out, { level: 9 }));
