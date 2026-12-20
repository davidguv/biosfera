// Instantaneous invariants for the resolved point-mass system, in AU/yr/Msun.
// Energy is NOT conserved across winds, contacts, additions or gas capture.
import {stellarEntities,stellarMass,EARTHS_PER_SUN,stellarLedger} from './stellar-model.js';
import {G,dynamicMassEarth} from './orbital-math.js';
export function physicalDiagnostics(u){
 const items=[...stellarEntities(u).filter(e=>e.motion).map(e=>({m:stellarMass(e.star,u.age),s:e.motion})),...[...u.bodies,...u.moons.filter(m=>m.motion)].filter(b=>b.motion).map(b=>({m:dynamicMassEarth(u,b)/EARTHS_PER_SUN,s:b.motion}))];
 const momentum=[0,0,0],angularMomentum=[0,0,0];let energy=0;
 for(let i=0;i<items.length;i++){const {m,s}=items[i];energy+=m*(s.vx*s.vx+s.vy*s.vy+s.vz*s.vz)/2;momentum[0]+=m*s.vx;momentum[1]+=m*s.vy;momentum[2]+=m*s.vz;angularMomentum[0]+=m*(s.y*s.vz-s.z*s.vy);angularMomentum[1]+=m*(s.z*s.vx-s.x*s.vz);angularMomentum[2]+=m*(s.x*s.vy-s.y*s.vx);for(let j=i+1;j<items.length;j++){const q=items[j];energy-=G*m*q.m/Math.max(1e-12,Math.hypot(s.x-q.s.x,s.y-q.s.y,s.z-q.s.z));}}
 const stellar=stellarLedger(u),accounted=stellar.current+stellar.ejected+(u.totalMass()-stellar.accretedEarth)/EARTHS_PER_SUN,expected=stellar.initial+u.input/EARTHS_PER_SUN;
 return {energy,momentum,angularMomentum,massBalanceError:accounted-expected,stellar,energyScope:'resolved point masses only; compare only with fixed masses and no contacts/additions'};
}
