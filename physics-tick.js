import {updateSatelliteBindings} from './satellite-dynamics.js';
import {displayDistance,displayRadius,sweptContact,stellarLayout} from './layout.js';
import {starBase} from './simulation.js';
import {Universe} from './simulation.js';
import {advanceGravity,ensureMotion} from './gravity.js';
function expandedContacts(u,before,seconds){
 const time=(u.expandedContactTime||0)+seconds;u.expandedContactTime=time;const mass=starBase(u.star).mass,origin=u.starMotion,context=stellarLayout(u.star,u.age),used=new Set();
 const position=b=>{const s=b.motion,x=s.x-origin.x,y=s.y-origin.y,z=s.z-origin.z,r=Math.hypot(x,y,z),f=r?displayDistance(r,mass,context)/r:0;return{x:x*f,y:y*f,z:z*f};};
 const bodies=u.bodies.map(b=>({b,p:position(b),r:displayRadius(b,u.bodies,u.moons,mass,context)}));
 for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
  const a=bodies[i],b=bodies[j];if(used.has(a.b.id)||used.has(b.b.id)||(a.b.expandedCooldown||0)>time||(b.b.expandedCooldown||0)>time)continue;
  const t=sweptContact(before.get(a.b.id)||a.p,a.p,before.get(b.b.id)||b.p,b.p,a.r+b.r);if(t===null)continue;
  u.collide(a.b,b.b);const event=u.impacts.at(-1),survivor=u.bodies.find(p=>p.id===event.survivor);if(survivor)survivor.expandedCooldown=time+.8;
  event.contact=[(a.p.x+b.p.x)/2,(a.p.y+b.p.y)/2,(a.p.z+b.p.z)/2];u.contacts=(u.contacts||0)+1;used.add(a.b.id);used.add(b.b.id);
 }
}
// One bounded job. No catch-up queue: report only time actually simulated.
export function runPhysicsTick(job){
 const start=performance.now(),u=Universe.restore(job.universe),budget=job.budgetMs??8,age=u.age;ensureMotion(u);
 const restored=performance.now();
 const before=new Map();if(job.expandedContacts){const origin=u.starMotion||{x:0,y:0,z:0};for(const b of u.bodies)if(b.motion){const x=b.motion.x-origin.x,y=b.motion.y-origin.y,z=b.motion.z-origin.z,r=Math.hypot(x,y,z),f=r?displayDistance(r,starBase(u.star).mass,stellarLayout(u.star,u.age))/r:0;before.set(b.id,{x:x*f,y:y*f,z:z*f});}}
 const advanced=advanceGravity(u,job.orbitalYears,job.maxSteps??500,{budgetMs:budget*.7});
 const gravityEnd=performance.now();
 if(job.expandedContacts)expandedContacts(u,before,job.wallSeconds);
 const evolution=Math.max(0,job.evolutionMyr||0),steps=Math.min(240,Math.max(1,Math.ceil(evolution/.08))),dt=evolution/steps;
 if(evolution&&u.evolve)for(let i=0;i<steps;i++){u.step(dt);if(performance.now()-start>=budget)break;}
 updateSatelliteBindings(u);
 return {id:job.id,generation:job.generation,universe:u.toJSON(),advanced,evolved:u.age-age,wallSeconds:job.wallSeconds,computeMs:performance.now()-start,backend:u.lastGravityBackend==='wasm'?'wasm-worker':'javascript-reference',restoreMs:restored-start,gravityMs:gravityEnd-restored,evolutionMs:performance.now()-gravityEnd};
}
