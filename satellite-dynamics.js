import {defaultComposition} from './chemistry.js';
import {EARTHS_PER_SUN,stellarMass} from './stellar-model.js';
import {keplerState,relativeOrbit,hillRadius,radiusEarth,EARTH_AU} from './orbital-math.js';
const keys=['x','y','z','vx','vy','vz'];
// Split the old host+unresolved-moons point mass about its barycentre. This also
// initializes newly created moons without inventing centre-of-mass momentum.
export function initializeSatellites(u){
 for(const parent of u.bodies){
  if(!parent.motion)continue;const pending=u.moons.filter(m=>m.parentId===parent.id&&!m.motion);if(!pending.length)continue;
  const origin={...parent.motion},total=parent.mass+pending.reduce((n,m)=>n+m.mass,0),offset=Array(6).fill(0);
  for(const m of pending){m._relative=keplerState({...m,e:m.e||0,inc:m.inc||0,node:m.node||0,phase:m.phase||0},0,(parent.mass+m.mass)/EARTHS_PER_SUN);keys.forEach((k,i)=>offset[i]-=m._relative[k]*m.mass/total);}
  keys.forEach((k,i)=>parent.motion[k]=origin[k]+offset[i]);
  for(const m of pending){m.motion=Object.fromEntries(keys.map(k=>[k,parent.motion[k]+m._relative[k]]));delete m._relative;m.originParentId??=parent.id;}
 }
}
export function materializeMoon(u,moon){
 if(!u.moons.includes(moon))return moon;
 u.moons=u.moons.filter(m=>m!==moon);moon.composition??=defaultComposition(moon);moon.originParentId??=moon.parentId;delete moon.parentId;moon.formerMoon=true;
 const orbit=relativeOrbit(moon,u.starMotion,stellarMass(u.star,u.age),moon.mass/EARTHS_PER_SUN);
 moon.a=orbit?.bound?orbit.a:orbit?.R||moon.a;moon.e=Math.min(.99,orbit?.e||0);moon.kind=moon.mass>=.1?'planet':moon.mass>=.005?'embryo':'asteroid';moon.isPlanet=moon.mass>=.1;
 u.bodies.push(moon);return moon;
}
function candidateOrbit(u,m,p){const orbit=relativeOrbit(m,p.motion,p.mass/EARTHS_PER_SUN,m.mass/EARTHS_PER_SUN);return orbit&&{...orbit,hill:hillRadius(u,p)};}
export function updateSatelliteBindings(u){
 for(const moon of [...u.moons]){
  if(!moon.motion)continue;const old=u.bodies.find(b=>b.id===moon.parentId),orbit=old?candidateOrbit(u,moon,old):null;
  // Classification only: crossing the Hill region never deletes mass or applies
  // a kick. All bodies continue feeling the same reciprocal WASM forces.
  if(orbit?.bound&&orbit.R<orbit.hill*1.25){moon.binding={bound:true,distance:orbit.R,e:orbit.e,a:orbit.a};continue;}
  const capture=u.bodies.filter(p=>p.id!==moon.id&&p.id!==old?.id&&p.mass>moon.mass).map(p=>({p,o:candidateOrbit(u,moon,p)})).filter(({p,o})=>o?.bound&&o.R<o.hill*.5&&o.R>radiusEarth(p)*EARTH_AU).sort((a,b)=>a.o.energy-b.o.energy)[0];
  if(capture){moon.parentId=capture.p.id;moon.binding={bound:true,distance:capture.o.R,e:capture.o.e,a:capture.o.a};u.log(`${moon.name}: capturado por ${capture.p.name} tras el encuentro gravitatorio.`,'orbit');}
  else{materializeMoon(u,moon);moon.binding={bound:false,formerParentId:old?.id??moon.originParentId};u.log(`${moon.name}: liberado de ${old?.name||'su planeta'}; continúa como cuerpo independiente.`,'orbit');}
 }
 for(const body of u.bodies){
  const o=relativeOrbit(body,u.starMotion,stellarMass(u.star,u.age),body.mass/EARTHS_PER_SUN);if(!o)continue;
  if(body.stellarBound===true&&!o.bound)u.log(`${body.name}: trayectoria de escape respecto a la estrella principal.`,'orbit');
  body.stellarBound=o.bound;
 }
}
