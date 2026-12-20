import * as THREE from 'three';
import skyUrl from './assets/space/deep-sky.webp?url';
// Art-directed deep space at visual infinity. No time uniform, drift, twinkling,
// physical forces or translation parallax. Heavy texture work is prebaked WASM.
export function createSpaceBackground(scene,glowMap){
 let skyTexture=null;const group=new THREE.Group(),state={backend:'prebaked-wasm',loaded:false,animated:false,nebulae:true,galaxies:5,width:2048,height:1024,textureBytes:2048*1024*4,stars:0};scene.add(group);
 const material=new THREE.MeshBasicMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,toneMapped:false});
 const shell=new THREE.Mesh(new THREE.SphereGeometry(1800,64,32),material);shell.renderOrder=-2000;shell.frustumCulled=false;shell.visible=false;group.add(shell);
 new THREE.TextureLoader().load(skyUrl,texture=>{skyTexture=texture;texture.colorSpace=THREE.SRGBColorSpace;material.map=texture;material.needsUpdate=true;shell.visible=true;state.loaded=true;},undefined,()=>{state.error='No se pudo cargar el fondo espacial';});
 let seed=812833;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
 const points=[],colors=[],bright=[],brightColors=[];
 const add=(direction,boost=1)=>{const r=1700/norm(direction),p=direction.map(v=>v*r),light=Math.min(.85,(.12+Math.pow(random(),5)*.65)*boost),c=new THREE.Color().setHSL(random()<.18?.08:.56+random()*.12,.10,light),big=light>.65;(big?bright:points).push(...p);(big?brightColors:colors).push(c.r,c.g,c.b);state.stars++;};
 for(let i=0;i<3800;i++){const y=random()*2-1,a=random()*Math.PI*2,q=Math.sqrt(1-y*y);add([q*Math.cos(a),y,q*Math.sin(a)]);}
 for(let c=0;c<6;c++){const y=random()*1.7-.85,a=random()*Math.PI*2,q=Math.sqrt(1-y*y),centre=[q*Math.cos(a),y,q*Math.sin(a)];for(let i=0;i<24;i++)add(centre.map(v=>v+(random()+random()+random()-1.5)*.035),1.1);}
 for(const [p,c,size,opacity]of [[points,colors,1.0,.38],[bright,brightColors,2.1,.55]]){const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const stars=new THREE.Points(geometry,new THREE.PointsMaterial({map:size<2?null:glowMap,alphaTest:size<2?0:.01,size,sizeAttenuation:false,vertexColors:true,transparent:true,opacity,depthWrite:false,fog:false,toneMapped:false}));stars.frustumCulled=false;group.add(stars);}
 return {update(camera){group.position.copy(camera.position);},diagnostics:()=>({...state}),dispose(){scene.remove(group);group.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});skyTexture?.dispose();}};
}
const norm=v=>Math.hypot(...v)||1;
