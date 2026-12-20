// Camera-only choreography: no imports from physics or simulation, no RNG.
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),length=v=>Math.hypot(...v),add=(a,b)=>a.map((v,i)=>v+b[i]);
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(t*6-15)+10);};
function spring(x,v,target,dt,omega){const e=Math.exp(-omega*dt);for(let i=0;i<3;i++){const d=x[i]-target[i],c=v[i]+omega*d;x[i]=target[i]+(d+c*dt)*e;v[i]=(v[i]-omega*c*dt)*e;}}
export class CinematicCamera {
 constructor({reducedMotion=false,shotSeconds=14}={}){this.reducedMotion=reducedMotion;this.shotSeconds=shotSeconds;this.enabled=false;this.elapsed=0;this.shot=0;this.subjectId=null;}
 start(position,target){this.position=[...position];this.target=[...target];this.velocity=[0,0,0];this.targetVelocity=[0,0,0];this.enabled=true;this.elapsed=0;this.time=0;this.shot=0;this.previousId=null;this.subjectId=null;this.lastSubjects=new Map();}
 stop(){this.enabled=false;}
 view(id,subjects,extent,starRadius){
  const subject=subjects.find(s=>s.id===id);
  if(!subject){const angle=this.time*.018;return {target:[0,0,0],position:[Math.cos(angle)*extent,extent*.65,Math.sin(angle)*extent],name:'Panorámica del sistema'};}
  const p=subject.position,r=length(p)||1,radial=[p[0]/r,0,p[2]/r],n=Math.hypot(radial[0],radial[2])||1,tangent=[-radial[2]/n,0,radial[0]/n];
  const distance=Math.max(subject.radius*7,.04),drift=Math.sin(this.time*.09)*.2;
  const offset=radial.map((v,i)=>-v*distance*.85+tangent[i]*distance*(.65+drift));offset[1]=distance*.65;
  let position=add(p,offset);const R=length(position),safe=starRadius*1.35;
  if(R<safe)position=position.map((v,i)=>v*(safe/Math.max(R,1e-8))+(i===1?.01:0));
  return {target:p,position,name:subject.name};
 }
 update(dt,{subjects=[],extent=30,starRadius=1}={}){
  if(!this.enabled)return null;dt=Math.max(0,Math.min(.05,dt));this.time+=dt;this.elapsed+=dt;
  if(this.subjectId===null&&this.shot===0&&subjects.length)this.subjectId=subjects[0].id;
  const duration=this.shotSeconds*(this.reducedMotion?1.5:1);
  if(this.elapsed>=duration){this.elapsed-=duration;this.previousId=this.subjectId;this.shot++;const sequence=[null,...subjects.map(s=>s.id)];this.subjectId=sequence[(this.shot+1)%sequence.length];}
  const a=this.view(this.previousId,subjects,extent,starRadius),b=this.view(this.subjectId,subjects,extent,starRadius),t=smooth(this.elapsed/(duration*.72));
  // An elevated transfer corridor keeps the transition off the orbital plane.
  const desired=mix(a.position,b.position,t);desired[1]+=Math.sin(Math.PI*t)*extent*.35;
  // Feed forward the targets' physical translation; damping the absolute
  // target alone would look behind a fast planet during a close fly-by.
  const delta=id=>{const current=subjects.find(s=>s.id===id),old=this.lastSubjects.get(id);return current&&old?current.position.map((v,i)=>v-old[i]):[0,0,0];};
  if(dt>0){const shift=mix(delta(this.previousId),delta(this.subjectId),t);this.position=add(this.position,shift);this.target=add(this.target,shift);}
  this.lastSubjects=new Map(subjects.map(s=>[s.id,[...s.position]]));
  const target=mix(a.target,b.target,t),omega=this.reducedMotion?.55:.95;
  spring(this.position,this.velocity,desired,dt,omega);spring(this.target,this.targetVelocity,target,dt,omega);
  const min=starRadius*1.12,R=length(this.position);
  if(R<min){const normal=R>1e-10?this.position.map(v=>v/R):[0,1,0];this.position=normal.map(v=>v*min);const inward=this.velocity.reduce((s,v,i)=>s+v*normal[i],0);if(inward<0)this.velocity=this.velocity.map((v,i)=>v-inward*normal[i]);}
  return {position:[...this.position],target:[...this.target],subjectId:this.subjectId,name:b.name,shot:this.shot,elapsed:this.time};
 }
}
