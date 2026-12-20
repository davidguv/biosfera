import {EARTHS_PER_SUN,stellarMass} from './stellar-model.js';
export const G=4*Math.PI*Math.PI,EARTH_AU=4.26352e-5;
export const PHYSICAL_BODY_LIMIT=1024;
export function radiusEarth(b){return b.radius||(b.gas?Math.min(11.5,3.8*Math.pow(b.mass/15,.3)):Math.pow(b.mass,.28));}
export const groupMassEarth=(u,b)=>b.mass+u.moons.filter(m=>m.parentId===b.id).reduce((s,m)=>s+m.mass,0);
export function relativeOrbit(body,origin,centralMass,bodyMass=0){if(!body.motion||!origin)return null;const p=body.motion,r=[p.x-origin.x,p.y-origin.y,p.z-origin.z],v=[p.vx-origin.vx,p.vy-origin.vy,p.vz-origin.vz],R=Math.hypot(...r),mu=G*(centralMass+bodyMass);if(R<1e-14||mu<=0)return null;const h=[r[1]*v[2]-r[2]*v[1],r[2]*v[0]-r[0]*v[2],r[0]*v[1]-r[1]*v[0]],H=Math.hypot(...h),energy=v.reduce((s,x)=>s+x*x,0)/2-mu/R,e=Math.sqrt(Math.max(0,1+2*energy*H*H/(mu*mu))),l=H*H/mu;return {r,v,R,mu,h,H,energy,e,a:energy?-mu/(2*energy):Infinity,peri:l/(1+e),bound:energy<0,speed:Math.hypot(...v)};}
export function hillRadius(u,b){const orbit=relativeOrbit(b,u.starMotion,stellarMass(u.star,u.age),groupMassEarth(u,b)/EARTHS_PER_SUN),distance=orbit?Math.min(orbit.R,orbit.peri||orbit.R):b.a*(1-b.e);return distance*Math.cbrt(b.mass/(3*stellarMass(u.star,u.age)*EARTHS_PER_SUN));}

export function keplerState(b,years,mass){
 const e=b.e||0,M=(b.phase||0)+Math.sqrt(G*mass/b.a**3)*years;let E=M%(2*Math.PI);
 for(let k=0;k<8;k++)E-=(E-e*Math.sin(E)-M%(2*Math.PI))/(1-e*Math.cos(E));
 const n=Math.sqrt(G*mass/b.a**3),d=1-e*Math.cos(E),w=b.node||0,i=b.inc||0;
 const rotate=(x,z)=>{const a=x*Math.cos(w)-z*Math.sin(w),c=x*Math.sin(w)+z*Math.cos(w);return [a,c*Math.sin(i),c*Math.cos(i)];};
 const p=rotate(b.a*(Math.cos(E)-e),b.a*Math.sqrt(1-e*e)*Math.sin(E));
 const v=rotate(-b.a*n*Math.sin(E)/d,b.a*n*Math.sqrt(1-e*e)*Math.cos(E)/d);
 return {x:p[0],y:p[1],z:p[2],vx:v[0],vy:v[1],vz:v[2]};
}

// Uninitialized moons still share a host state; resolved moons never count twice.
export const dynamicMassEarth=(u,b)=>b.mass+(u.moons||[]).filter(m=>m.parentId===b.id&&!m.motion).reduce((sum,m)=>sum+m.mass,0);
