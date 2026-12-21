import {createSpaceBackground} from './space-background.js';
import {CinematicCamera} from './cinematic-camera.js';
import {habitability} from './chemistry.js';
import {setupChemistryEditor,compositionHTML} from './chemistry-ui.js';
import {EARTH_AU} from './orbital-math.js';
import {physicalDiagnostics} from './physics-diagnostics.js';
import {mixSeed} from './planet-genome.js';
import * as THREE from 'three';
import {solarTexture} from './texture-library.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import './style.css';
import {Universe,TYPES,stellarState,keplerPosition,luminosity,starBase,PRESETS,createPreset,radiusEarth,EARTHS_PER_SUN,orbitalPeriod,stellarMass,stellarRadiusAU,stellarLedger} from './simulation.js';
import {appearance,planetVisual,minorVisual,configureSurfaceQuality,requestSurfaceDetail,updateSurfaceVisuals,surfaceDiagnostics,isSurfaceGeometry,updateCelestialLOD,textureGenerationDiagnostics,visualSignature,ImpactEffects} from './visuals.js';
import PhysicsWorker from './physics-worker.js?worker&inline';
import {AsyncPhysics} from './physics-client.js';
import {ensureMotion,orbitalElements,orbitPoints} from './gravity.js';
import {displayDistance,displayRadius,displayMoonDistance,stellarLayout,outsideSphereSegments} from './layout.js';
const $=id=>document.getElementById(id);
const svg=(body)=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${body}</svg>`;
const iconPaths={dust:'<path d="M5 17a4 4 0 0 1-1-8 6 6 0 0 1 11-2 5 5 0 0 1 3 10H5Z"/><path d="m7 20 1-1m4 2 1-2m4 1 1-1"/>',rock:'<path d="m5 5 6-2 7 4 3 8-7 6-9-3-3-7Z"/><path d="m5 5 4 8 9-6M9 13l5 8"/>',gas:'<ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/>',companion:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>'};
for(const el of document.querySelectorAll('.object-icon')){const name=Object.keys(iconPaths).find(k=>el.classList.contains(k));if(name)el.innerHTML=svg(iconPaths[name]);}
document.querySelector('.brandmark').innerHTML=svg('<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(35 12 12)"/>');
$('matter-toggle').onclick=()=>document.body.classList.toggle('matter-open');

let orbitRate=1,actualOrbitRate=0,expandedContacts=true;
let encounterFocus=null,encounterLast=null,encounterNeedsFrame=false;
let following=null,followTransition=0,followLast=null,selectionKey="",rosterKey="";
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const director=new CinematicCamera({reducedMotion});let cinemaView=null;
try{const saved=localStorage.getItem('biosfera-camera-comfort');if(saved)director.setComfort(saved);}catch{}
let universe=new Universe(),paused=false,speed=1,birth=0,born=false,visualYears=0,selected=null,lastEvents='',toastTimer;
const speeds=[.01,.1,1,100,1000];
let starLayout=stellarLayout(universe.star,universe.age);
const physics=new AsyncPhysics({createWorker:()=>new PhysicsWorker(),profile:innerWidth<700?'eco':'balanced',onUpdate:data=>{
 if(!born||paused||document.hidden||document.querySelector('dialog[open]'))return false;
 const impacts=universe.impacts,updated=Universe.restore(data.universe);updated.impacts=[...impacts,...(data.universe.impacts||[])];universe=updated;visualYears=universe.orbitYears||0;actualOrbitRate=data.wallSeconds?data.advanced/data.wallSeconds:0;return true;
},onError:()=>toast('No se pudo iniciar la física WASM. Comprueba WebAssembly y recarga el juego.')});

const scene=new THREE.Scene();scene.background=new THREE.Color('#080e1a');scene.fog=new THREE.FogExp2('#080e1a',.0006);
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,4000);camera.position.set(0,42,67);
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});}catch(e){$('scene').innerHTML='<p style="padding:30px">Tu navegador no pudo iniciar WebGL. Prueba con aceleración gráfica activada.</p>';throw e;}
configureSurfaceQuality(renderer);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;$('scene').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=.25;controls.maxDistance=650;controls.maxPolarAngle=Math.PI*.88;controls.target.set(0,0,0);
scene.add(new THREE.AmbientLight('#b8c5dd',.65));const light=new THREE.PointLight('#fff1da',3,0,0);scene.add(light);
const moonOrbitObjects=new Map();
const scale=5,moonObjects=new Map(),objects=new Map(),cloudObjects=new Map(),companionObjects=new Map(),orbitGroup=new THREE.Group();scene.add(orbitGroup);
const sphereGeo=new THREE.SphereGeometry(1,128,80),rockGeo=new THREE.IcosahedronGeometry(1,2);
function glowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');const g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.15,'rgba(255,255,255,.6)');g.addColorStop(.4,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
const glowMap=glowTexture();
const effects=new ImpactEffects(scene,glowMap);
const starMaterial=new THREE.ShaderMaterial({uniforms:{time:{value:0},color:{value:new THREE.Color('#ffdb9a')},surfaceMap:{value:solarTexture()}},vertexShader:`varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float time;uniform vec3 color;uniform sampler2D surfaceMap;varying vec2 vUv;varying vec3 vN;varying vec3 vV;
void main(){float grain=dot(texture2D(surfaceMap,vUv+vec2(time*.0008,0.)).rgb,vec3(.2126,.7152,.0722));float mu=max(0.,dot(normalize(vN),normalize(vV)));float limb=mix(.48,1.08,sqrt(mu));gl_FragColor=vec4(color*(.9+grain*1.6)*limb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const starMesh=new THREE.Mesh(sphereGeo,starMaterial);scene.add(starMesh);
const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap,color:'#ffb45c',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(halo);
const corona=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),new THREE.MeshBasicMaterial({color:'#ffbb77',transparent:true,opacity:.08,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(corona);
const spaceBackground=createSpaceBackground(scene,glowMap);
function particleDisk(count,inner,outer,color,opacity){const p=[];for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,r=inner+(outer-inner)*Math.sqrt(Math.random());p.push(Math.cos(a)*r,(Math.random()-.5)*r*.07,Math.sin(a)*r);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return new THREE.Points(g,new THREE.PointsMaterial({map:glowMap,alphaTest:.02,color,size:.12,transparent:true,opacity,depthWrite:false,blending:THREE.AdditiveBlending}));}
const birthDisk=particleDisk(4500,1,20,'#b99585',.75);scene.add(birthDisk);
const habitable=new THREE.Mesh(new THREE.RingGeometry(1,1.05,160),new THREE.MeshBasicMaterial({color:'#70baa9',transparent:true,opacity:.065,side:THREE.DoubleSide,depthWrite:false}));habitable.rotation.x=-Math.PI/2;scene.add(habitable);
function updateHZ(state){habitable.geometry.dispose();const r=Math.sqrt(state.lum);habitable.geometry=new THREE.RingGeometry(renderDistance(.95*r),renderDistance(1.67*r),160);}
function physicalToWorld(p){const length=Math.hypot(p.x,p.y,p.z),f=length?renderDistance(length)/length:0;return new THREE.Vector3(p.x*f,p.y*f,p.z*f);}
const orbitMask={starView:{value:new THREE.Vector3()},starRadius:{value:1}};
function guideMaterial(parameters){const material=new THREE.LineBasicMaterial(parameters);material.onBeforeCompile=shader=>{shader.uniforms.biosStarView=orbitMask.starView;shader.uniforms.biosStarRadius=orbitMask.starRadius;shader.vertexShader='varying vec3 biosGuideView;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n biosGuideView=mvPosition.xyz;');shader.fragmentShader='uniform vec3 biosStarView;uniform float biosStarRadius;varying vec3 biosGuideView;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n vec3 guideRay=normalize(biosGuideView);float along=dot(biosStarView,guideRay);float miss=dot(biosStarView,biosStarView)-along*along;if(along>0.&&miss<biosStarRadius*biosStarRadius*1.006)discard;');};material.customProgramCacheKey=()=> 'biosfera-guide-photosphere-mask';return material;}
function renderedOrbitPoints(b){const points=orbitPoints(b,universe,96).map(p=>physicalToWorld({x:p[0],y:p[1],z:p[2]})),out=[];for(let i=1;i<points.length;i++)for(const [a,c]of outsideSphereSegments(points[i-1],points[i],starLayout.visualRadius*1.015))out.push(new THREE.Vector3(a.x,a.y,a.z),new THREE.Vector3(c.x,c.y,c.z));return out;}
function orbitLine(b,mass){const pts=renderedOrbitPoints(b);const g=new THREE.BufferGeometry().setFromPoints(pts);return new THREE.LineSegments(g,guideMaterial({color:b.stellarBound===false?'#e7b77d':b.kind==='planet'?'#6685af':'#354a6b',transparent:true,opacity:b.kind==='planet'?.4:.13}));}
function disposeObject(obj){obj.traverse(x=>{if(x.geometry&&x.geometry!==sphereGeo&&x.geometry!==rockGeo&&!isSurfaceGeometry(x.geometry))x.geometry.dispose();if(x.material){if(Array.isArray(x.material))x.material.forEach(m=>m.dispose());else x.material.dispose();}});}
function removeAll(map){for(const obj of map.values()){scene.remove(obj);disposeObject(obj);}map.clear();}
let layoutRadii=new Map();
let lastOrbitKey='',lastStarKey='',lastOrbitRefresh=0;
const orbitLines=new Map();
function syncBodies(){
 ensureMotion(universe,visualYears);starLayout=stellarLayout(universe.star,universe.age);
 layoutRadii=new Map(universe.bodies.map(b=>[b.id,displayRadius(b,universe.bodies,universe.moons,starBase(universe.star).mass,starLayout)]));
 if(encounterFocus){const scale=encounterScale();for(const id of encounterFocus){const b=universe.bodies.find(b=>b.id===id);if(b)layoutRadii.set(id,radiusEarth(b)*EARTH_AU*scale);}}
 const ids=new Set(universe.bodies.map(b=>b.id));for(const [id,obj]of objects)if(!ids.has(id)){scene.remove(obj);disposeObject(obj);objects.delete(id);}
 const lum=stellarState(universe.star,universe.age).lum;
 for(const physical of universe.bodies){const orbit=orbitalElements(physical,universe),b={...physical,surfaceLuminosity:lum,surfaceDistance:orbit?.r||physical.a};let obj=objects.get(b.id);const kind=appearance(b,lum),desired=b.kind==='planet'?kind:'minor';
  if(obj&&(obj.userData.type!==desired||obj.userData.signature!==visualSignature(b,b.kind==='planet'?kind:b.ice?'ice':'crater'))){scene.remove(obj);disposeObject(obj);objects.delete(b.id);obj=null;}
  if(!obj){if(b.kind==='planet'){obj=planetVisual(b,kind,sphereGeo);}else{obj=minorVisual(b,rockGeo);}scene.add(obj);objects.set(b.id,obj);if(following===b.id)requestSurfaceDetail(obj);}
  obj.scale.setScalar(bodyRadius(b));
 }
 const mids=new Set(universe.moons.map(m=>m.id));for(const [id,line]of moonOrbitObjects)if(!mids.has(id)){scene.remove(line);disposeObject(line);moonOrbitObjects.delete(id);}for(const [id,obj]of moonObjects)if(!mids.has(id)){scene.remove(obj);disposeObject(obj);moonObjects.delete(id);}
 for(const physical of universe.moons){const host=universe.bodies.find(p=>p.id===physical.parentId),m={...physical,surfaceLuminosity:lum,surfaceDistance:host?(orbitalElements(host,universe)?.r||host.a):1};const previous=moonObjects.get(m.id);if(previous&&previous.userData.signature!==visualSignature(m,previous.userData.type)){scene.remove(previous);disposeObject(previous);moonObjects.delete(m.id);}if(!moonObjects.has(m.id)){const obj=planetVisual(m,/Europa|Encélado|Tritón|Ganímedes/.test(m.name)?'ice':/Ío/.test(m.name)?'lava':/Titán/.test(m.name)?'venus':'crater',sphereGeo);obj.traverse(x=>x.userData.id=m.id);scene.add(obj);moonObjects.set(m.id,obj);}const parent=universe.bodies.find(p=>p.id===m.parentId);moonObjects.get(m.id).scale.setScalar(Math.min(Math.max(.008,.15*Math.cbrt(m.mass/.0123)),parent?bodyRadius(parent)*.14:.02));}

 for(const m of universe.moons){const parent=universe.bodies.find(p=>p.id===m.parentId);if(!parent)continue;let line=moonOrbitObjects.get(m.id);if(!line){line=new THREE.LineLoop(new THREE.BufferGeometry(),guideMaterial({color:'#90b0ca',transparent:true,opacity:.3}));moonOrbitObjects.set(m.id,line);scene.add(line);}
  if(!line.userData.updated||performance.now()-line.userData.updated>700){const orbit=orbitalElements(m,universe,parent),points=[],nominal=moonVisualDistance(m,parent);if(orbit?.bound&&orbit.e<.98)for(let i=0;i<96;i++){const t=i/96*2*Math.PI,R=orbit.l/(1+orbit.e*Math.cos(t)),r=encounterFocus?.includes(parent.id)?R*encounterScale():nominal*Math.pow(R/(m.binding?.a||m.a),.55);points.push(new THREE.Vector3(...orbit.p.map((p,j)=>r*(p*Math.cos(t)+orbit.q[j]*Math.sin(t)))));}line.geometry.dispose();line.geometry=new THREE.BufferGeometry().setFromPoints(points);line.userData.updated=performance.now();}
 }

 const key=universe.bodies.map(b=>`${b.id}:${b.kind}`).join('|');const now=performance.now();
 if(orbitGroup.visible&&(key!==lastOrbitKey||now-lastOrbitRefresh>700)){
  const priority=[...universe.bodies].sort((a,b)=>(b.id===selected?1:0)-(a.id===selected?1:0)||(Number(!!b.isPlanet)-Number(!!a.isPlanet))||b.mass-a.mass).slice(0,48),visibleIds=new Set(priority.map(b=>b.id));
  for(const [id,line]of orbitLines)if(!visibleIds.has(id)){orbitGroup.remove(line);disposeObject(line);orbitLines.delete(id);}
  for(const b of priority){let line=orbitLines.get(b.id);if(line)line.material.color.set(b.stellarBound===false?'#e7b77d':b.kind==='planet'?'#6685af':'#354a6b');if(!line){line=orbitLine(b,starBase(universe.star).mass);orbitGroup.add(line);orbitLines.set(b.id,line);}else{const points=renderedOrbitPoints(b),attr=line.geometry.attributes.position;if(attr&&attr.count===points.length){for(let i=0;i<points.length;i++){const p=points[i];attr.setXYZ(i,p.x,p.y,p.z);}attr.needsUpdate=true;line.geometry.computeBoundingSphere();}else{line.geometry.dispose();line.geometry=new THREE.BufferGeometry().setFromPoints(points);}}}
  lastOrbitKey=key;lastOrbitRefresh=now;
 }
 const cloudIds=new Set(universe.clouds.map(c=>c.id));for(const [id,obj]of cloudObjects)if(!cloudIds.has(id)){scene.remove(obj);disposeObject(obj);cloudObjects.delete(id);}
 for(const c of universe.clouds){let obj=cloudObjects.get(c.id);if(!obj){obj=particleDisk(1200,renderDistance(c.a)*.83,renderDistance(c.a)*1.17,c.gas?'#929bcc':'#c6ac8a',.65);scene.add(obj);cloudObjects.set(c.id,obj);}obj.material.opacity=.65*Math.sqrt(c.mass/c.initial);}
 const starIds=new Set(universe.companions.map(s=>s.id));for(const [id,obj]of companionObjects)if(!starIds.has(id)){scene.remove(obj);disposeObject(obj);companionObjects.delete(id);}
 for(const s of universe.companions){if(!companionObjects.has(s.id)){const group=new THREE.Group();const mesh=new THREE.Mesh(sphereGeo,new THREE.MeshBasicMaterial({color:TYPES[s.type].color}));mesh.scale.setScalar(.6);group.add(mesh);const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap,color:TYPES[s.type].color,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}));glow.scale.set(8,8,1);group.add(glow);scene.add(group);companionObjects.set(s.id,group);}}
}
function formatAge(age){if(age<.001)return `${Math.round(age*1e6)} años`;if(age<1)return `${(age*1000).toFixed(1)} mil años`;if(age>=1000)return `${(age/1000).toFixed(2)} mil Ma`;return `${age.toFixed(2)} Ma`;}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3200);}

