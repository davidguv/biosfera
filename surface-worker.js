import wasmUrl from './planet-kernel.wasm?url&inline';
import {createPlanetEngine} from './planet-generator.js';
let enginePromise=null,generation=0;
self.onmessage=async({data})=>{
 if(data.action==='cancel'){generation++;return;}const token=++generation;
 try{
  enginePromise??=fetch(wasmUrl).then(r=>r.arrayBuffer()).then(createPlanetEngine);const engine=await enginePromise;if(token!==generation)return;
  let lastProgress=0;const result=await engine.generate(data.genome,data.width,{cancelled:()=>token!==generation,onProgress:progress=>{const now=performance.now();if(now-lastProgress>160){self.postMessage({id:data.id,key:data.key,progress});lastProgress=now;}}});
  if(token!==generation)return;self.postMessage({...result,id:data.id,key:data.key},[result.pixels.buffer,result.packed.buffer,result.normals.buffer,result.clouds.buffer]);
 }catch(error){if(token===generation)self.postMessage({id:data.id,key:data.key,error:String(error)});}
};
