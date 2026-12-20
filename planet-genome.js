import {chemicalAppearance,chemicalSignature} from './chemistry.js';
// Versioned, persistent planet genomes: no reused Moon/Mars/Earth lookup for fiction.
export const GENERATOR_VERSION=1;
export const FAMILIES=['continental','archipelago','oceanic','desert','highlands','salt','basalt','cratered','metallic','carbon','glacier','fractured','snowball','volcanic','obsidian','magma','banded','storm','icegiant'];
export const FAMILY_NAMES=['Continental','Archipiélagos','Oceánico','Desértico','Cordilleras','Salino','Basáltico','Craterizado','Metálico','Carbonáceo','Glaciar','Hielo fracturado','Bola de nieve','Volcánico','Obsidiana','Océanos de magma','Gigante de bandas','Gigante tormentoso','Gigante helado'];
export function mixSeed(n){n=(n^(n>>>16))>>>0;n=Math.imul(n,0x7feb352d);n=(n^(n>>>15))>>>0;n=Math.imul(n,0x846ca68b);return(n^(n>>>16))>>>0;}
export function hashSeed(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return mixSeed(h);}
export function randomGenerator(seed){let n=seed>>>0;return()=>{n=(n+0x6d2b79f5)|0;let t=Math.imul(n^(n>>>15),1|n);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296;};}
const palettes={
 land:[[.31,.39,.19],[.48,.29,.15],[.28,.35,.32],[.55,.47,.29],[.29,.21,.23],[.21,.34,.31],[.46,.38,.32]],
 rock:[[.32,.29,.25],[.43,.30,.21],[.25,.25,.28],[.51,.44,.33],[.22,.19,.18],[.37,.32,.38],[.49,.45,.36]],
 ocean:[[.015,.08,.17],[.02,.15,.19],[.015,.11,.14],[.04,.08,.16],[.035,.13,.20]],
 gas:[[.64,.45,.30],[.38,.50,.58],[.62,.55,.39],[.37,.51,.47],[.48,.43,.55],[.55,.43,.36],[.24,.44,.60]],
 ice:[[.56,.69,.74],[.72,.75,.73],[.49,.61,.66],[.68,.65,.59],[.59,.66,.72]],
};
export function planetGenome(body,kind='rock'){
 const seed=body.appearanceSeed??hashSeed((body.name||'')+':'+body.id),r=randomGenerator(seed),pick=a=>a[Math.floor(r()*a.length)],range=(a,b)=>a+(b-a)*r();
 let options=body.gas||['jupiter','saturn','neptune','uranus'].includes(kind)?[16,17,18]:kind==='lava'?[13,14,15]:kind==='ice'?[10,11,12]:kind==='crater'||body.mass<.05?[5,6,7,8,9]:kind==='venus'?[3,5,9]:[0,1,2,3,4,5];
 const chemical=body.composition?chemicalAppearance(body):null;
 const family=chemical&&body.surfaceFamily===undefined?chemical.family:Number.isInteger(body.surfaceFamily)&&body.surfaceFamily>=0&&body.surfaceFamily<FAMILIES.length?body.surfaceFamily:pick(options),gas=family>=16,water=family<=2,icy=family>=10&&family<=12,hot=family>=13&&family<=15;
 const oceanCoverage=water?(family===0?range(.30,.62):family===1?range(.63,.82):range(.86,.96)):family===4?range(0,.15):0;
 let land=pick(gas?palettes.gas:icy?palettes.ice:water?palettes.land:palettes.rock),ocean=pick(palettes.ocean),high=icy?[.87,.91,.92]:[.57,.54,.48],accent=gas?pick(palettes.gas):hot?[1,range(.12,.48),.015]:icy?[.13,.30,.38]:pick(palettes.rock);
 if(family===5){land=[.76,.70,.58];high=[.93,.92,.87];accent=[.44,.32,.20];}if(family===18)land=pick([[.12,.35,.55],[.26,.53,.58],[.25,.4,.6]]);
 if(family===3)land=pick([[.64,.43,.24],[.57,.47,.31],[.48,.35,.26],[.66,.53,.35]]);
 if(family===9)land=[.095,.085,.078];if(family===8)land=pick([[.33,.36,.38],[.43,.36,.24],[.29,.29,.32]]);
 const genome={version:GENERATOR_VERSION,seed,key:'proc-'+seed.toString(16)+'-'+family+'-'+chemicalSignature(body),family,familyName:FAMILY_NAMES[family],gas,icy,hot,water,land,ocean,high,accent,oceanCoverage,
  frequency:family===0?range(.8,1.4):family===1?range(2.4,4.2):range(1.2,3.8),warp:range(.2,.7),ridge:range(.13,.5),roughness:range(.5,.95),relief:gas?.0002:icy?range(.002,.009):range(.005,.022),
  humidity:water?range(.4,.9):range(.02,.4),temperature:icy?range(95,200):hot?range(850,1600):water?range(299,327):range(240,420),
  clouds:gas?0:water?range(.25,.68):family===3?range(0,.18):icy?range(0,.2):hot?range(.02,.25):0,
  atmosphere:gas?.75:water?range(.35,.8):icy?range(.02,.2):hot?range(.06,.5):family===3?range(.08,.38):0,
  jets:Math.floor(range(6,32)),storms:Math.floor(family===17?range(9,15):range(3,9)),craters:gas||water?0:icy?Math.floor(range(8,70)):hot?Math.floor(range(0,30)):Math.floor(family===7?range(250,650):family===6?range(30,130):range(80,350)),seaLevel:0};
 const plateCount=gas?0:Math.floor(range(12,29)),plates=[];
 for(let i=0;i<plateCount;i++){const y=range(-1,1),a=range(0,Math.PI*2),q=Math.sqrt(1-y*y),x=q*Math.cos(a),z=q*Math.sin(a),bias=(r()<.48?.22:-.25)+range(-.16,.16);plates.push([x,y,z,bias,range(-1,1),range(-1,1),range(-1,1),range(.4,1)]);}
 if(chemical){genome.temperature=chemical.temperature;const c=body.composition,iron=(c.Fe||0)/100,carbon=(c.C||0)/100;genome.land=genome.land.map((v,i)=>Math.max(.025,Math.min(1,v*(1-carbon*.65)+(i===0?.12:.03)*iron)));if(!water&&!gas)genome.clouds=0;}
 genome.plates=plates;genome.stormsList=Array.from({length:genome.storms},()=>{const lat=range(-.85,.85),lon=range(0,Math.PI*2),q=Math.sqrt(1-lat*lat);return[q*Math.cos(lon),lat,q*Math.sin(lon),family===17?range(.06,.22):range(.025,.13),r()<.5?-1:1,range(.2,1)];});
 return genome;
}