function renderDistance(a){return displayDistance(a,starBase(universe.star).mass,starLayout);}
function bodyRadius(b){return layoutRadii.get(b.id)??displayRadius(b,universe.bodies,universe.moons,starBase(universe.star).mass,starLayout);}
function bodyPosition(b){if(b.motion){return physicalToWorld(physics.position(b,universe));}const p=keplerPosition(b,visualYears,stellarMass(universe.star,universe.age));return physicalToWorld(p);}
function moonVisualDistance(m,p){if(!p)return 0;if(encounterFocus?.includes(p.id))return m.a*encounterScale();const nominal=displayMoonDistance(m,p,universe.bodies,universe.moons,starBase(universe.star).mass,starLayout),host=objects.get(p.id),clearance=(host?.position.length()||bodyPosition(p).length())-starLayout.visualRadius;return Math.min(nominal,Math.max(.001,clearance)*.6);}
function entryFor(id){if(id===null)return null;const p=universe.bodies.find(b=>b.id===id);if(p)return {b:p,parent:null};const m=universe.moons.find(m=>m.id===id);if(m)return {b:m,parent:universe.bodies.find(p=>p.id===m.parentId)};return null;}
function objectFor(id){return objects.get(id)||moonObjects.get(id);}
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function selectBody(id){if(director.enabled)stopAuto();selected=id;selectionKey='';rosterKey='';updateInspector();}
function updateRoster(){
 const query=$('body-search').value.toLocaleLowerCase('es'),list=[...universe.bodies].sort((a,b)=>b.mass-a.mass),key=JSON.stringify([selected,query,list.map(b=>[b.id,b.kind,b.mass.toFixed(2),b.stellarBound]),universe.moons.map(m=>[m.id,m.parentId]),universe.clouds.map(c=>c.id),universe.companions.map(c=>[c.id,c.type,c.name,stellarMass(c,universe.age).toFixed(3)])]);
 $('moon-count').textContent=universe.moons.length+' satélites';if(key===rosterKey)return;rosterKey=key;
 const rows=[];const row=(b,parent)=>{if(query&&!b.name.toLocaleLowerCase('es').includes(query))return;const kind=parent?'Satélite de '+parent.name:b.stellarBound===false?'Trayectoria de escape':b.formerMoon?'Satélite liberado':b.gas?'Gigante gaseoso':b.kind==='planet'?'Planeta / protoplaneta':b.kind==='embryo'?'Embrión':'Planetesimal';const color=parent?'#aab5c5':b.gas?'#a4bfd4':b.ice?'#a4d5e0':'#bda087';rows.push(`<button role="listitem" class="body-row ${parent?'moon':''} ${selected===b.id?'selected':''}" data-body="${b.id}" style="--planet-color:${color}"><span></span><span><b>${safe(b.name)}</b><small>${safe(kind)}</small></span><span class="body-mass">${b.mass.toFixed(2)}</span></button>`);};
 for(const b of list){row(b,null);for(const m of universe.moons.filter(m=>m.parentId===b.id))row(m,b);}
 for(const c of universe.clouds){const name=(c.gas?'Nube de gas ':'Nube de polvo ')+(c.name||'#'+c.id);if(!query||name.toLowerCase().includes(query))rows.push(`<div class="cloud-row">${safe(name)} · ${c.mass.toFixed(2)} M⊕</div>`);}
 for(const c of universe.companions)rows.push(`<div class="cloud-row">${safe(c.name||'Estrella compañera')} · ${stellarMass(c,universe.age).toFixed(3)} M☉ · gravedad activa</div>`);
 $('body-list').innerHTML=rows.length?rows.join(''):'<p class="empty-roster">'+(query?'Sin coincidencias.':'Los cuerpos aparecerán aquí al condensarse el polvo.')+'</p>';
}
let habitabilityKey='';
function updateHabitability(lum){
 const ranked=universe.bodies.filter(b=>b.kind==='planet').map(b=>{const orbit=orbitalElements(b,universe);return {b,h:habitability(b,lum,orbit?.r||b.a)};}).sort((a,b)=>b.h.score-a.h.score);
 const key=JSON.stringify(ranked.map(({b,h})=>[b.id,b.name,h.score,h.inZone]));if(key===habitabilityKey)return;habitabilityKey=key;
 $('habitable-candidates').innerHTML=ranked.length?ranked.map(({b,h})=>`<button data-candidate="${b.id}"><b>${safe(b.name)}</b><span>${h.score}/100 · ${h.label}</span></button>`).join(''):'<p class="muted">Aún no hay planetas.</p>';
}
$('habitable-candidates').onclick=e=>{const b=e.target.closest('[data-candidate]');if(b)selectBody(+b.dataset.candidate);};
function updateInspector(){
 const entry=entryFor(selected);if(!entry){$('selection').hidden=true;selected=null;selectionKey='';return;}
 const {b,parent}=entry,state=stellarState(universe.star,universe.age),kind=parent?'SATÉLITE DE '+parent.name:b.gas?'GIGANTE GASEOSO':b.kind==='planet'?'PLANETA / PROTOPLANETA':b.kind==='embryo'?'EMBRIÓN PLANETARIO':'PLANETESIMAL';
 const key=[b.id,!!parent,following===b.id].join(':');
 if(key!==selectionKey){selectionKey=key;$('selection').hidden=false;$('selection').innerHTML=`<button class="selection-close" data-inspect="close" aria-label="Cerrar ficha">×</button><div class="inspector-kind">${safe(kind)}</div><h3>${safe(b.name)}</h3><div id="inspection-data"></div><div class="inspect-actions"><button data-inspect="follow">${following===b.id?'Reencuadrar':'Acercar y seguir'}</button>${!b.referenceTexture?'<button data-inspect="regenerate">Nueva superficie</button>':''}${!parent&&b.mass>=.1?'<button data-inspect="moon">Crear satélite</button>':''}</div><p class="muted">Radios y distancias visuales ampliados. ${parent?'Órbita lunar integrada: susceptible a perturbaciones, escape e impactos.':'Órbita actual calculada con gravedad mutua. Temperatura sin atmósfera.'}</p>`;}
 const osculating=orbitalElements(b,universe,parent);
 const hostOrbit=parent?orbitalElements(parent,universe):osculating,a=hostOrbit?.r||(parent?parent.a:b.a),temp=habitability(b,state.lum,a).equilibrium,period=parent&&osculating?.bound?orbitalPeriod(osculating.a,(parent.mass+b.mass)/EARTHS_PER_SUN):osculating?.bound?orbitalPeriod(osculating.a,state.mass+b.mass/EARTHS_PER_SUN):null;
 const hab=habitability(b,state.lum,a);
 $('inspection-data').innerHTML=`<p>${safe(surfaceDiagnostics(objectFor(b.id))?.family||'Superficie cartográfica')}</p><p>Textura: ${surfaceDiagnostics(objectFor(b.id))?.width||512} px${surfaceDiagnostics(objectFor(b.id))?.requested>surfaceDiagnostics(objectFor(b.id))?.width?' · refinando…':''}</p><p>Masa: <b>${b.mass.toFixed(5)} M⊕</b></p><p>Densidad estimada: ${(5.514*b.mass/radiusEarth(b)**3).toFixed(2)} g/cm³</p><p>Radio estimado: ${radiusEarth(b).toFixed(2)} R⊕</p><p>${parent?'Distancia al planeta':'Semieje inicial'}: ${parent?Math.round((osculating?.r||b.a)*149597870).toLocaleString('es')+' km':b.a.toFixed(4)+' UA'}</p><p>Período: ${period===null?'No ligada':period<1?(period*365.25).toFixed(2)+' días':period.toFixed(2)+' años'}</p><p>Equilibrio térmico: ${Math.round(temp)} K</p>${osculating?'<p>Excentricidad actual: '+osculating.e.toFixed(4)+'</p><p>Velocidad: '+(osculating.speed*4.74047).toFixed(2)+' km/s</p><p>Órbita: '+(osculating.bound?'ligada · a = '+osculating.a.toFixed(4)+' UA':'trayectoria de escape')+'</p>':''}<h4>Composición global · % en masa</h4><p class="muted">Inventario del modelo; mezclas iniciales orientativas, no abundancias atmosféricas.</p>${compositionHTML(b.composition)}<h4>Habitabilidad superficial</h4><p><b>${hab.label} · ${hab.score}/100</b></p><p>Temperatura superficial estimada: ${Math.round(hab.temperature)} K · zona habitable: ${hab.inZone?'dentro':'fuera'}</p><ul>${hab.reasons.map(r=>'<li>'+safe(r)+'</li>').join('')}</ul><p class="muted">${hab.caveat} Efecto invernadero supuesto: +${Math.round(hab.greenhouse)} K.</p>${!parent?'<p>Satélites: '+universe.moons.filter(m=>m.parentId===b.id).length+'</p>':''}`;
}
function startFollow(id){if(director.enabled)stopAuto();encounterFocus=null;const obj=objectFor(id);if(!obj)return;following=id;requestSurfaceDetail(obj);followTransition=reducedMotion?0.001:1;followLast=obj.position.clone();controls.minDistance=Math.max(.005,obj.scale.x*1.25);camera.near=.001;camera.updateProjectionMatrix();$('follow-badge').hidden=false;document.body.classList.add('following');selectionKey='';updateInspector();}
function stopFollow(){requestSurfaceDetail(null);camera.near=.1;camera.updateProjectionMatrix();controls.minDistance=.25;following=null;followLast=null;followTransition=0;$('follow-badge').hidden=true;document.body.classList.remove('following');}
function updateFollow(dt){if(!following)return;const obj=objectFor(following),entry=entryFor(following);if(!obj||!entry){stopFollow();return;}
 if(followLast){const delta=obj.position.clone().sub(followLast);camera.position.add(delta);controls.target.add(delta);}followLast=obj.position.clone();
 if(followTransition>0){const r=obj.scale.x,d=Math.max(.08,r*4.4),sunward=obj.position.clone().negate().normalize(),side=new THREE.Vector3().crossVectors(sunward,new THREE.Vector3(0,1,0)).normalize();const desired=obj.position.clone().addScaledVector(sunward,d*.9).addScaledVector(side,d*.4).add(new THREE.Vector3(0,d*.35,0));const alpha=reducedMotion?1:1-Math.exp(-dt*5);camera.position.lerp(desired,alpha);controls.target.lerp(obj.position,alpha);followTransition-=dt;}else controls.target.copy(obj.position);
 $('follow-name').textContent='SIGUIENDO · '+entry.b.name;
}
$('body-list').onclick=e=>{const row=e.target.closest('[data-body]');if(row)selectBody(+row.dataset.body);};
$('body-search').oninput=()=>{rosterKey='';updateRoster();};
$('selection').onclick=e=>{const action=e.target.closest('[data-inspect]')?.dataset.inspect;if(action==='close'){selected=null;selectionKey='';$('selection').hidden=true;}if(action==='follow')startFollow(selected);if(action==='regenerate'){const entry=entryFor(selected);if(entry&&!entry.b.referenceTexture){physics.invalidate();entry.b.appearanceSeed=mixSeed((entry.b.appearanceSeed||1)+0x9e3779b9);const old=moonObjects.get(selected);if(old){scene.remove(old);disposeObject(old);moonObjects.delete(selected);}syncBodies();selectionKey='';updateInspector();toast('Nueva geografía. Masa y órbita conservadas.');}}if(action==='moon'){physics.invalidate();const m=universe.formMoon(selected);if(m){syncBodies();selectionKey='';updateUI();toast('Satélite creado con masa del planeta. Órbita física inicializada: puede ser perturbada.');}else toast('No hay órbita estable o se alcanzó el límite de satélites/cuerpos.');}};
$('stop-follow').onclick=stopFollow;
function audioLabel(){const enabled=effects.enabled;$('audio').textContent=enabled?'Sonido: sí':'Activar sonido';$('audio').setAttribute('aria-pressed',String(enabled));}
$('audio').onclick=async()=>{try{const enabled=await effects.toggleAudio();audioLabel();toast(enabled?'Sonido activado · prueba audible de impacto.':'Sonido desactivado.');}catch{toast('El navegador no ha permitido activar el audio.');}};
// Unlock only from a real gesture; preserve an explicit mute for the whole session.
let audioChosen=false;
document.addEventListener('pointerdown',e=>{
 if(e.target.closest('#audio')){audioChosen=true;return;}
 if(!audioChosen){audioChosen=true;effects.setAudio(true).then(audioLabel).catch(()=>{audioChosen=false;});}
 else if(effects.enabled&&effects.context?.state==='suspended')effects.context.resume().catch(()=>{});
});
$('evolution').onclick=()=>{physics.invalidate();universe.evolve=!universe.evolve;updateUI();toast(universe.evolve?'Evolución estelar y de materia activada.':'Reloj evolutivo detenido. La gravedad y las órbitas siguen activas.');};
$('presets').onclick=()=>$('presets-dialog').showModal();$('close-presets').onclick=()=>$('presets-dialog').close();
$('preset-options').innerHTML=PRESETS.map(p=>`<button data-preset="${p.id}"><b>${p.name}</b><small>${p.description}</small></button>`).join('');
$('preset-options').onclick=e=>{const button=e.target.closest('[data-preset]');if(!button)return;const u=createPreset(button.dataset.preset);reset(u.star.type);universe=u;if(u.suggestedSpeed!==undefined){speed=u.suggestedSpeed;$('speed').value=speed;$('speed-label').textContent=`${speeds[speed]} Ma/s`;}born=true;birth=8;document.body.classList.add('birth-done');document.querySelectorAll('[data-add]').forEach(b=>b.disabled=false);if(u.focusPair){encounterFocus=u.focusPair;encounterLast=null;encounterNeedsFrame=true;}syncBodies();if(u.suggestedOrbitRate){orbitRate=u.suggestedOrbitRate;$('orbital-speed').value=orbitRate;}updateUI();$('presets-dialog').close();toast(universe.systemName+' · '+(universe.evolve?'evolución activa':'modo observación'));};
function updateUI(){const state=stellarState(universe.star,universe.age),t=starBase(universe.star);$('star-name').textContent=born?state.name:'Protoestrella';$('stage').textContent=born?state.stage:'COLAPSO GRAVITATORIO';$('star-mass').textContent=`${state.mass.toFixed(4)} M☉`;$('star-wind').textContent=`${state.ejectedMass.toFixed(4)} M☉`;$('star-radius').textContent=`${stellarRadiusAU(universe.star,universe.age).toPrecision(4)} UA`;$('star-temp').textContent=state.temp?`${Math.round(state.temp).toLocaleString('es')} K`:'—';$('star-lum').textContent=`${state.lum<.01?state.lum.toFixed(4):state.lum.toFixed(2)} L☉`;$('star-class').textContent=state.stage==='Secuencia principal'?t.spectral:'—';$('star-dot').style.background=state.color;$('life-value').textContent=`${Math.min(100,state.progress*100).toFixed(1)} %`;$('life-bar').style.width=`${Math.min(100,state.progress*100)}%`;$('lifetime').textContent=`Vida estimada: ${formatAge(state.life)}`;$('planets').textContent=universe.bodies.filter(b=>b.kind==='planet').length;$('solids').textContent=universe.bodies.filter(b=>b.kind!=='planet').length;$('clouds').textContent=universe.clouds.length;$('mass-total').textContent=`${universe.input.toFixed(1)} M⊕`;
 $('age').innerHTML=universe.age>=1000?`${(universe.age/1000).toFixed(2)} <small>mil Ma</small>`:`${universe.age.toFixed(2)} <small>Ma</small>`;
 const signature=JSON.stringify(universe.events);if(signature!==lastEvents){$('events').replaceChildren();for(const ev of universe.events.slice(0,7)){const d=document.createElement('div');d.className='event';const time=document.createElement('time');time.textContent=formatAge(ev.age);const text=document.createElement('span');text.textContent=ev.text;d.append(time,text);$('events').append(d);}lastEvents=signature;}$('event-count').textContent=String(universe.events.length).padStart(2,'0');
 const starKey=state.name+state.lum;if(starKey!==lastStarKey){updateHZ(state);lastStarKey=starKey;}
 updateHabitability(state.lum);updateRoster();updateInspector();
 if($('scale-note'))$('scale-note').textContent=universe.systemName==='Sistema Solar'?'PLANETAS PROPORCIONALES · DISTANCIAS COMPRIMIDAS · SOL ILUSTRATIVO':'DISTANCIAS COMPRIMIDAS · RADIOS AMPLIADOS';
 $('impact-number').textContent=universe.mergers+universe.fragmentations;
 $('effect-state').textContent=paused?'EN PAUSA':(physics.diagnostics().backend==='unavailable'?'FÍSICA WASM NO DISPONIBLE':'GRAVEDAD WASM · '+(universe.evolve?'EVOLUCIÓN':'OBSERVACIÓN'));$('orbital-clock').textContent=(universe.orbitYears||0).toFixed(orbitRate<.02?5:2)+' años orbitales · '+actualOrbitRate.toFixed(actualOrbitRate<.01?4:2)+' años/s';
 $('evolution').textContent='Evolución: '+(universe.evolve?'sí':'no');$('evolution').classList.toggle('active',universe.evolve);$('evolution').setAttribute('aria-pressed',String(universe.evolve));

}
function startAuto(){
 const position=camera.position.clone(),target=controls.target.clone();
 stopFollow();encounterFocus=null;controls.enableDamping=false;controls.update();controls.enableDamping=true;controls.enabled=false;controls.minDistance=.0001;
 // Clear OrbitControls inertia without applying its last delta to the opening.
 camera.position.copy(position);controls.target.copy(target);camera.lookAt(target);
 director.start(position.toArray(),target.toArray());camera.near=.0001;camera.updateProjectionMatrix();
 $('next-camera').disabled=director.comfort==='fixed';$('auto-camera').setAttribute('aria-pressed','true');$('auto-camera').classList.add('active');$('cinema-status').hidden=false;document.body.classList.add('cinematic');
}
function stopAuto(){$('next-camera').disabled=true;director.stop();controls.enabled=true;$('auto-camera').setAttribute('aria-pressed','false');$('auto-camera').classList.remove('active');$('cinema-status').hidden=true;document.body.classList.remove('cinematic');}
function updateAuto(dt){
 const subjects=universe.bodies.filter(b=>b.isPlanet||b.mass>=.05).sort((a,b)=>a.a-b.a).map(b=>{const obj=objects.get(b.id);return obj?.visible?{id:b.id,name:b.name,position:obj.position.toArray(),radius:obj.scale.x}:null;}).filter(Boolean).slice(0,24);
 const extent=Math.min(350,Math.max(8,...subjects.map(s=>Math.hypot(...s.position)))*1.1);
 cinemaView=director.update(dt,{subjects,extent,starRadius:starLayout.visualRadius});if(!cinemaView)return;camera.position.fromArray(cinemaView.position);controls.target.fromArray(cinemaView.target);camera.lookAt(controls.target);$('cinema-target').textContent=cinemaView.name;
}
function encounterScale(){
 const pair=encounterFocus?.map(id=>universe.bodies.find(b=>b.id===id)).filter(Boolean);if(pair?.length!==2)return 2.5;
 const a=physics.position(pair[0],universe),b=physics.position(pair[1],universe);if(!a||!b)return 2.5;
 return physicalToWorld(a).distanceTo(physicalToWorld(b))/Math.max(1e-12,Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z));
}
function updateEncounterFrame(dt){
 $('encounter-status').hidden=!encounterFocus;$('encounter-status').textContent='VISTA LOCAL · '+(expandedContacts?'CONTACTOS AMPLIADOS':'RADIOS FÍSICOS')+' · RELOJ LENTO';
 if(!encounterFocus)return;const objs=encounterFocus.map(id=>objects.get(id)).filter(Boolean);if(!objs.length){encounterFocus=null;return;}
 const centre=objs.reduce((v,o)=>v.add(o.position),new THREE.Vector3()).multiplyScalar(1/objs.length),span=Math.max(.0008,...objs.map(o=>o.position.distanceTo(centre)*2+o.scale.x*5));
 if(encounterNeedsFrame){camera.position.copy(centre).add(new THREE.Vector3(0,span*.7,span*1.5));controls.target.copy(centre);camera.near=.000001;camera.updateProjectionMatrix();controls.minDistance=.000001;encounterNeedsFrame=false;}
 else if(encounterLast){const shift=centre.clone().sub(encounterLast);camera.position.add(shift);controls.target.add(shift);const offset=camera.position.clone().sub(centre),distance=offset.length(),desired=span*1.65;camera.position.copy(centre).add(offset.setLength(distance+(desired-distance)*(1-Math.exp(-dt*1.8))));}encounterLast=centre;
}

