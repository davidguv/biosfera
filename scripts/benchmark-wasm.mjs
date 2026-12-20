// Fixed work (not a wall-time budget). Identical initial state and substep count.
// Includes packing/unpacking; interleaved runs reduce order/JIT/thermal bias.
import {readFileSync,writeFileSync} from 'node:fs';
import {Universe} from '../simulation.js';
import {advanceGravity,ensureMotion} from '../gravity.js';
import {createGravityKernel} from '../gravity-wasm.js';
const bytes=readFileSync(new URL('../gravity-kernel.wasm',import.meta.url)),kernel=await createGravityKernel(bytes);
const percentile=(a,p)=>{a.sort((x,y)=>x-y);return +a[Math.min(a.length-1,Math.floor(a.length*p))].toFixed(4);};
const results=[];
for(const n of [8,64,216]){
 const initial=new Universe(2);let seed=7;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296;};
 for(let i=0;i<n;i++)initial.addBody(.005,1+i*.025,{phase:random()*Math.PI*2,e:.01,inc:random()*.02,node:0});ensureMotion(initial);
 const data=structuredClone(initial.toJSON()),times={js:[],wasm:[]};let steps;
 for(let i=0;i<80;i++)for(const backend of i%2?['wasm','js']:['js','wasm']){
  const u=Universe.restore(structuredClone(data)),start=performance.now();advanceGravity(u,1/30,180,{kernel:backend==='wasm'?kernel:null});
  if(i>=20)times[backend].push(performance.now()-start);steps=u.lastPhysicsSteps;
 }
 const jsMedianMs=percentile(times.js,.5),wasmMedianMs=percentile(times.wasm,.5);
 results.push({bodies:n,substeps:steps,jsMedianMs,wasmMedianMs,speedup:+(jsMedianMs/wasmMedianMs).toFixed(2),jsP95Ms:percentile(times.js,.95),wasmP95Ms:percentile(times.wasm,.95)});
}
const report={runtime:process.version,measuredAt:new Date().toISOString(),method:'60 measured samples after 20 warmups, alternating backends, same state, fixed simulated time, marshalling included; Node CPU only, not GPU/FPS',kernelFileBytes:bytes.length,kernelMemoryBytes:kernel.bytes,results};
writeFileSync(new URL('../tests/wasm-benchmark.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
