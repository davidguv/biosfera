import {radiusEarth,stellarState,starBase,stellarRadiusAU} from './simulation.js';
// Display-only layout. Physical AU/radii in simulation are never changed.
export function stellarLayout(star,age){const base=starBase(star),state=stellarState(star,age);let visible=1.15*base.mass**.32;if(state.stage==='Expansión estelar'){const f=state.giantProgress||0;visible*=1+1.6*f*f*(3-2*f);}if(state.name==='Enana blanca')visible=.32;if(state.name==='Estrella de neutrones')visible=.17;if(state.name==='Agujero negro')visible=.65;return {physicalRadiusAU:stellarRadiusAU(star,age),visualRadius:visible};}
export function displayDistance(a,starMass=1,context=null){const physical=context?.physicalRadiusAU??.00465*starMass**.8,visible=context?.visualRadius??1.15*starMass**.32;if(a<=physical)return visible*Math.max(0,a)/physical;const scale=8*(starMass<.15?8:1);return visible+scale*(a**.55-physical**.55);}
// Clip line segments, rather than drawing a chord through the enlarged star.
export function outsideSphereSegments(a,b,radius){const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,A=dx*dx+dy*dy+dz*dz,B=2*(a.x*dx+a.y*dy+a.z*dz),C=a.x*a.x+a.y*a.y+a.z*a.z-radius*radius;if(A<1e-20)return C>=0?[[a,b]]:[];const D=B*B-4*A*C;if(D<=0)return C>=0?[[a,b]]:[];const root=Math.sqrt(D),lo=(-B-root)/(2*A),hi=(-B+root)/(2*A),parts=[];const at=t=>({x:a.x+dx*t,y:a.y+dy*t,z:a.z+dz*t});if(lo>0)parts.push([a,at(Math.min(1,lo))]);if(hi<1)parts.push([at(Math.max(0,hi)),b]);return parts;}

export function orbitClearance(body,bodies,starMass=1,context=null){
 const e=body.e||0,peri=displayDistance(body.a*(1-e),starMass,context),apo=displayDistance(body.a*(1+e),starMass,context),starR=context?.visualRadius??1.15*starMass**.32;
 let gap=(peri-starR)*.6;
 for(const other of bodies){
  if(other.id===body.id||(!other.isPlanet&&other.mass<.1))continue;
  const oe=other.e||0,near=displayDistance(other.a*(1-oe),starMass,context),far=displayDistance(other.a*(1+oe),starMass,context);
  const separation=Math.max(peri-far,near-apo);
  // Crossing orbits intentionally have no disjoint orbital lane.
  if(separation>0)gap=Math.min(gap,separation);
 }
 return Math.max(.02,gap);
}
// A single scale factor preserves ALL Solar-System planet radius ratios.
export function solarRadiusFactor(bodies,moons,starMass=1,context=null){
 const group=bodies.filter(b=>b.solarSystemBody||(b.referenceTexture&&['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'].includes(b.referenceTexture)));
 return group.length?Math.min(.08,...group.map(b=>orbitClearance(b,bodies,starMass,context)*(moons.some(m=>m.parentId===b.id)?.12:.22)/radiusEarth(b))):.08;
}
export function displayRadius(body,bodies,moons,starMass=1,context=null){
 if(body.solarSystemBody||(body.referenceTexture&&['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'].includes(body.referenceTexture)))return radiusEarth(body)*solarRadiusFactor(bodies,moons,starMass,context);
 const base=body.kind==='planet'?Math.min(1.6,.24+.27*Math.pow(radiusEarth(body),.65)):.065+Math.cbrt(body.mass)*.45;
 const hasMoons=moons.some(m=>m.parentId===body.id);
 return Math.min(base,orbitClearance(body,bodies,starMass,context)*(hasMoons?.12:.22));
}
export function displayMoonDistance(m,p,bodies,moons,starMass=1,context=null){
 const siblings=moons.filter(x=>x.parentId===p.id).sort((a,b)=>a.a-b.a||a.id-b.id),index=siblings.findIndex(x=>x.id===m.id);
 const radius=displayRadius(p,bodies,moons,starMass,context),outer=Math.min(orbitClearance(p,bodies,starMass,context)*.42,radius*5);
 const inner=radius*2.15;
 return inner+(outer-inner)*(index+1)/Math.max(1,siblings.length);
}
// Closest point of the relative segment: detects fast crossings between frames,
// but not two objects overlapping only in screen-space projection.
export function sweptContact(a0,a1,b0,b1,radius){
 const x=a0.x-b0.x,y=a0.y-b0.y,z=a0.z-b0.z;
 const vx=a1.x-b1.x-x,vy=a1.y-b1.y-y,vz=a1.z-b1.z-z;
 const vv=vx*vx+vy*vy+vz*vz,t=vv?Math.max(0,Math.min(1,-(x*vx+y*vy+z*vz)/vv)):0;
 return (x+vx*t)**2+(y+vy*t)**2+(z+vz*t)**2<=radius*radius?t:null;
}
