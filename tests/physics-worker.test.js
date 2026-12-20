import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Universe,createPreset} from '../simulation.js';
import {advanceGravity} from '../gravity.js';
import {runPhysicsTick} from '../physics-tick.js';
import {AsyncPhysics} from '../physics-client.js';
function harness(){let now=0;const messages=[],received=[];const fake={postMessage:m=>messages.push(structuredClone(m)),terminate:()=>{}};const client=new AsyncPhysics({createWorker:()=>fake,onUpdate:m=>received.push(m),clock:()=>now});return {client,messages,received,time:t=>now=t,reply:m=>fake.onmessage({data:m})};}
test('physics client keeps exactly one job in flight and never queues catch-up work',()=>{
 const h=harness(),u=createPreset('solar');h.client.tick(u,{now:0,active:true,orbitRate:1,evolutionRate:0});h.time(40);h.client.tick(u,{now:40,active:true,orbitRate:1,evolutionRate:0});
 for(let t=50;t<1000;t+=10)h.client.tick(u,{now:t,active:true,orbitRate:1,evolutionRate:0});assert.equal(h.messages.length,1);assert.equal(h.client.diagnostics().queued,1);
 h.time(1000);h.reply(runPhysicsTick(h.messages[0]));h.client.tick(u,{now:1000,active:true,orbitRate:1,evolutionRate:0});assert.equal(h.messages.length,2);assert.ok(h.messages[1].wallSeconds<=.1);
});
test('reset or user edits discard in-flight stale states',()=>{
 const h=harness(),u=createPreset('solar');h.client.tick(u,{now:0,active:true,orbitRate:1,evolutionRate:0});h.time(40);h.client.tick(u,{now:40,active:true,orbitRate:1,evolutionRate:0});h.client.invalidate();h.reply(runPhysicsTick(h.messages[0]));assert.equal(h.received.length,0);assert.equal(h.client.diagnostics().discarded,1);
 h.time(80);h.client.tick(createPreset('encounter'),{now:80,active:true,orbitRate:1,evolutionRate:0});h.reply(runPhysicsTick(h.messages[1]));assert.equal(h.received[0].universe.systemName,'Encuentro gravitatorio');
});
test('pausing discards results and does not advance through paused wall time',()=>{
 const h=harness(),u=createPreset('solar');h.client.tick(u,{now:0,active:true,orbitRate:1,evolutionRate:0});h.time(40);h.client.tick(u,{now:40,active:true,orbitRate:1,evolutionRate:0});h.time(50);h.client.tick(u,{now:50,active:false});h.reply(runPhysicsTick(h.messages[0]));assert.equal(h.received.length,0);
 h.time(5000);h.client.tick(u,{now:5000,active:true,orbitRate:1,evolutionRate:0});h.time(5040);h.client.tick(u,{now:5040,active:true,orbitRate:1,evolutionRate:0});assert.ok(h.messages[1].wallSeconds<.05);
});
test('interpolation smooths visible positions without altering saved physical state',()=>{
 const h=harness(),u=createPreset('encounter'),b=u.bodies[0];h.client.capture(u,0);const initial=h.client.position(b,u,0).x;const later=structuredClone(u);later.bodies[0].motion.x+=1;h.client.capture(later,40);const middle=h.client.position(later.bodies[0],later,60);assert.ok(middle.x>initial&&middle.x<initial+1);assert.equal(later.bodies[0].motion.x,b.motion.x+1);
});
test('finite CPU budget stops after a complete substep, never increasing timestep to catch up',()=>{
 const u=createPreset('solar');const elapsed=advanceGravity(u,1000,10000,{budgetMs:0});assert.equal(u.lastPhysicsSteps,1);assert.ok(elapsed>0&&elapsed<.01);assert.equal(u.orbitYears,elapsed);
});
test('worker snapshots preserve mass, names, satellite data and actual simulated time',()=>{
 const u=createPreset('nursery'),data=runPhysicsTick({id:9,generation:4,universe:structuredClone(u.toJSON()),orbitalYears:.01,evolutionMyr:.1,wallSeconds:.03,budgetMs:20});const v=Universe.restore(data.universe);assert.equal(data.id,9);assert.equal(data.generation,4);assert.ok(Math.abs(v.totalMass()-v.input)<1e-8);assert.ok(v.bodies.every(b=>b.name));assert.ok(data.advanced>0);assert.ok(data.computeMs>=0);assert.ok(data.evolved>0);
});
test('historical impact events are not resent into worker jobs',()=>{
 const h=harness(),u=createPreset('nursery');u.impacts.push({id:1});h.client.tick(u,{now:0,active:true,orbitRate:1,evolutionRate:0});h.time(40);h.client.tick(u,{now:40,active:true,orbitRate:1,evolutionRate:0});assert.deepEqual(h.messages[0].universe.impacts,[]);assert.equal(u.impacts.length,1);
});
test('WASM initialization failure is explicit and never silently starts JavaScript physics',()=>{
 const h=harness(),u=createPreset('solar');h.client.tick(u,{now:0,active:true,orbitRate:1,evolutionRate:0});h.time(40);h.client.tick(u,{now:40,active:true,orbitRate:1,evolutionRate:0});
 const job=h.messages[0];h.reply({id:job.id,generation:job.generation,error:'WASM unavailable'});assert.equal(h.client.diagnostics().backend,'unavailable');assert.equal(h.client.diagnostics().queued,0);assert.equal(h.received.length,0);
 h.time(80);assert.equal(h.client.tick(u,{now:80,active:true,orbitRate:1,evolutionRate:0}),false);assert.equal(h.messages.length,1);
});
test('lunar interpolation follows the resolved host and never shortcuts through its centre',()=>{
 let now=0;const c=new AsyncPhysics({createWorker:()=>({}),onUpdate:()=>{},clock:()=>now});
 const u={starMotion:{x:0,y:0,z:0},orbitYears:0,bodies:[{id:1,motion:{x:10,y:0,z:0}}],moons:[{id:2,parentId:1,motion:{x:10.01,y:0,z:0}}]};c.capture(u,0);
 const v=structuredClone(u);v.bodies[0].motion.x=11;v.moons[0].motion.x=10.99;c.capture(v,40);
 for(now=40;now<=80;now+=2){const m=c.position(v.moons[0],v,now),p=c.position(v.bodies[0],v,now);assert.ok(Math.abs(Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)-.01)<1e-9);}
});