$('auto-camera').onclick=()=>director.enabled?stopAuto():startAuto();
$('camera-comfort').value=director.comfort;
$('camera-comfort').onchange=()=>{director.setComfort($('camera-comfort').value);$('next-camera').disabled=!director.enabled||director.comfort==='fixed';try{localStorage.setItem('biosfera-camera-comfort',director.comfort);}catch{}};
$('stop-auto').onclick=stopAuto;
$('next-camera').onclick=()=>director.nextShot();
const manualCamera=()=>{if(director.enabled)stopAuto();encounterFocus=null;};
renderer.domElement.addEventListener('pointerdown',manualCamera,{capture:true});renderer.domElement.addEventListener('wheel',manualCamera,{passive:true,capture:true});
addEventListener('keydown',e=>{if(e.key==='Escape')stopAuto();});
function finishBirth(){if(born)return;born=true;birth=8;universe.age=3;document.body.classList.add('birth-done');universe.log('Fusión de hidrógeno estable. El sistema está en tus manos.','star');universe.add('cloud',2.8,1.5);document.querySelectorAll('[data-add]').forEach(b=>b.disabled=false);toast('Tu estrella ha nacido. Añade materia para formar mundos.');}
function reset(type){stopAuto();encounterFocus=null;encounterLast=null;physics.invalidate();universe=new Universe(type);camera.near=.1;camera.updateProjectionMatrix();birth=0;born=false;visualYears=0;paused=false;selected=null;following=null;followLast=null;selectionKey='';rosterKey='';effects.clear();requestSurfaceDetail(null);layoutRadii.clear();$('follow-badge').hidden=true;document.body.classList.remove('following');removeAll(moonObjects);removeAll(moonOrbitObjects);for(const line of orbitLines.values()){orbitGroup.remove(line);disposeObject(line);}orbitLines.clear();lastOrbitRefresh=0;lastOrbitKey='';lastStarKey='';$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-label','Pausar simulación');$('selection').hidden=true;document.body.classList.remove('birth-done');removeAll(objects);removeAll(cloudObjects);removeAll(companionObjects);document.querySelectorAll('[data-add]').forEach(b=>b.disabled=true);camera.position.set(0,42,67);controls.target.set(0,0,0);}
const chemistryEditor=setupChemistryEditor();
$('skip').onclick=finishBirth;document.querySelectorAll('[data-add]').forEach(b=>{b.disabled=true;b.onclick=()=>{let composition=null;if(['asteroids','cloud','planet'].includes(b.dataset.add)){try{composition=chemistryEditor.read();}catch(error){toast(error.message);return;}}physics.invalidate();const wasObserving=!universe.evolve;const ok=universe.add(b.dataset.add,+$('radius').value,+$('amount').value,composition);if(ok){syncBodies();updateUI();}if(ok&&wasObserving)toast('Materia añadida: evolución y colisiones activadas.');else if(ok)toast(b.dataset.add==='companion'?'Compañera creada a distancia amplia. Aleja la cámara para verla.':'Materia añadida. Observa su evolución.');else toast('No se pudo añadir: límite de cuerpos o compañera alcanzado.');};});
for(const id of ['radius','amount'])$(id).oninput=()=>$(id+'-val').textContent=(+$(id).value).toFixed(1);
$('pause').onclick=()=>{physics.invalidate();paused=!paused;$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Reanudar simulación':'Pausar simulación');};
$('speed').oninput=()=>{physics.invalidate();speed=+$('speed').value;$('speed-label').textContent=`${speeds[speed].toLocaleString('es')} Ma/s`;};
$('orbits').onclick=()=>{orbitGroup.visible=!orbitGroup.visible;$('orbits').classList.toggle('active',orbitGroup.visible);};$('habitable').onclick=()=>{habitable.visible=!habitable.visible;$('habitable').classList.toggle('active',habitable.visible);};$('focus').onclick=()=>{stopAuto();encounterFocus=null;camera.position.set(0,42,67);controls.target.set(0,0,0);stopFollow();selected=null;$('selection').hidden=true;selectionKey='';};
$('help').onclick=()=>$('model-dialog').showModal();$('close-help').onclick=$('understood').onclick=()=>$('model-dialog').close();
for(let i=0;i<TYPES.length;i++){const o=document.createElement('option');o.value=i;o.textContent=TYPES[i].name;$('star-type').append(o);}
$('new').onclick=()=>$('new-dialog').showModal();$('cancel-new').onclick=()=>$('new-dialog').close();$('confirm-new').onclick=()=>{const v=$('star-type').value;reset(v==='random'?Math.floor(Math.random()*TYPES.length):+v);$('new-dialog').close();};
$('save').onclick=()=>{try{localStorage.setItem('biosfera-v1',JSON.stringify({version:1,universe:universe.toJSON(),born,birth,visualYears,speed}));toast('Universo guardado en este navegador.');}catch{toast('El navegador no permite guardar la partida.');}};
$('load').onclick=()=>{try{const data=JSON.parse(localStorage.getItem('biosfera-v1'));if(!data){toast('Todavía no hay una partida guardada.');return;}const restored=Universe.restore(data.universe);reset(restored.star.type);universe=restored;syncBodies();born=!!data.born;birth=+data.birth||0;visualYears=+data.visualYears||0;speed=Number.isInteger(data.speed)&&data.speed>=0&&data.speed<=4?data.speed:1;$('speed').value=speed;$('speed').oninput();document.body.classList.toggle('birth-done',born);document.querySelectorAll('[data-add]').forEach(b=>b.disabled=!born);toast('Universo recuperado.');}catch{toast('No se pudo recuperar una partida válida.');}};
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let down={x:0,y:0};renderer.domElement.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY});renderer.domElement.addEventListener('pointerup',e=>{if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)return;pointer.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects([...objects.values(),...moonObjects.values()],true).find(h=>h.object.userData.id);if(hit)selectBody(hit.object.userData.id);else if(!following){selected=null;selectionKey='';$('selection').hidden=true;}});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
addEventListener('keydown',e=>{if(e.code==='Space'&&!['INPUT','SELECT','BUTTON'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();$('pause').click();}});
$('orbital-speed').onchange=()=>{physics.invalidate();orbitRate=+$('orbital-speed').value;};
$('expanded-contacts').onclick=()=>{physics.invalidate();expandedContacts=!expandedContacts;$('expanded-contacts').textContent='Impactos ampliados: '+(expandedContacts?'sí':'no');$('expanded-contacts').setAttribute('aria-pressed',String(expandedContacts));toast(expandedContacts?'Demostración: contactos con radios visuales, no físicos.':'Contactos físicos: radios reales. Un solapamiento visual no implica choque.');};
$('physics-profile').value=physics.profile;$('physics-profile').onchange=()=>physics.setProfile($('physics-profile').value);
let last=performance.now(),uiClock=0;
const renderStats={frames:0,mainMs:0,maxMainMs:0,samples:[]};
function animate(now){requestAnimationFrame(animate);const frameStart=performance.now(),dt=document.hidden?0:Math.min((now-last)/1000,.05);last=now;const dialogOpen=!!document.querySelector('dialog[open]');const active=born&&!paused&&!dialogOpen&&!document.hidden;if(!active)physics.tick(universe,{now,active:false});if(!paused&&!dialogOpen){const tracked=entryFor(following);const trackedPeriod=tracked?(tracked.parent?orbitalPeriod(tracked.b.a,tracked.parent.mass/EARTHS_PER_SUN):orbitalPeriod(tracked.b.a,stellarMass(universe.star,universe.age))):6;
 if(born){ensureMotion(universe,visualYears);physics.tick(universe,{now,active,orbitRate:following?Math.min(orbitRate,Math.max(.00005,trackedPeriod/35)):orbitRate,evolutionRate:speeds[speed],expandedContacts});}if(!born){birth+=dt;universe.age=Math.min(3,birth/8*3);$('birth-progress').style.width=`${Math.min(100,birth/8*100)}%`;$('birth-title').textContent=birth<3?'De polvo a luz.':birth<6?'La gravedad crea.':'Una estrella despierta.';$('birth-detail').textContent=birth<3?'La gravedad reúne el gas de una nube molecular.':birth<6?'El núcleo se contrae y aumenta su temperatura.':'La fusión nuclear comienza a iluminar el sistema.';if(birth>=8)finishBirth();}}
 const orbitVisualYears=physics.renderYears(now)??visualYears;
 const state=stellarState(universe.star,universe.age);starLayout=stellarLayout(universe.star,universe.age);let r=starLayout.visualRadius;if(!born)r*=.15+.85*birth/8;starMesh.scale.setScalar(r);starMaterial.uniforms.time.value=now/1000;starMaterial.uniforms.color.value.set(state.color);halo.material.color.set(state.color);halo.scale.setScalar(r*(state.lum===0?5:12));halo.material.opacity=state.lum===0?.12:.7;corona.scale.setScalar(r*1.08);corona.material.color.set(state.color);if(!paused&&!dialogOpen)starMesh.rotation.y+=dt*.04;light.color.set('#fff1e0');birthDisk.visible=!born;birthDisk.rotation.y=orbitVisualYears*.12;birthDisk.scale.setScalar(1.6-.9*Math.min(1,birth/8));birthDisk.material.opacity=.8*(1-Math.min(1,birth/8)*.7);
 for(const b of universe.bodies){const obj=objects.get(b.id);if(obj){obj.position.copy(bodyPosition(b));const clearance=obj.position.length()-starLayout.visualRadius;obj.visible=clearance>0;obj.scale.setScalar(Math.min(bodyRadius(b),Math.max(.0001,clearance*.35)));if(!paused&&!dialogOpen){obj.rotation.y+=dt*.2;updateSurfaceVisuals(obj,dt);}}}
 for(const c of cloudObjects.values())c.rotation.y=orbitVisualYears*.04;
 for(const s of universe.companions){const obj=companionObjects.get(s.id);if(obj){if(s.motion){obj.position.copy(physicalToWorld(physics.position(s,universe)));if(s.schematic)obj.position.setLength(90+(s.id%2)*18);}const state=stellarState(s,universe.age);obj.children[0].material.color.set(state.color);obj.children[0].scale.setScalar(Math.max(.12,Math.min(3,stellarLayout(s,universe.age).visualRadius)));obj.children[1].material.color.set(state.color);}}
 for(const m of universe.moons){const parent=universe.bodies.find(b=>b.id===m.parentId),obj=moonObjects.get(m.id),line=moonOrbitObjects.get(m.id);if(!parent||!obj)continue;const host=objects.get(parent.id);if(!host)continue;
  const ms=physics.position(m,universe),ps=physics.position(parent,universe);if(!ms||!ps)continue;
  const relative=new THREE.Vector3(ms.x-ps.x,ms.y-ps.y,ms.z-ps.z),distance=relative.length(),nominal=moonVisualDistance(m,parent),a=m.binding?.a||m.a,r=encounterFocus?.includes(parent.id)?distance*encounterScale():nominal*Math.pow(distance/Math.max(1e-12,a),.55);
  obj.scale.setScalar(encounterFocus?.includes(parent.id)?radiusEarth(m)*EARTH_AU*encounterScale():Math.min(Math.max(.008,.15*Math.cbrt(m.mass/.0123)),r*.1));obj.position.copy(host.position).add(relative.normalize().multiplyScalar(r));
  if(line){line.position.copy(host.position);line.visible=orbitGroup.visible&&m.binding?.bound!==false;}
 }
 updateEncounterFrame(document.hidden||dialogOpen?0:dt);

 if(universe.impacts.length){const queue=universe.impacts.splice(0);for(const ev of queue){if(ev.physicalContact){ev.contact=physicalToWorld({x:ev.physicalContact[0],y:ev.physicalContact[1],z:ev.physicalContact[2]}).toArray();}if(ev.kind==='merge'&&selected===ev.b.id)selectBody(ev.survivor);if(ev.kind==='merge'&&following===ev.b.id){following=ev.survivor;followLast=null;}}
  const visible=[...queue.filter(e=>e.contact),...queue.filter(e=>!e.contact).sort((a,b)=>(b.a.mass+b.b.mass)-(a.a.mass+a.b.mass))].slice(0,6);
  for(const ev of visible){const target=ev.contact?new THREE.Vector3(...ev.contact):objects.get(ev.survivor)?.position.clone()||bodyPosition(ev.a);const fx=effects.spawn(ev,bodyPosition(ev.a),bodyPosition(ev.b),target,bodyRadius(ev.a));if(fx){fx.anchorId=ev.survivor;const anchor=objects.get(ev.survivor);if(ev.contact&&anchor)fx.anchorOffset=target.clone().sub(anchor.position).clampLength(0,bodyRadius(ev.a));}}

 }
 for(const fx of effects.effects){const anchor=objects.get(fx.anchorId);if(anchor){fx.target.copy(anchor.position);if(fx.anchorOffset)fx.target.add(fx.anchorOffset);}fx.group.position.copy(fx.target);}
 effects.update(paused||dialogOpen?0:dt,camera);
 if(director.enabled)updateAuto(dialogOpen||document.hidden?0:dt);else updateFollow(dt);
 uiClock+=dt;if(uiClock>.18){syncBodies();updateUI();uiClock=0;}if(!director.enabled)controls.update();camera.updateMatrixWorld();updateCelestialLOD([...objects.values(),...moonObjects.values()],camera,innerHeight,now,starMesh.scale.x);orbitMask.starView.value.set(0,0,0).applyMatrix4(camera.matrixWorldInverse);orbitMask.starRadius.value=starMesh.scale.x;
 const offset=!reducedMotion&&following?effects.shake:0;if(offset){camera.position.x+=Math.sin(now*.04)*offset;camera.position.y+=Math.cos(now*.05)*offset;}
 spaceBackground.update(camera);renderer.render(scene,camera);
 if(offset){camera.position.x-=Math.sin(now*.04)*offset;camera.position.y-=Math.cos(now*.05)*offset;}
 const spent=performance.now()-frameStart;renderStats.frames++;renderStats.mainMs=spent;renderStats.maxMainMs=Math.max(renderStats.maxMainMs,spent);renderStats.samples.push(spent);if(renderStats.samples.length>180)renderStats.samples.shift();
}
updateUI();requestAnimationFrame(animate);
// Read-only diagnostics for browser smoke tests and reproducible inspection.
window.biosfera={physicalDiagnostics:()=>physicalDiagnostics(universe),geometry:()=>({starLayout,orbitSegments:orbitGroup.children.map(line=>Array.from(line.geometry.attributes.position.array))}),performance:()=>({background:spaceBackground.diagnostics(),textures:textureGenerationDiagnostics(),physics:physics.diagnostics(),render:{...renderStats,samples:[...renderStats.samples]},graphics:{...renderer.info.memory,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,points:renderer.info.render.points,pixelRatio:renderer.getPixelRatio()},bodies:universe.bodies.length,orbitYears:universe.orbitYears||0}),snapshot:()=>JSON.parse(JSON.stringify({starLayout,cinema:{enabled:director.enabled,shot:director.shot,subjectId:director.subjectId,elapsed:director.time||0,comfort:director.comfort,style:cinemaView?.style||null,elevation:cinemaView?.elevation??null,limits:director.limits()},physics:physics.diagnostics(),render:renderStats,selectedTexture:surfaceDiagnostics(objectFor(selected)),orbitYears:universe.orbitYears||0,orbitRate,actualOrbitRate,expandedContacts,gravity:'velocity-verlet',orbits:universe.bodies.map(b=>({id:b.id,...orbitalElements(b,universe)})),age:universe.age,born,paused,camera:camera.position.toArray(),cameraFov:camera.fov,cameraUp:camera.up.toArray(),target:controls.target.toArray(),following,selected,effectCount:effects.total,impactEffects:{active:effects.effects.length,visible:effects.effects.filter(fx=>fx.hit).length,oldestVisible:Math.max(0,...effects.effects.filter(fx=>fx.hit).map(fx=>fx.t-fx.approachDuration)),particles:effects.effects.reduce((n,fx)=>n+fx.particles.reduce((m,layer)=>m+layer.vel.length,0),0)},audio:effects.enabled,audioState:effects.context?.state,audioPlays:effects.soundCount,layout:universe.bodies.map(b=>({id:b.id,radius:objects.get(b.id)?.scale.x||bodyRadius(b),visible:objects.get(b.id)?.visible,position:objects.get(b.id)?.position.toArray()})),moonLayout:universe.moons.map(m=>({id:m.id,parentId:m.parentId,distance:moonVisualDistance(m,universe.bodies.find(p=>p.id===m.parentId)),radius:moonObjects.get(m.id)?.scale.x})),evolve:universe.evolve,system:universe.systemName,moons:universe.moons,bodies:universe.bodies,clouds:universe.clouds,companions:universe.companions,mass:universe.totalMass(),input:universe.input,mergers:universe.mergers,contacts:universe.contacts||0,fragmentations:universe.fragmentations,stellarLedger:stellarLedger(universe),star:stellarState(universe.star,universe.age)}))};
