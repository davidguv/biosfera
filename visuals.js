import {chemicalAppearance,chemicalSignature} from './chemistry.js';
import * as THREE from 'three';
import {SPHERE_LEVELS,sphereLOD} from './planet-lod.js';
import {librarySurface,libraryCloud,configureLibrary,refineLibrary,downgradeLibrary} from './texture-library.js';
import {proceduralSurface,setProceduralPrimary,configureProcedural,proceduralDiagnostics,retainProceduralPacks} from './procedural-textures.js';
let anisotropy=8,maxTextureSize=4096,followingObject=null,primaryObject=null,lastLOD=0;
export function configureSurfaceQuality(renderer){configureLibrary(renderer);configureProcedural(renderer);anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());maxTextureSize=Math.min(innerWidth<700?2048:4096,renderer.capabilities.maxTextureSize);}
const levels=SPHERE_LEVELS.map(([w,h])=>new THREE.SphereGeometry(1,w,h));
function isShared(g){return levels.includes(g);}
function choosePrimary(obj,target){
 if(primaryObject&&primaryObject!==obj){const p=primaryObject.userData.surfacePack;if(p?.library)downgradeLibrary(p);const cloud=primaryObject.userData.cloudPack;if(cloud?.library)downgradeLibrary(cloud);}
 primaryObject=obj||null;const pack=obj?.userData.surfacePack;
 if(!pack){setProceduralPrimary(null);return;}
 if(pack.library){setProceduralPrimary(null);if(pack.width<target)refineLibrary(pack);if(obj.userData.cloudPack?.library)refineLibrary(obj.userData.cloudPack);}
 else setProceduralPrimary(pack,target);
}
export function requestSurfaceDetail(obj){followingObject=obj||null;choosePrimary(obj,obj?maxTextureSize:128);lastLOD=0;}
export function updateCelestialLOD(objects,camera,height,now,starRadius=0){
 // Keep the near plane and camera outside solid spheres, including manual zoom.
 const protect=(center,radius)=>{const delta=new THREE.Vector3().subVectors(camera.position,center),d2=delta.lengthSq();if(d2<(radius*1.08)**2){if(d2<1e-14)delta.set(0,0,1);camera.position.copy(center).addScaledVector(delta.normalize(),radius*1.08);camera.updateMatrixWorld();}};
 for(const obj of objects)if(obj.visible&&obj.userData.round!==false&&camera.position.distanceToSquared(obj.position)<(obj.scale.x*1.08)**2)protect(obj.position,obj.scale.x);if(starRadius>0&&camera.position.lengthSq()<(starRadius*1.08)**2)protect(new THREE.Vector3(),starRadius);
 if(now-lastLOD<100)return;lastLOD=now;retainProceduralPacks(objects.map(o=>o.userData.surfacePack?.key));const viewport=height/(2*Math.tan(THREE.MathUtils.degToRad(camera.fov*.5))),project=new THREE.Vector3(),ranked=[];
 for(const obj of objects){if(!obj.visible)continue;const d=camera.position.distanceTo(obj.position),radius=obj.scale.x,pixels=radius*viewport/Math.max(radius,d);project.copy(obj.position).project(camera);const visible=project.z>-1&&project.z<1&&Math.abs(project.x)<1+pixels/height*2&&Math.abs(project.y)<1+pixels/height*2;ranked.push({obj,pixels:visible?pixels:0,d});}
 ranked.sort((a,b)=>b.pixels-a.pixels);let heroes=0;
 for(const {obj,pixels}of ranked){let level=sphereLOD(pixels,heroes);if(level===3)heroes++;
  if(obj.userData.round!==false&&obj.userData.lod!==level){obj.traverse(mesh=>{if(isShared(mesh.geometry))mesh.geometry=levels[level];});obj.userData.lod=level;obj.userData.segments=levels[level].parameters.widthSegments;}
 }
 const hero=followingObject&&objects.includes(followingObject)?followingObject:ranked[0]?.pixels>55?ranked[0].obj:null;
 const pixels=ranked.find(r=>r.obj===hero)?.pixels||0,target=hero===followingObject?maxTextureSize:pixels>360?maxTextureSize:pixels>160?2048:pixels>65?1024:512;
 choosePrimary(hero,target);
 // A small near plane prevents a flat cut through tiny planets at close zoom.
 const surfaceDistance=ranked.reduce((n,r)=>Math.min(n,Math.max(0,r.d-r.obj.scale.x)),Infinity),near=Math.max(.0005,Math.min(.1,surfaceDistance*.035));
 if(Math.abs(camera.near-near)>near*.25){camera.near=near;camera.updateProjectionMatrix();}
}
function makeTexture(data,w,h,srgb=false){const t=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=anisotropy;t.needsUpdate=true;return t;}
const atmosphereShader={vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}',fragmentShader:'uniform vec3 tint;varying vec3 vN;varying vec3 vV;void main(){float rim=pow(1.-max(0.,dot(normalize(vN),normalize(vV))),3.5);gl_FragColor=vec4(tint,rim*.5);}'};
let ringTexture;
function rings(){if(ringTexture)return ringTexture;const n=2048,data=new Uint8Array(n*4);for(let i=0;i<n;i++){const r=1.3+i/(n-1)*1.05,grain=Math.sin(i*1.7)*.12+Math.sin(i*.39)*.1,band=.62+.18*Math.sin(i*.018)+grain,gap=Math.exp(-(((r-2.02)/.025)**2)),inner=Math.min(1,(r-1.3)*18),outer=Math.min(1,(2.35-r)*24),alpha=Math.max(0,band-gap)*inner*outer;data.set([204+grain*35,188+grain*30,151+grain*25,alpha*230],i*4);}ringTexture=makeTexture(data,n,1,true);return ringTexture;}
export function appearance(b,lum=1){if(b.referenceTexture&&b.appearance)return b.appearance;if(b.composition){const e=chemicalAppearance({...b,surfaceLuminosity:lum});return e.gas?(b.mass>50?'jupiter':'neptune'):e.temperature>650?'lava':e.family===11?'ice':'rock';}if(b.appearance)return b.appearance;if(b.gas)return b.mass>50?'jupiter':'neptune';const temp=278*lum**.25/Math.sqrt(b.a);return temp>650?'lava':temp<180||b.ice?'ice':'rock';}
function detailedMaterial(pack,type){const gas=pack.genome?.gas||['jupiter','saturn','uranus','neptune','venus'].includes(type),material=new THREE.MeshStandardMaterial({map:pack.color,bumpMap:!pack.normal&&!gas?pack.relief:null,bumpScale:.025,normalMap:pack.normal||null,normalScale:new THREE.Vector2(.8,.8),roughnessMap:pack.relief,roughness:1,metalness:pack.genome?.family===8?.22:0});
 if(pack.genome?.hot||type==='lava'){material.emissive.set('#ff5b0d');material.emissiveIntensity=1.4;material.onBeforeCompile=shader=>{shader.uniforms.lavaRelief={value:pack.relief};shader.fragmentShader='uniform sampler2D lavaRelief;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance *= texture2D(lavaRelief,vMapUv).b;');};material.customProgramCacheKey=()=> 'biosfera-lava-detail';}
 return material;
}
export function visualSignature(b,kind){return b.referenceTexture?'ref:'+b.referenceTexture:[b.appearanceSeed,kind,b.mass<.05,b.surfaceFamily??'-',!!b.gas,chemicalSignature(b)].join(':');}
function packFor(b,kind){return b.referenceTexture?librarySurface(b,kind):proceduralSurface(b,kind);}
export function planetVisual(b,kind){
 const group=new THREE.Group(),pack=packFor(b,kind),type=pack.library?pack.spec.kind:pack.genome.gas?'jupiter':pack.genome.hot?'lava':pack.genome.icy?'ice':pack.genome.water?'earth':kind,mesh=new THREE.Mesh(levels[0],detailedMaterial(pack,type));mesh.userData.id=b.id;group.add(mesh);
 const cloudPack=pack.library?(type==='earth'?libraryCloud(b):null):pack.genome.clouds>.02&&!pack.genome.gas?pack.cloudPack:null;
 if(cloudPack){const layer=new THREE.Mesh(levels[0],new THREE.MeshStandardMaterial({map:cloudPack.color,transparent:true,opacity:.8,depthWrite:false,roughness:1}));layer.scale.setScalar(1.007);layer.userData.clouds=true;group.add(layer);group.userData.cloudPack=cloudPack;}
 const atmosphere=pack.library?['earth','neptune','uranus','venus'].includes(type):pack.genome.atmosphere>.08;
 if(atmosphere){const color=pack.genome?pack.genome.gas?new THREE.Color().setRGB(...pack.genome.land):new THREE.Color(pack.genome.hot?'#c3a47a':'#5a9ee3'):new THREE.Color(type==='venus'?'#d9b880':'#4c9fff');const atm=new THREE.Mesh(levels[0],new THREE.ShaderMaterial({...atmosphereShader,uniforms:{tint:{value:color}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));atm.scale.setScalar(1.024);group.add(atm);}
 if(b.rings){const g=new THREE.RingGeometry(1.3,2.35,256),pos=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<pos.count;i++)uv.setXY(i,(Math.hypot(pos.getX(i),pos.getY(i))-1.3)/1.05,.5);const ring=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:rings(),transparent:true,opacity:.95,side:THREE.DoubleSide,roughness:1,depthWrite:false}));ring.rotation.x=Math.PI/2+.24;group.add(ring);}
 Object.assign(group.userData,{id:b.id,type:kind,surfacePack:pack,signature:visualSignature(b,kind),sharedGeometry:true,round:true,lod:0,segments:16});return group;
}
export function minorVisual(b,baseGeometry){const pack=packFor(b,b.ice?'ice':'crater'),round=b.kind==='embryo'||b.mass>=.00015,mesh=new THREE.Mesh(round?levels[0]:baseGeometry,detailedMaterial(pack,b.ice?'ice':'crater'));mesh.userData={id:b.id,type:'minor',surfacePack:pack,signature:visualSignature(b,b.ice?'ice':'crater'),round,lod:0,segments:round?16:0};return mesh;}
export function updateSurfaceVisuals(obj,dt){for(const child of obj.children)if(child.userData.clouds)child.rotation.y+=dt*.018;}
export function surfaceDiagnostics(obj){const p=obj?.userData.surfacePack;return p?{key:p.key,source:p.source,error:p.error||null,width:p.width,height:p.height,requested:p.requested,colorSpace:p.color.colorSpace,relief:p.relief.image.width,clouds:!!obj.userData.cloudPack,seed:p.genome?.seed,family:p.genome?.familyName,genome:p.genome?{oceanCoverage:p.genome.oceanCoverage,plates:p.genome.plates.length,craters:p.genome.craters}:null,lod:obj.userData.lod,segments:obj.userData.segments,round:obj.userData.round,progress:p.progress}:null;}
export const textureGenerationDiagnostics=proceduralDiagnostics;
export const isSurfaceGeometry=isShared;
export function disposeVisualGeometry(obj){obj.traverse(x=>{if(x.geometry&&!isShared(x.geometry))x.geometry.dispose();});}

