import {test} from 'node:test';import assert from 'node:assert/strict';
import {createPreset} from '../simulation.js';import {displayRadius,orbitClearance} from '../layout.js';
test('all eight Solar planets preserve their actual radius ratios rather than independent visibility clamps',()=>{
 const u=createPreset('solar'),earth=u.bodies.find(b=>b.name==='Tierra'),E=displayRadius(earth,u.bodies,u.moons);
 for(const b of u.bodies){const R=displayRadius(b,u.bodies,u.moons);assert.ok(Math.abs(R/E-b.radius)<1e-10,b.name);assert.ok(R<orbitClearance(b,u.bodies)*.23);}
 assert.ok(displayRadius(u.bodies.find(b=>b.name==='Mercurio'),u.bodies,u.moons)<E);assert.ok(displayRadius(u.bodies.find(b=>b.name==='Marte'),u.bodies,u.moons)<E);
});
test('one common scale still preserves ratios if a moon or extra body changes orbital clearance',()=>{
 const u=createPreset('solar');u.add('planet',1.7,1);const planets=u.bodies.filter(b=>b.referenceTexture),earth=planets.find(b=>b.name==='Tierra'),E=displayRadius(earth,u.bodies,u.moons);for(const b of planets)assert.ok(Math.abs(displayRadius(b,u.bodies,u.moons)/E-b.radius)<1e-10);
});
