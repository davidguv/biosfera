// Camera choreography only. No physics writes, inherited orbital velocities,
// oscillation, FOV animation, banking, or positional/aim snaps.
const PI=Math.PI,DEG=PI/180,TAU=PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),norm=v=>Math.hypot(...v),sub=(a,b)=>a.map((v,i)=>v-b[i]);
const profiles={cinematic:{pan:2.8,travel:1.6,vertical:1.2,dolly:.065,settle:3,timeout:32},slow:{pan:.9,travel:.4,vertical:.35,dolly:.018,settle:12,timeout:100},gentle:{pan:1.6,travel:.7,vertical:.6,dolly:.03,settle:9,timeout:75}};
export const CAMERA_PROFILES=Object.freeze({cinematic:Object.freeze({...profiles.cinematic}),slow:Object.freeze({...profiles.slow}),gentle:Object.freeze({...profiles.gentle})});
const axis=value=>({value,velocity:0,acceleration:0});
const nearAngle=(value,reference)=>reference+((value-reference+PI)%TAU+TAU)%TAU-PI;
const spherical=p=>({radius:Math.max(norm(p),1e-8),azimuth:Math.atan2(p[0],p[2]),elevation:Math.atan2(p[1],Math.hypot(p[0],p[2]))});
function integrate(a,goal,dt,speed,angular=false){
 if(angular)goal=nearAngle(goal,a.value);
 const acceleration=speed/4,jerk=acceleration/2;
 const desiredVelocity=clamp((goal-a.value)/5,-speed*.8,speed*.8);
 const desiredAcceleration=clamp((desiredVelocity-a.velocity)/2,-acceleration,acceleration);
 a.acceleration+=clamp(desiredAcceleration-a.acceleration,-jerk*dt,jerk*dt);
 const before=a.velocity;a.velocity=clamp(a.velocity+a.acceleration*dt,-speed,speed);
 a.value+=(before+a.velocity)*.5*dt;
}
const angleBetween=(a,b)=>{const A=norm(a),B=norm(b);return A&&B?Math.acos(clamp(a.reduce((s,v,i)=>s+v*b[i],0)/(A*B),-1,1)):0;};
export class CinematicCamera {
 constructor({reducedMotion=false,comfort=reducedMotion?'fixed':'cinematic',shotSeconds=18}={}){
  this.reducedMotion=reducedMotion;this.comfort=['cinematic','slow','gentle','fixed'].includes(comfort)?comfort:'cinematic';this.shotSeconds=shotSeconds;this.enabled=false;this.shot=0;this.subjectId=null;this.elapsed=0;this.time=0;
 }
 start(position,target){
  this.position=[...position];this.target=[...target];this.enabled=true;this.time=0;this.elapsed=0;this.shot=0;this.subjectId=null;this.plan=null;this.hold=0;this.visited=new Set();this.history=new Map();
  const p=spherical(position),delta=sub(target,position),distance=Math.max(norm(delta),.0001);
  this.axes={radius:axis(Math.log(p.radius)),azimuth:axis(p.azimuth),elevation:axis(p.elevation),yaw:axis(Math.atan2(delta[0],delta[2])),pitch:axis(Math.asin(clamp(delta[1]/distance,-1,1))),distance:axis(Math.log(distance))};
 }
 setComfort(comfort){
  if(!['cinematic','slow','gentle','fixed'].includes(comfort))return;this.comfort=comfort;
  if(comfort==='fixed'&&this.axes)for(const a of Object.values(this.axes)){a.velocity=0;a.acceleration=0;}
 }
 nextShot(){if(!this.enabled||this.comfort==='fixed')return;this.shot++;this.plan=null;this.elapsed=0;this.hold=0;}
 stop(){this.enabled=false;}
 limits(){const p=profiles[this.comfort]||profiles.cinematic,factor=this.comfort==='fixed'?0:this.reducedMotion?.6:1;return {...p,pan:p.pan*factor,travel:p.travel*factor,vertical:p.vertical*factor,dolly:p.dolly*factor};}
 makePlan(subjects,extent,starRadius){
  const p=this.limits();
  const shots=[{label:'Tres cuartos',elevation:16,side:.8,radial:-.6,distance:11},{label:'Rasante',elevation:2,side:-.95,radial:-.25,distance:10},{label:'Desde abajo',elevation:-22,side:.6,radial:-.8,distance:12},{label:'Cenital oblicuo',elevation:42,side:-.65,radial:-.76,distance:14},{label:'Contraluz',elevation:8,side:.6,radial:.8,distance:13},{label:'Detalle lateral',elevation:5,side:-.8,radial:-.6,distance:7},{label:'Ascenso',elevation:28,side:.95,radial:.3,distance:12},{label:'Descenso',elevation:-12,side:-.5,radial:-.86,distance:10}],cycle=shots.length+1,overview=this.shot%cycle===shots.length,style=shots[(this.shot-Math.floor(this.shot/cycle))%shots.length];
  const describe=subject=>{
   const s=subject.position,r=Math.max(norm(s),1),horizontal=Math.hypot(s[0],s[2])||1,radial=[s[0]/horizontal,0,s[2]/horizontal],tangent=[radial[2],0,-radial[0]],speed=this.history.get(subject.id)?.speed||0;
   const wide=speed/r>p.pan*DEG*.8;let point,focus;
   if(wide){
    // Frame the whole orbital band. Never travel 110 degrees around a fast
    // target just to end up chasing it from the opposite side.
    const radius=Math.max(r*3.1,subject.radius*18,starRadius*2),azimuth=this.axes.azimuth.value+(this.shot%2?-.12:.12),elevation=style.elevation*DEG;
    point=[radius*Math.cos(elevation)*Math.sin(azimuth),radius*Math.sin(elevation),radius*Math.cos(elevation)*Math.cos(azimuth)];focus=[0,0,0];
   }else{
    const distance=this.comfort==='cinematic'?Math.max(subject.radius*style.distance,r*.03,style.label==='Detalle lateral'?.1:.25):Math.max(subject.radius*style.distance,r*.24,extent*.035,.35);
    point=s.map((v,i)=>v+(radial[i]*style.radial+tangent[i]*style.side)*distance*Math.cos(style.elevation*DEG));point[1]=s[1]+Math.sin(style.elevation*DEG)*distance;focus=[...s];
   }
   return {point,focus,wide};
  };
  let subject=null;
  if(!overview&&subjects.length){
   let available=subjects.filter(s=>!this.visited.has(s.id));if(!available.length){this.visited.clear();available=subjects;}
   const descriptors=new Map(available.map(s=>[s.id,describe(s)]));
   const cost=s=>{const q=spherical(descriptors.get(s.id).point);return Math.abs(nearAngle(q.azimuth,this.axes.azimuth.value)-this.axes.azimuth.value)+Math.abs(Math.log(q.radius)-this.axes.radius.value)*.6;};
   subject=[...available].sort((a,b)=>cost(a)-cost(b))[0];this.visited.add(subject.id);
  }
  this.subjectId=subject?.id??null;let point,focus,wide=false;
  if(subject)({point,focus,wide}=describe(subject));
  else{const angle=this.axes.azimuth.value+.22,r=Math.max(extent*1.1,starRadius*3);point=[Math.sin(angle)*r,r*Math.sin(24*DEG),Math.cos(angle)*r];focus=[0,0,0];}
  const q=spherical(point);q.radius=Math.max(q.radius,starRadius*2);q.elevation=clamp(q.elevation,-24*DEG,38*DEG);
  this.plan={...q,focus,wide,point,anchor:subject?[...subject.position]:null,label:subject?`${wide?'Plano orbital':style.label} · ${subject.name}`:'Panorámica · sistema',style:subject?style.label:'Panorámica'};
  this.hold=0;this.elapsed=0;
 }

