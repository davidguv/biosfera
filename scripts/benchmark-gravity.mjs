import {Universe} from '../simulation.js';
import {advanceGravity} from '../gravity.js';
const results=[];
for(const n of [8,64,216]){
 const u=new Universe(2);let state=7;const random=()=>{state=(Math.imul(state,1664525)+1013904223)|0;return(state>>>0)/4294967296;};
 for(let i=0;i<n;i++)u.addBody(.005,1+i*.025,{phase:random()*Math.PI*2,e:.01,inc:random()*.02,node:0});
 const times=[];for(let i=0;i<35;i++){const start=performance.now();advanceGravity(u,1/30,180);if(i>=5)times.push(performance.now()-start);}times.sort((a,b)=>a-b);
 results.push({bodies:n,medianMs:+times[15].toFixed(3),p95Ms:+times[28].toFixed(3),steps:u.lastPhysicsSteps});
}
console.log(JSON.stringify(results,null,2));
