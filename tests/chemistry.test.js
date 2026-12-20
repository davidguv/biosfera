import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ELEMENTS,COMPOSITIONS,normalizeComposition,mixComposition,bodyEnvironment,habitability} from '../chemistry.js';
import {Universe,createPreset} from '../simulation.js';
import {planetGenome} from '../planet-genome.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≈ ${b}`);
const inventory=u=>{const out={};for(const b of [...u.bodies,...u.moons])for(const [s,v]of Object.entries(b.composition))out[s]=(out[s]||0)+b.mass*v/100;return out;};
test('all 118 distinct elements have names, normalization rejects invalid data',()=>{
 assert.equal(ELEMENTS.length,118);assert.equal(new Set(ELEMENTS.map(e=>e.symbol)).size,118);assert.ok(ELEMENTS.every(e=>e.name));assert.equal(ELEMENTS.at(-1).symbol,'Og');
 near(Object.values(normalizeComposition({Fe:2,O:1})).reduce((a,b)=>a+b),100);
 for(const c of [{},{Xx:1},{Fe:-1},{Fe:NaN},{H:Infinity},{H:'2'},[]])assert.throws(()=>normalizeComposition(c));
});
test('selected belt chemistry reaches every asteroid without shared mutable objects',()=>{
 const u=new Universe(2);u.add('asteroids',2,1,{Fe:80,Ni:20});assert.equal(u.bodies.length,24);for(const b of u.bodies)assert.deepEqual(b.composition,{Fe:80,Ni:20});u.bodies[0].composition.Fe=50;assert.equal(u.bodies[1].composition.Fe,80);
});
test('mergers mix by mass, conserve every element, invalidate old visual and climate',()=>{
 const u=new Universe(2),a=u.addBody(.08,1,{composition:{Fe:100},referenceTexture:'earth',climate:{greenhouse:33}}),b=u.addBody(.02,1,{composition:{O:100}}),before=inventory(u);
 u.collide(a,b);near(a.composition.Fe,80);near(a.composition.O,20);for(const [s,v]of Object.entries(before))near(inventory(u)[s],v);assert.equal(a.referenceTexture,undefined);assert.equal(a.climate,undefined);
});
test('fragmentation homogenizes both bodies and accounts for 4% elemental ejecta',()=>{
 const u=new Universe(2),a=u.addBody(.08,1,{composition:{Fe:100}}),b=u.addBody(.02,1,{composition:{O:100}}),before=inventory(u);u.collide(a,b,'fragment');assert.deepEqual(a.composition,b.composition);near(a.composition.Fe,80);for(const [s,v]of Object.entries(before))near(inventory(u)[s],v*.96);near(u.lost,.004);
});
test('moon formation conserves each element and inherits an independent mixture',()=>{
 const u=new Universe(2),p=u.addBody(1,1,{composition:{Fe:30,O:70}}),before=inventory(u),moon=u.formMoon(p.id);assert.ok(moon);for(const [s,v]of Object.entries(before))near(inventory(u)[s],v);assert.notEqual(moon.composition,p.composition);
});
test('dust and gas accretion retain selected elemental inventory',()=>{
 for(const kind of ['cloud','gas']){const u=new Universe(2),p=u.addBody(12,1,{isPlanet:true,composition:{Fe:100}});u.add(kind,1,1,kind==='cloud'?{C:100}:{H:100});u.step(.01);const all=[...u.bodies,...u.clouds],symbol=kind==='cloud'?'C':'H';near(all.reduce((sum,b)=>sum+b.mass*(b.composition[symbol]||0)/100,0),1);if(kind==='gas')assert.ok(p.composition.H>0);}
});
test('full body pool accretes dust into existing chemistry instead of overwriting it',()=>{
 const u=new Universe(2);for(let i=0;i<220;i++)u.addBody(1,1+i*.01,{isPlanet:true,composition:{Fe:100}});u.add('cloud',1,1,{C:100});u.step(.01);near([...u.bodies,...u.clouds].reduce((s,b)=>s+b.mass*(b.composition.C||0)/100,0),1);
});
test('save and worker restore retain chemistry and never resurrect reference textures after impact',()=>{
 const u=createPreset('solar'),earth=u.bodies.find(b=>b.name==='Tierra');u.collide(earth,u.addBody(.0001,1,{composition:{Au:100}}));let restored=Universe.restore(JSON.parse(JSON.stringify(u)));for(let i=0;i<3;i++)restored=Universe.restore(JSON.parse(JSON.stringify(restored)));const p=restored.bodies.find(b=>b.id===earth.id);assert.ok(p.composition.Au>0);assert.equal(p.referenceTexture,undefined);near(Object.values(p.composition).reduce((a,b)=>a+b),100);
 const legacy=JSON.parse(JSON.stringify(u));delete legacy.chemistryModelVersion;for(const b of [...legacy.bodies,...legacy.moons,...legacy.clouds])delete b.composition;const old=Universe.restore(legacy);assert.ok(old.bodies.every(b=>b.composition));assert.equal(old.chemistryModelVersion,1);
});
test('same seed derives different procedural families from chemistry, temperature and mass',()=>{
 const b={id:1,appearanceSeed:123,mass:1,a:1},metal=planetGenome({...b,composition:{Fe:100}}),carbon=planetGenome({...b,composition:{C:100}}),lava=planetGenome({...b,a:.05,composition:normalizeComposition(COMPOSITIONS.rock)}),ice=planetGenome({...b,a:5,composition:normalizeComposition(COMPOSITIONS.ice)});
 assert.equal(metal.family,8);assert.equal(carbon.family,9);assert.equal(lava.family,15);assert.equal(ice.family,11);assert.notEqual(metal.key,carbon.key);assert.notDeepEqual(metal.land,carbon.land);
 const small=planetGenome({...b,mass:.001,composition:normalizeComposition(COMPOSITIONS.rock)});assert.equal(small.family,7);
});
test('habitability is bounded, chemistry-aware, climate-aware and never gives gas giants a solid surface',()=>{
 const u=createPreset('solar'),scores=Object.fromEntries(u.bodies.map(b=>[b.name,habitability(b,1)]));assert.ok(scores.Tierra.score>80);assert.equal(scores.Venus.score,0);assert.equal(scores['Júpiter'].score,0);assert.ok(scores.Tierra.score>scores.Marte.score);
 assert.equal(habitability({mass:1,a:1,composition:{Fe:100}}).score,0);
 const iron={mass:20,a:1,gas:true,composition:{Fe:100}};assert.equal(bodyEnvironment(iron).gas,false);
 for(const h of Object.values(scores)){assert.ok(h.score>=0&&h.score<=100);assert.ok(h.caveat.includes('no probabilidad'));}
});
test('mass-weighted mixing is commutative',()=>{assert.deepEqual(mixComposition({Fe:100},3,{C:100},1),{Fe:75,C:25});near(mixComposition({C:100},1,{Fe:100},3).Fe,75);});
