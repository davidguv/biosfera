// AU, Julian years and solar masses. Velocity-Verlet, reciprocal pair forces.
import {absorbBodyIntoStar} from './stellar-dynamics.js';
import {groupMassEarth,dynamicMassEarth,keplerState} from './orbital-math.js';
import {initializeSatellites,updateSatelliteBindings,materializeMoon} from './satellite-dynamics.js';
import {EARTHS_PER_SUN,starBase,stellarState,stellarMass,TYPES,radiusEarth,stellarRadiusAU,absorbBodiesInStar} from './simulation.js';
export const G=4*Math.PI*Math.PI;
const EARTH_AU=4.26352e-5;
let defaultKernel=null;
// Browser worker installs WASM before accepting a job. null is the explicit JS
// reference for tests/benchmarks, not an automatic runtime fallback.
export function setDefaultGravityKernel(kernel){defaultKernel=kernel;}

export {keplerState} from './orbital-math.js';
export function ensureMotion(u,years=0){
 u.starMotion??={x:0,y:0,z:0,vx:0,vy:0,vz:0};
 // Hierarchical initial states are only a starting approximation; subsequent
 // motion is integrated with all reciprocal forces, not imposed Kepler curves.
 const children=new Map();for(const c of u.companions)if(c.parentStarId)children.set(c.parentStarId,c);
 for(const c of u.companions)if(!c.motion){
  const parent=u.companions.find(p=>p.id===c.parentStarId),origin=parent?.motion||u.starMotion,child=children.get(c.id),central=parent?stellarMass(parent,u.age):stellarMass(u.star,u.age),mass=stellarMass(c,u.age)+(child?stellarMass(child,u.age):0),s=keplerState({...c,e:c.e||0,inc:c.inc||0,node:c.node||0},years,central+mass);
  if(parent){const fraction=stellarMass(c,u.age)/(central+stellarMass(c,u.age));for(const k of ['x','y','z','vx','vy','vz']){const base=origin[k];origin[k]=base-s[k]*fraction;s[k]=base+s[k]*(1-fraction);}}
  else for(const k of ['x','y','z','vx','vy','vz'])s[k]+=origin[k];c.motion=s;
 }
 for(const b of u.bodies)if(!b.motion){const s=keplerState(b,years,stellarMass(u.star,u.age)+groupMassEarth(u,b)/EARTHS_PER_SUN);for(const k of ['x','y','z','vx','vy','vz'])s[k]+=u.starMotion[k];b.motion=s;}
 initializeSatellites(u);
}
function entries(u){
 const mass=stellarMass(u.star,u.age);
 return [{id:0,star:u.star,s:u.starMotion,m:mass,r:stellarRadiusAU(u.star,u.age)},...u.companions.map(c=>({id:c.id,star:c,s:c.motion,m:stellarMass(c,u.age),r:stellarRadiusAU(c,u.age)})),...u.bodies.map(b=>({id:b.id,b,s:b.motion,m:dynamicMassEarth(u,b)/EARTHS_PER_SUN,r:radiusEarth(b)*EARTH_AU})),...u.moons.filter(m=>m.motion).map(b=>({id:b.id,b,moon:true,s:b.motion,m:b.mass/EARTHS_PER_SUN,r:radiusEarth(b)*EARTH_AU}))];
}
// One traversal supplies pair forces, encounter timestep and collision candidates.
// Typed arrays and reused endpoint accelerations avoid three redundant O(N²) scans.
function forcePass(items,output){
 output.fill(0);let limit=.02;const contacts=[];
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
  const p=items[i],q=items[j],dx=q.s.x-p.s.x,dy=q.s.y-p.s.y,dz=q.s.z-p.s.z;
  const raw=dx*dx+dy*dy+dz*dz,d2=raw+1e-14,r=Math.sqrt(d2),f=G/(d2*r),fp=f*p.m,fq=f*q.m,ii=i*3,jj=j*3;
  output[ii]+=dx*fq;output[ii+1]+=dy*fq;output[ii+2]+=dz*fq;output[jj]-=dx*fp;output[jj+1]-=dy*fp;output[jj+2]-=dz*fp;
  const vx=q.s.vx-p.s.vx,vy=q.s.vy-p.s.vy,vz=q.s.vz-p.s.vz,v2=vx*vx+vy*vy+vz*vz;
  const freeFall=.035*Math.sqrt(Math.max(r,1e-7)**3/(G*(p.m+q.m)));
  const transit=.08*Math.max(r,p.r+q.r)/Math.sqrt(Math.max(v2,1e-16));
  if(freeFall<limit)limit=freeFall;if(transit<limit)limit=transit;
  if(raw<=(p.r+q.r)**2)contacts.push([i,j]);
 }
 return {limit:Math.max(1e-8,limit),contacts};
}
export function accelerations(items){const buffer=new Float64Array(items.length*3);forcePass(items,buffer);return items.map((_,i)=>[buffer[i*3],buffer[i*3+1],buffer[i*3+2]]);}
function resolveContacts(u,items,pairs){
 if(!pairs.length)return false;const used=new Set();let changed=false;
 for(const [i,j]of pairs){const p=items[i],q=items[j];if(used.has(p.id)||used.has(q.id))continue;
  if(p.star&&q.star){const survivor=p.id===0?p:q.id===0?q:p,other=survivor===p?q:p,keys=['x','y','z','vx','vy','vz'],a=stellarState(survivor.star,u.age),b=stellarState(other.star,u.age),mass=a.evolutionMass+b.evolutionMass,history=(survivor.star.windHistorySun||0)+(other.star.windHistorySun||0)+a.ejectedMass+b.ejectedMass,accreted=(survivor.star.accretedEarth||0)+(other.star.accretedEarth||0);for(const k of keys)survivor.s[k]=(p.s[k]*p.m+q.s[k]*q.m)/(p.m+q.m);const type=TYPES.reduce((best,t,i)=>Math.abs(t.mass-mass)<Math.abs(TYPES[best].mass-mass)?i:best,0);Object.assign(survivor.star,{type,mass,born:u.age,accretedEarth:accreted,windHistorySun:history});delete survivor.star.lum;delete survivor.star.temp;u.companions=u.companions.filter(c=>c.id!==other.id);u.log('Fusión estelar idealizada: masa y momento conservados.','star');used.add(p.id);used.add(q.id);u.dynamicsRevision=(u.dynamicsRevision||0)+1;}
  else if(p.star||q.star){const star=p.star?p:q,body=p.b?p:q;absorbBodyIntoStar(u,body.b,{id:star.id,star:star.star,motion:star.s});used.add(body.id);}
  else{if(p.moon)materializeMoon(u,p.b);if(q.moon)materializeMoon(u,q.b);const contact=[(p.s.x+q.s.x)/2-u.starMotion.x,(p.s.y+q.s.y)/2-u.starMotion.y,(p.s.z+q.s.z)/2-u.starMotion.z];u.collide(p.b,q.b);u.impacts.at(-1).physicalContact=contact;u.contacts=(u.contacts||0)+1;used.add(p.id);used.add(q.id);}
  changed=true;
 }
 return changed;
}
// Exact reciprocal forces (no distant-body approximation). A finite time budget
// slows orbital time instead of using larger, less accurate integration steps.
export function advanceGravity(u,years,maxSteps=180,{budgetMs=Infinity,kernel=defaultKernel}={}){
 if(kernel)return advanceWasmGravity(u,years,maxSteps,budgetMs,kernel);
 if(!Number.isFinite(years)||years<=0)return 0;ensureMotion(u);absorbBodiesInStar(u);const start=performance.now();let advanced=0,steps=0,items=entries(u);
 let acceleration=new Float64Array(items.length*3),nextAcceleration=new Float64Array(items.length*3),pass=forcePass(items,acceleration);
 while(advanced<years-1e-12&&steps<maxSteps){
  const h=Math.min(years-advanced,pass.limit),half=h*.5;
  for(let i=0;i<items.length;i++){const s=items[i].s,k=i*3;s.vx+=acceleration[k]*half;s.vy+=acceleration[k+1]*half;s.vz+=acceleration[k+2]*half;s.x+=s.vx*h;s.y+=s.vy*h;s.z+=s.vz*h;}
  pass=forcePass(items,nextAcceleration);
  if(resolveContacts(u,items,pass.contacts)){items=entries(u);acceleration=new Float64Array(items.length*3);nextAcceleration=new Float64Array(items.length*3);pass=forcePass(items,nextAcceleration);}
  for(let i=0;i<items.length;i++){const s=items[i].s,k=i*3;s.vx+=nextAcceleration[k]*half;s.vy+=nextAcceleration[k+1]*half;s.vz+=nextAcceleration[k+2]*half;}
  const swap=acceleration;acceleration=nextAcceleration;nextAcceleration=swap;
  advanced+=h;steps++;if(performance.now()-start>=budgetMs)break;
 }
 u.orbitYears=(u.orbitYears||0)+advanced;u.lastPhysicsMs=performance.now()-start;u.lastPhysicsSteps=steps;u.lastGravityBackend='javascript-reference';updateSatelliteBindings(u);return advanced;
}
function advanceWasmGravity(u,years,maxSteps,budgetMs,kernel){
 if(!Number.isFinite(years)||years<=0)return 0;
 ensureMotion(u);absorbBodiesInStar(u);const start=performance.now();
 let advanced=0,steps=0,items=entries(u);kernel.load(items);let pass=kernel.force(items.length);
 while(advanced<years-1e-12&&steps<maxSteps){
  const h=Math.min(years-advanced,pass.limit);kernel.drift(items.length,h);pass=kernel.force(items.length);
  if(pass.contacts.length){
   kernel.store(items);
   if(resolveContacts(u,items,pass.contacts)){items=entries(u);kernel.load(items);pass=kernel.force(items.length);}
  }
  kernel.kick(items.length,h);advanced+=h;steps++;
  if(performance.now()-start>=budgetMs)break;
 }
 kernel.store(items);u.orbitYears=(u.orbitYears||0)+advanced;u.lastPhysicsMs=performance.now()-start;u.lastPhysicsSteps=steps;u.lastGravityBackend='wasm';updateSatelliteBindings(u);return advanced;
}
export function orbitalElements(body,u,parent=null){
 const s=body.motion,o=parent?.motion||u.starMotion;if(!s||!o)return null;
 const r=[s.x-o.x,s.y-o.y,s.z-o.z],v=[s.vx-o.vx,s.vy-o.vy,s.vz-o.vz],R=Math.hypot(...r),mu=G*(parent?(parent.mass+body.mass)/EARTHS_PER_SUN:stellarMass(u.star,u.age)+dynamicMassEarth(u,body)/EARTHS_PER_SUN);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],h=cross(r,v),H=Math.hypot(...h),vxh=cross(v,h),ev=vxh.map((x,i)=>x/mu-r[i]/R),e=Math.hypot(...ev),energy=v.reduce((s,x)=>s+x*x,0)/2-mu/R;
 const p=e>1e-6?ev.map(x=>x/e):r.map(x=>x/R),normal=H>1e-14?h.map(x=>x/H):[0,1,0],q=cross(normal,p);
 return {a:-mu/(2*energy),e,energy,p,q,l:H*H/mu,r:R,speed:Math.hypot(...v),bound:energy<0};
}
export function orbitPoints(body,u,count=96){
 const el=orbitalElements(body,u);if(!el)return [];
 if(el.l<1e-14){const s=body.motion,o=u.starMotion,d=[s.x-o.x,s.y-o.y,s.z-o.z],R=Math.hypot(...d);if(R<1e-12)return [];return Array.from({length:count+1},(_,i)=>d.map(v=>v*(.1+2.4*i/count)));}
 if(!el.bound||el.e>.98){const maxR=Math.max(el.r*2.5,el.l,1e-8),limit=Math.acos(Math.max(-1,Math.min(1,(el.l/maxR-1)/Math.max(el.e,1e-12)))),points=[];for(let i=0;i<=count;i++){const t=-limit+i/count*2*limit,r=Math.min(maxR,el.l/Math.max(1e-14,1+el.e*Math.cos(t)));points.push(el.p.map((p,j)=>r*(p*Math.cos(t)+el.q[j]*Math.sin(t))));}return points;}
 const pts=[];for(let i=0;i<=count;i++){const t=i/count*Math.PI*2,r=el.l/(1+el.e*Math.cos(t));pts.push(el.p.map((p,j)=>r*(p*Math.cos(t)+el.q[j]*Math.sin(t))));}return pts;
}
