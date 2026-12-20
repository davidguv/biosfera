// The only physics job in flight is bounded; input changes invalidate stale jobs.
// Interpolation is visual only: saved states and orbital elements remain physical.
export const PHYSICS_PROFILES={balanced:{hz:30,budgetMs:8},eco:{hz:15,budgetMs:4},fast:{hz:45,budgetMs:12}};
const pos=(b,u)=>({x:b.motion.x-u.starMotion.x,y:b.motion.y-u.starMotion.y,z:b.motion.z-u.starMotion.z});
export class AsyncPhysics {
 constructor({createWorker,onUpdate,onError=()=>{},profile='balanced',clock=()=>performance.now()}){
  Object.assign(this,{createWorker,onUpdate,onError,profile,clock});this.generation=0;this.nextId=1;this.worker=null;this.pending=null;this.active=false;this.failed=false;this.lastDispatch=0;this.wallStart=null;this.from=new Map();this.to=new Map();this.lastReceipt=0;this.fromYears=null;this.toYears=null;this.duration=34;this.transition=0;this.stats={backend:'initializing-wasm',kernelBytes:0,precision:'float64',submitted:0,completed:0,discarded:0,computeMs:0,submitMs:0,receiveMs:0};
 }
 invalidate(){this.generation++;this.from.clear();this.to.clear();this.fromYears=null;this.toYears=null;this.wallStart=this.clock();this.lastDispatch=0;}
 setProfile(profile){if(!PHYSICS_PROFILES[profile])return;this.profile=profile;this.invalidate();}
 position(b,u,now=this.clock()){
  const end=this.to.get(b.id);if(!end)return b.motion&&u.starMotion?pos(b,u):null;const start=this.from.get(b.id)||end,t=Math.max(0,Math.min(1,(now-this.transition)/this.duration));
  if(b.parentId){const pe=this.to.get(b.parentId),ps=this.from.get(b.parentId)||pe;if(pe&&ps){const a={x:start.x-ps.x,y:start.y-ps.y,z:start.z-ps.z},e={x:end.x-pe.x,y:end.y-pe.y,z:end.z-pe.z},offset=interpolate(a,e,t),centre=interpolate(ps,pe,t);return {x:centre.x+offset.x,y:centre.y+offset.y,z:centre.z+offset.z};}}
  return interpolate(start,end,t);
 }
 renderYears(now=this.clock()){if(this.toYears===null)return null;const t=Math.max(0,Math.min(1,(now-this.transition)/this.duration));return this.fromYears+(this.toYears-this.fromYears)*t;}
 capture(u,now){const previousYears=this.renderYears(now);const from=new Map(),to=new Map();for(const b of [...u.bodies,...(u.moons||[]),...(u.companions||[])])if(b.motion){from.set(b.id,this.position(b,u,now)||pos(b,u));to.set(b.id,pos(b,u));}this.from=from;this.to=to;this.fromYears=previousYears??(u.orbitYears||0);this.toYears=u.orbitYears||0;this.duration=Math.max(16,Math.min(120,this.lastReceipt?now-this.lastReceipt:1000/PHYSICS_PROFILES[this.profile].hz));this.transition=now;this.lastReceipt=now;}
 receive(data){
  if(!this.pending||data.id!==this.pending.id)return;this.pending=null;
  if(data.generation!==this.generation||!this.active){this.stats.discarded++;return;}
  if(data.error){this.fail(data.error);return;}const begin=this.clock();
  if(this.onUpdate(data)!==false){this.capture(data.universe,begin);this.stats.completed++;this.stats.computeMs=data.computeMs;this.stats.backend=data.backend||data.universe.lastGravityBackend||'unknown';this.stats.kernelBytes=data.kernelBytes||0;this.stats.gravityMs=data.gravityMs;this.stats.evolutionMs=data.evolutionMs;this.stats.restoreMs=data.restoreMs;}
  else this.stats.discarded++;this.stats.receiveMs=this.clock()-begin;
 }
 fail(error){this.worker?.terminate();this.worker=null;this.pending=null;this.failed=true;this.stats.backend='unavailable';this.onError(error);}
 tick(u,{now=this.clock(),active,orbitRate,evolutionRate,expandedContacts=false}){
  if(!active){if(this.active)this.invalidate();this.active=false;this.wallStart=now;return false;}
  if(!this.active){this.active=true;this.wallStart=now;}
  const config=PHYSICS_PROFILES[this.profile];if(this.failed||this.pending||now-this.lastDispatch<1000/config.hz)return false;
  const wallSeconds=Math.min(.1,Math.max(0,(now-this.wallStart)/1000));if(!wallSeconds)return false;
  try{
   if(!this.worker){this.worker=this.createWorker();this.worker.onmessage=({data})=>this.receive(data);this.worker.onerror=e=>this.fail(e.message||'No se pudo iniciar el worker de física.');}
   const begin=this.clock(),id=this.nextId++;this.pending={id,generation:this.generation};
   this.worker.postMessage({id,generation:this.generation,universe:{...u.toJSON(),impacts:[]},orbitalYears:wallSeconds*orbitRate,evolutionMyr:wallSeconds*evolutionRate,wallSeconds,expandedContacts,budgetMs:config.budgetMs});
   this.lastDispatch=now;this.wallStart=now;this.stats.submitted++;this.stats.submitMs=this.clock()-begin;return true;
  }catch(error){this.fail(String(error));return false;}
 }
 diagnostics(){return {...this.stats,profile:this.profile,pending:!!this.pending,queued:this.pending?1:0,hz:PHYSICS_PROFILES[this.profile].hz};}
}

function interpolate(start,end,t){
  const r0=Math.hypot(start.x,start.y,start.z),r1=Math.hypot(end.x,end.y,end.z),radius=r0+(r1-r0)*t;
  if(r0<1e-12||r1<1e-12)return {x:end.x,y:end.y,z:end.z};
  const dot=Math.max(-1,Math.min(1,(start.x*end.x+start.y*end.y+start.z*end.z)/(r0*r1)));let x,y,z;
  if(dot<-.9995){const ux=start.x/r0,uy=start.y/r0,uz=start.z/r0,axis=Math.abs(uy)<.9?{x:-uz,y:0,z:ux}:{x:uy,y:-ux,z:0},length=Math.hypot(axis.x,axis.y,axis.z),angle=Math.PI*t;x=ux*Math.cos(angle)+axis.x/length*Math.sin(angle);y=uy*Math.cos(angle)+axis.y/length*Math.sin(angle);z=uz*Math.cos(angle)+axis.z/length*Math.sin(angle);}
  else{const angle=Math.acos(dot),sin=Math.sin(angle),a=sin>.001?Math.sin((1-t)*angle)/sin:1-t,b=sin>.001?Math.sin(t*angle)/sin:t;x=start.x/r0*a+end.x/r1*b;y=start.y/r0*a+end.y/r1*b;z=start.z/r0*a+end.z/r1*b;}
  const length=Math.hypot(x,y,z)||1;return{x:x/length*radius,y:y/length*radius,z:z/length*radius};
}
