// Elemental mass percentages, not atmospheric abundances or molecular chemistry.
const symbols='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const names='Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Zinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario Lantano Cerio Praseodimio Neodimio Prometio Samario Europio Gadolinio Terbio Disprosio Holmio Erbio Tulio Iterbio Lutecio Hafnio Tantalio Wolframio Renio Osmio Iridio Platino Oro Mercurio Talio Plomo Bismuto Polonio Astato Radón Francio Radio Actinio Torio Protactinio Uranio Neptunio Plutonio Americio Curio Berkelio Californio Einsteinio Fermio Mendelevio Nobelio Lawrencio Rutherfordio Dubnio Seaborgio Bohrio Hassio Meitnerio Darmstadtio Roentgenio Copernicio Nihonio Flerovio Moscovio Livermorio Teneso Oganesón'.split(' ');
export const ELEMENTS=symbols.map((symbol,i)=>({symbol,name:names[i],number:i+1}));
const known=new Set(symbols);
export const COMPOSITIONS={rock:{O:30,Fe:32,Si:16,Mg:15,Ni:2,S:2,Ca:1.5,Al:1.4,C:.05,H:.02,N:.01,P:.02},metal:{Fe:85,Ni:12,S:3},carbon:{O:35,C:20,Si:15,Mg:12,Fe:10,H:5,N:2,S:1},ice:{O:75,H:9,Si:6,Mg:4,Fe:4,C:1,N:1},gas:{H:74,He:24,O:1,C:1}};
export function normalizeComposition(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Selecciona al menos un elemento.');
 const pairs=Object.entries(input);if(pairs.some(([s,v])=>!known.has(s)||typeof v!=='number'||!Number.isFinite(v)||v<0))throw new Error('Composición química no válida.');
 const total=pairs.reduce((s,[,v])=>s+v,0);if(!Number.isFinite(total)||total<=0)throw new Error('La composición debe contener una cantidad positiva.');
 return Object.fromEntries(pairs.filter(([,v])=>v>0).map(([s,v])=>[s,v/total*100]));
}
export function defaultComposition(body){return normalizeComposition(COMPOSITIONS[body.gas?'gas':body.ice?'ice':'rock']);}
export function mixComposition(a,ma,b,mb){return normalizeComposition(Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(s=>[s,(a[s]||0)*ma+(b[s]||0)*mb])));}
export function accrete(body,mass,composition){body.composition=mixComposition(body.composition||defaultComposition(body),body.mass,composition,mass);body.mass+=mass;delete body.referenceTexture;delete body.appearance;delete body.surfaceFamily;delete body.climate;body.gas=(body.composition.H||0)+(body.composition.He||0)>45;}
export function waterPotential(c){return Math.min((c.H||0)*9,(c.O||0)*9/8);}
export function bodyEnvironment(body,lum=1,distance=body.a){
 const c=body.composition||defaultComposition(body),water=waterPotential(c),gas=(c.H||0)+(c.He||0)>45;
 // A deliberately simple climate proxy. Bulk elements do not determine an atmosphere.
 const albedo=body.climate?.albedo??(water>.5&&255*lum**.25/Math.sqrt(distance)<240?.55:.3);
 const equilibrium=278.3*Math.max(0,lum)**.25/Math.sqrt(Math.max(.00001,distance))*Math.pow(1-albedo,.25);
 const retention=Math.max(0,Math.min(1,(body.mass-.05)/.75));
 const greenhouse=body.climate?.greenhouse??(gas?0:33*retention*Math.min(1,water/.1));
 const temperature=equilibrium+greenhouse;
 const family=gas?(temperature<180?18:body.mass>80?17:16):temperature>1000?15:temperature>650?13:water>.5&&temperature<260?11:water>.02&&temperature>=273&&temperature<=373&&body.mass>=.1?1:(c.Fe||0)+(c.Ni||0)>65?8:(c.C||0)>15?9:body.mass<.05?7:temperature>373?3:6;
 return {equilibrium,temperature,water,gas,family,retention,albedo,greenhouse};
}
export function habitability(body,lum=1,distance=body.a){
 const env=bodyEnvironment(body,lum,distance),c=body.composition||defaultComposition(body),flux=lum/Math.max(.00001,distance)**2,reasons=[];
 const thermal=Math.max(0,1-Math.abs(env.temperature-288)/85),mass=Math.min(1,body.mass/.5,5/Math.max(.001,body.mass));
 const water=Math.min(1,env.water/.1),chemistry=[c.C,c.H,c.N,c.O,c.P,c.S].filter(v=>v>0).length/6;
 const eccentricity=Math.max(0,1-(body.e||0));
 let score=Math.round(100*thermal*mass*water*chemistry*eccentricity);
 if(env.gas){score=0;reasons.push('Sin superficie sólida en este modelo');}
 if(env.temperature<273)reasons.push('Superficie estimada demasiado fría');
 if(env.temperature>373)reasons.push('Superficie estimada demasiado caliente');
 if(env.water<.02)reasons.push('Poco inventario potencial de agua');
 if(body.mass<.1)reasons.push('Masa baja: difícil retener una atmósfera');
 if(body.mass>5&&!env.gas)reasons.push('Masa elevada: naturaleza de la superficie incierta');
 if((body.e||0)>.2)reasons.push('Excentricidad elevada: variaciones de irradiación');
 const inZone=flux>=1/1.67**2&&flux<=1/.95**2;
 if(!inZone)reasons.push('Fuera de la zona habitable aproximada');
 if(!reasons.length)reasons.push('Candidato con condiciones favorables en el modelo');
 return {...env,score,inZone,reasons,label:score>=65?'Potencial alto':score>=30?'Potencial intermedio':'Potencial bajo',caveat:'Índice de juego, no probabilidad de vida. Agua y atmósfera no verificadas; composición global no equivale a composición atmosférica.'};
}
export function chemicalAppearance(body){return bodyEnvironment(body,body.surfaceLuminosity??1,body.surfaceDistance??body.a??1);}
export function chemicalSignature(body){if(!body.composition)return '';const e=chemicalAppearance(body);return [e.family,Math.round(e.temperature/25),body.mass<.05,body.mass>=.1,...Object.entries(body.composition).sort().map(([s,v])=>s+':'+Math.round(v))].join('-');}
