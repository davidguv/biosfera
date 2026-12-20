import {EARTHS_PER_SUN,stellarState,stellarMass,stellarRadiusAU,stellarEntities} from './stellar-model.js';
import {relativeOrbit,groupMassEarth,dynamicMassEarth,radiusEarth,EARTH_AU} from './orbital-math.js';
export function absorbBodyIntoStar(u,body,entity={id:0,star:u.star,motion:u.starMotion}){
 if(!u.bodies.includes(body)&&!u.moons.includes(body))return 0;const mass=u.moons.includes(body)?body.mass:dynamicMassEarth(u,body),starEarth=stellarMass(entity.star,u.age)*EARTHS_PER_SUN,s=entity.motion,b=body.motion;
 if(s&&b)for(const k of ['x','y','z','vx','vy','vz'])s[k]=(s[k]*starEarth+b[k]*mass)/(starEarth+mass);
 entity.star.accretedEarth=(entity.star.accretedEarth||0)+mass;u.bodies=u.bodies.filter(b=>b!==body);u.moons=u.moons.filter(m=>m!==body&&(m.parentId!==body.id||m.motion));u.dynamicsRevision=(u.dynamicsRevision||0)+1;u.log(`${body.name} ha sido absorbido por ${entity.star.name||'la estrella'}.`,'impact');return mass;
}
export function absorbBodiesInStar(u){let n=0;for(const body of [...u.bodies,...u.moons]){if(!body.motion)continue;for(const entity of stellarEntities(u)){if(!entity.motion)continue;const s=entity.motion,b=body.motion;if(Math.hypot(b.x-s.x,b.y-s.y,b.z-s.z)<=stellarRadiusAU(entity.star,u.age)+radiusEarth(body)*EARTH_AU){absorbBodyIntoStar(u,body,entity);n++;break;}}}return n;}
// Secular isotropic wind: millions of years are not compressed into an impulsive
// change over a single orbital frame. Bound, stellar-dominated orbits use a*M≈const.
function adiabaticWind(u,centre,oldMass,newMass,masses){
 if(!(newMass>0&&newMass<oldMass)||!centre.motion)return;const origin=centre.motion,allStars=stellarEntities(u),targets=[];
 for(const body of u.bodies){if(!body.motion)continue;const orbit=relativeOrbit(body,origin,oldMass,groupMassEarth(u,body)/EARTHS_PER_SUN);if(!orbit?.bound)continue;const dominant=oldMass/(orbit.R*orbit.R),others=allStars.filter(s=>s.id!==centre.id&&s.motion).reduce((sum,s)=>sum+(masses.get(s.id)||stellarMass(s.star,u.age))/Math.max(1e-20,(body.motion.x-s.motion.x)**2+(body.motion.y-s.motion.y)**2+(body.motion.z-s.motion.z)**2),0);if(dominant<9*others)continue;targets.push({s:body.motion,m:groupMassEarth(u,body)/EARTHS_PER_SUN,orbit});}
 // A binary admits a two-body secular correction; do not distort a triple
 // by rescaling only one member of a close pair about a distant primary.
 if(allStars.length===2)for(const other of allStars){if(other.id===centre.id||!other.motion)continue;const mass=masses.get(other.id)||stellarMass(other.star,u.age),orbit=relativeOrbit({motion:other.motion},origin,oldMass,mass);if(orbit?.bound)targets.push({s:other.motion,m:mass,orbit});}
 if(!targets.length)return;
 const keys=['x','y','z','vx','vy','vz'],oldOrigin=Object.fromEntries(keys.map(k=>[k,origin[k]])),total=newMass+targets.reduce((s,t)=>s+t.m,0),desired=keys.map(k=>newMass*oldOrigin[k]+targets.reduce((s,t)=>s+t.m*t.s[k],0));
 for(const t of targets){const scale=(oldMass+t.m)/(newMass+t.m);t.relative=keys.map((k,i)=>(t.s[k]-oldOrigin[k])*(i<3?scale:1/scale));}
 keys.forEach((k,i)=>{origin[k]=(desired[i]-targets.reduce((sum,t)=>sum+t.m*t.relative[i],0))/total;});
 for(const t of targets)keys.forEach((k,i)=>t.s[k]=origin[k]+t.relative[i]);
}
export function evolveStellarGravity(u,oldAge,newAge){
 const parentStates=new Map(u.bodies.filter(b=>b.motion).map(b=>[b.id,{...b.motion}]));
 const stars=stellarEntities(u),masses=new Map(stars.map(e=>[e.id,stellarMass(e.star,oldAge)]));
 for(const entity of stars){const old=stellarState(entity.star,oldAge),next=stellarState(entity.star,newAge),oldM=old.mass,newM=next.mass;if(Math.abs(newM-oldM)<1e-15)continue;
  const end=(entity.star.born||0)+old.life*1.1,crossesSN=old.initialMass>=8&&oldAge<end&&newAge>=end;
  if(crossesSN){const pre=old.initialMass*.85+(entity.star.accretedEarth||0)/EARTHS_PER_SUN;adiabaticWind(u,entity,oldM,pre,masses);masses.set(entity.id,newM);u.log(`Supernova: ${entity.star.name||'la estrella'} pasa de ${pre.toFixed(3)} a ${newM.toFixed(3)} M☉. La eyección rápida puede liberar órbitas.`,'star');}
  else{adiabaticWind(u,entity,oldM,newM,masses);masses.set(entity.id,newM);}
  u.dynamicsRevision=(u.dynamicsRevision||0)+1;
 }
 for(const moon of u.moons){const p=u.bodies.find(b=>b.id===moon.parentId),old=parentStates.get(moon.parentId);if(moon.motion&&p?.motion&&old)for(const k of ['x','y','z','vx','vy','vz'])moon.motion[k]+=p.motion[k]-old[k];}
}
