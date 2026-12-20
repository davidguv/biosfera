import {test} from 'node:test';import assert from 'node:assert/strict';
import {CinematicCamera} from '../cinematic-camera.js';
const scene={extent:40,starRadius:1.2,subjects:[{id:1,name:'Tierra',position:[10,0,0],radius:.3},{id:2,name:'Marte',position:[-20,0,-10],radius:.2}]};
test('Auto starts from the current view, visits planets continuously and stays outside the star',()=>{
 const d=new CinematicCamera({shotSeconds:4});d.start([30,20,30],[0,0,0]);assert.deepEqual(d.position,[30,20,30]);let previous=[...d.position],maxMove=0;const visited=new Set();
 for(let i=0;i<2400;i++){const p=d.update(1/60,scene);assert.ok([...p.position,...p.target].every(Number.isFinite));assert.ok(Math.hypot(...p.position)>=scene.starRadius*1.12-1e-8);maxMove=Math.max(maxMove,Math.hypot(...p.position.map((v,i)=>v-previous[i])));previous=p.position;visited.add(p.subjectId);}
 assert.ok(visited.has(1)&&visited.has(2)&&visited.has(null));assert.ok(maxMove<1,`continuous frame displacement ${maxMove}`);
});
test('camera pauses its clock, handles empty/removed targets and stops without mutating the scene',()=>{
 const input=structuredClone(scene),d=new CinematicCamera();d.start([20,15,20],[0,0,0]);d.update(.05,input);const saved={p:[...d.position],t:d.time};d.update(0,input);assert.deepEqual(d.position,saved.p);assert.equal(d.time,saved.t);
 for(let i=0;i<100;i++)d.update(.05,{subjects:[],extent:20,starRadius:1});assert.ok(d.position.every(Number.isFinite));assert.deepEqual(input,scene);d.stop();assert.equal(d.update(.05,scene),null);
});
test('reduced-motion is opt-in and uses a slower shot clock',()=>{
 const normal=new CinematicCamera({shotSeconds:4}),slow=new CinematicCamera({shotSeconds:4,reducedMotion:true});assert.equal(slow.enabled,false);for(const d of [normal,slow])d.start([30,20,30],[0,0,0]);
 for(let i=0;i<100;i++){normal.update(.05,scene);slow.update(.05,scene);}assert.equal(normal.shot,1);assert.equal(slow.shot,0);
});
test('close-up camera tracks a moving planet instead of looking at its old position',()=>{
 const d=new CinematicCamera(),local={extent:20,starRadius:1,subjects:[{id:1,name:'Mundo',position:[10,0,0],radius:.2}]};d.start([12,3,3],[10,0,0]);
 for(let i=0;i<780;i++)d.update(1/60,local);const before=Math.hypot(...d.target.map((v,i)=>v-local.subjects[0].position[i]));
 for(let i=0;i<30;i++){local.subjects[0].position[2]+=.03;d.update(1/60,local);}
 const after=Math.hypot(...d.target.map((v,i)=>v-local.subjects[0].position[i]));assert.ok(after<before+.01,`target lag ${after}`);
});
