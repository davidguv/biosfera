// Solar masses, AU, Myr. Initial mass controls lifetime; current mass controls gravity.
export const EARTHS_PER_SUN=332946;
export const TYPES=[
 {name:'Enana roja',spectral:'M',mass:.25,temp:3300,color:'#ff7958'},
 {name:'Enana naranja',spectral:'K',mass:.7,temp:4500,color:'#ffb26a'},
 {name:'Enana amarilla',spectral:'G',mass:1,temp:5772,color:'#ffda96'},
 {name:'Estrella blanca',spectral:'A',mass:2,temp:8800,color:'#f1f5ff'},
 {name:'Estrella azul-blanca',spectral:'B',mass:8,temp:22000,color:'#94beff'},
 {name:'Estrella azul masiva',spectral:'O',mass:20,temp:33000,color:'#779eff'}];
export const lifetime=mass=>10000*mass**-2.5;
export const luminosity=mass=>mass<.43?.23*mass**2.3:mass**3.5;
export const starBase=star=>({...TYPES[star.type],...star});
export function remnantMass(initial){return initial<8?Math.min(initial*.98,Math.min(1.35,.109*initial+.394)):initial<20?1.4:initial*.2;}
export function stellarState(star,age){
 const t=starBase(star),initial=t.mass,life=lifetime(initial),elapsed=Math.max(0,age-(star.born||0)),accreted=(star.accretedEarth||0)/EARTHS_PER_SUN,lum=t.lum??luminosity(initial),last=remnantMass(initial);
 if(elapsed<life)return {...t,initialMass:initial,evolutionMass:initial,mass:initial+accreted,stage:'Secuencia principal',lum,life,progress:elapsed/life,ejectedMass:0};
 if(elapsed<life*1.1){const f=Math.max(0,Math.min(1,(elapsed/life-1)/.1)),smooth=f*f*(3-2*f),preCollapse=initial<8?last:initial*.85,current=initial+(preCollapse-initial)*smooth,temp=3500+(t.temp-3500)*(1-f)**4,tip=initial<8?5000*initial**1.25:Math.max(lum*3,1e5*(initial/8)**1.2),L=lum*Math.pow(tip/lum,f**.65);return {...t,initialMass:initial,evolutionMass:current,mass:current+accreted,name:initial>=8?'Supergigante roja':'Gigante roja',stage:'Expansión estelar',temp,color:'#ff795b',lum:L,life,progress:1,giantProgress:f,ejectedMass:initial-current};}
 if(initial<8){const temp=Math.max(4000,40000/Math.sqrt(1+(elapsed-life*1.1)/100)),radius=.012*(last/.6)**(-1/3),L=radius*radius*(temp/5772)**4;return {...t,initialMass:initial,evolutionMass:last,mass:last+accreted,name:'Enana blanca',stage:'Remanente · enfriamiento',temp,color:'#c6deff',lum:L,life,progress:1,ejectedMass:initial-last};}
 return {...t,initialMass:initial,evolutionMass:last,mass:last+accreted,name:initial<20?'Estrella de neutrones':'Agujero negro',stage:'Remanente de supernova',temp:0,color:initial<20?'#b8e3ff':'#181b26',lum:0,life,progress:1,ejectedMass:initial-last};
}
export const stellarMass=(star,age)=>stellarState(star,age).mass;
export function stellarRadiusAU(star,age){const state=stellarState(star,age);if(state.name==='Enana blanca')return .000055806*(state.mass/.6)**(-1/3);if(state.name==='Estrella de neutrones')return 12/149597870.7;if(state.name==='Agujero negro')return 2.953*state.mass/149597870.7;return .00465047*Math.sqrt(state.lum)*(5772/state.temp)**2;}
export const stellarEntities=u=>[{id:0,star:u.star,motion:u.starMotion},...u.companions.map(s=>({id:s.id,star:s,motion:s.motion}))];
export const starAccretedEarth=u=>stellarEntities(u).reduce((sum,s)=>sum+(s.star.accretedEarth||0),0);
export function stellarLedger(u){let initial=0,current=0,ejected=0;for(const {star}of stellarEntities(u)){const state=stellarState(star,u.age),history=star.windHistorySun||0;initial+=state.initialMass+history;current+=state.mass;ejected+=state.ejectedMass+history;}return {initial,current,ejected,accretedEarth:starAccretedEarth(u)};}
