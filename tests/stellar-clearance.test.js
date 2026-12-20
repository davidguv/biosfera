import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Universe,stellarRadiusAU,stellarState} from '../simulation.js';
import {stellarLayout,displayDistance,outsideSphereSegments} from '../layout.js';
import {advanceGravity} from '../gravity.js';
import {AsyncPhysics} from '../physics-client.js';
test('physical photosphere maps to visible photosphere for every star and evolution stage',()=>{
 for(let type=0;type<6;type++)for(const age of [3,12000,500000]){const star={type,born:0},s=stellarState(star,age),c=stellarLayout(star,age);assert.ok(Math.abs(displayDistance(c.physicalRadiusAU,s.mass,c)-c.visualRadius)<1e-8);let previous=0;for(let i=0;i<60;i++){const radius=c.physicalRadiusAU*(1+i*.1),d=displayDistance(radius,s.mass,c);assert.ok(d>=c.visualRadius-1e-10);assert.ok(d>=previous);previous=d;}}
});
test('every rendered segment stays outside the visible star, including plunging paths',()=>{
 const p=(x,y,z)=>({x,y,z});for(const [a,b]of [[p(-3,0,0),p(3,0,0)],[p(0,0,0),p(3,0,0)],[p(3,2,0),p(-3,2,0)],[p(3,0,0),p(4,0,0)]])for(const [s,e]of outsideSphereSegments(a,b,1.2))for(let i=0;i<=20;i++){const t=i/20;assert.ok(Math.hypot(s.x+(e.x-s.x)*t,s.y+(e.y-s.y)*t,s.z+(e.z-s.z)*t)>=1.2-1e-10);}
});
test('star absorption checks actual position, accounts for moons and runs even without accretion',()=>{
 const u=new Universe(2);u.evolve=false;const p=u.addBody(1,1,{motion:{x:.001,y:0,z:0,vx:0,vy:0,vz:0}});u.moons.push({id:99,parentId:p.id,mass:.01,a:.001});u.input=u.totalMass();advanceGravity(u,.001);assert.equal(u.bodies.length,0);assert.equal(u.moons.length,0);assert.equal(u.lost,0);assert.equal(u.star.accretedEarth,u.input);assert.equal(u.totalMass(),u.input);
});
test('a giant absorbs bodies inside its evolved radius, not just its initial main-sequence radius',()=>{
 const u=new Universe(2);u.age=10500;u.evolve=false;const radius=stellarRadiusAU(u.star,u.age);assert.ok(radius>.1);u.addBody(1,2,{motion:{x:radius*.5,y:0,z:0,vx:0,vy:0,vz:0}});u.input=u.totalMass();advanceGravity(u,.001);assert.equal(u.bodies.length,0);assert.equal(u.lost,0);assert.equal(u.star.accretedEarth,1);assert.equal(u.totalMass(),u.input);
});
test('visual interpolation cannot take an orbital chord through the stellar centre',()=>{
 let now=0;const c=new AsyncPhysics({createWorker:()=>({}),onUpdate:()=>{},clock:()=>now});
 const u={starMotion:{x:0,y:0,z:0},orbitYears:0,bodies:[{id:1,motion:{x:3,y:0,z:0}}]};c.capture(u,0);const v=structuredClone(u);v.bodies[0].motion.x=-3;v.orbitYears=.5;c.capture(v,40);
 for(now=40;now<=80;now+=2){const p=c.position(v.bodies[0],v,now);assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-3)<1e-9);}
});
