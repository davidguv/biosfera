import {runPhysicsTick} from './physics-tick.js';
self.onmessage=({data})=>{try{self.postMessage(runPhysicsTick(data));}catch(error){self.postMessage({id:data.id,generation:data.generation,error:String(error)});}};
