// Calcule la profondeur d'une image de la caméra, sur l'appareil du visiteur. Rien n'est envoyé.
import * as ort from './ort.webgpu.min.mjs';
const W=252,H=196,c=new OffscreenCanvas(W,H),x=c.getContext('2d',{willReadFrequently:true}),e=new Float32Array(3*W*H);let s;
ort.env.wasm.wasmPaths=new URL('./',import.meta.url).href;ort.env.wasm.numThreads=1;ort.env.logLevel='error';
async function charge(){
 const r=await fetch(new URL('./profondeur.onnx',import.meta.url));if(!r.ok)throw Error('modèle '+r.status);const n=24870239,b=new Uint8Array(n+64);let k=0;const l=r.body.getReader();for(;;){const {done,value}=await l.read();if(done)break;b.set(value,k);k+=value.length;postMessage({part:k/n})}
 const m=b.subarray(0,k);let gpu=false;try{gpu=!!(self.navigator.gpu&&await navigator.gpu.requestAdapter())}catch{}
 for(const ep of gpu?['webgpu','wasm']:['wasm'])try{s=await ort.InferenceSession.create(m,{executionProviders:[ep],graphOptimizationLevel:'all'});postMessage({pret:ep});return}catch(q){if(ep=='wasm')throw q}
}
self.onmessage=async m=>{try{if(m.data=='charge')return await charge();
 x.drawImage(m.data,0,0,W,H);const d=x.getImageData(0,0,W,H).data;for(let i=0,p=0;i<W*H;i++,p+=4){e[i]=(d[p]/255-.485)/.229;e[i+W*H]=(d[p+1]/255-.456)/.224;e[i+2*W*H]=(d[p+2]/255-.406)/.225}
 const r=await s.run({image:new ort.Tensor('float32',e,[1,3,H,W])}),z=new Float32Array(await r[s.outputNames[0]].getData());postMessage({z,im:m.data},[z.buffer,m.data])}catch(q){postMessage({erreur:String(q&&q.message||q)})}};
