import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPreset,starBase} from '../simulation.js';
import {displayDistance,displayRadius,displayMoonDistance,orbitClearance,sweptContact} from '../layout.js';
test('adding solids, dust or gas unfreezes Solar preset',()=>{
 for(const kind of ['asteroids','cloud','gas']){const u=createPreset('solar'),age=u.age;assert.equal(u.evolve,false);assert.equal(u.add(kind,1,1),true);assert.equal(u.evolve,true);u.step(.01);assert.ok(u.age>age);assert.ok(Math.abs(u.totalMass()-u.input)<1e-8);}
});
test('swept 3D contacts detect fast crossings but reject perspective-only overlap',()=>{
 const p=(x,y,z)=>({x,y,z});
 assert.notEqual(sweptContact(p(-5,0,0),p(5,0,0),p(0,0,0),p(0,0,0),.5),null);
 assert.equal(sweptContact(p(-5,3,0),p(5,3,0),p(0,0,0),p(0,0,0),.5),null);
 assert.equal(sweptContact(p(0,0,0),p(0,0,0),p(0,0,3),p(0,0,3),.5),null);
 assert.notEqual(sweptContact(p(0,0,0),p(0,0,0),p(.1,0,0),p(.1,0,0),.5),null);
});
test('solar moons stay within their own orbital lanes and outside their parent',()=>{
 const u=createPreset('solar'),mass=starBase(u.star).mass;
 for(const p of u.bodies){
  const children=u.moons.filter(m=>m.parentId===p.id).sort((a,b)=>a.a-b.a);let previous=0;
  for(const moon of children){
   const d=displayMoonDistance(moon,p,u.bodies,u.moons,mass),r=displayRadius(p,u.bodies,u.moons,mass);
   assert.ok(d>2*r,p.name+': moon outside surface');assert.ok(d>=previous);previous=d;
   assert.ok(d+r*.24<orbitClearance(p,u.bodies,mass)*.5,p.name+': moon stays within lane');
   for(const other of u.bodies.filter(b=>b.id!==p.id)){
    const near=displayDistance(p.a,mass)*(1-p.e)-d-r*.24,far=displayDistance(p.a,mass)*(1+p.e)+d+r*.24;
    const otherNear=displayDistance(other.a,mass)*(1-other.e)-displayRadius(other,u.bodies,u.moons,mass);
    const otherFar=displayDistance(other.a,mass)*(1+other.e)+displayRadius(other,u.bodies,u.moons,mass);
    assert.ok(far<otherNear||near>otherFar,`${p.name}/${moon.name} clear of ${other.name}`);
   }
  }
 }
});
test('contact merger changes bodies, retains a named planet and accounts for all mass',()=>{
 const u=createPreset('solar'),earth=u.bodies.find(p=>p.name==='Tierra'),b=u.addBody(.0001,1);u.input+=b.mass;
 const before=u.totalMass();u.collide(earth,b);
 assert.ok(!u.bodies.includes(b));assert.equal(earth.name,'Tierra');assert.equal(earth.kind,'planet');
 assert.ok(Math.abs(u.totalMass()-before)<1e-9);assert.ok(u.events[0].text.includes('impacto'));
});

test('statistical impact onto a larger named planet preserves that planet as survivor',()=>{
 const u=createPreset('solar'),earth=u.bodies.find(p=>p.name==='Tierra'),small=u.addBody(.0001,1);
 u.collide(small,earth);assert.ok(u.bodies.includes(earth));assert.ok(!u.bodies.includes(small));assert.equal(u.impacts.at(-1).survivor,earth.id);assert.equal(earth.name,'Tierra');
});
