import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {ImpactEffects,impactVisualRadius,configureImpactPoints} from '../impact-effects.js';
const event={kind:'merge',contact:[0,0,0],a:{mass:1},b:{mass:.3}};
const camera=new THREE.PerspectiveCamera();camera.position.z=10;camera.updateMatrixWorld();
const spawn=(effects,e=event)=>effects.spawn(e,new THREE.Vector3(-1,0,0),new THREE.Vector3(1,0,0),new THREE.Vector3(),.4);
test('expanded contacts start enabled in simulation controller and accessible UI',()=>{
 assert.match(readFileSync(new URL('../main.js',import.meta.url),'utf8'),/expandedContacts=true/);
 assert.match(readFileSync(new URL('../index.html',import.meta.url),'utf8'),/id="expanded-contacts" aria-pressed="true"[^>]*>Impactos ampliados: sí/);
});
test('impacts emit bounded volumetric hot ejecta and dust, not rings',()=>{
 const scene=new THREE.Scene(),effects=new ImpactEffects(scene,null),fx=spawn(effects);
 assert.equal(fx.group.children.some(x=>x.geometry?.type==='RingGeometry'),false);
 assert.equal(fx.particles.length,2);assert.ok(fx.vel.length>=240&&fx.vel.length<=480);
 assert.ok(fx.vel.some(v=>Math.abs(v.y)>.2));assert.ok(fx.vel.some(v=>Math.abs(v.z)>.2));
 assert.ok(fx.vel.every(v=>Number.isFinite(v.length())));
 effects.update(.2,camera);const positions=fx.points.geometry.attributes.position.array.slice();
 effects.update(.2,camera);assert.notDeepEqual(fx.points.geometry.attributes.position.array,positions);
 assert.ok(fx.flash.material.opacity<.01);assert.ok(fx.points.material.color.b<1);
 assert.equal(fx.points.frustumCulled,false);effects.update(3,camera);
 assert.equal(effects.effects.length,0);assert.equal(scene.children.length,0);
});
test('effect cap and clear dispose resources without disposing shared glow texture',()=>{
 const scene=new THREE.Scene(),map=new THREE.Texture(),effects=new ImpactEffects(scene,map);let disposed=0,mapDisposed=false;
 map.addEventListener('dispose',()=>mapDisposed=true);const fx=spawn(effects);
 for(const layer of fx.particles)layer.points.geometry.addEventListener('dispose',()=>disposed++);
 for(let i=0;i<20;i++)spawn(effects);assert.equal(effects.effects.length,12);assert.equal(disposed,2);
 effects.clear();assert.equal(scene.children.length,0);assert.equal(mapDisposed,false);
});
test('coincident sources and delayed approach remain finite',()=>{
 const scene=new THREE.Scene(),effects=new ImpactEffects(scene,null);
 const fx=effects.spawn({...event,contact:undefined},new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),.1);
 effects.update(.2,camera);assert.equal(fx.group.visible,false);
 effects.update(.5,camera);assert.equal(fx.hit,true);assert.ok(fx.points.geometry.attributes.position.array.every(Number.isFinite));effects.clear();
});

test('particle sizes scale with body radius even in close physical encounter views',()=>{
 const effects=new ImpactEffects(new THREE.Scene(),null);
 const a=effects.spawn(event,new THREE.Vector3(),new THREE.Vector3(1,0,0),new THREE.Vector3(),1);
 const b=effects.spawn(event,new THREE.Vector3(),new THREE.Vector3(1,0,0),new THREE.Vector3(),.001);
 camera.position.set(0,0,.001);effects.update(.2,camera);
 for(let i=0;i<2;i++)assert.ok(Math.abs(a.particles[i].points.material.size/b.particles[i].points.material.size-1000)<1e-8);
 assert.ok(Math.abs(a.flash.scale.x/b.flash.scale.x-1000)<1e-8);effects.clear();
});

test('distant explosions retain a bounded screen-space footprint and clamped particle sizes',()=>{
 assert.equal(impactVisualRadius(1,1),1);assert.ok(impactVisualRadius(.001,100)> .5);
 const material=configureImpactPoints(new THREE.PointsMaterial(),false),shader={vertexShader:'#include <logdepthbuf_vertex>'};
 material.onBeforeCompile(shader);assert.match(shader.vertexShader,/clamp\(gl_PointSize, 2.5, 7.0\)/);
 assert.notEqual(material.customProgramCacheKey(),configureImpactPoints(new THREE.PointsMaterial(),true).customProgramCacheKey());
});
