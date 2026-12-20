import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Universe,createPreset,EARTHS_PER_SUN} from '../simulation.js';
import {G,ensureMotion,accelerations,advanceGravity,orbitalElements} from '../gravity.js';
function energy(u){const all=[{s:u.starMotion,m:1},...u.bodies.map(b=>({s:b.motion,m:b.mass/EARTHS_PER_SUN}))];let E=0;for(let i=0;i<all.length;i++){const {s,m}=all[i];E+=m*(s.vx*s.vx+s.vy*s.vy+s.vz*s.vz)/2;for(let j=i+1;j<all.length;j++){const q=all[j];E-=G*m*q.m/Math.hypot(s.x-q.s.x,s.y-q.s.y,s.z-q.s.z);}}return E;}
test('pair gravity responds to mass, distance, and accelerates both bodies',()=>{
 const s=x=>({x,y:0,z:0});const a=accelerations([{s:s(0),m:1},{s:s(2),m:3}]);assert.ok(Math.abs(a[0][0]-G*3/4)<1e-10);assert.ok(Math.abs(a[0][0]+3*a[1][0])<1e-10);
});
test('Verlet preserves energy over repeated Earth orbits and moves the star',()=>{
 const u=new Universe(2);u.addBody(1,1,{e:.0167,inc:0,node:0,phase:0});ensureMotion(u);const initial=energy(u);for(let i=0;i<2000;i++)advanceGravity(u,.002);assert.ok(Math.abs((energy(u)-initial)/initial)<2e-5);assert.ok(Math.hypot(u.starMotion.x,u.starMotion.z)>1e-8);
});
test('close massive encounter measurably changes a trajectory and osculating orbit',()=>{
 const u=createPreset('encounter'),control=Universe.restore(JSON.parse(JSON.stringify(u)));control.bodies=control.bodies.filter(b=>b.name==='Viajero');ensureMotion(u);ensureMotion(control);const b=u.bodies.find(b=>b.name==='Viajero'),initial=orbitalElements(b,u);
 for(let i=0;i<500;i++){advanceGravity(u,.002);advanceGravity(control,.002);}
 const c=control.bodies[0],distance=Math.hypot(b.motion.x-c.motion.x,b.motion.z-c.motion.z);assert.ok(distance>.001,`deflection ${distance} AU`);assert.ok(Math.abs(orbitalElements(b,u).e-initial.e)>.001);
});
test('physical impacts merge with momentum and mass accounted for',()=>{
 const u=new Universe(2);const a=u.addBody(1,3,{motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3.6}}),b=u.addBody(.1,3,{motion:{x:3.00001,y:0,z:0,vx:0,vy:0,vz:3.6}});u.input=u.totalMass();advanceGravity(u,.00001);assert.equal(u.bodies.length,1);assert.equal(u.contacts,1);assert.ok(u.impacts[0].physicalContact);assert.ok(Math.abs(u.totalMass()-u.input)<1e-10);
});
test('orbital motion persists through saves and timestep budget reports only simulated time',()=>{
 const u=createPreset('solar');ensureMotion(u);const elapsed=advanceGravity(u,1000,2);assert.ok(elapsed>0&&elapsed<1);assert.equal(u.orbitYears,elapsed);const restored=Universe.restore(JSON.parse(JSON.stringify(u)));assert.deepEqual(restored.bodies[0].motion,u.bodies[0].motion);assert.equal(advanceGravity(u,NaN),0);
});
test('individual planets are not merged by the statistical population model',()=>{
 const u=createPreset('encounter'),ids=u.bodies.map(b=>b.id);u.evolve=true;for(let i=0;i<100;i++)u.step(.01);assert.deepEqual(u.bodies.map(b=>b.id),ids);assert.equal(u.mergers,0);
 const count=u.bodies.length;u.add('planet',4,300);assert.equal(u.bodies.length,count+1);assert.equal(u.bodies.at(-1).mass,300);assert.ok(u.bodies.at(-1).isPlanet);assert.ok(u.bodies.at(-1).gas);
});
