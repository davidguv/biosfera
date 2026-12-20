import {writeFileSync} from 'node:fs';
import {CinematicCamera} from '../cinematic-camera.js';
const results=[];
for(const fps of [30,60,120]){
 const d=new CinematicCamera({comfort:'slow'});d.start([30,20,30],[0,0,0]);let previous,oldVelocity;const r={fps,comfort:'slow',seconds:120,peakAngularDegreesPerSecond:0,peakWorldSpeed:0,peakWorldAcceleration:0,minElevation:90,maxElevation:-90};
 for(let i=0;i<fps*120;i++){
  const t=i/fps,subjects=[{id:1,name:'Interior',position:[8*Math.cos(t*2),0,8*Math.sin(t*2)],radius:.3},{id:2,name:'Exterior',position:[35*Math.cos(t*.15),0,35*Math.sin(t*.15)],radius:.5}],o=d.update(1/fps,{subjects,extent:40,starRadius:1.2}),dir=o.target.map((v,j)=>v-o.position[j]),length=Math.hypot(...dir),forward=dir.map(v=>v/length);
  r.minElevation=Math.min(r.minElevation,o.elevation);r.maxElevation=Math.max(r.maxElevation,o.elevation);
  if(previous){const velocity=o.position.map((v,j)=>(v-previous.position[j])*fps);r.peakWorldSpeed=Math.max(r.peakWorldSpeed,Math.hypot(...velocity));r.peakAngularDegreesPerSecond=Math.max(r.peakAngularDegreesPerSecond,Math.acos(Math.max(-1,Math.min(1,forward.reduce((a,v,j)=>a+v*previous.forward[j],0))))*180/Math.PI*fps);if(oldVelocity)r.peakWorldAcceleration=Math.max(r.peakWorldAcceleration,Math.hypot(...velocity.map((v,j)=>(v-oldVelocity[j])*fps)));oldVelocity=velocity;}previous={position:o.position,forward};
 }
 results.push(r);
}
const report={method:'120 simulated seconds, same two moving targets and initial pose, no rendering or physics changes; world units are scene-specific, not a medical comfort guarantee',legacy:{commit:'ee6dfeb',fps:60,peakAngularDegreesPerSecond:34.482380777239044,peakWorldSpeed:22.542793516275353,peakWorldAcceleration:35.4095349074122},current:results};
writeFileSync(new URL('../tests/camera-comfort-benchmark.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
