import manifest from './assets/texture-manifest.json' with {type:'json'};
export const TEXTURE_CATALOG=manifest;
export function surfaceSeed(body){let h=2166136261;for(const c of String(body.name||body.id))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
const known={Mercurio:'mercury',Venus:'venus',Tierra:'earth',Marte:'mars','Júpiter':'jupiter',Saturno:'saturn',Urano:'uranus',Neptuno:'neptune',Luna:'moon',Sol:'sun'};
const families={earth:['alpine','savannah','swamp','tropical'],rock:['terrestrial1','terrestrial2','terrestrial3','terrestrial4','martian','alpine','savannah','tropical'],crater:['moon','mercury','martian','terrestrial4'],ice:['icy','icy','moon','alpine','terrestrial3'],lava:['volcanic'],venus:['venusian','venus'],jupiter:['gas1','gas2','gas3','gas4','jupiter','saturn'],saturn:['gas1','gas2','gas3','gas4','saturn'],neptune:['neptune','uranus','gas2','gas3'],uranus:['uranus','gas2']};
export function textureChoice(body,kind){let key=known[body.name];if(!key){const list=families[kind]||families.rock;key=list[surfaceSeed(body)%list.length];}return {...manifest[key],real:!!known[body.name]};}
export function cloudChoice(body){return manifest[body.name==='Tierra'?'earth-clouds':'cloud'+(surfaceSeed(body)%4+1)];}
