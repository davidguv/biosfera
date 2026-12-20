import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CinematicCamera} from '../cinematic-camera.js';
const scene={extent:40,starRadius:1.2,subjects:[{id:1,name:'Tierra',position:[10,0,0],radius:.3},{id:2,name:'Marte',position:[-20,0,-10],radius:.2}]};
const direction=o=>{const d=o.target.map((v,i)=>v-o.position[i]),r=Math.hypot(...d);return d.map(v=>v/r);};
const angle=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a.reduce((s,v,i)=>s+v*b[i],0))))*180/Math.PI;
test('Auto starts from the exact current view and provides long, genuinely vertical shots',()=>{
 const d=new CinematicCamera({comfort:'slow'});d.start([30,20,30],[0,0,0]);assert.deepEqual(d.position,[30,20,30]);assert.deepEqual(d.target,[0,0,0]);let minY=Infinity,maxY=-Infinity,maxStep=0,previous=[...d.position];const visited=new Set(),styles=new Set();
 for(let i=0;i<60*600;i++){const o=d.update(1/60,scene);assert.ok([...o.position,...o.target].every(Number.isFinite));assert.ok(Math.hypot(...o.position)>scene.starRadius*1.1);minY=Math.min(minY,o.position[1]);maxY=Math.max(maxY,o.position[1]);maxStep=Math.max(maxStep,Math.hypot(...o.position.map((v,j)=>v-previous[j])));previous=o.position;visited.add(o.subjectId);styles.add(o.style);}
 assert.ok(visited.has(1)&&visited.has(2)&&visited.has(null));assert.ok(styles.has('Tres cuartos')&&styles.has('Rasante')&&styles.has('Desde abajo'));assert.ok(minY<0&&maxY>15);assert.ok(maxStep<.04,`step ${maxStep}`);
});
test('moving, disappearing and teleported planets never bypass the pan or movement limits',()=>{
 for(const fps of [30,60,120]){
  const d=new CinematicCamera({comfort:'slow'});d.start([30,20,30],[0,0,0]);let previous=d.update(0,scene),oldVelocity=null,peakPan=0,peakAcceleration=0;
  for(let i=0;i<fps*120;i++){
   const t=i/fps,subjects=[{id:1,name:'Rápido',position:[8*Math.cos(t*2),0,8*Math.sin(t*2)],radius:.3},{id:2,name:'Exterior',position:[35*Math.cos(t*.15),0,35*Math.sin(t*.15)],radius:.5}];
   if(i===fps*45)subjects[0].position=[-200,80,100];if(i>fps*70&&i<fps*80)subjects.splice(0,1);
   const o=d.update(1/fps,{...scene,subjects}),v=o.position.map((x,j)=>(x-previous.position[j])*fps);
   peakPan=Math.max(peakPan,angle(direction(o),direction(previous))*fps);
   if(oldVelocity)peakAcceleration=Math.max(peakAcceleration,Math.hypot(...v.map((x,j)=>(x-oldVelocity[j])*fps))/Math.hypot(...previous.position));
   assert.ok(Math.hypot(...v)/Math.hypot(...previous.position)<.026);previous=o;oldVelocity=v;
  }
  assert.ok(peakPan<=.901,`${fps}fps pan ${peakPan}`);assert.ok(peakAcceleration<.012,`normalized acceleration ${peakAcceleration}`);
 }
});
test('fixed view, pausing and restart are exact, and never mutate the supplied scene',()=>{
 const input=structuredClone(scene),d=new CinematicCamera({comfort:'slow'});d.start([20,15,20],[0,0,0]);for(let i=0;i<100;i++)d.update(.05,input);const saved={p:[...d.position],target:[...d.target],t:d.time};
 d.update(0,input);assert.deepEqual(d.position,saved.p);assert.equal(d.time,saved.t);d.setComfort('fixed');for(let i=0;i<500;i++)d.update(.05,{...input,subjects:[]});assert.deepEqual(d.position,saved.p);assert.deepEqual(d.target,saved.target);assert.equal(d.time,saved.t);
 d.setComfort('slow');d.update(.05,input);assert.ok(Math.hypot(...d.position.map((v,i)=>v-saved.p[i]))<.001);assert.deepEqual(input,scene);d.stop();assert.equal(d.update(.05,scene),null);
});
test('reduced motion defaults to fixed view; explicit slow mode has lower limits',()=>{
 const normal=new CinematicCamera({comfort:'slow'}),reduced=new CinematicCamera({reducedMotion:true});assert.equal(normal.comfort,'slow');assert.equal(reduced.comfort,'fixed');assert.equal(reduced.enabled,false);reduced.setComfort('slow');assert.ok(reduced.limits().pan<normal.limits().pan);
});
test('orientation is rate-limited independently of a planet running behind the camera',()=>{
 const d=new CinematicCamera({comfort:'gentle'});d.start([10,1,1],[10,0,0]);let previous=d.update(0,scene);
 for(let i=0;i<6000;i++){const p=[Math.sin(i*.1)*30,Math.sin(i*.2)*15,Math.cos(i*.1)*30],o=d.update(.02,{...scene,subjects:[{id:1,name:'Volátil',position:p,radius:.1}]});assert.ok(angle(direction(o),direction(previous))/.02<1.601);previous=o;}
});
test('cinematic is a faster bounded default with a varied shot vocabulary and manual next shot',()=>{
 const d=new CinematicCamera();assert.equal(d.comfort,'cinematic');assert.ok(d.limits().pan<3&&d.limits().pan>1.6);d.start([30,20,30],[0,0,0]);const styles=new Set();let previous=d.update(.05,scene);
 for(let shot=0;shot<12;shot++){for(let i=0;i<80;i++){const o=d.update(.05,scene);assert.ok(angle(direction(o),direction(previous))/.05<2.801);previous=o;styles.add(o.style);}const pose=[...d.position];d.nextShot();assert.deepEqual(d.position,pose);}
 assert.ok(styles.size>=8);assert.ok(styles.has('Contraluz')&&styles.has('Desde abajo')&&styles.has('Cenital oblicuo')&&styles.has('Detalle lateral'));
});
