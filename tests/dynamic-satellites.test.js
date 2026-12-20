import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Universe,createPreset,EARTHS_PER_SUN,stellarMass} from '../simulation.js';
import {ensureMotion,advanceGravity,orbitalElements,orbitPoints} from '../gravity.js';
import {relativeOrbit} from '../orbital-math.js';
import {physicalDiagnostics} from '../physics-diagnostics.js';
const close=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
const evolve=(u,years,n=200)=>{for(let i=0;i<n;i++)advanceGravity(u,years/n,2000);};
const checkMomentum=(before,u)=>physicalDiagnostics(u).momentum.forEach((v,i)=>close(v,before[i],1e-12));
test('close WASM encounter ejects an initially bound planet without scripted kicks',()=>{
 const u=createPreset('slingshot');ensureMotion(u);const b=u.bodies.find(b=>b.name==='Viajero'),initial=orbitalElements(b,u),momentum=physicalDiagnostics(u).momentum,control=Universe.restore(structuredClone(u.toJSON()));control.bodies=control.bodies.filter(x=>x.id===b.id);
 assert.equal(initial.bound,true);evolve(u,.02);evolve(control,.02);
 assert.equal(u.bodies.length,2);assert.equal(orbitalElements(b,u).bound,false);assert.ok(orbitPoints(b,u).length>2);assert.ok(orbitPoints(b,u).flat().every(Number.isFinite));assert.equal(orbitalElements(control.bodies[0],control).bound,true);assert.ok(u.events.some(e=>e.text.includes('trayectoria de escape')));checkMomentum(momentum,u);close(u.totalMass(),u.input);
});
test('a closer encounter produces an actual physical merger, not an enlarged-contact demonstration',()=>{
 const u=createPreset('collision');ensureMotion(u);const p=physicalDiagnostics(u).momentum;evolve(u,.02);
 assert.equal(u.bodies.length,1);assert.equal(u.contacts,1);assert.ok(u.impacts[0].physicalContact);close(u.bodies[0].mass,318.83);close(u.totalMass(),u.input);checkMomentum(p,u);
});
test('a flying giant perturbs and releases a real satellite without deleting its mass',()=>{
 const u=createPreset('moonflyby');ensureMotion(u);const moon=u.moons[0],parent=u.bodies.find(b=>b.id===moon.parentId),before=relativeOrbit(moon,parent.motion,parent.mass/EARTHS_PER_SUN,moon.mass/EARTHS_PER_SUN),initial={...moon.motion},p=physicalDiagnostics(u).momentum;
 assert.equal(before.bound,true);evolve(u,.02);assert.ok(!u.moons.includes(moon));assert.ok(u.bodies.includes(moon));assert.equal(moon.formerMoon,true);assert.equal(moon.binding.bound,false);assert.notDeepEqual(moon.motion,initial);assert.equal(u.lost,0);close(u.totalMass(),u.input);checkMomentum(p,u);
 assert.ok(u.events.some(e=>e.text.includes('liberado')));
});
test('satellite creation preserves barycentric position and momentum and persists real states',()=>{
 const u=new Universe(2);u.evolve=false;const p=u.addBody(2,10,{phase:0,e:0,inc:0,node:0});ensureMotion(u);const origin={...p.motion},mass=p.mass;
 const m=u.formMoon(p.id,{mass:.02,a:.003,phase:0,e:0,inc:0});assert.ok(m.motion);
 for(const k of Object.keys(origin))close((p.motion[k]*p.mass+m.motion[k]*m.mass)/mass,origin[k],1e-12);
 const restored=Universe.restore(structuredClone(u.toJSON()));ensureMotion(restored);assert.deepEqual(restored.moons[0].motion,m.motion);assert.deepEqual(restored.bodies[0].motion,p.motion);
});
test('an isolated moon stays bound while all resolved masses conserve energy and momentum',()=>{
 const u=new Universe(2);u.evolve=false;const p=u.addBody(1,10,{phase:0,e:0,inc:0,node:0});u.formMoon(p.id,{mass:.01,a:.0025,phase:0,e:0,inc:0});u.input=u.totalMass();ensureMotion(u);const m=u.moons[0],initial=physicalDiagnostics(u);evolve(u,.2,600);
 assert.ok(u.moons.includes(m));assert.ok(relativeOrbit(m,p.motion,p.mass/EARTHS_PER_SUN,m.mass/EARTHS_PER_SUN).bound);assert.ok(Math.abs((physicalDiagnostics(u).energy-initial.energy)/initial.energy)<5e-5);checkMomentum(initial.momentum,u);close(u.totalMass(),u.input);
});
test('moon impact and stellar absorption affect only physically contacting masses',()=>{
 const u=new Universe(2);u.evolve=false;u.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0};const p=u.addBody(.1,3,{motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3}});
 u.moons.push({id:99,name:'Impactante',parentId:p.id,mass:.0001,a:.002,e:0,motion:{x:3.00001,y:0,z:0,vx:0,vy:0,vz:3}});u.input=u.totalMass();const mom=physicalDiagnostics(u).momentum;advanceGravity(u,1e-7,100);
 assert.equal(u.moons.length,0);assert.equal(u.bodies.length,1);close(p.mass,.1001);close(u.totalMass(),u.input);checkMomentum(mom,u);
 const v=new Universe(2);v.evolve=false;v.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0};const host=v.addBody(1,1,{motion:{x:.001,y:0,z:0,vx:0,vy:0,vz:1}});
 v.moons.push({id:77,name:'Superviviente',parentId:host.id,mass:.01,a:.1,motion:{x:.1,y:0,z:0,vx:0,vy:0,vz:10}});v.input=v.totalMass();advanceGravity(v,1e-7,100);
 close(v.star.accretedEarth,1);assert.ok(v.bodies.some(b=>b.name==='Superviviente'));assert.equal(v.lost,0);close(v.totalMass(),v.input);
});
test('UI additions respect the WASM entry limit including resolved satellites',()=>{
 const u=new Universe(2),p=u.addBody(1,10);u.moons=Array.from({length:1022},(_,i)=>({id:1000+i,parentId:-1,mass:.00001}));const input=u.input,mass=p.mass;
 assert.equal(u.add('planet',3,1),false);assert.equal(u.add('asteroids',3,1),false);assert.equal(u.formMoon(p.id),null);assert.equal(u.input,input);assert.equal(p.mass,mass);
});
test('radial escape paths have finite guides even with zero angular momentum',()=>{
 const u=new Universe(2);u.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0};const p=u.addBody(1,3,{motion:{x:3,y:0,z:0,vx:6,vy:0,vz:0}});
 assert.equal(orbitalElements(p,u).bound,false);const points=orbitPoints(p,u);assert.equal(points.length,97);assert.ok(points.flat().every(Number.isFinite));assert.ok(points.every(p=>p[0]>0));
});
