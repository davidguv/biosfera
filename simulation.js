import {initializeSatellites} from './satellite-dynamics.js';
import {normalizeComposition,defaultComposition,COMPOSITIONS,mixComposition,accrete} from './chemistry.js';
import {mixSeed,hashSeed,FAMILY_NAMES} from './planet-genome.js';
// Units: solar masses for stars; Earth masses for solids; AU; Myr.
import {EARTHS_PER_SUN,TYPES,lifetime,luminosity,starBase,stellarState,stellarMass,stellarRadiusAU,starAccretedEarth,stellarLedger} from './stellar-model.js';
import {radiusEarth,groupMassEarth,dynamicMassEarth,hillRadius,relativeOrbit,PHYSICAL_BODY_LIMIT} from './orbital-math.js';
import {absorbBodiesInStar,evolveStellarGravity} from './stellar-dynamics.js';
export {EARTHS_PER_SUN,TYPES,lifetime,luminosity,starBase,stellarState,stellarMass,stellarRadiusAU,radiusEarth,absorbBodiesInStar,stellarLedger};
export function orbitalPeriod(a,mass) {return Math.sqrt(a*a*a/mass);}
export function keplerPosition(body, years, mass) {
 const M=(body.phase+2*Math.PI*years/orbitalPeriod(body.a,mass))%(2*Math.PI),e=body.e||0;
 let E=M; for(let i=0;i<6;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
 const x=body.a*(Math.cos(E)-e),z=body.a*Math.sqrt(1-e*e)*Math.sin(E),w=body.node||0;
 const xr=x*Math.cos(w)-z*Math.sin(w),zr=x*Math.sin(w)+z*Math.cos(w);
 return {x:xr,y:zr*Math.sin(body.inc||0),z:zr*Math.cos(body.inc||0)};
}
export function classify(mass){return mass>=.1?'planet':mass>=.005?'embryo':'asteroid';}
export class Universe {
 constructor(type=Math.floor(Math.random()*TYPES.length)) {
  this.chemistryModelVersion=1;this.physicsModelVersion=11;this.age=0;this.nextId=1;this.systemSeed=Math.floor(Math.random()*4294967296);this.star={type,born:0};this.bodies=[];this.clouds=[];this.companions=[];this.lost=0;this.input=0;this.events=[];this.mergers=0;this.fragmentations=0;this.moons=[];this.impacts=[];this.impactId=0;this.evolve=true;this.systemName="Universo libre";
  this.log('Una nube molecular comienza a colapsar.','birth');
 }
 log(text,kind='info'){this.events.unshift({age:this.age,text,kind});this.events=this.events.slice(0,40);}
 addBody(mass,a,extra={}){const b={id:this.nextId++,mass,a,e:.02+Math.random()*.06,inc:(Math.random()-.5)*.09,node:Math.random()*6.28,phase:Math.random()*6.28,ice:a>2.7*Math.sqrt(stellarState(this.star,this.age).lum),...extra};b.name=b.name||inventName(b.id);b.appearanceSeed??=mixSeed(this.systemSeed^Math.imul(b.id,0x9e3779b1));b.composition=b.composition?normalizeComposition(b.composition):defaultComposition(b);b.gas=(b.composition.H||0)+(b.composition.He||0)>45;b.kind=b.isPlanet?'planet':classify(b.mass);this.bodies.push(b);return b;}
 add(kind,a,mass=1,composition=null) {
  const selected=composition?normalizeComposition(composition):null;
  const added=kind==='asteroids'?24:['planet','companion'].includes(kind)?1:0;if(1+this.companions.length+this.bodies.length+this.moons.length+added>PHYSICAL_BODY_LIMIT)return false;
  if(this.bodies.length>220) {this.log('Límite del MVP: espera a que la materia se agregue.');return false;}
  if(kind==='companion') {if(this.companions.length) return false;this.companions.push({id:this.nextId++,type:Math.floor(Math.random()*3),born:this.age,a:Math.max(50,a*5),phase:Math.random()*6.28});this.log('Compañera añadida: gravedad recíproca activa. Estado orbital inicial aproximado.');return true;}
  // Adding matter is an experiment, even when a preset started in observation.
  if(!this.evolve){this.evolve=true;this.log('Materia añadida: evolución y colisiones activadas.','info');}
  this.input+=mass;
  if(kind==='cloud'||kind==='gas') {
   this.clouds.push({id:this.nextId++,name:inventName(this.nextId),a,mass,initial:mass,born:this.age,gas:kind==='gas',composition:selected||normalizeComposition(COMPOSITIONS[kind==='gas'?'gas':'rock'])});
   this.log(kind==='gas'?'Nube de hidrógeno y helio añadida.':'Disco de polvo y roca añadido.');
  } else if(kind==='planet'){this.addBody(mass,a,{isPlanet:true,gas:mass>=15,...(selected?{composition:selected}:{})});this.log('Cuerpo planetario añadido: gravedad mutua activa.','formation');
  } else {for(let i=0;i<24;i++)this.addBody(mass/24,a*(.88+Math.random()*.24),selected?{composition:selected}:{});this.log('Enjambre de planetesimales en órbitas próximas.');}
  return true;
 }
 // Orbit-averaged Monte Carlo accretion: rates are illustrative, not N-body.
 step(dt) {
  if(!Number.isFinite(dt)||dt<=0)return;
  if(!this.evolve)return;
  const oldAge=this.age;this.age+=dt;evolveStellarGravity(this,oldAge,this.age);
  for(const cloud of [...this.clouds]) {
   const fraction=1-Math.exp(-dt/(cloud.gas?1.5:.6));const dm=cloud.mass*fraction;
   if(cloud.gas) {const core=this.bodies.find(b=>b.mass>=10&&Math.abs(b.a-cloud.a)<cloud.a*.35);if(core){accrete(core,dm,cloud.composition||normalizeComposition(COMPOSITIONS.gas));core.kind='planet';}else this.lost+=dm;}
   else if(dm>1e-10) {if(this.bodies.length<220&&1+this.companions.length+this.bodies.length+this.moons.length<PHYSICAL_BODY_LIMIT)this.addBody(dm,cloud.a*(.85+Math.random()*.3),{composition:cloud.composition||normalizeComposition(COMPOSITIONS.rock)});else accrete(this.bodies.reduce((a,b)=>Math.abs(a.a-cloud.a)<Math.abs(b.a-cloud.a)?a:b),dm,cloud.composition||normalizeComposition(COMPOSITIONS.rock));}
   cloud.mass-=dm;
   if(cloud.mass<cloud.initial*.01){this.lost+=cloud.mass;this.clouds=this.clouds.filter(c=>c!==cloud);this.log(cloud.gas?'El gas libre se ha dispersado.':'El polvo se ha condensado en planetesimales.','formation');}
  }
  const attempts=Math.min(60,Math.ceil(this.bodies.length*dt*4));
  for(let k=0;k<attempts&&this.bodies.length>1;k++){
   const i=Math.floor(Math.random()*this.bodies.length),a=this.bodies[i];
   const near=this.bodies.filter(b=>b!==a&&!a.motion&&!b.motion&&!a.isPlanet&&!b.isPlanet&&Math.abs(b.a-a.a)<.12*a.a+(a.e+b.e)*a.a*.5);
   if(!near.length||Math.random()>Math.min(.9,dt*10))continue;
   const b=near[Math.floor(Math.random()*near.length)],m=a.mass+b.mass;
   const vrel=Math.sqrt(887*stellarMass(this.star,this.age)/a.a)*(a.e+b.e)*.5;
   const escape=11.2*Math.pow(m,1/3);
   this.collide(a,b,vrel>escape*2&&Math.random()<.45?'fragment':'merge');
  }
  const state=stellarState(this.star,this.age);
  if(this.lastStage&&this.lastStage!==state.name)this.log('Evolución estelar: '+state.name+'.','star');
  this.lastStage=state.name;
  absorbBodiesInStar(this);
 }
 collide(a,b,kind='merge') {
  if(a===b||!this.bodies.includes(a)||!this.bodies.includes(b))return null;if(groupMassEarth(this,b)>groupMassEarth(this,a))[a,b]=[b,a];
  const impact={id:++this.impactId,kind,age:this.age,a:{...a},b:{...b},survivor:a.id};
  const groupA=dynamicMassEarth(this,a),groupB=dynamicMassEarth(this,b),rA=radiusEarth(a),rB=radiusEarth(b),motion=a.motion&&b.motion?Object.fromEntries(['x','y','z','vx','vy','vz'].map(k=>[k,(a.motion[k]*groupA+b.motion[k]*groupB)/(groupA+groupB)])):null;
  const m=a.mass+b.mass,was=classify(Math.max(a.mass,b.mass));
  const mixed=mixComposition(a.composition,a.mass,b.composition,b.mass);
  if(kind==='fragment') {a.composition={...mixed};b.composition={...mixed};for(const body of [a,b]){delete body.referenceTexture;delete body.appearance;delete body.surfaceFamily;delete body.climate;body.gas=(mixed.H||0)+(mixed.He||0)>45;}this.lost+=m*.04;a.mass*=.96;b.mass*=.96;if(!motion){a.e*=.8;b.e*=.8;}if(a.radius)a.radius*=Math.cbrt(.96);if(b.radius)b.radius*=Math.cbrt(.96);a.kind=classify(a.mass);b.kind=classify(b.mass);this.fragmentations++;}
  else {
   a.a=((a.mass*Math.sqrt(a.a*(1-a.e*a.e))+b.mass*Math.sqrt(b.a*(1-b.e*b.e)))/m)**2;
   if(motion)a.motion=motion;
   a.composition=mixed;delete a.climate;delete a.referenceTexture;delete a.appearance;delete a.surfaceFamily;a.mass=m;a.radius=Math.cbrt(rA**3+rB**3);if(b.mass>.01*impact.a.mass){delete a.referenceTexture;delete a.appearance;}a.isPlanet=a.isPlanet||b.isPlanet;a.e=Math.min(a.e,b.e)*.7;a.kind=a.isPlanet?'planet':classify(m);a.ice=a.ice||b.ice;a.gas=(mixed.H||0)+(mixed.He||0)>45;a.inc*=.9;
   this.bodies=this.bodies.filter(x=>x!==b);for(const moon of this.moons)if(moon.parentId===b.id&&!moon.motion)moon.parentId=a.id;
   if(motion){const orbit=relativeOrbit(a,this.starMotion,stellarMass(this.star,this.age),groupMassEarth(this,a)/EARTHS_PER_SUN);if(orbit){a.a=orbit.bound?orbit.a:orbit.R;a.e=Math.min(.99,orbit.e);}}
   this.mergers++;
   const vrel=Math.sqrt(887*stellarMass(this.star,this.age)/a.a)*(impact.a.e+impact.b.e)*.5;
   if(a.mass>=.25&&vrel>11.2*Math.cbrt(m)*.1&&Math.random()<.35)this.formMoon(a.id);
   if(a.kind!==was)this.log(`${a.name}: ${a.kind==='planet'?'se ha formado un protoplaneta':'ha nacido un embrión planetario'}.`,'formation');
  }
  this.log(`${impact.a.name} + ${impact.b.name}: ${kind==='fragment'?'impacto con fragmentación':'fusión por impacto'}.`,'impact');
  this.validateMoons();
  this.impacts.push(impact);if(this.impacts.length>32)this.impacts.shift();this.dynamicsRevision=(this.dynamicsRevision||0)+1;return impact;
 }
 formMoon(parentId,extra={}) {
  if(1+this.companions.length+this.bodies.length+this.moons.length>=PHYSICAL_BODY_LIMIT)return null;
  const p=this.bodies.find(b=>b.id===parentId);if(!p||p.mass<.1||this.moons.filter(m=>m.parentId===parentId).length>=4)return null;
  const mass=extra.mass||p.mass*.01,hostMass=p.mass-mass;
  const hill=hillRadius(this,{...p,mass:hostMass});
  const roche=3*4.2635e-5*Math.cbrt(hostMass);
  const a=extra.a||Math.sqrt(roche*.3*hill);
  if(mass<=0||hostMass<=0||a<=roche||a>=.35*hill)return null;
  const moon={id:this.nextId++,parentId,mass,a,e:.01,inc:.08,phase:Math.random()*6.28,name:extra.name||inventName(this.nextId)+' '+(this.moons.filter(m=>m.parentId===parentId).length+1),...extra};
  moon.composition=normalizeComposition(p.composition);moon.appearanceSeed??=mixSeed(this.systemSeed^Math.imul(moon.id,0x9e3779b1));p.mass-=mass;p.kind=classify(p.mass);this.moons.push(moon);if(p.motion)initializeSatellites(this);this.log(`${p.name} tiene un nuevo satélite: ${moon.name}.`,'moon');return moon;
 }
 validateMoons(){this.moons=this.moons.filter(m=>{if(m.motion)return true;const p=this.bodies.find(b=>b.id===m.parentId);if(!p){this.lost+=m.mass;return false;}const hill=hillRadius(this,p);if(m.a>.35*hill||m.a<3*4.2635e-5*Math.cbrt(p.mass)){this.lost+=m.mass;this.log(`${m.name} se ha dispersado fuera de su órbita estable.`);return false;}return true;});}
 totalMass(){return starAccretedEarth(this)+this.moons.reduce((s,m)=>s+m.mass,0)+this.lost+this.bodies.reduce((s,b)=>s+b.mass,0)+this.clouds.reduce((s,c)=>s+c.mass,0);}
 toJSON(){return {...this};}
 static restore(data){if(!data||!Number.isFinite(data.age)||!data.star||!TYPES[data.star.type]||!Array.isArray(data.bodies)||!Array.isArray(data.clouds)||!Array.isArray(data.companions))throw new Error('Partida no válida');const u=Object.assign(new Universe(data.star.type),data);u.systemSeed=data.systemSeed??hashSeed(JSON.stringify([data.star,data.systemName,data.input]));u.moons=data.moons||[];u.moons.forEach(m=>m.appearanceSeed??=mixSeed(u.systemSeed^Math.imul(m.id,0x9e3779b1)));for(const b of [...u.bodies,...u.moons])b.composition=b.composition?normalizeComposition(b.composition):defaultComposition(b);for(const c of u.clouds)c.composition=c.composition?normalizeComposition(c.composition):normalizeComposition(COMPOSITIONS[c.gas?'gas':'rock']);u.impacts=[];u.impactId=data.impactId||0;const refs={Mercurio:'mercury',Venus:'venus',Tierra:'earth',Marte:'mars','Júpiter':'jupiter',Saturno:'saturn',Urano:'uranus',Neptuno:'neptune'};if(u.systemName==='Sistema Solar'){for(const b of u.bodies)if(!data.chemistryModelVersion||b.appearanceSeed===undefined)b.referenceTexture??=refs[b.name];for(const m of u.moons)if(m.name==='Luna'&&!data.chemistryModelVersion)m.referenceTexture??='moon';}u.bodies.forEach(b=>{if(u.systemName==='Sistema Solar'&&Object.values(refs).includes(b.referenceTexture))b.solarSystemBody=true;b.name=b.name||inventName(b.id);b.appearanceSeed??=mixSeed(u.systemSeed^Math.imul(b.id,0x9e3779b1));});if(!data.physicsModelVersion||data.physicsModelVersion<8){evolveStellarGravity(u,0,u.age);u.physicsModelVersion=8;u.log('Dinámica de partida antigua actualizada: gravedad con masa estelar actual.','info');}if((data.physicsModelVersion||0)<11){u.physicsModelVersion=11;u.log('Satélites actualizados: estados físicos y perturbaciones N-cuerpos.','info');}u.chemistryModelVersion=1;return u;}
}

const syllablesA=['Aure','Né','Vela','Ori','Tal','Ly','Iria','Cae','Eri','Ze','Astra','Eo','Nara','Soli','Kea','El'];
const syllablesB=['lia','ron','tis','na','dara','mon','ris','thia','lon','va','nia','dor','lis','ra','no','mia'];
export function inventName(id){return syllablesA[id%16]+syllablesB[Math.floor(id/16)%16]+(id>=256?' '+Math.floor(id/256):'');}

export const PRESETS=[{id:'slingshot',name:'Catapulta gravitatoria',description:'Experimento físico: un mundo inicialmente ligado roza un gigante y gana energía suficiente para escapar. Cámara local y reloj lento, sin impulsos programados.'},{id:'moonflyby',name:'Satélite perturbado',description:'Un gigante cruza junto a un planeta y su luna. La luna se integra como cuerpo independiente: puede perder a su anfitrión, cambiar de órbita o escapar.'},{id:'collision',name:'Encuentro e impacto',description:'El mismo tipo de encuentro con una aproximación menor: contacto físico, fusión y conservación de masa y momento. No requiere Impactos ampliados.'},{id:'solar',name:'Sistema Solar',description:'Sol, ocho planetas y una selección de lunas. Elementos orbitales medios; sin efemérides.'},{id:'alpha',name:'Alfa Centauri · Próxima',description:'Entorno de Próxima Centauri b. Alfa Centauri A y B se indican como estrellas lejanas, fuera de escala; condiciones iniciales esquemáticas con gravedad mutua, no efemérides del sistema triple.'},{id:'trappist',name:'TRAPPIST-1',description:'Siete mundos compactos. Masas y semiejes redondeados; apariencias artísticas, no fotografías.'},{id:'gallery',name:'Galería procedural',description:'Diecinueve familias de mundos generados: cambia la semilla con Nueva superficie. Escenario artístico para explorar el generador; no es un sistema real.'},{id:'encounter',name:'Encuentro gravitatorio',description:'Experimento ficticio: un mundo rocoso pasa cerca de un gigante. Gravedad mutua activa; observa su trayectoria y excentricidad.'},{id:'massloss',name:'Evolución y pérdida de masa',description:'Experimento: una estrella solar al inicio de su fase gigante. Observa cómo baja su masa y se expanden las órbitas; después queda una enana blanca.'},{id:'nursery',name:'Vivero de mundos',description:'Escenario ficticio de acreción activa: enjambres y polvo para observar impactos y formación de satélites.'}];
export function createPreset(id){
 const u=new Universe(id==='solar'?2:0);u.systemName=PRESETS.find(p=>p.id===id)?.name||'Universo libre';u.evolve=id==='nursery'||id==='massloss';u.events=[];u.age=id==='solar'?4570:id==='trappist'?7600:4800;
 function planet(name,mass,a,appearance,extra={}){return u.addBody(mass,a,{name,appearance,solarSystemBody:id==='solar',referenceTexture:id==='solar'?({Mercurio:'mercury',Venus:'venus',Tierra:'earth',Marte:'mars','Júpiter':'jupiter',Saturno:'saturn',Urano:'uranus',Neptuno:'neptune'}[name]||null):null,isPlanet:true,e:.01,inc:0,node:0,...extra});}
 function moon(p,name,mass,a){p.mass+=mass;return u.formMoon(p.id,{name,mass,a,referenceTexture:id==='solar'&&name==='Luna'?'moon':null});}
 if(id==='solar'){
  u.star={type:2,born:0,name:'Sol',mass:1,temp:5772,lum:1};
  planet('Mercurio',.0553,.387,'crater',{e:.2056,radius:.383,climate:{albedo:.088,greenhouse:0}});planet('Venus',.815,.723,'venus',{radius:.949,climate:{albedo:.77,greenhouse:505}});
  const earth=planet('Tierra',1,1,'earth',{e:.0167,radius:1,climate:{albedo:.3,greenhouse:33}});moon(earth,'Luna',.0123,.00257);
  const mars=planet('Marte',.1074,1.524,'mars',{e:.0934,radius:.532,climate:{albedo:.25,greenhouse:5}});moon(mars,'Fobos',1.8e-9,.000063);moon(mars,'Deimos',2.5e-10,.000157);
  const j=planet('Júpiter',317.83,5.203,'jupiter',{gas:true,radius:11.21});moon(j,'Ío',.01495,.00282);moon(j,'Europa',.008,.00449);moon(j,'Ganímedes',.0248,.00715);moon(j,'Calisto',.018,.01259);
  const sat=planet('Saturno',95.16,9.537,'saturn',{gas:true,radius:9.45,rings:true});moon(sat,'Titán',.0225,.00817);moon(sat,'Encélado',.000018,.00159);
  const ur=planet('Urano',14.54,19.19,'uranus',{gas:true,radius:4.01});moon(ur,'Titania',.00059,.00291);
  const nep=planet('Neptuno',17.15,30.07,'neptune',{gas:true,radius:3.88});moon(nep,'Tritón',.00358,.00237);
 }else if(id==='alpha'){
  u.star={type:0,born:0,name:'Próxima Centauri',mass:.122,temp:3042,lum:.0017};
  planet('Próxima Centauri b',1.07,.04856,'rock',{e:.02});
  u.companions=[{id:u.nextId++,type:2,name:'Alfa Centauri A',mass:1.1,a:13000,phase:.5,schematic:true},{id:u.nextId++,type:1,name:'Alfa Centauri B',mass:.91,a:23.4,e:.52,phase:.8,schematic:true}];u.companions[1].parentStarId=u.companions[0].id;
 }else if(id==='trappist'){
  u.star={type:0,born:0,name:'TRAPPIST-1',mass:.0898,temp:2566,lum:.000553};
  const masses=[1.374,1.308,.388,.692,1.039,1.321,.326],axes=[.01154,.0158,.02227,.02925,.03849,.04683,.06189];
  for(let i=0;i<7;i++)planet('TRAPPIST-1 '+String.fromCharCode(98+i),masses[i],axes[i],i<3?'lava':i<5?'rock':'ice');
 }else if(id==='gallery'){
  u.age=100;u.star={type:2,born:0};for(let i=0;i<19;i++)planet(FAMILY_NAMES[i],i>=16?95:1,1.2+i*.45,i>=16?'jupiter':i>=13?'lava':i>=10?'ice':'rock',{surfaceFamily:i,gas:i>=16,phase:i*2.399963,inc:.02,node:0});
 }else if(['slingshot','collision','moonflyby'].includes(id)){
  u.age=100;u.star={type:2,born:0};u.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0};u.suggestedOrbitRate=.002;
  if(id==='moonflyby'){
   const host=planet('Nerea',1,3,'earth',{motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3.6276}});
   u.formMoon(host.id,{mass:.01,a:.0025,phase:0,inc:0,e:0,name:'Lira'});
   const giant=planet('Errante',317.83,3,'jupiter',{gas:true,radius:11.21,motion:{x:3.008,y:0,z:-.04,vx:0,vy:0,vz:10}});u.focusPair=[host.id,giant.id];
  }else{
   const giant=planet('Atlas',317.83,3,'jupiter',{gas:true,radius:11.21,motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3.6276}});
   const world=planet('Viajero',1,3,'rock',{motion:{x:3+(id==='collision'?.001:.0015),y:0,z:.03,vx:0,vy:0,vz:-3}});u.focusPair=[giant.id,world.id];
  }
 }else if(id==='encounter'){
  u.age=100;u.star={type:2,born:0};u.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0};
  planet('Atlas',317.83,3,'jupiter',{gas:true,radius:11.21,motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3.6276}});
  planet('Viajero',1,3.2,'rock',{motion:{x:2.72,y:.012,z:-.24,vx:.55,vy:0,vz:4.15}});
 }else if(id==='massloss'){
  u.age=10000;u.star={type:2,born:0,name:'Helia',mass:1};u.suggestedSpeed=3;planet('Testigo',1,5,'rock',{e:.12,phase:0});planet('Frontera',12,10,'ice',{e:.18,phase:2});
 }else if(id==='nursery'){
  u.age=3;u.star={type:2,born:0};u.add('asteroids',2.5,12);u.add('cloud',2.8,8);const p=planet('Aurelia',.8,3.4,'lava',{e:.025});u.formMoon(p.id);
 }
 u.input=u.totalMass();u.log(PRESETS.find(p=>p.id===id)?.description||'Système chargé.');return u;
}