export class ImpactEffects {
 constructor(scene,glowMap){this.scene=scene;this.glowMap=glowMap;this.effects=[];this.enabled=false;this.context=null;this.lastSound=-Infinity;this.soundCount=0;this.total=0;this.shake=0;}
 async setAudio(enabled){if(enabled&&!this.context){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('Audio no disponible');this.context=new Audio();}if(enabled)await this.context.resume();this.enabled=enabled;return enabled;}
 async toggleAudio(){await this.setAudio(!this.enabled);if(this.enabled){this.lastSound=-Infinity;this.sound(.65);}return this.enabled;}
 sound(energy,pan=0){if(!this.enabled||!this.context||this.context.state!=='running')return;const now=this.context.currentTime;if(now-this.lastSound<.12)return;this.lastSound=now;this.soundCount++;const duration=.3+energy*.4,osc=this.context.createOscillator(),gain=this.context.createGain();osc.type='sine';osc.frequency.setValueAtTime(110+energy*60,now);osc.frequency.exponentialRampToValueAtTime(27,now+duration);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.24,now+.015);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);const stereo=this.context.createStereoPanner();stereo.pan.value=Math.max(-1,Math.min(1,pan));osc.connect(gain);gain.connect(stereo);stereo.connect(this.context.destination);osc.start(now);osc.stop(now+duration);
 const buffer=this.context.createBuffer(1,Math.ceil(this.context.sampleRate*.2),this.context.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length)**3*.15;const noise=this.context.createBufferSource(),filter=this.context.createBiquadFilter();filter.type='lowpass';filter.frequency.value=700;noise.buffer=buffer;noise.connect(filter);filter.connect(gain);noise.start(now);noise.stop(now+.2);
 }
 spawn(event,positionA,positionB,target,radius){if(this.effects.length>=12){if(!event.contact)return;this.dispose(this.effects.shift());}this.total++;const group=new THREE.Group(),color=event.kind==='fragment'?'#92bfff':'#ffb363';
 const sparks=[],vel=[];for(let i=0;i<44;i++){sparks.push(0,0,0);const v=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(1+Math.random()*3);vel.push(v);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(sparks,3));const points=new THREE.Points(geo,new THREE.PointsMaterial({map:this.glowMap,alphaTest:.02,color,size:.09+radius*.05,transparent:true,opacity:1,depthWrite:false,blending:THREE.AdditiveBlending}));group.add(points);
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:this.glowMap,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));group.add(flash);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1,64),new THREE.MeshBasicMaterial({color,transparent:true,opacity:1,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;group.add(ring);group.position.copy(target);this.scene.add(group);
 const incoming=[positionA,positionB].map((p,i)=>{const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(Math.max(.09,radius*(i?.45:.65)),1),new THREE.MeshStandardMaterial({color:'#c7a68b',emissive:'#5c2411',emissiveIntensity:.7}));mesh.position.copy(p);this.scene.add(mesh);return {mesh,start:p.clone()};});
 const fx={group,flash,ring,points,vel,incoming,target:target.clone(),radius,t:0,approachDuration:event.contact?0:.65,hit:false,energy:Math.min(1,Math.log10(1+(event.a.mass+event.b.mass)*20)/2)};this.effects.push(fx);return fx;
 }
 update(dt,camera){this.shake*=Math.exp(-dt*10);for(const fx of [...this.effects]){fx.t+=dt;const approach=Math.min(1,fx.approachDuration?fx.t/fx.approachDuration:1);for(const inc of fx.incoming)inc.mesh.position.lerpVectors(inc.start,fx.target,approach*approach);if(approach<1){fx.group.visible=false;continue;}fx.group.visible=true;for(const inc of fx.incoming)inc.mesh.visible=false;
 if(!fx.hit){fx.hit=true;const p=fx.target.clone().project(camera);this.sound(fx.energy,p.x);this.shake=Math.max(this.shake,.03+fx.energy*.06);}
 const t=fx.t-fx.approachDuration,fade=Math.max(0,1-t/1.6);fx.flash.scale.setScalar((fx.radius*7+1)*Math.exp(-t*4));fx.flash.material.opacity=fade;fx.ring.scale.setScalar((.1+t*4)*(fx.radius+1));fx.ring.material.opacity=fade*.6;fx.points.material.opacity=fade;
 const attr=fx.points.geometry.attributes.position;for(let i=0;i<fx.vel.length;i++){const v=fx.vel[i];attr.setXYZ(i,v.x*t*(fx.radius+1),v.y*t*(fx.radius+1),v.z*t*(fx.radius+1));}attr.needsUpdate=true;
 if(t>1.6){this.dispose(fx);this.effects=this.effects.filter(x=>x!==fx);}}
 }
 dispose(fx){for(const obj of [fx.group,...fx.incoming.map(x=>x.mesh)]){this.scene.remove(obj);obj.traverse(x=>{x.geometry?.dispose();x.material?.dispose();});}}
 clear(){for(const fx of this.effects)this.dispose(fx);this.effects=[];this.shake=0;}
}
