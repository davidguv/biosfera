import {PHYSICAL_BODY_LIMIT} from '../orbital-math.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createGravityKernel} from '../gravity-wasm.js';
import {Universe,createPreset} from '../simulation.js';
import {advanceGravity,ensureMotion,accelerations} from '../gravity.js';
import {runPhysicsTick} from '../physics-tick.js';
const bytes=readFileSync(new URL('../gravity-kernel.wasm',import.meta.url));
const close=(a,b,tol=3e-11)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
const compare=(a,b)=>{close(a.orbitYears,b.orbitYears);assert.equal(a.lastPhysicsSteps,b.lastPhysicsSteps);assert.equal(a.bodies.length,b.bodies.length);assert.equal(a.moons.length,b.moons.length);for(const [p,q]of [[a.starMotion,b.starMotion],...a.companions.map((p,i)=>[p.motion,b.companions[i].motion]),...a.bodies.map((p,i)=>[p.motion,b.bodies[i].motion]),...a.moons.map((p,i)=>[p.motion,b.moons[i].motion])])for(const key of ['x','y','z','vx','vy','vz'])close(p[key],q[key]);};
test('gravity WASM has no imports, bounded memory and explicit capacity checks',async()=>{
 const k=await createGravityKernel(bytes);assert.deepEqual(k.imports,[]);assert.equal(k.precision,'float64');assert.equal(k.bytes,8*1024*1024);assert.equal(k.capacity,PHYSICAL_BODY_LIMIT);
 assert.throws(()=>k.load(Array(1025).fill(null)),RangeError);assert.throws(()=>k.load([{s:{x:NaN},m:1,r:1}]),/no finito/);
 await assert.rejects(createGravityKernel(new Uint8Array([0,1,2,3])));
});
test('WASM pair accelerations agree with the JavaScript reference and are reciprocal',async()=>{
 const k=await createGravityKernel(bytes),items=Array.from({length:64},(_,i)=>({s:{x:1+i*.7,y:Math.sin(i),z:Math.cos(i),vx:.1,vy:.2,vz:3},m:.01+i*.003,r:.00001}));
 k.load(items);k.force(items.length);const actual=k.accelerations(items.length),expected=accelerations(items);for(let i=0;i<items.length;i++)for(let j=0;j<3;j++)close(actual[i][j],expected[i][j]);
 for(let j=0;j<3;j++)close(actual.reduce((sum,a,i)=>sum+a[j]*items[i].m,0),0,1e-12);
});
test('every preset keeps the reference trajectories, timesteps, mass and clock',async()=>{
 const k=await createGravityKernel(bytes);
 for(const name of ['solar','trappist','alpha','encounter','massloss','gallery','nursery','slingshot','moonflyby','collision']){
  const a=createPreset(name);ensureMotion(a);const b=Universe.restore(structuredClone(a.toJSON()));
  for(let i=0;i<24;i++){advanceGravity(a,.003,30,{kernel:null});advanceGravity(b,.003,30,{kernel:k});compare(a,b);close(a.totalMass(),b.totalMass());}
  assert.equal(b.lastGravityBackend,'wasm');assert.equal(a.lastGravityBackend,'javascript-reference');
 }
});
test('WASM physical collisions and stellar absorption preserve contact and material accounting',async()=>{
 const k=await createGravityKernel(bytes),a=new Universe(2);
 for(const x of [3,3.0000001])a.addBody(.001,3,{motion:{x,y:0,z:0,vx:0,vy:0,vz:3.6}});
 a.addBody(.001,1,{motion:{x:.0001,y:0,z:0,vx:0,vy:0,vz:1}});a.input=a.totalMass();ensureMotion(a);
 const b=Universe.restore(structuredClone(a.toJSON()));advanceGravity(a,.000001,10,{kernel:null});advanceGravity(b,.000001,10,{kernel:k});compare(a,b);
 assert.equal(b.bodies.length,1);assert.equal(b.contacts,1);assert.ok(b.impacts[0].physicalContact);close(a.totalMass(),b.totalMass());close(b.input,b.totalMass());assert.deepEqual(b.bodies[0].composition,a.bodies[0].composition);
});
test('WASM respects finite budgets and invalid or zero requested time',async()=>{
 const k=await createGravityKernel(bytes),u=createPreset('solar');
 const elapsed=advanceGravity(u,1000,10000,{kernel:k,budgetMs:0});assert.equal(u.lastPhysicsSteps,1);assert.ok(elapsed>0&&elapsed<.01);assert.equal(u.orbitYears,elapsed);
 for(const years of [0,-1,NaN,Infinity]){assert.equal(advanceGravity(u,years,10,{kernel:k}),0);assert.equal(u.orbitYears,elapsed);}
});
test('default test backend actually runs WASM and job timings are exposed',()=>{
 // test:reference intentionally omits the preload; this test still verifies the
 // common job protocol while all differential tests above run both engines.
 const data=runPhysicsTick({id:1,generation:0,universe:createPreset('solar').toJSON(),orbitalYears:.01,budgetMs:20});
 assert.ok(['wasm-worker','javascript-reference'].includes(data.backend));assert.ok(data.gravityMs>=0);assert.ok(data.restoreMs>=0);assert.ok(data.evolutionMs>=0);
 if(process.execArgv.includes('--import'))assert.equal(data.backend,'wasm-worker');
});