 update(dt,{subjects=[],extent=30,starRadius=1}={}){
  if(!this.enabled)return null;dt=clamp(Number.isFinite(dt)?dt:0,0,.05);
  if(this.comfort==='fixed'||dt===0)return this.output();
  this.time+=dt;this.elapsed+=dt;
  const live=new Set(subjects.map(s=>s.id));for(const id of this.history.keys())if(!live.has(id))this.history.delete(id);for(const id of this.visited)if(!live.has(id))this.visited.delete(id);
  for(const s of subjects){const prev=this.history.get(s.id),instant=prev?norm(sub(s.position,prev.position))/dt:0;this.history.set(s.id,{position:[...s.position],speed:prev?prev.speed+(instant-prev.speed)*Math.min(1,dt*2):0});}
  // Brief stationary opening estimates target speed before choosing a close-up.
  if(!this.plan&&this.time<.8)return this.output();
  if(!this.plan)this.makePlan(subjects,extent,starRadius);
  const limits=this.limits(),subject=subjects.find(s=>s.id===this.subjectId),plan=this.plan;
  // New targets are planned once. A fast/deleted/teleported body can only cause
  // a slow reframe; its displacement is NEVER applied to the camera.
  const focus=subject&&!plan.wide&&norm(sub(subject.position,plan.anchor))<Math.max(subject.radius*10,norm(plan.anchor)*.15)?subject.position:plan.focus;
  const a=this.axes;
  integrate(a.radius,Math.log(Math.max(plan.radius,starRadius*1.5)),dt,limits.dolly);
  integrate(a.azimuth,plan.azimuth,dt,limits.travel*DEG,true);
  integrate(a.elevation,plan.elevation,dt,limits.vertical*DEG);
  const r=Math.exp(a.radius.value),c=Math.cos(a.elevation.value);
  this.position=[r*c*Math.sin(a.azimuth.value),r*Math.sin(a.elevation.value),r*c*Math.cos(a.azimuth.value)];
  const aim=sub(focus,this.position),distance=Math.max(norm(aim),.001),budget=limits.pan*DEG/Math.SQRT2;
  integrate(a.yaw,Math.atan2(aim[0],aim[2]),dt,budget,true);
  integrate(a.pitch,clamp(Math.asin(clamp(aim[1]/distance,-1,1)),-78*DEG,78*DEG),dt,budget);
  integrate(a.distance,Math.log(clamp(distance,.001,600)),dt,.05);
  const direction=[Math.sin(a.yaw.value)*Math.cos(a.pitch.value),Math.sin(a.pitch.value),Math.cos(a.yaw.value)*Math.cos(a.pitch.value)],look=Math.exp(a.distance.value);
  this.target=this.position.map((v,i)=>v+direction[i]*look);
  const arrived=Math.abs(a.radius.value-Math.log(plan.radius))<.035&&Math.abs(nearAngle(plan.azimuth,a.azimuth.value)-a.azimuth.value)<2*DEG&&Math.abs(a.elevation.value-plan.elevation)<1.5*DEG&&angleBetween(direction,aim)<4*DEG;
  this.hold=arrived?this.hold+dt:0;
  const minimum=this.comfort==='cinematic'?this.shotSeconds:Math.max(45,this.shotSeconds);
  if((this.elapsed>=minimum&&this.hold>=limits.settle)||this.elapsed>=Math.max(minimum,limits.timeout)){this.shot++;this.makePlan(subjects,extent,starRadius);}
  return this.output();
 }
 output(){return {position:[...this.position],target:[...this.target],subjectId:this.subjectId,name:this.comfort==='fixed'?'Vista fija':this.plan?.label||'Preparando plano suave',shot:this.shot,elapsed:this.time,comfort:this.comfort,style:this.plan?.style||'Panorámica',limits:this.limits(),elevation:this.axes.elevation.value/DEG};}
}
