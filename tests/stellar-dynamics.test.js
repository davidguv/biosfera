import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Universe,stellarMass,stellarState,stellarLedger,lifetime,EARTHS_PER_SUN} from '../simulation.js';
import {ensureMotion,advanceGravity,orbitalElements,G} from '../gravity.js';
import {absorbBodyIntoStar} from '../stellar-dynamics.js';
import {groupMassEarth} from '../orbital-math.js';
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} ≠ ${b}`);
const point=(x=0,vz=0)=>({x,y:0,z:0,vx:0,vy:0,vz});
function planet(u,a=10,e=.2){return u.addBody(1,a,{e,inc:0,node:0,phase:.7});}
function momentum(u){return ['vx','vy','vz'].map(k=>stellarMass(u.star,u.age)*u.starMotion[k]+u.companions.reduce((s,c)=>s+stellarMass(c,u.age)*c.motion[k],0)+u.bodies.reduce((s,b)=>s+groupMassEarth(u,b)/EARTHS_PER_SUN*b.motion[k],0));}
function ledger(u){const s=stellarLedger(u);close(s.current+s.ejected+(u.totalMass()-s.accretedEarth)/EARTHS_PER_SUN,s.initial+u.input/EARTHS_PER_SUN,1e-12);}
test('remnant gravity uses present mass, not the progenitor mass',()=>{
 const samples=[];for(const age of [0,12000]){const u=new Universe(2);u.age=age;u.evolve=false;const b=u.addBody(1,10,{motion:point(10)});advanceGravity(u,1e-6);samples.push(-b.motion.vx/1e-6);close(samples.at(-1),G*stellarMass(u.star,age)/100,1e-8);}close(samples[1]/samples[0],.503,1e-8);
});
test('changing stellar radius alone does not change exterior gravitational acceleration',()=>{
 const speeds=[];for(const lum of [1,100]){const u=new Universe(2);u.star.lum=lum;const b=u.addBody(1,10,{motion:point(10)});advanceGravity(u,1e-6);speeds.push(b.motion.vx);}close(speeds[0],speeds[1],1e-14);
});
test('slow isotropic mass loss preserves eccentricity and a*(M+m), without orbital phase resets',()=>{
 const u=new Universe(2);u.age=10000;const b=planet(u);ensureMotion(u);const old=orbitalElements(b,u),product=old.a*(stellarMass(u.star,u.age)+b.mass/EARTHS_PER_SUN),phase=Math.atan2(b.motion.z-u.starMotion.z,b.motion.x-u.starMotion.x);
 for(let i=0;i<100;i++)u.step(10);const current=orbitalElements(b,u);close(current.e,old.e,1e-8);close(current.a*(stellarMass(u.star,u.age)+b.mass/EARTHS_PER_SUN),product,1e-10);close(Math.atan2(b.motion.z-u.starMotion.z,b.motion.x-u.starMotion.x),phase,1e-10);assert.ok(current.a>19);u.input=u.totalMass();ledger(u);
});
test('continuous wind has no artificial mass increase for low-mass stars or jump at white dwarf birth',()=>{
 for(const type of [0,1,2,3]){const u=new Universe(type),life=lifetime(stellarMass(u.star,0));let previous=Infinity;for(let i=0;i<=200;i++){const mass=stellarMass(u.star,life*(1+i/200*.11));assert.ok(mass<=previous+1e-12);previous=mass;}close(stellarMass(u.star,life*1.1-1e-7),stellarMass(u.star,life*1.1+1e-7),1e-8);}
});
test('rapid supernova mass ejection can unbind a planet without an invented velocity impulse',()=>{
 const u=new Universe(4),life=lifetime(8);u.age=life*1.1-1e-7;const b=planet(u,100,0);ensureMotion(u);const before={...b.motion},old=stellarMass(u.star,u.age);u.input=u.totalMass();u.step(2e-7);assert.equal(stellarMass(u.star,u.age),1.4);assert.ok(old>2*1.4);for(const k of Object.keys(before))close(b.motion[k],before[k],1e-10);assert.equal(orbitalElements(b,u).bound,false);assert.ok(u.events.some(e=>e.text.includes('Supernova')));ledger(u);
});
test('stellar absorption transfers mass and momentum including satellite mass; no phantom lost matter',()=>{
 const u=new Universe(2);u.starMotion=point(0,2);const b=u.addBody(2,1,{motion:point(.001,5)});u.moons.push({id:99,parentId:b.id,mass:.1,a:.001});u.input=u.totalMass();const initial=momentum(u),mass=stellarMass(u.star,u.age);absorbBodyIntoStar(u,b);close(stellarMass(u.star,u.age),mass+2.1/EARTHS_PER_SUN,1e-13);momentum(u).forEach((v,i)=>close(v,initial[i],1e-13));close(u.totalMass(),u.input);assert.equal(u.lost,0);assert.equal(u.moons.length,0);ledger(u);
});
test('resolved bodies on nearby nominal orbits do not merge when physically separated',()=>{
 const u=new Universe(2);planet(u,10);planet(u,10.01);ensureMotion(u);u.bodies[1].motion.x*=-1;u.bodies[1].motion.z*=-1;for(let i=0;i<50;i++)u.step(.08);assert.equal(u.bodies.length,2);assert.equal(u.mergers,0);
});
test('planet merger conserves group momentum with satellites and adds material volumes',()=>{
 const u=new Universe(2);u.starMotion=point();const a=u.addBody(1,10,{radius:1,motion:point(10,1),e:0}),b=u.addBody(2,10,{radius:2,motion:point(10.00001,2),e:0});u.moons.push({id:99,parentId:a.id,mass:.01,a:.001});u.input=u.totalMass();const before=momentum(u);u.collide(a,b);momentum(u).forEach((v,i)=>close(v,before[i],1e-10));close(u.totalMass(),u.input);close(u.bodies[0].radius**3,9);
});
test('a companion star gravitates and reacts instead of following a decorative orbit',()=>{
 const u=new Universe(2);u.companions=[{id:1,type:2,born:0,motion:point(10),mass:1}];u.nextId=2;ensureMotion(u);advanceGravity(u,1e-5);assert.ok(u.starMotion.vx>0);assert.ok(u.companions[0].motion.vx<0);close(u.starMotion.vx,-u.companions[0].motion.vx,1e-12);
});
test('stellar mergers keep current mass and previously ejected mass in the ledger',()=>{
 const u=new Universe(2);u.age=12000;u.companions=[{id:1,type:2,born:12000,motion:point(0),mass:1}];u.starMotion=point();u.input=0;const before=stellarLedger(u);advanceGravity(u,1e-6);assert.equal(u.companions.length,0);close(stellarLedger(u).current,before.current);close(stellarLedger(u).initial,before.initial);ledger(u);
});

test('closed eccentric system conserves energy and total momentum through pericentre',async()=>{
 const {physicalDiagnostics}=await import('../physics-diagnostics.js');const u=new Universe(2);u.evolve=false;planet(u,1,.85);ensureMotion(u);const before=physicalDiagnostics(u);for(let i=0;i<1000;i++)advanceGravity(u,.001);const after=physicalDiagnostics(u);assert.ok(Math.abs((after.energy-before.energy)/before.energy)<.0008);after.momentum.forEach((v,i)=>close(v,before.momentum[i],1e-12));after.angularMomentum.forEach((v,i)=>close(v,before.angularMomentum[i],1e-12));
});
test('binary initialization uses a local A-B orbit rather than two unrelated outer paths',async()=>{
 const {createPreset}=await import('../simulation.js');const u=createPreset('alpha');ensureMotion(u);const [a,b]=u.companions;const r=Math.hypot(b.motion.x-a.motion.x,b.motion.y-a.motion.y,b.motion.z-a.motion.z);assert.ok(r>10&&r<40);assert.ok(Math.hypot(a.motion.x,a.motion.z)>10000);const restored=Universe.restore(JSON.parse(JSON.stringify(u)));assert.deepEqual(restored.companions,u.companions);advanceGravity(u,.01);assert.ok(Number.isFinite(u.companions[0].motion.x));
});

test('legacy saves migrate progenitor-mass orbits once, not again on every worker restore',()=>{
 const old=new Universe(2),b=planet(old,10,.2);ensureMotion(old);old.age=12000;const data=JSON.parse(JSON.stringify(old));delete data.physicsModelVersion;
 const migrated=Universe.restore(data),current=orbitalElements(migrated.bodies[0],migrated);assert.equal(migrated.physicsModelVersion,11);close(current.e,.2,1e-8);assert.ok(current.a>19);const restored=Universe.restore(JSON.parse(JSON.stringify(migrated)));assert.deepEqual(restored.bodies[0].motion,migrated.bodies[0].motion);assert.deepEqual(restored.starMotion,migrated.starMotion);
});
