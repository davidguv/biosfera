import wasmUrl from './gravity-kernel.wasm?url&inline';
import {createGravityKernel} from './gravity-wasm.js';
import {setDefaultGravityKernel} from './gravity.js';
import {runPhysicsTick} from './physics-tick.js';
// Mandatory WASM, instantiated once. Blob/data URLs also work in standalone.
let ready;
self.onmessage=async({data})=>{
 try{
  ready??=fetch(wasmUrl).then(r=>{if(!r.ok)throw Error('No se pudo cargar gravity-kernel.wasm');return r.arrayBuffer();}).then(createGravityKernel).then(kernel=>{setDefaultGravityKernel(kernel);return kernel;});
  const kernel=await ready;self.postMessage({...runPhysicsTick(data),backend:'wasm-worker',kernelBytes:kernel.bytes,precision:kernel.precision});
 }catch(error){self.postMessage({id:data.id,generation:data.generation,error:String(error)});}
};
