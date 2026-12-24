import { build } from './monde.js?v=1';
onmessage = async e => { try { const W = await build(e.data.q, e.data.base); postMessage(W, [W.B, W.P.buffer, W.M, W.I.buffer, W.champ.G.buffer]); } catch (x) { postMessage({ err: String(x.stack || x) }); } };
