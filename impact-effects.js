import * as THREE from 'three';

// Keep cosmetic explosions readable at overview distance, without giant near-camera blobs.
export function impactVisualRadius(radius,distance,fov=50){return Math.max(radius,Math.max(0,distance)*Math.tan(fov*Math.PI/360)*.025);}
export function configureImpactPoints(material,dust){
 material.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <logdepthbuf_vertex>',`gl_PointSize = clamp(gl_PointSize, ${dust?'3.0, 12.0':'2.5, 7.0'});\n#include <logdepthbuf_vertex>`);};
 material.customProgramCacheKey=()=>dust?'impact-dust-pixels-v1':'impact-ejecta-pixels-v1';
 return material;
}

export class ImpactEffects {
 constructor(scene,glowMap){this.scene=scene;this.glowMap=glowMap;this.effects=[];this.enabled=false;this.context=null;this.lastSound=-Infinity;this.soundCount=0;this.total=0;this.shake=0;}
 async setAudio(enabled){if(enabled&&!this.context){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('Audio no disponible');this.context=new Audio();}if(enabled)await this.context.resume();this.enabled=enabled;return enabled;}
 async toggleAudio(){await this.setAudio(!this.enabled);if(this.enabled){this.lastSound=-Infinity;this.sound(.65);}return this.enabled;}
 sound(energy,pan=0){if(!this.enabled||!this.context||this.context.state!=='running')return;const now=this.context.currentTime;if(now-this.lastSound<.12)return;this.lastSound=now;this.soundCount++;const duration=.3+energy*.4,osc=this.context.createOscillator(),gain=this.context.createGain();osc.type='sine';osc.frequency.setValueAtTime(110+energy*60,now);osc.frequency.exponentialRampToValueAtTime(27,now+duration);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.24,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);const stereo=this.context.createStereoPanner();stereo.pan.value=Math.max(-1,Math.min(1,pan));osc.connect(gain);gain.connect(stereo);stereo.connect(this.context.destination);osc.start(now);osc.stop(now+duration);
 const buffer=this.context.createBuffer(1,Math.ceil(this.context.sampleRate*.2),this.context.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3*.15;const noise=this.context.createBufferSource(),filter=this.context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=700;noise.buffer=buffer;noise.connect(filter);filter.connect(gain);noise.start(now);noise.stop(now+.2);
 }
 spawn(event,positionA,positionB,target,radius){if(this.effects.length>=12){if(!event.contact)return;this.dispose(this.effects.shift());}this.total++;radius=Math.max(1e-6,radius);const group=new THREE.Group(),color=event.kind==='fragment'?'#92bfff':'#ffb363';
 // Bounded cosmetic ejecta, not extra simulated mass. Reuse Three.js Points.
 const energy=Math.min(1,Math.log10(1+(event.a.mass+event.b.mass)*20)/2);
 const axis=new THREE.Vector3().subVectors(positionB,positionA);
 if(axis.lengthSq()<1e-12)axis.set(0,1,0);else axis.normalize();
 const makeParticles=(count,dust)=>{
  const positions=new Float32Array(count*3),colors=new Float32Array(count*3),vel=[];
  for(let i=0;i<count;i++){
   const z=Math.random()*2-1,phi=Math.random()*Math.PI*2,r=Math.sqrt(1-z*z);
   const v=new THREE.Vector3(r*Math.cos(phi),z,r*Math.sin(phi));
   // A broad spray plus a faster directional plume, not an expanding disc.
   if(i%3!==0)v.addScaledVector(axis,(i%2?1:-1)*1.5).normalize();
   v.multiplyScalar((dust ? .18 : .45)+Math.random()**2*(dust ? .9 : 3.8)*(1+energy));vel.push(v);
   const c=new THREE.Color(dust?'#9c8272':(i%4===0?'#fff0c4':i%3===0?'#ff6026':color));c.toArray(colors,i*3);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  const points=new THREE.Points(geo,new THREE.PointsMaterial({map:this.glowMap,alphaTest:.005,vertexColors:true,size:radius*(dust ? .20 : .055),transparent:true,opacity:dust ? .25 : 1,depthWrite:false,blending:dust?THREE.NormalBlending:THREE.AdditiveBlending}));
  configureImpactPoints(points.material,dust);points.frustumCulled=false;group.add(points);return {points,vel,dust};
 };
 const particles=[makeParticles(240+Math.round(energy*240),false),makeParticles(80,true)];
 const points=particles[0].points,vel=particles[0].vel;
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:this.glowMap,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));group.add(flash);
 group.position.copy(target);this.scene.add(group);
 const incoming=[positionA,positionB].map((p,i)=>{const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(Math.max(.09,radius*(i?.45:.65)),1),new THREE.MeshStandardMaterial({color:'#c7a68b',emissive:'#5c2411',emissiveIntensity:.7}));mesh.position.copy(p);this.scene.add(mesh);return {mesh,start:p.clone()};});
 const fx={group,flash,points,vel,particles,incoming,target:target.clone(),radius,t:0,approachDuration:event.contact?0:.65,hit:false,energy};this.effects.push(fx);return fx;
 }
 update(dt,camera){this.shake*=Math.exp(-dt*10);for(const fx of [...this.effects]){fx.t+=dt;const approach=Math.min(1,fx.approachDuration?fx.t/fx.approachDuration:1);for(const inc of fx.incoming)inc.mesh.position.lerpVectors(inc.start,fx.target,approach*approach);if(approach<1){fx.group.visible=false;continue;}fx.group.visible=true;for(const inc of fx.incoming)inc.mesh.visible=false;
 if(!fx.hit){fx.hit=true;const p=fx.target.clone().project(camera);this.sound(fx.energy,p.x);this.shake=Math.max(this.shake,.03+fx.energy*.06);}
 const t=fx.t-fx.approachDuration,fade=Math.max(0,1-t/2.8),visualRadius=impactVisualRadius(fx.radius,camera.position.distanceTo(fx.target),camera.fov);
 fx.flash.scale.setScalar((visualRadius*2.5)*Math.exp(-t*10));fx.flash.material.opacity=Math.exp(-t*14);
 for(const layer of fx.particles){
  const spread=layer.dust?Math.log1p(t*1.6)/1.6:t;
  layer.points.material.opacity=layer.dust?Math.min(1,t*5)*fade*.24:fade*fade;
  // Cooling incandescent fragments; debris remains ballistic in space.
  layer.points.material.color.setRGB(1,layer.dust?1:Math.max(.15,1-t*.4),layer.dust?1:Math.max(.04,1-t*.9));
  layer.points.material.size=visualRadius*(layer.dust ? .20 : .055);
  if(layer.dust)layer.points.material.size*=1+t*.9;
  const attr=layer.points.geometry.attributes.position;
  for(let i=0;i<layer.vel.length;i++){const v=layer.vel[i],d=spread*visualRadius*2;attr.setXYZ(i,v.x*d,v.y*d,v.z*d);}attr.needsUpdate=true;
 }

 if(t>2.8){this.dispose(fx);this.effects=this.effects.filter(x=>x!==fx);}}
 }
 dispose(fx){for(const obj of [fx.group,...fx.incoming.map(x=>x.mesh)]){this.scene.remove(obj);obj.traverse(x=>{x.geometry?.dispose();x.material?.dispose();});}}
 clear(){for(const fx of this.effects)this.dispose(fx);this.effects=[];this.shake=0;}
}
