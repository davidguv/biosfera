(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const jh="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" "),Sd="Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Zinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario Lantano Cerio Praseodimio Neodimio Prometio Samario Europio Gadolinio Terbio Disprosio Holmio Erbio Tulio Iterbio Lutecio Hafnio Tantalio Wolframio Renio Osmio Iridio Platino Oro Mercurio Talio Plomo Bismuto Polonio Astato Radón Francio Radio Actinio Torio Protactinio Uranio Neptunio Plutonio Americio Curio Berkelio Californio Einsteinio Fermio Mendelevio Nobelio Lawrencio Rutherfordio Dubnio Seaborgio Bohrio Hassio Meitnerio Darmstadtio Roentgenio Copernicio Nihonio Flerovio Moscovio Livermorio Teneso Oganesón".split(" "),Or=jh.map((n,e)=>({symbol:n,name:Sd[e],number:e+1})),bd=new Set(jh),ci={rock:{O:30,Fe:32,Si:16,Mg:15,Ni:2,S:2,Ca:1.5,Al:1.4,C:.05,H:.02,N:.01,P:.02},metal:{Fe:85,Ni:12,S:3},carbon:{O:35,C:20,Si:15,Mg:12,Fe:10,H:5,N:2,S:1},ice:{O:75,H:9,Si:6,Mg:4,Fe:4,C:1,N:1},gas:{H:74,He:24,O:1,C:1}};function Gt(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Selecciona al menos un elemento.");const e=Object.entries(n);if(e.some(([i,s])=>!bd.has(i)||typeof s!="number"||!Number.isFinite(s)||s<0))throw new Error("Composición química no válida.");const t=e.reduce((i,[,s])=>i+s,0);if(!Number.isFinite(t)||t<=0)throw new Error("La composición debe contener una cantidad positiva.");return Object.fromEntries(e.filter(([,i])=>i>0).map(([i,s])=>[i,s/t*100]))}function ta(n){return Gt(ci[n.gas?"gas":n.ice?"ice":"rock"])}function Zh(n,e,t,i){return Gt(Object.fromEntries([...new Set([...Object.keys(n),...Object.keys(t)])].map(s=>[s,(n[s]||0)*e+(t[s]||0)*i])))}function Mc(n,e,t){n.composition=Zh(n.composition||ta(n),n.mass,t,e),n.mass+=e,delete n.referenceTexture,delete n.appearance,delete n.surfaceFamily,delete n.climate,n.gas=(n.composition.H||0)+(n.composition.He||0)>45}function yd(n){return Math.min((n.H||0)*9,(n.O||0)*9/8)}function Kh(n,e=1,t=n.a){const i=n.composition||ta(n),s=yd(i),a=(i.H||0)+(i.He||0)>45,o=n.climate?.albedo??(s>.5&&255*e**.25/Math.sqrt(t)<240?.55:.3),r=278.3*Math.max(0,e)**.25/Math.sqrt(Math.max(1e-5,t))*Math.pow(1-o,.25),l=Math.max(0,Math.min(1,(n.mass-.05)/.75)),c=n.climate?.greenhouse??(a?0:33*l*Math.min(1,s/.1)),h=r+c,u=a?h<180?18:n.mass>80?17:16:h>1e3?15:h>650?13:s>.5&&h<260?11:s>.02&&h>=273&&h<=373&&n.mass>=.1?1:(i.Fe||0)+(i.Ni||0)>65?8:(i.C||0)>15?9:n.mass<.05?7:h>373?3:6;return{equilibrium:r,temperature:h,water:s,gas:a,family:u,retention:l,albedo:o,greenhouse:c}}function To(n,e=1,t=n.a){const i=Kh(n,e,t),s=n.composition||ta(n),a=e/Math.max(1e-5,t)**2,o=[],r=Math.max(0,1-Math.abs(i.temperature-288)/85),l=Math.min(1,n.mass/.5,5/Math.max(.001,n.mass)),c=Math.min(1,i.water/.1),h=[s.C,s.H,s.N,s.O,s.P,s.S].filter(g=>g>0).length/6,u=Math.max(0,1-(n.e||0));let d=Math.round(100*r*l*c*h*u);i.gas&&(d=0,o.push("Sin superficie sólida en este modelo")),i.temperature<273&&o.push("Superficie estimada demasiado fría"),i.temperature>373&&o.push("Superficie estimada demasiado caliente"),i.water<.02&&o.push("Poco inventario potencial de agua"),n.mass<.1&&o.push("Masa baja: difícil retener una atmósfera"),n.mass>5&&!i.gas&&o.push("Masa elevada: naturaleza de la superficie incierta"),(n.e||0)>.2&&o.push("Excentricidad elevada: variaciones de irradiación");const p=a>=1/1.67**2&&a<=1/.95**2;return p||o.push("Fuera de la zona habitable aproximada"),o.length||o.push("Candidato con condiciones favorables en el modelo"),{...i,score:d,inZone:p,reasons:o,label:d>=65?"Potencial alto":d>=30?"Potencial intermedio":"Potencial bajo",caveat:"Índice de juego, no probabilidad de vida. Agua y atmósfera no verificadas; composición global no equivale a composición atmosférica."}}function Ul(n){return Kh(n,n.surfaceLuminosity??1,n.surfaceDistance??n.a??1)}function Jh(n){if(!n.composition)return"";const e=Ul(n);return[e.family,Math.round(e.temperature/25),n.mass<.05,n.mass>=.1,...Object.entries(n.composition).sort().map(([t,i])=>t+":"+Math.round(i))].join("-")}function Ed(n={}){return'<div class="composition-readout">'+Object.entries(n).sort((e,t)=>t[1]-e[1]).map(([e,t])=>`<span><b>${e}</b> ${t<.01?t.toExponential(1):t.toFixed(2)}%</span>`).join("")+"</div>"}function wd(){const n=document.getElementById("periodic-elements"),e=document.getElementById("composition-inputs"),t=document.getElementById("composition-total");let i=Gt(ci.rock);const s=[["H",...Array(16).fill(""),"He"],["Li","Be",...Array(10).fill(""),"B","C","N","O","F","Ne"],["Na","Mg",...Array(10).fill(""),"Al","Si","P","S","Cl","Ar"],["K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr"],["Rb","Sr","Y","Zr","Nb","Mo","Tc","Ru","Rh","Pd","Ag","Cd","In","Sn","Sb","Te","I","Xe"],["Cs","Ba","La","Hf","Ta","W","Re","Os","Ir","Pt","Au","Hg","Tl","Pb","Bi","Po","At","Rn"],["Fr","Ra","Ac","Rf","Db","Sg","Bh","Hs","Mt","Ds","Rg","Cn","Nh","Fl","Mc","Lv","Ts","Og"],["","","",...Or.slice(57,71).map(r=>r.symbol)],["","","",...Or.slice(89,103).map(r=>r.symbol)]];n.innerHTML=s.flatMap((r,l)=>r.map((c,h)=>{if(!c)return"";const u=Or.find(d=>d.symbol===c);return`<button type="button" data-element="${c}" style="grid-row:${l+1};grid-column:${h+1}" aria-label="${u.name}, ${c}, número atómico ${u.number}" title="${u.name}"><small>${u.number}</small>${c}</button>`})).join("");const a=()=>{const r=Object.values(i).reduce((l,c)=>l+c,0);t.textContent=`Total: ${r.toFixed(2)}% · ${Math.abs(r-100)<=.01?"listo":"debe sumar 100%"}`,t.classList.toggle("invalid",!Number.isFinite(r)||Math.abs(r-100)>.01)},o=()=>{e.innerHTML=Object.entries(i).map(([r,l])=>`<label>${r}<input type="number" min="0" max="100" step="0.01" value="${+l.toFixed(6)}" data-percent="${r}" aria-label="Porcentaje en masa de ${r}"><button type="button" data-remove="${r}" aria-label="Quitar ${r}">×</button></label>`).join(""),n.querySelectorAll("[data-element]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.element in i))),a()};return n.onclick=r=>{const l=r.target.closest("[data-element]");if(!l)return;const c=l.dataset.element;c in i?delete i[c]:i[c]=0,o()},e.oninput=r=>{r.target.dataset.percent&&(i[r.target.dataset.percent]=r.target.value===""?NaN:r.target.valueAsNumber,a())},e.onclick=r=>{const l=r.target.closest("[data-remove]")?.dataset.remove;l&&(delete i[l],o())},document.getElementById("composition-preset").onchange=r=>{i=Gt(ci[r.target.value]),o()},document.getElementById("composition-normalize").onclick=()=>{try{i=Gt(i),o()}catch(r){t.textContent=r.message}},o(),{read(){if(Object.values(i).some(r=>!Number.isFinite(r)||r<0||r>100)||Math.abs(Object.values(i).reduce((r,l)=>r+l,0)-100)>.01)throw new Error("La composición debe sumar 100%. Ajusta los porcentajes o pulsa Normalizar.");return Gt(i)}}}const Nt=332946,di=[{name:"Enana roja",spectral:"M",mass:.25,temp:3300,color:"#ff7958"},{name:"Enana naranja",spectral:"K",mass:.7,temp:4500,color:"#ffb26a"},{name:"Enana amarilla",spectral:"G",mass:1,temp:5772,color:"#ffda96"},{name:"Estrella blanca",spectral:"A",mass:2,temp:8800,color:"#f1f5ff"},{name:"Estrella azul-blanca",spectral:"B",mass:8,temp:22e3,color:"#94beff"},{name:"Estrella azul masiva",spectral:"O",mass:20,temp:33e3,color:"#779eff"}],Cd=n=>1e4*n**-2.5,Td=n=>n<.43?.23*n**2.3:n**3.5,fi=n=>({...di[n.type],...n});function Id(n){return n<8?Math.min(n*.98,Math.min(1.35,.109*n+.394)):n<20?1.4:n*.2}function en(n,e){const t=fi(n),i=t.mass,s=Cd(i),a=Math.max(0,e-(n.born||0)),o=(n.accretedEarth||0)/Nt,r=t.lum??Td(i),l=Id(i);if(a<s)return{...t,initialMass:i,evolutionMass:i,mass:i+o,stage:"Secuencia principal",lum:r,life:s,progress:a/s,ejectedMass:0};if(a<s*1.1){const c=Math.max(0,Math.min(1,(a/s-1)/.1)),h=c*c*(3-2*c),u=i<8?l:i*.85,d=i+(u-i)*h,p=3500+(t.temp-3500)*(1-c)**4,g=i<8?5e3*i**1.25:Math.max(r*3,1e5*(i/8)**1.2),_=r*Math.pow(g/r,c**.65);return{...t,initialMass:i,evolutionMass:d,mass:d+o,name:i>=8?"Supergigante roja":"Gigante roja",stage:"Expansión estelar",temp:p,color:"#ff795b",lum:_,life:s,progress:1,giantProgress:c,ejectedMass:i-d}}if(i<8){const c=Math.max(4e3,4e4/Math.sqrt(1+(a-s*1.1)/100)),h=.012*(l/.6)**(-1/3),u=h*h*(c/5772)**4;return{...t,initialMass:i,evolutionMass:l,mass:l+o,name:"Enana blanca",stage:"Remanente · enfriamiento",temp:c,color:"#c6deff",lum:u,life:s,progress:1,ejectedMass:i-l}}return{...t,initialMass:i,evolutionMass:l,mass:l+o,name:i<20?"Estrella de neutrones":"Agujero negro",stage:"Remanente de supernova",temp:0,color:i<20?"#b8e3ff":"#181b26",lum:0,life:s,progress:1,ejectedMass:i-l}}const pt=(n,e)=>en(n,e).mass;function Nl(n,e){const t=en(n,e);return t.name==="Enana blanca"?55806e-9*(t.mass/.6)**(-1/3):t.name==="Estrella de neutrones"?12/1495978707e-1:t.name==="Agujero negro"?2.953*t.mass/1495978707e-1:.00465047*Math.sqrt(t.lum)*(5772/t.temp)**2}const Cs=n=>[{id:0,star:n.star,motion:n.starMotion},...n.companions.map(e=>({id:e.id,star:e,motion:e.motion}))],$h=n=>Cs(n).reduce((e,t)=>e+(t.star.accretedEarth||0),0);function eu(n){let e=0,t=0,i=0;for(const{star:s}of Cs(n)){const a=en(s,n.age),o=s.windHistorySun||0;e+=a.initialMass+o,t+=a.mass,i+=a.ejectedMass+o}return{initial:e,current:t,ejected:i,accretedEarth:$h(n)}}const tu=4*Math.PI*Math.PI,Rd=426352e-10;function _s(n){return n.radius||(n.gas?Math.min(11.5,3.8*Math.pow(n.mass/15,.3)):Math.pow(n.mass,.28))}const dn=(n,e)=>e.mass+n.moons.filter(t=>t.parentId===e.id).reduce((t,i)=>t+i.mass,0);function or(n,e,t,i=0){if(!n.motion||!e)return null;const s=n.motion,a=[s.x-e.x,s.y-e.y,s.z-e.z],o=[s.vx-e.vx,s.vy-e.vy,s.vz-e.vz],r=Math.hypot(...a),l=tu*(t+i);if(r<1e-14||l<=0)return null;const c=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],h=Math.hypot(...c),u=o.reduce((g,_)=>g+_*_,0)/2-l/r,d=Math.sqrt(Math.max(0,1+2*u*h*h/(l*l))),p=h*h/l;return{r:a,v:o,R:r,mu:l,h:c,H:h,energy:u,e:d,a:u?-l/(2*u):1/0,peri:p/(1+d),bound:u<0,speed:Math.hypot(...o)}}function Sc(n,e){const t=or(e,n.starMotion,pt(n.star,n.age),dn(n,e)/Nt);return(t?Math.min(t.R,t.peri||t.R):e.a*(1-e.e))*Math.cbrt(e.mass/(3*pt(n.star,n.age)*Nt))}function Pd(n){const e=[...Cs(n).filter(l=>l.motion).map(l=>({m:pt(l.star,n.age),s:l.motion})),...n.bodies.filter(l=>l.motion).map(l=>({m:dn(n,l)/Nt,s:l.motion}))],t=[0,0,0],i=[0,0,0];let s=0;for(let l=0;l<e.length;l++){const{m:c,s:h}=e[l];s+=c*(h.vx*h.vx+h.vy*h.vy+h.vz*h.vz)/2,t[0]+=c*h.vx,t[1]+=c*h.vy,t[2]+=c*h.vz,i[0]+=c*(h.y*h.vz-h.z*h.vy),i[1]+=c*(h.z*h.vx-h.x*h.vz),i[2]+=c*(h.x*h.vy-h.y*h.vx);for(let u=l+1;u<e.length;u++){const d=e[u];s-=tu*c*d.m/Math.max(1e-12,Math.hypot(h.x-d.s.x,h.y-d.s.y,h.z-d.s.z))}}const a=eu(n),o=a.current+a.ejected+(n.totalMass()-a.accretedEarth)/Nt,r=a.initial+n.input/Nt;return{energy:s,momentum:t,angularMomentum:i,massBalanceError:o-r,stellar:a,energyScope:"resolved point masses only; compare only with fixed masses and no contacts/additions"}}const Dd=1,Ld=["continental","archipelago","oceanic","desert","highlands","salt","basalt","cratered","metallic","carbon","glacier","fractured","snowball","volcanic","obsidian","magma","banded","storm","icegiant"],nu=["Continental","Archipiélagos","Oceánico","Desértico","Cordilleras","Salino","Basáltico","Craterizado","Metálico","Carbonáceo","Glaciar","Hielo fracturado","Bola de nieve","Volcánico","Obsidiana","Océanos de magma","Gigante de bandas","Gigante tormentoso","Gigante helado"];function rs(n){return n=(n^n>>>16)>>>0,n=Math.imul(n,2146121005),n=(n^n>>>15)>>>0,n=Math.imul(n,2221713035),(n^n>>>16)>>>0}function iu(n){let e=2166136261;for(const t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return rs(e)}function Ud(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}const xi={land:[[.31,.39,.19],[.48,.29,.15],[.28,.35,.32],[.55,.47,.29],[.29,.21,.23],[.21,.34,.31],[.46,.38,.32]],rock:[[.32,.29,.25],[.43,.3,.21],[.25,.25,.28],[.51,.44,.33],[.22,.19,.18],[.37,.32,.38],[.49,.45,.36]],ocean:[[.015,.08,.17],[.02,.15,.19],[.015,.11,.14],[.04,.08,.16],[.035,.13,.2]],gas:[[.64,.45,.3],[.38,.5,.58],[.62,.55,.39],[.37,.51,.47],[.48,.43,.55],[.55,.43,.36],[.24,.44,.6]],ice:[[.56,.69,.74],[.72,.75,.73],[.49,.61,.66],[.68,.65,.59],[.59,.66,.72]]};function Nd(n,e="rock"){const t=n.appearanceSeed??iu((n.name||"")+":"+n.id),i=Ud(t),s=w=>w[Math.floor(i()*w.length)],a=(w,C)=>w+(C-w)*i();let o=n.gas||["jupiter","saturn","neptune","uranus"].includes(e)?[16,17,18]:e==="lava"?[13,14,15]:e==="ice"?[10,11,12]:e==="crater"||n.mass<.05?[5,6,7,8,9]:e==="venus"?[3,5,9]:[0,1,2,3,4,5];const r=n.composition?Ul(n):null,l=r&&n.surfaceFamily===void 0?r.family:Number.isInteger(n.surfaceFamily)&&n.surfaceFamily>=0&&n.surfaceFamily<Ld.length?n.surfaceFamily:s(o),c=l>=16,h=l<=2,u=l>=10&&l<=12,d=l>=13&&l<=15,p=h?l===0?a(.3,.62):l===1?a(.63,.82):a(.86,.96):l===4?a(0,.15):0;let g=s(c?xi.gas:u?xi.ice:h?xi.land:xi.rock),_=s(xi.ocean),m=u?[.87,.91,.92]:[.57,.54,.48],f=c?s(xi.gas):d?[1,a(.12,.48),.015]:u?[.13,.3,.38]:s(xi.rock);l===5&&(g=[.76,.7,.58],m=[.93,.92,.87],f=[.44,.32,.2]),l===18&&(g=s([[.12,.35,.55],[.26,.53,.58],[.25,.4,.6]])),l===3&&(g=s([[.64,.43,.24],[.57,.47,.31],[.48,.35,.26],[.66,.53,.35]])),l===9&&(g=[.095,.085,.078]),l===8&&(g=s([[.33,.36,.38],[.43,.36,.24],[.29,.29,.32]]));const v={version:Dd,seed:t,key:"proc-"+t.toString(16)+"-"+l+"-"+Jh(n),family:l,familyName:nu[l],gas:c,icy:u,hot:d,water:h,land:g,ocean:_,high:m,accent:f,oceanCoverage:p,frequency:l===0?a(.8,1.4):l===1?a(2.4,4.2):a(1.2,3.8),warp:a(.2,.7),ridge:a(.13,.5),roughness:a(.5,.95),relief:c?2e-4:u?a(.002,.009):a(.005,.022),humidity:h?a(.4,.9):a(.02,.4),temperature:u?a(95,200):d?a(850,1600):h?a(299,327):a(240,420),clouds:c?0:h?a(.25,.68):l===3?a(0,.18):u?a(0,.2):d?a(.02,.25):0,atmosphere:c?.75:h?a(.35,.8):u?a(.02,.2):d?a(.06,.5):l===3?a(.08,.38):0,jets:Math.floor(a(6,32)),storms:Math.floor(l===17?a(9,15):a(3,9)),craters:c||h?0:Math.floor(u?a(8,70):d?a(0,30):l===7?a(250,650):l===6?a(30,130):a(80,350)),seaLevel:0},b=c?0:Math.floor(a(12,29)),y=[];for(let w=0;w<b;w++){const C=a(-1,1),T=a(0,Math.PI*2),N=Math.sqrt(1-C*C),x=N*Math.cos(T),S=N*Math.sin(T),P=(i()<.48?.22:-.25)+a(-.16,.16);y.push([x,C,S,P,a(-1,1),a(-1,1),a(-1,1),a(.4,1)])}if(r){v.temperature=r.temperature;const w=n.composition,C=(w.Fe||0)/100,T=(w.C||0)/100;v.land=v.land.map((N,x)=>Math.max(.025,Math.min(1,N*(1-T*.65)+(x===0?.12:.03)*C))),!h&&!c&&(v.clouds=0)}return v.plates=y,v.stormsList=Array.from({length:v.storms},()=>{const w=a(-.85,.85),C=a(0,Math.PI*2),T=Math.sqrt(1-w*w);return[T*Math.cos(C),w,T*Math.sin(C),l===17?a(.06,.22):a(.025,.13),i()<.5?-1:1,a(.2,1)]}),v}const Bl="182",ds={ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bd=0,bc=1,Fd=2,er=1,Od=2,Ws=3,pi=0,jt=1,fn=2,Yn=0,fs=1,Jn=2,yc=3,Ec=4,zd=5,wi=100,kd=101,Gd=102,Hd=103,Vd=104,Qd=200,Wd=201,Xd=202,qd=203,Io=204,Ro=205,Yd=206,jd=207,Zd=208,Kd=209,Jd=210,$d=211,ef=212,tf=213,nf=214,Po=0,Do=1,Lo=2,xs=3,Uo=4,No=5,Bo=6,Fo=7,su=0,sf=1,af=2,Un=0,au=1,ru=2,ou=3,Fl=4,lu=5,cu=6,hu=7,uu=300,Ui=301,vs=302,Oo=303,zo=304,yr=306,Ms=1e3,Wn=1001,ko=1002,Ut=1003,rf=1004,va=1005,Pt=1006,zr=1007,Xn=1008,on=1009,du=1010,fu=1011,na=1012,Ol=1013,Fn=1014,Dn=1015,$n=1016,zl=1017,kl=1018,ia=1020,pu=35902,mu=35899,gu=1021,Au=1022,cn=1023,ei=1026,Ii=1027,_u=1028,Gl=1029,Ss=1030,Hl=1031,Vl=1033,tr=33776,nr=33777,ir=33778,sr=33779,Go=35840,Ho=35841,Vo=35842,Qo=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,jo=37489,Zo=37490,Ko=37491,Jo=37808,$o=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,al=37815,rl=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,Al=36285,_l=36286,of=3200,xu=0,lf=1,yn="",Xt="srgb",bs="srgb-linear",lr="linear",Ke="srgb",ki=7680,wc=519,cf=512,hf=513,uf=514,Ql=515,df=516,ff=517,Wl=518,pf=519,xl=35044,Cc="300 es",Ln=2e3,cr=2001;function vu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){const n=sa("canvas");return n.style.display="block",n}const Tc={};function hr(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ie(...n){const e="THREE."+n.shift();console.warn(e,...n)}function He(...n){const e="THREE."+n.shift();console.error(e,...n)}function aa(...n){const e=n.join(" ");e in Tc||(Tc[e]=!0,Ie(...n))}function gf(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ic=1234567;const $s=Math.PI/180,ra=180/Math.PI;function jn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function Xl(n,e){return(n%e+e)%e}function Af(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _f(n,e,t){return n!==e?(t-n)/(e-n):0}function ea(n,e,t){return(1-t)*n+t*e}function xf(n,e,t,i){return ea(n,e,1-Math.exp(-t*i))}function vf(n,e=1){return e-Math.abs(Xl(n,e*2)-e)}function Mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yf(n,e){return n+Math.random()*(e-n)}function Ef(n){return n*(.5-Math.random())}function wf(n){n!==void 0&&(Ic=n);let e=Ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cf(n){return n*$s}function Tf(n){return n*ra}function If(n){return(n&n-1)===0&&n!==0}function Rf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Df(n,e,t,i,s){const a=Math.cos,o=Math.sin,r=a(t/2),l=o(t/2),c=a((e+i)/2),h=o((e+i)/2),u=a((e-i)/2),d=o((e-i)/2),p=a((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(r*h,l*u,l*d,r*c);break;case"YZY":n.set(l*d,r*h,l*u,r*c);break;case"ZXZ":n.set(l*u,l*d,r*h,r*c);break;case"XZX":n.set(r*h,l*g,l*p,r*c);break;case"YXY":n.set(l*p,r*h,l*g,r*c);break;case"ZYZ":n.set(l*g,l*p,r*h,r*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Mu={DEG2RAD:$s,RAD2DEG:ra,generateUUID:jn,clamp:Ge,euclideanModulo:Xl,mapLinear:Af,inverseLerp:_f,lerp:ea,damp:xf,pingpong:vf,smoothstep:Mf,smootherstep:Sf,randInt:bf,randFloat:yf,randFloatSpread:Ef,seededRandom:wf,degToRad:Cf,radToDeg:Tf,isPowerOfTwo:If,ceilPowerOfTwo:Rf,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:Df,normalize:Je,denormalize:En};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*s+e.x,this.y=a*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,o,r){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[o+0],p=a[o+1],g=a[o+2],_=a[o+3];if(r<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(r>=1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=l*d+c*p+h*g+u*_;m<0&&(d=-d,p=-p,g=-g,_=-_,m=-m);let f=1-r;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);f=Math.sin(f*v)/b,r=Math.sin(r*v)/b,l=l*f+d*r,c=c*f+p*r,h=h*f+g*r,u=u*f+_*r}else{l=l*f+d*r,c=c*f+p*r,h=h*f+g*r,u=u*f+_*r;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,o){const r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[o],d=a[o+1],p=a[o+2],g=a[o+3];return e[t]=r*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-r*p,e[t+2]=c*g+h*p+r*d-l*u,e[t+3]=h*g-r*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),u=r(a/2),d=l(i/2),p=l(s/2),g=l(a/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],o=t[1],r=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(i>r&&i>u){const p=2*Math.sqrt(1+i-r-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-i-u);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,o=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-i*c,this._z=a*h+o*c+i*l-s*r,this._w=o*h-i*r-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,s=e._y,a=e._z,o=e._w,r=this.dot(e);r<0&&(i=-i,s=-s,a=-a,o=-o,r=-r);let l=1-t;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,i=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,o=e.y,r=e.z,l=e.w,c=2*(o*s-r*i),h=2*(r*t-a*s),u=2*(a*i-o*t);return this.x=t+l*c+o*u-r*h,this.y=i+l*h+r*c-a*u,this.z=s+l*u+a*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,o=t.x,r=t.y,l=t.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kr.copy(this).projectOnVector(e),this.sub(kr)}reflect(e){return this.sub(kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new R,Rc=new Ni;class Le{constructor(e,t,i,s,a,o,r,l,c){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,r,l,c)}set(e,t,i,s,a,o,r,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=r,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],v=s[1],b=s[4],y=s[7],w=s[2],C=s[5],T=s[8];return a[0]=o*_+r*v+l*w,a[3]=o*m+r*b+l*C,a[6]=o*f+r*y+l*T,a[1]=c*_+h*v+u*w,a[4]=c*m+h*b+u*C,a[7]=c*f+h*y+u*T,a[2]=d*_+p*v+g*w,a[5]=d*m+p*b+g*C,a[8]=d*f+p*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*r*c-i*a*h+i*r*l+s*a*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=h*o-r*c,d=r*l-h*a,p=c*a-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(r*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*a-r*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*r)+o+e,-s*c,s*l,-s*(-c*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new Le,Pc=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){const n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Ke&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return aa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return aa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:e,whitePoint:i,transfer:lr,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:Ke,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const Qe=Lf();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gi;class Uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gi===void 0&&(Gi=sa("canvas")),Gi.width=e.width,Gi.height=e.height;const s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Zn(a[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nf=0;class ql{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Hr(s[o].image)):a.push(Hr(s[o]))}else a=Hr(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Hr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Bf=0;const Vr=new R;class Bt extends Fi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=Wn,s=Wn,a=Pt,o=Xn,r=cn,l=on,c=Bt.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=jn(),this.name="",this.source=new ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vr).x}get height(){return this.source.getSize(Vr).y}get depth(){return this.source.getSize(Vr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=uu;Bt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,s=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(p+1)/2,w=(f+1)/2,C=(h+d)/4,T=(u+_)/4,N=(g+m)/4;return b>y&&b>w?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=C/i,a=T/i):y>w?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=C/s,a=N/s):w<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(w),i=T/a,s=N/a),this.set(i,s,a,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const s={width:e,height:t,depth:i.depth},a=new Bt(s);this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ql(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Ff{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Su extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class da{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(a,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Sa.subVectors(this.max,Ls),Hi.subVectors(e.a,Ls),Vi.subVectors(e.b,Ls),Qi.subVectors(e.c,Ls),ti.subVectors(Vi,Hi),ni.subVectors(Qi,Vi),vi.subVectors(Hi,Qi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!Qr(t,Hi,Vi,Qi,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,Hi,Vi,Qi,Sa))?!1:(ba.crossVectors(ti,ni),t=[ba.x,ba.y,ba.z],Qr(t,Hi,Vi,Qi,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new R,new R,new R,new R,new R,new R,new R,new R],xn=new R,Ma=new da,Hi=new R,Vi=new R,Qi=new R,ti=new R,ni=new R,vi=new R,Ls=new R,Sa=new R,ba=new R,Mi=new R;function Qr(n,e,t,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){Mi.fromArray(n,a);const r=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),h=i.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const zf=new da,Us=new R,Wr=new R;class fa{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zf.setFromPoints(e).getCenter(i);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Wr)),this.expandByPoint(Us.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new R,Xr=new R,ya=new R,ii=new R,qr=new R,Ea=new R,Yr=new R;class pa{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xr.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(Xr);const a=e.distanceTo(t)*.5,o=-this.direction.dot(ya),r=ii.dot(this.direction),l=-ii.dot(ya),c=ii.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-r,d=o*r-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*a+r)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(o*a+r)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=o>0?-a:a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xr).addScaledVector(ya,d),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,a){qr.subVectors(t,e),Ea.subVectors(i,e),Yr.crossVectors(qr,Ea);let o=this.direction.dot(Yr),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ii.subVectors(this.origin,e);const l=r*this.direction.dot(Ea.crossVectors(ii,Ea));if(l<0)return null;const c=r*this.direction.dot(qr.cross(ii));if(c<0||l+c>o)return null;const h=-r*ii.dot(Yr);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,s,a,o,r,l,c,h,u,d,p,g,_,m){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,r,l,c,h,u,d,p,g,_,m)}set(e,t,i,s,a,o,r,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),a=1/Wi.setFromMatrixColumn(e,1).length(),o=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=o*h,p=o*u,g=r*h,_=r*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-r*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*r,t[4]=g*r-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-r,t[2]=p*r-g,t[6]=_+d*r,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*r,t[4]=-o*u,t[8]=g+p*r,t[1]=p+g*r,t[5]=o*h,t[9]=_-d*r,t[2]=-o*c,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,p=o*u,g=r*h,_=r*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=r*l,_=r*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-r*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*l,p=o*c,g=r*l,_=r*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=r*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Gf)}lookAt(e,t,i){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),si.crossVectors(i,sn),si.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),si.crossVectors(i,sn)),si.normalize(),wa.crossVectors(sn,si),s[0]=si.x,s[4]=wa.x,s[8]=sn.x,s[1]=si.y,s[5]=wa.y,s[9]=sn.y,s[2]=si.z,s[6]=wa.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],v=i[3],b=i[7],y=i[11],w=i[15],C=s[0],T=s[4],N=s[8],x=s[12],S=s[1],P=s[5],H=s[9],G=s[13],j=s[2],X=s[6],Q=s[10],k=s[14],J=s[3],de=s[7],le=s[11],fe=s[15];return a[0]=o*C+r*S+l*j+c*J,a[4]=o*T+r*P+l*X+c*de,a[8]=o*N+r*H+l*Q+c*le,a[12]=o*x+r*G+l*k+c*fe,a[1]=h*C+u*S+d*j+p*J,a[5]=h*T+u*P+d*X+p*de,a[9]=h*N+u*H+d*Q+p*le,a[13]=h*x+u*G+d*k+p*fe,a[2]=g*C+_*S+m*j+f*J,a[6]=g*T+_*P+m*X+f*de,a[10]=g*N+_*H+m*Q+f*le,a[14]=g*x+_*G+m*k+f*fe,a[3]=v*C+b*S+y*j+w*J,a[7]=v*T+b*P+y*X+w*de,a[11]=v*N+b*H+y*Q+w*le,a[15]=v*x+b*G+y*k+w*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],o=e[1],r=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15],v=l*p-c*d,b=r*p-c*u,y=r*d-l*u,w=o*p-c*h,C=o*d-l*h,T=o*u-r*h;return t*(_*v-m*b+f*y)-i*(g*v-m*w+f*C)+s*(g*b-_*w+f*T)-a*(g*y-_*C+m*T)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=u*m*c-_*d*c+_*l*p-r*m*p-u*l*f+r*d*f,b=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,y=h*_*c-g*u*c+g*r*p-o*_*p-h*r*f+o*u*f,w=g*u*l-h*_*l-g*r*d+o*_*d+h*r*m-o*u*m,C=t*v+i*b+s*y+a*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=v*T,e[1]=(_*d*a-u*m*a-_*s*p+i*m*p+u*s*f-i*d*f)*T,e[2]=(r*m*a-_*l*a+_*s*c-i*m*c-r*s*f+i*l*f)*T,e[3]=(u*l*a-r*d*a-u*s*c+i*d*c+r*s*p-i*l*p)*T,e[4]=b*T,e[5]=(h*m*a-g*d*a+g*s*p-t*m*p-h*s*f+t*d*f)*T,e[6]=(g*l*a-o*m*a-g*s*c+t*m*c+o*s*f-t*l*f)*T,e[7]=(o*d*a-h*l*a+h*s*c-t*d*c-o*s*p+t*l*p)*T,e[8]=y*T,e[9]=(g*u*a-h*_*a-g*i*p+t*_*p+h*i*f-t*u*f)*T,e[10]=(o*_*a-g*r*a+g*i*c-t*_*c-o*i*f+t*r*f)*T,e[11]=(h*r*a-o*u*a-h*i*c+t*u*c+o*i*p-t*r*p)*T,e[12]=w*T,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*T,e[14]=(g*r*s-o*_*s-g*i*l+t*_*l+o*i*m-t*r*m)*T,e[15]=(o*u*s-h*r*s+h*i*l-t*u*l-o*i*d+t*r*d)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,o=e.x,r=e.y,l=e.z,c=a*o,h=a*r;return this.set(c*o+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,o){return this.set(1,i,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,o=t._y,r=t._z,l=t._w,c=a+a,h=o+o,u=r+r,d=a*c,p=a*h,g=a*u,_=o*h,m=o*u,f=r*u,v=l*c,b=l*h,y=l*u,w=i.x,C=i.y,T=i.z;return s[0]=(1-(_+f))*w,s[1]=(p+y)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(d+f))*C,s[6]=(m+v)*C,s[7]=0,s[8]=(g+b)*T,s[9]=(m-v)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length();const o=Wi.set(s[4],s[5],s[6]).length(),r=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),vn.copy(this);const c=1/a,h=1/o,u=1/r;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),i.x=a,i.y=o,i.z=r,this}makePerspective(e,t,i,s,a,o,r=Ln,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(l)g=a/(o-a),_=o*a/(o-a);else if(r===Ln)g=-(o+a)/(o-a),_=-2*o*a/(o-a);else if(r===cr)g=-o/(o-a),_=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,o,r=Ln,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(l)g=1/(o-a),_=o/(o-a);else if(r===Ln)g=-2/(o-a),_=-(o+a)/(o-a);else if(r===cr)g=-1/(o-a),_=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Wi=new R,vn=new ot,kf=new R(0,0,0),Gf=new R(1,1,1),si=new R,wa=new R,sn=new R,Lc=new ot,Uc=new Ni;class On{constructor(e=0,t=0,i=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const Nc=new R,Xi=new Ni,Hn=new ot,Ca=new R,Ns=new R,Vf=new R,Qf=new Ni,Bc=new R(1,0,0),Fc=new R(0,1,0),Oc=new R(0,0,1),zc={type:"added"},Wf={type:"removed"},qi={type:"childadded",child:null},jr={type:"childremoved",child:null};class Ft extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new R,t=new On,i=new Ni,s=new R(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Le}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Nc.copy(e).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ca.copy(e):Ca.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ns,Ca,this.up):Hn.lookAt(Ca,Ns,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),qi.child=e,this.dispatchEvent(qi),qi.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wf),jr.child=e,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(e.materials,this.material[l]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(e.animations,l))}}if(t){const r=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new R(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new R,Vn=new R,Zr=new R,Qn=new R,Yi=new R,ji=new R,kc=new R,Kr=new R,Jr=new R,$r=new R,eo=new mt,to=new mt,no=new mt;class pn{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Mn.subVectors(e,t),s.cross(Mn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Mn.subVectors(s,t),Vn.subVectors(i,t),Zr.subVectors(e,t);const o=Mn.dot(Mn),r=Mn.dot(Vn),l=Mn.dot(Zr),c=Vn.dot(Vn),h=Vn.dot(Zr),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(c*l-r*h)*d,g=(o*h-r*l)*d;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,i,s,a,o,r,l){return this.getBarycoord(e,t,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(r,Qn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,o){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,i),no.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(eo,a.x),o.addScaledVector(to,a.y),o.addScaledVector(no,a.z),o}static isFrontFacing(e,t,i,s){return Mn.subVectors(i,t),Vn.subVectors(e,t),Mn.cross(Vn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let o,r;Yi.subVectors(s,i),ji.subVectors(a,i),Kr.subVectors(e,i);const l=Yi.dot(Kr),c=ji.dot(Kr);if(l<=0&&c<=0)return t.copy(i);Jr.subVectors(e,s);const h=Yi.dot(Jr),u=ji.dot(Jr);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Yi,o);$r.subVectors(e,a);const p=Yi.dot($r),g=ji.dot($r);if(g>=0&&p<=g)return t.copy(a);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(i).addScaledVector(ji,r);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return kc.subVectors(a,s),r=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(kc,r);const f=1/(m+_+d);return o=_*f,r=d*f,t.copy(i).addScaledVector(Yi,o).addScaledVector(ji,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Xl(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=io(o,a,e+1/3),this.g=io(o,a,e),this.b=io(o,a,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=bu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Qe.workingToColorSpace(zt.copy(this),e),Math.round(Ge(zt.r*255,0,255))*65536+Math.round(Ge(zt.g*255,0,255))*256+Math.round(Ge(zt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(zt.copy(this),t);const i=zt.r,s=zt.g,a=zt.b,o=Math.max(i,s,a),r=Math.min(i,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Xt){Qe.workingToColorSpace(zt.copy(this),e);const t=zt.r,i=zt.g,s=zt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Ta);const i=ea(ai.h,Ta.h,t),s=ea(ai.s,Ta.s,t),a=ea(ai.l,Ta.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ue;Ue.NAMES=bu;let Xf=0;class gi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=fs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Ro,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Io&&(i.blendSrc=this.blendSrc),this.blendDst!==Ro&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ts extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new R,Ia=new Ee;let qf=0;class wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xl,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array),s=Je(s,this.array),a=Je(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xl&&(e.usage=this.usage),e}}class yu extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Eu extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Yf=0;const un=new ot,so=new Ft,Zi=new R,an=new da,Bs=new da,It=new R;class At extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vu(e)?Eu:yu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Le().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];an.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const r=t[a];Bs.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(an.min,Bs.min),an.expandByPoint(It),It.addVectors(an.max,Bs.max),an.expandByPoint(It)):(an.expandByPoint(Bs.min),an.expandByPoint(Bs.max))}an.getCenter(i);let s=0;for(let a=0,o=e.count;a<o;a++)It.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(It));if(t)for(let a=0,o=t.length;a<o;a++){const r=t[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)It.fromBufferAttribute(r,c),l&&(Zi.fromBufferAttribute(e,c),It.add(Zi)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let N=0;N<i.count;N++)r[N]=new R,l[N]=new R;const c=new R,h=new R,u=new R,d=new Ee,p=new Ee,g=new Ee,_=new R,m=new R;function f(N,x,S){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),d.fromBufferAttribute(a,N),p.fromBufferAttribute(a,x),g.fromBufferAttribute(a,S),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),r[N].add(_),r[x].add(_),r[S].add(_),l[N].add(m),l[x].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,x=v.length;N<x;++N){const S=v[N],P=S.start,H=S.count;for(let G=P,j=P+H;G<j;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new R,y=new R,w=new R,C=new R;function T(N){w.fromBufferAttribute(s,N),C.copy(w);const x=r[N];b.copy(x),b.sub(w.multiplyScalar(w.dot(x))).normalize(),y.crossVectors(C,x);const P=y.dot(l[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,P)}for(let N=0,x=v.length;N<x;++N){const S=v[N],P=S.start,H=S.count;for(let G=P,j=P+H;G<j;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new R,a=new R,o=new R,r=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?p=l[_]*r.data.stride+r.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new wn(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=e(l,i);t.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new ot,Si=new pa,Ra=new fa,Hc=new R,Pa=new R,Da=new R,La=new R,ao=new R,Ua=new R,Vc=new R,Na=new R;class St extends Ft{constructor(e=new At,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(a&&r){Ua.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],u=a[l];h!==0&&(ao.fromBufferAttribute(u,e),o?Ua.addScaledVector(ao,h):Ua.addScaledVector(ao.sub(t),h))}t.add(Ua)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(a),Si.copy(e.ray).recast(e.near),!(Ra.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Ra,Hc)===null||Si.origin.distanceToSquared(Hc)>(e.far-e.near)**2))&&(Gc.copy(a).invert(),Si.copy(e.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){const C=r.getX(y),T=r.getX(y+1),N=r.getX(y+2);s=Ba(this,f,e,i,c,h,u,C,T,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(r.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=r.getX(m),b=r.getX(m+1),y=r.getX(m+2);s=Ba(this,o,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,w=b;y<w;y+=3){const C=y,T=y+1,N=y+2;s=Ba(this,f,e,i,c,h,u,C,T,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,b=m+1,y=m+2;s=Ba(this,o,e,i,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function jf(n,e,t,i,s,a,o,r){let l;if(e.side===jt?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,e.side===pi,r),l===null)return null;Na.copy(r),Na.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:n}}function Ba(n,e,t,i,s,a,o,r,l,c){n.getVertexPosition(r,Pa),n.getVertexPosition(l,Da),n.getVertexPosition(c,La);const h=jf(n,e,t,i,Pa,Da,La,Vc);if(h){const u=new R;pn.getBarycoord(Vc,Pa,Da,La,u),s&&(h.uv=pn.getInterpolatedAttribute(s,r,l,c,u,new Ee)),a&&(h.uv1=pn.getInterpolatedAttribute(a,r,l,c,u,new Ee)),o&&(h.normal=pn.getInterpolatedAttribute(o,r,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new R,materialIndex:0};pn.getNormal(Pa,Da,La,d.normal),h.face=d,h.barycoord=u}return h}class ma extends At{constructor(e=1,t=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,a,0),g("z","y","x",1,-1,i,t,-e,o,a,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(_,m,f,v,b,y,w,C,T,N,x){const S=y/T,P=w/N,H=y/2,G=w/2,j=C/2,X=T+1,Q=N+1;let k=0,J=0;const de=new R;for(let le=0;le<Q;le++){const fe=le*P-G;for(let ze=0;ze<X;ze++){const Be=ze*S-H;de[_]=Be*v,de[m]=fe*b,de[f]=j,c.push(de.x,de.y,de.z),de[_]=0,de[m]=0,de[f]=C>0?1:-1,h.push(de.x,de.y,de.z),u.push(ze/T),u.push(1-le/N),k+=1}}for(let le=0;le<N;le++)for(let fe=0;fe<T;fe++){const ze=d+fe+X*le,Be=d+fe+X*(le+1),ut=d+(fe+1)+X*(le+1),lt=d+(fe+1)+X*le;l.push(ze,Be,lt),l.push(Be,ut,lt),J+=6}r.addGroup(p,J,x),p+=J,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const s in i)e[s]=i[s]}return e}function Zf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Kf={clone:ys,merge:Wt};var Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Cu extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new R,Qc=new Ee,Wc=new Ee;class rn extends Cu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Qc,Wc),t.subVectors(Wc,Qc)}setViewOffset(e,t,i,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ki=-90,Ji=1;class ep extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ki,Ji,e,t);s.layers=this.layers,this.add(s);const a=new rn(Ki,Ji,e,t);a.layers=this.layers,this.add(a);const o=new rn(Ki,Ji,e,t);o.layers=this.layers,this.add(o);const r=new rn(Ki,Ji,e,t);r.layers=this.layers,this.add(r);const l=new rn(Ki,Ji,e,t);l.layers=this.layers,this.add(l);const c=new rn(Ki,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,o,r,l]=t;for(const c of t)this.remove(c);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Tu extends Bt{constructor(e=[],t=Ui,i,s,a,o,r,l,c,h){super(e,t,i,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Iu extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ma(5,5,5),a=new An({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Yn});a.uniforms.tEquirect.value=t;const o=new St(s,a),r=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Pt),new ep(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(a)}}class hi extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tp={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class jl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class np extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ip{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new R;class ur{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Je(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),i=Je(i,this.array),s=Je(s,this.array),a=Je(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Er extends gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const Fs=new R,es=new R,ts=new R,ns=new Ee,Os=new Ee,Ru=new ot,Fa=new R,zs=new R,Oa=new R,Xc=new Ee,oo=new Ee,qc=new Ee;class Zl extends Ft{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ip(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new ur(i,3,0,!1)),$i.setAttribute("uv",new ur(i,2,3,!1))}this.geometry=$i,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ts.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const o=this.center;za(Fa.set(-.5,-.5,0),ts,o,es,s,a),za(zs.set(.5,-.5,0),ts,o,es,s,a),za(Oa.set(.5,.5,0),ts,o,es,s,a),Xc.set(0,0),oo.set(1,0),qc.set(1,1);let r=e.ray.intersectTriangle(Fa,zs,Oa,!1,Fs);if(r===null&&(za(zs.set(-.5,.5,0),ts,o,es,s,a),oo.set(0,1),r=e.ray.intersectTriangle(Fa,Oa,zs,!1,Fs),r===null))return;const l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:pn.getInterpolation(Fs,Fa,zs,Oa,Xc,oo,qc,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function za(n,e,t,i,s,a){ns.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Os.x=a*ns.x-s*ns.y,Os.y=s*ns.x+a*ns.y):Os.copy(ns),n.copy(e),n.x+=Os.x,n.y+=Os.y,n.applyMatrix4(Ru)}class Kl extends Bt{constructor(e=null,t=1,i=1,s,a,o,r,l,c=Ut,h=Ut,u,d){super(null,o,r,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lo=new R,sp=new R,ap=new Le;class oi{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=lo.subVectors(i,t).cross(sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(lo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ap.getNormalMatrix(e),s=this.coplanarPoint(lo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new fa,rp=new Ee(.5,.5),ka=new R;class Jl{constructor(e=new oi,t=new oi,i=new oi,s=new oi,a=new oi,o=new oi){this.planes=[e,t,i,s,a,o]}set(e,t,i,s,a,o){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln,i=!1){const s=this.planes,a=e.elements,o=a[0],r=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],p=a[7],g=a[8],_=a[9],m=a[10],f=a[11],v=a[12],b=a[13],y=a[14],w=a[15];if(s[0].setComponents(c-o,p-h,f-g,w-v).normalize(),s[1].setComponents(c+o,p+h,f+g,w+v).normalize(),s[2].setComponents(c+r,p+u,f+_,w+b).normalize(),s[3].setComponents(c-r,p-u,f-_,w-b).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,w-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,w-y).normalize(),t===Ln)s[5].setComponents(c+l,p+d,f+m,w+y).normalize();else if(t===cr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);const t=rp.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pu extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dr=new R,fr=new R,Yc=new ot,ks=new pa,Ga=new fa,co=new R,jc=new R;class Du extends Ft{constructor(e=new At,t=new Pu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)dr.fromBufferAttribute(t,s-1),fr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dr.distanceTo(fr);e.setAttribute("lineDistance",new ht(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=a,e.ray.intersectsSphere(Ga)===!1)return;Yc.copy(s).invert(),ks.copy(e.ray).applyMatrix4(Yc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),v=h.getX(_+1),b=Ha(this,e,ks,l,f,v,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Ha(this,e,ks,l,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=Ha(this,e,ks,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Ha(this,e,ks,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ha(n,e,t,i,s,a,o){const r=n.geometry.attributes.position;if(dr.fromBufferAttribute(r,s),fr.fromBufferAttribute(r,a),t.distanceSqToSegment(dr,fr,co,jc)>i)return;co.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(co);if(!(c<e.near||c>e.far))return{distance:c,point:jc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Zc=new R,Kc=new R;class op extends Du{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Zc.fromBufferAttribute(t,s),Kc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zc.distanceTo(Kc);e.setAttribute("lineDistance",new ht(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lp extends Du{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wr extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jc=new ot,vl=new pa,Va=new fa,Qa=new R;class $l extends Ft{constructor(e=new At,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Va.radius+=a,e.ray.intersectsSphere(Va)===!1)return;Jc.copy(s).invert(),vl.copy(e.ray).applyMatrix4(Jc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);Qa.fromBufferAttribute(u,m),$c(Qa,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Qa.fromBufferAttribute(u,g),$c(Qa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function $c(n,e,t,i,s,a,o){const r=vl.distanceSqToPoint(n);if(r<t){const l=new R;vl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Lu extends Bt{constructor(e,t,i,s,a,o,r,l,c){super(e,t,i,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oa extends Bt{constructor(e,t,i=Fn,s,a,o,r=Ut,l=Ut,c,h=ei,u=1){if(h!==ei&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,o,r,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ql(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class cp extends oa{constructor(e,t=Fn,i=Ui,s,a,o=Ut,r=Ut,l,c=ei){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,o,r,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Uu extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ec extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],o=[];r(s),c(i),h(),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(a.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(v){const b=new R,y=new R,w=new R;for(let C=0;C<t.length;C+=3)p(t[C+0],b),p(t[C+1],y),p(t[C+2],w),l(b,y,w,v)}function l(v,b,y,w){const C=w+1,T=[];for(let N=0;N<=C;N++){T[N]=[];const x=v.clone().lerp(y,N/C),S=b.clone().lerp(y,N/C),P=C-N;for(let H=0;H<=P;H++)H===0&&N===C?T[N][H]=x:T[N][H]=x.clone().lerp(S,H/P)}for(let N=0;N<C;N++)for(let x=0;x<2*(C-N)-1;x++){const S=Math.floor(x/2);x%2===0?(d(T[N][S+1]),d(T[N+1][S]),d(T[N][S])):(d(T[N][S+1]),d(T[N+1][S+1]),d(T[N+1][S]))}}function c(v){const b=new R;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(v),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function h(){const v=new R;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];const y=m(v)/2/Math.PI+.5,w=f(v)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const b=o[v+0],y=o[v+2],w=o[v+4],C=Math.max(b,y,w),T=Math.min(b,y,w);C>.9&&T<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function p(v,b){const y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){const v=new R,b=new R,y=new R,w=new R,C=new Ee,T=new Ee,N=new Ee;for(let x=0,S=0;x<a.length;x+=9,S+=6){v.set(a[x+0],a[x+1],a[x+2]),b.set(a[x+3],a[x+4],a[x+5]),y.set(a[x+6],a[x+7],a[x+8]),C.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),N.set(o[S+4],o[S+5]),w.copy(v).add(b).add(y).divideScalar(3);const P=m(w);_(C,S+0,v,P),_(T,S+2,b,P),_(N,S+4,y,P)}}function _(v,b,y,w){w<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.vertices,e.indices,e.radius,e.detail)}}class Cr extends ec{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cr(e.radius,e.detail)}}class Tr extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,o=t/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,u=e/r,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*d-o;for(let b=0;b<c;b++){const y=b*u-a;g.push(y,-v,0),_.push(0,0,1),m.push(b/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<r;v++){const b=v+c*f,y=v+c*(f+1),w=v+1+c*(f+1),C=v+1+c*f;p.push(b,y,C),p.push(y,w,C)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Is extends At{constructor(e=.5,t=1,i=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const r=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,p=new R,g=new Ee;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const f=a+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let f=0;f<i;f++){const v=f+m,b=v,y=v+i+1,w=v+i+2,C=v+1;r.push(b,y,C),r.push(y,w,C)}}this.setIndex(r),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ga extends At{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],u=new R,d=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const v=[],b=f/i;let y=0;f===0&&o===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const C=w/t;u.x=-e*Math.cos(s+C*a)*Math.sin(o+b*r),u.y=e*Math.cos(o+b*r),u.z=e*Math.sin(s+C*a)*Math.sin(o+b*r),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+y,1-b),v.push(c++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){const b=h[f][v+1],y=h[f][v],w=h[f+1][v],C=h[f+1][v+1];(f!==0||o>0)&&p.push(b,y,C),(f!==i-1||l<Math.PI)&&p.push(y,w,C)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hp extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pr extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class up extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dp extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ho={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class fp{constructor(e,t,i){const s=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const pp=new fp;class tc{constructor(e){this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}tc.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class mp extends tc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=ho.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0);else{let u=is.get(o);u===void 0&&(u=[],is.set(o,u)),u.push({onLoad:t,onError:s})}return o}const r=sa("img");function l(){h(),t&&t(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}is.delete(this),a.manager.itemEnd(e)}function c(u){h(),s&&s(u),ho.remove(`image:${e}`);const d=is.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(u)}is.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),ho.add(`image:${e}`,r),a.manager.itemStart(e),r.src=e,r}}class gp extends tc{constructor(e){super(e)}load(e,t,i,s){const a=new Bt,o=new mp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(r){a.image=r,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class Nu extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const uo=new ot,eh=new R,th=new R;class Ap{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),uo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _p extends Ap{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}}class xp extends Nu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _p}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bu extends Cu{constructor(e=-1,t=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,o=i+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vp extends Nu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Mp extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const nh=new ot;class Sp{constructor(e,t,i=0,s=1/0){this.ray=new pa(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(e,t=!0,i=[]){return Ml(e,this,i,t),i.sort(ih),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Ml(e[s],this,i,t);return i.sort(ih),i}}function ih(n,e){return n.distance-e.distance}function Ml(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let o=0,r=a.length;o<r;o++)Ml(a[o],e,t,!0)}}class sh{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class bp extends Fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ie("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ah(n,e,t,i){const s=yp(i);switch(t){case gu:return n*e;case _u:return n*e/s.components*s.byteLength;case Gl:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case Hl:return n*e*2/s.components*s.byteLength;case Au:return n*e*3/s.components*s.byteLength;case cn:return n*e*4/s.components*s.byteLength;case Vl:return n*e*4/s.components*s.byteLength;case tr:case nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ir:case sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Qo:return Math.max(n,16)*Math.max(e,8)/4;case Go:case Vo:return Math.max(n,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Zo:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case fl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yp(n){switch(n){case on:case du:return{byteLength:1,components:1};case na:case fu:case $n:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case Fn:case Ol:case Dn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);function Fu(){let n=null,e=!1,t=null,i=null;function s(a,o){t(a,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Ep(n){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(n.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,i0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:wp,alphahash_pars_fragment:Cp,alphamap_fragment:Tp,alphamap_pars_fragment:Ip,alphatest_fragment:Rp,alphatest_pars_fragment:Pp,aomap_fragment:Dp,aomap_pars_fragment:Lp,batching_pars_vertex:Up,batching_vertex:Np,begin_vertex:Bp,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Qp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:jp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:Jp,displacementmap_vertex:$p,emissivemap_fragment:em,emissivemap_pars_fragment:tm,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:sm,envmap_common_pars_fragment:am,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:dm,gradientmap_pars_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:Am,lights_toon_fragment:xm,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:ym,lights_fragment_begin:Em,lights_fragment_maps:wm,lights_fragment_end:Cm,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Dm,map_pars_fragment:Lm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Gm,morphtarget_vertex:Hm,normal_fragment_begin:Vm,normal_fragment_maps:Qm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Jm,opaque_fragment:$m,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:Ag,tonemapping_pars_fragment:_g,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:bg,worldpos_vertex:yg,background_vert:Eg,background_frag:wg,backgroundCube_vert:Cg,backgroundCube_frag:Tg,cube_vert:Ig,cube_frag:Rg,depth_vert:Pg,depth_frag:Dg,distance_vert:Lg,distance_frag:Ug,equirect_vert:Ng,equirect_frag:Bg,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:zg,meshbasic_frag:kg,meshlambert_vert:Gg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Qg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:jg,meshphysical_frag:Zg,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:$g,points_frag:e0,shadow_vert:t0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},ce={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Pn={basic:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Wt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Wt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Wt([ce.points,ce.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Wt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Wt([ce.common,ce.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Wt([ce.sprite,ce.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Wt([ce.common,ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Wt([ce.lights,ce.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Pn.physical={uniforms:Wt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const Wa={r:0,b:0,g:0},yi=new On,a0=new ot;function r0(n,e,t,i,s,a,o){const r=new Ue(0);let l=a===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1;const w=g(b);w===null?f(r,l):w&&w.isColor&&(f(w,1),y=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===yr)?(h===void 0&&(h=new St(new ma(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:ys(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(yi)),h.material.toneMapped=Qe.getTransfer(w.colorSpace)!==Ke,(u!==w||d!==w.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new St(new Tr(2,2),new An({name:"BackgroundMaterial",uniforms:ys(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(w.colorSpace)!==Ke,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,y){b.getRGB(Wa,wu(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,y=1){r.set(b),l=y,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(r,l)},render:_,addToRenderList:m,dispose:v}}function o0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,o=!1;function r(S,P,H,G,j){let X=!1;const Q=u(G,H,P);a!==Q&&(a=Q,c(a.object)),X=p(S,G,H,j),X&&g(S,G,H,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(S,P,H,G),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,P,H){const G=H.wireframe===!0;let j=i[S.id];j===void 0&&(j={},i[S.id]=j);let X=j[P.id];X===void 0&&(X={},j[P.id]=X);let Q=X[G];return Q===void 0&&(Q=d(l()),X[G]=Q),Q}function d(S){const P=[],H=[],G=[];for(let j=0;j<t;j++)P[j]=0,H[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:G,object:S,attributes:{},index:null}}function p(S,P,H,G){const j=a.attributes,X=P.attributes;let Q=0;const k=H.getAttributes();for(const J in k)if(k[J].location>=0){const le=j[J];let fe=X[J];if(fe===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),le===void 0||le.attribute!==fe||fe&&le.data!==fe.data)return!0;Q++}return a.attributesNum!==Q||a.index!==G}function g(S,P,H,G){const j={},X=P.attributes;let Q=0;const k=H.getAttributes();for(const J in k)if(k[J].location>=0){let le=X[J];le===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(le=S.instanceColor));const fe={};fe.attribute=le,le&&le.data&&(fe.data=le.data),j[J]=fe,Q++}a.attributes=j,a.attributesNum=Q,a.index=G}function _(){const S=a.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const H=a.newAttributes,G=a.enabledAttributes,j=a.attributeDivisors;H[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),j[S]!==P&&(n.vertexAttribDivisor(S,P),j[S]=P)}function v(){const S=a.newAttributes,P=a.enabledAttributes;for(let H=0,G=P.length;H<G;H++)P[H]!==S[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function b(S,P,H,G,j,X,Q){Q===!0?n.vertexAttribIPointer(S,P,H,j,X):n.vertexAttribPointer(S,P,H,G,j,X)}function y(S,P,H,G){_();const j=G.attributes,X=H.getAttributes(),Q=P.defaultAttributeValues;for(const k in X){const J=X[k];if(J.location>=0){let de=j[k];if(de===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){const le=de.normalized,fe=de.itemSize,ze=e.get(de);if(ze===void 0)continue;const Be=ze.buffer,ut=ze.type,lt=ze.bytesPerElement,Y=ut===n.INT||ut===n.UNSIGNED_INT||de.gpuType===Ol;if(de.isInterleavedBufferAttribute){const $=de.data,ge=$.stride,De=de.offset;if($.isInstancedInterleavedBuffer){for(let xe=0;xe<J.locationSize;xe++)f(J.location+xe,$.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<J.locationSize;xe++)m(J.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let xe=0;xe<J.locationSize;xe++)b(J.location+xe,fe/J.locationSize,ut,le,ge*lt,(De+fe/J.locationSize*xe)*lt,Y)}else{if(de.isInstancedBufferAttribute){for(let $=0;$<J.locationSize;$++)f(J.location+$,de.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let $=0;$<J.locationSize;$++)m(J.location+$);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let $=0;$<J.locationSize;$++)b(J.location+$,fe/J.locationSize,ut,le,fe*lt,fe/J.locationSize*$*lt,Y)}}else if(Q!==void 0){const le=Q[k];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(J.location,le);break;case 3:n.vertexAttrib3fv(J.location,le);break;case 4:n.vertexAttrib4fv(J.location,le);break;default:n.vertexAttrib1fv(J.location,le)}}}}v()}function w(){N();for(const S in i){const P=i[S];for(const H in P){const G=P[H];for(const j in G)h(G[j].object),delete G[j];delete P[H]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const H in P){const G=P[H];for(const j in G)h(G[j].object),delete G[j];delete P[H]}delete i[S.id]}function T(S){for(const P in i){const H=i[P];if(H[S.id]===void 0)continue;const G=H[S.id];for(const j in G)h(G[j].object),delete G[j];delete H[S.id]}}function N(){x(),o=!0,a!==s&&(a=s,c(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:N,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function l0(n,e,t){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function r(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function c0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==cn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const N=T===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==on&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!N)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:C}}function h0(n){const e=this;let t=null,i=0,s=!1,a=!1;const o=new oi,r=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const v=a?0:i,b=v*4;let y=f.clippingState||null;l.value=y,y=h(g,d,b,p);for(let w=0;w!==b;++w)y[w]=t[w];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;r.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(v,r),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function u0(n){let e=new WeakMap;function t(o,r){return r===Oo?o.mapping=Ui:r===zo&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Oo||r===zo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Iu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}const ui=4,rh=[.125,.215,.35,.446,.526,.582],Ci=20,d0=256,Gs=new Bu,oh=new Ue;let fo=null,po=0,mo=0,go=!1;const f0=new R;class lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:o=256,position:r=f0}=a;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,r),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:$n,format:cn,colorSpace:bs,depthBuffer:!1},s=ch(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ch(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=p0(a)),this._blurMaterial=g0(a,e,t),this._ggxMaterial=m0(a,e,t)}return s}_compileMaterial(e){const t=new St(new At,e);this._renderer.compile(t,Gs)}_sceneToCubeUV(e,t,i,s,a){const l=new rn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(oh),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new St(new ma,new Ts({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let f=!1;const v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,f=!0):(m.color.copy(oh),f=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const w=this._cubeSize;ss(s,y*w,b>2?w:0,w,w),u.setRenderTarget(s),f&&u.render(_,l),u.render(e,l)}u.toneMapping=p,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ui||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const a=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const r=a.uniforms;r.envMap.value=e;const l=this._cubeSize;ss(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Gs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,r=this._lodMeshes[i];r.material=o;const l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,p=u*d,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-ui?i-g+ui:0),f=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,ss(a,m,f,3*_,2*_),s.setRenderTarget(a),s.render(r,Gs),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=g-i,ss(e,m,f,3*_,2*_),s.setRenderTarget(e),s.render(r,Gs)}_blur(e,t,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",a),this._halfBlur(o,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&He("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=c;const d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ci-1),_=a/g,m=isFinite(a)?1+Math.floor(h*_):Ci;m>Ci&&Ie(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const f=[];let v=0;for(let T=0;T<Ci;++T){const N=T/_,x=Math.exp(-N*N/2);f.push(x),T===0?v+=x:T<m&&(v+=2*x)}for(let T=0;T<f.length;T++)f[T]=f[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const y=this._sizeLods[s],w=3*y*(s>b-ui?s-b+ui:0),C=4*(this._cubeSize-y);ss(t,w,C,3*y,2*y),l.setRenderTarget(t),l.render(u,Gs)}}function p0(n){const e=[],t=[],i=[];let s=n;const a=n-ui+1+rh.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>n-ui?l=rh[o-n+ui-1]:o===0&&(l=0),t.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){const T=C%3*2/3-1,N=C>2?0:-1,x=[T,N,0,T+2/3,N,0,T+2/3,N+1,0,T,N,0,T+2/3,N+1,0,T,N+1,0];v.set(x,_*g*C),b.set(d,m*g*C);const S=[C,C,C,C,C,C];y.set(S,f*g*C)}const w=new At;w.setAttribute("position",new wn(v,_)),w.setAttribute("uv",new wn(b,m)),w.setAttribute("faceIndex",new wn(y,f)),i.push(new St(w,null)),s>ui&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function ch(n,e,t){const i=new Nn(n,e,t);return i.texture.mapping=yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ss(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function m0(n,e,t){return new An({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:d0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ir(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function g0(n,e,t){const i=new Float32Array(Ci),s=new R(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function hh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function uh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ir(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function A0(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===Oo||l===zo,h=l===Ui||l===vs;if(c||h){let u=e.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return t===null&&(t=new lh(n)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new lh(n)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function _0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&aa("WebGLRenderer: "+i+" extension not supported."),s}}}function x0(n,e,t,i){const s={},a=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let b=0,y=v.length;b<y;b+=3){const w=v[b+0],C=v[b+1],T=v[b+2];d.push(w,C,C,T,T,w)}}else if(g!==void 0){const v=g.array;_=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){const w=b+0,C=b+1,T=b+2;d.push(w,C,C,T,T,w)}}else return;const m=new(vu(d)?Eu:yu)(d,1);m.version=_;const f=a.get(u);f&&e.remove(f),a.set(u,m)}function h(u){const d=a.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function v0(n,e,t){let i;function s(d){i=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,a,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,a,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];t.update(f,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function M0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=r*(a/3);break;case n.LINES:t.lines+=r*(a/2);break;case n.LINE_STRIP:t.lines+=r*(a-1);break;case n.LINE_LOOP:t.lines+=r*a;break;case n.POINTS:t.points+=r*a;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function S0(n,e,t){const i=new WeakMap,s=new mt;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==u){let S=function(){N.dispose(),i.delete(r),r.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let w=r.attributes.position.count*y,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*C*4*u),N=new Su(T,w,C,u);N.type=Dn,N.needsUpdate=!0;const x=y*4;for(let P=0;P<u;P++){const H=f[P],G=v[P],j=b[P],X=w*C*4*P;for(let Q=0;Q<H.count;Q++){const k=Q*x;g===!0&&(s.fromBufferAttribute(H,Q),T[X+k+0]=s.x,T[X+k+1]=s.y,T[X+k+2]=s.z,T[X+k+3]=0),_===!0&&(s.fromBufferAttribute(G,Q),T[X+k+4]=s.x,T[X+k+5]=s.y,T[X+k+6]=s.z,T[X+k+7]=0),m===!0&&(s.fromBufferAttribute(j,Q),T[X+k+8]=s.x,T[X+k+9]=s.y,T[X+k+10]=s.z,T[X+k+11]=j.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Ee(w,C)},i.set(r,d),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function b0(n,e,t,i){let s=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const y0={[au]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[ou]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[hu]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function E0(n,e,t,i,s){const a=new Nn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),o=new Nn(e,t,{type:$n,depthBuffer:!1,stencilBuffer:!1}),r=new At;r.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),r.setAttribute("uv",new ht([0,2,0,0,2,0],2));const l=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new St(r,l),h=new Bu(-1,1,1,-1,0,1);let u=null,d=null,p=!1,g,_=null,m=[],f=!1;this.setSize=function(v,b){a.setSize(v,b),o.setSize(v,b);for(let y=0;y<m.length;y++){const w=m[y];w.setSize&&w.setSize(v,b)}},this.setEffects=function(v){m=v,f=m.length>0&&m[0].isRenderPass===!0;const b=a.width,y=a.height;for(let w=0;w<m.length;w++){const C=m[w];C.setSize&&C.setSize(b,y)}},this.begin=function(v,b){if(p||v.toneMapping===Un&&m.length===0)return!1;if(_=b,b!==null){const y=b.width,w=b.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return f===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Un,!0},this.hasRenderPass=function(){return f},this.end=function(v,b){v.toneMapping=g,p=!0;let y=a,w=o;for(let C=0;C<m.length;C++){const T=m[C];if(T.enabled!==!1&&(T.render(v,w,y,b),T.needsSwap!==!1)){const N=y;y=w,w=N}}if(u!==v.outputColorSpace||d!==v.toneMapping){u=v.outputColorSpace,d=v.toneMapping,l.defines={},Qe.getTransfer(u)===Ke&&(l.defines.SRGB_TRANSFER="");const C=y0[d];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(_),v.render(c,h),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o.dispose(),r.dispose(),l.dispose()}}const Ou=new Bt,Sl=new oa(1,1),zu=new Su,ku=new Of,Gu=new Tu,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function Rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=dh[s];if(a===void 0&&(a=new Float32Array(s),dh[s]=a),e!==0){i.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,n[o].toArray(a,r)}return a}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rr(n,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function T0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function I0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function R0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,i))return;gh.set(i),n.uniformMatrix2fv(this.addr,!1,gh),Ct(t,i)}}function P0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,i))return;mh.set(i),n.uniformMatrix3fv(this.addr,!1,mh),Ct(t,i)}}function D0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,i))return;ph.set(i),n.uniformMatrix4fv(this.addr,!1,ph),Ct(t,i)}}function L0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function N0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function F0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function G0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Sl.compareFunction=t.isReversedDepthBuffer()?Wl:Ql,a=Sl):a=Ou,t.setTexture2D(e||a,s)}function H0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ku,s)}function V0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gu,s)}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zu,s)}function W0(n){switch(n){case 5126:return w0;case 35664:return C0;case 35665:return T0;case 35666:return I0;case 35674:return R0;case 35675:return P0;case 35676:return D0;case 5124:case 35670:return L0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return B0;case 5125:return F0;case 36294:return O0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return Q0}}function X0(n,e){n.uniform1fv(this.addr,e)}function q0(n,e){const t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Y0(n,e){const t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function j0(n,e){const t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function Z0(n,e){const t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K0(n,e){const t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J0(n,e){const t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $0(n,e){n.uniform1iv(this.addr,e)}function eA(n,e){n.uniform2iv(this.addr,e)}function tA(n,e){n.uniform3iv(this.addr,e)}function nA(n,e){n.uniform4iv(this.addr,e)}function iA(n,e){n.uniform1uiv(this.addr,e)}function sA(n,e){n.uniform2uiv(this.addr,e)}function aA(n,e){n.uniform3uiv(this.addr,e)}function rA(n,e){n.uniform4uiv(this.addr,e)}function oA(n,e,t){const i=this.cache,s=e.length,a=Rr(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Ct(i,a));let o;this.type===n.SAMPLER_2D_SHADOW?o=Sl:o=Ou;for(let r=0;r!==s;++r)t.setTexture2D(e[r]||o,a[r])}function lA(n,e,t){const i=this.cache,s=e.length,a=Rr(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ku,a[o])}function cA(n,e,t){const i=this.cache,s=e.length,a=Rr(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gu,a[o])}function hA(n,e,t){const i=this.cache,s=e.length,a=Rr(t,s);wt(i,a)||(n.uniform1iv(this.addr,a),Ct(i,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zu,a[o])}function uA(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return j0;case 35674:return Z0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return $0;case 35667:case 35671:return eA;case 35668:case 35672:return tA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return sA;case 36295:return aA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return hA}}class dA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}}class fA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uA(t.type)}}class pA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(e,t[r.id],i)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function Ah(n,e){n.seq.push(e),n.map[e.id]=e}function mA(n,e,t){const i=n.name,s=i.length;for(Ao.lastIndex=0;;){const a=Ao.exec(i),o=Ao.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Ah(t,c===void 0?new dA(r,n,e):new fA(r,n,e));break}else{let u=t.map[r];u===void 0&&(u=new pA(r),Ah(t,u)),t=u}}}class ar{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),l=e.getUniformLocation(t,r.name);mA(r,l,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,o=t.length;a!==o;++a){const r=t[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function _h(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gA=37297;let AA=0;function _A(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}const xh=new Le;function xA(n){Qe._getMatrix(xh,Qe.workingColorSpace,n);const e=`mat3( ${xh.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case lr:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+_A(n.getShaderSource(e),r)}else return a}function vA(n,e){const t=xA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const MA={[au]:"Linear",[ru]:"Reinhard",[ou]:"Cineon",[Fl]:"ACESFilmic",[cu]:"AgX",[hu]:"Neutral",[lu]:"Custom"};function SA(n,e){const t=MA[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xa=new R;function bA(){Qe.getLuminanceCoefficients(Xa);const n=Xa.x.toFixed(4),e=Xa.y.toFixed(4),t=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function EA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),o=a.name;let r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:r}}return t}function Xs(n){return n!==""}function Mh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CA=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(CA,IA)}const TA=new Map;function IA(n,e){let t=Ne[e];if(t===void 0){const i=TA.get(e);if(i!==void 0)t=Ne[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const RA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(RA,PA)}function PA(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function yh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const DA={[er]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function LA(n){return DA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const UA={[Ui]:"ENVMAP_TYPE_CUBE",[vs]:"ENVMAP_TYPE_CUBE",[yr]:"ENVMAP_TYPE_CUBE_UV"};function NA(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":UA[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const BA={[vs]:"ENVMAP_MODE_REFRACTION"};function FA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const OA={[su]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function zA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":OA[n.combine]||"ENVMAP_BLENDING_NONE"}function kA(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function GA(n,e,t,i){const s=n.getContext(),a=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=LA(t),c=NA(t),h=FA(t),u=zA(t),d=kA(t),p=yA(t),g=EA(a),_=s.createProgram();let m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),f.length>0&&(f+=`
`)):(m=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),f=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Un?SA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,vA("linearToOutputTexel",t.outputColorSpace),bA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),o=bl(o),o=Mh(o,t),o=Sh(o,t),r=bl(r),r=Mh(r,t),r=Sh(r,t),o=bh(o),r=bh(r),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=v+m+o,y=v+f+r,w=_h(s,s.VERTEX_SHADER,b),C=_h(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(w)||"",j=s.getShaderInfoLog(C)||"",X=H.trim(),Q=G.trim(),k=j.trim();let J=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,C);else{const le=vh(s,w,"vertex"),fe=vh(s,C,"fragment");He("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+le+`
`+fe)}else X!==""?Ie("WebGLProgram: Program Info Log:",X):(Q===""||k==="")&&(de=!1);de&&(P.diagnostics={runnable:J,programLog:X,vertexShader:{log:Q,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(w),s.deleteShader(C),N=new ar(s,_),x=wA(s,_)}let N;this.getUniforms=function(){return N===void 0&&T(this),N};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,gA)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}let HA=0;class VA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new QA(e),t.set(e,i)),i}}class QA{constructor(e){this.id=HA++,this.code=e,this.usedTimes=0}}function WA(n,e,t,i,s,a,o){const r=new Yl,l=new VA,c=new Set,h=[],u=new Map,d=s.logarithmicDepthBuffer;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,H,G){const j=H.fog,X=G.geometry,Q=x.isMeshStandardMaterial?H.environment:null,k=(x.isMeshStandardMaterial?t:e).get(x.envMap||Q),J=k&&k.mapping===yr?k.image.height:null,de=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=le!==void 0?le.length:0;let ze=0;X.morphAttributes.position!==void 0&&(ze=1),X.morphAttributes.normal!==void 0&&(ze=2),X.morphAttributes.color!==void 0&&(ze=3);let Be,ut,lt,Y;if(de){const je=Pn[de];Be=je.vertexShader,ut=je.fragmentShader}else Be=x.vertexShader,ut=x.fragmentShader,l.update(x),lt=l.getVertexShaderID(x),Y=l.getFragmentShaderID(x);const $=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),De=G.isInstancedMesh===!0,xe=G.isBatchedMesh===!0,We=!!x.map,Tt=!!x.matcap,Ve=!!k,Ye=!!x.aoMap,tt=!!x.lightMap,Fe=!!x.bumpMap,_t=!!x.normalMap,I=!!x.displacementMap,xt=!!x.emissiveMap,qe=!!x.metalnessMap,st=!!x.roughnessMap,Me=x.anisotropy>0,E=x.clearcoat>0,A=x.dispersion>0,L=x.iridescence>0,W=x.sheen>0,K=x.transmission>0,V=Me&&!!x.anisotropyMap,be=E&&!!x.clearcoatMap,se=E&&!!x.clearcoatNormalMap,ve=E&&!!x.clearcoatRoughnessMap,Re=L&&!!x.iridescenceMap,te=L&&!!x.iridescenceThicknessMap,re=W&&!!x.sheenColorMap,_e=W&&!!x.sheenRoughnessMap,Se=!!x.specularMap,ae=!!x.specularColorMap,Oe=!!x.specularIntensityMap,D=K&&!!x.transmissionMap,ue=K&&!!x.thicknessMap,ne=!!x.gradientMap,pe=!!x.alphaMap,ee=x.alphaTest>0,Z=!!x.alphaHash,ie=!!x.extensions;let Pe=Un;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=n.toneMapping);const at={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:ut,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:xe,batchingColor:xe&&G._colorsTexture!==null,instancing:De,instancingColor:De&&G.instanceColor!==null,instancingMorph:De&&G.morphTexture!==null,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:bs,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:Tt,envMap:Ve,envMapMode:Ve&&k.mapping,envMapCubeUVHeight:J,aoMap:Ye,lightMap:tt,bumpMap:Fe,normalMap:_t,displacementMap:I,emissiveMap:xt,normalMapObjectSpace:_t&&x.normalMapType===lf,normalMapTangentSpace:_t&&x.normalMapType===xu,metalnessMap:qe,roughnessMap:st,anisotropy:Me,anisotropyMap:V,clearcoat:E,clearcoatMap:be,clearcoatNormalMap:se,clearcoatRoughnessMap:ve,dispersion:A,iridescence:L,iridescenceMap:Re,iridescenceThicknessMap:te,sheen:W,sheenColorMap:re,sheenRoughnessMap:_e,specularMap:Se,specularColorMap:ae,specularIntensityMap:Oe,transmission:K,transmissionMap:D,thicknessMap:ue,gradientMap:ne,opaque:x.transparent===!1&&x.blending===fs&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:ee,alphaHash:Z,combine:x.combine,mapUv:We&&_(x.map.channel),aoMapUv:Ye&&_(x.aoMap.channel),lightMapUv:tt&&_(x.lightMap.channel),bumpMapUv:Fe&&_(x.bumpMap.channel),normalMapUv:_t&&_(x.normalMap.channel),displacementMapUv:I&&_(x.displacementMap.channel),emissiveMapUv:xt&&_(x.emissiveMap.channel),metalnessMapUv:qe&&_(x.metalnessMap.channel),roughnessMapUv:st&&_(x.roughnessMap.channel),anisotropyMapUv:V&&_(x.anisotropyMap.channel),clearcoatMapUv:be&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:re&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(x.sheenRoughnessMap.channel),specularMapUv:Se&&_(x.specularMap.channel),specularColorMapUv:ae&&_(x.specularColorMap.channel),specularIntensityMapUv:Oe&&_(x.specularIntensityMap.channel),transmissionMapUv:D&&_(x.transmissionMap.channel),thicknessMapUv:ue&&_(x.thicknessMap.channel),alphaMapUv:pe&&_(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_t||Me),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(We||pe),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pe,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function f(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(v(S,x),b(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function b(x,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),x.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),x.push(r.mask)}function y(x){const S=g[x.type];let P;if(S){const H=Pn[S];P=Kf.clone(H.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new GA(n,S,x,a),h.push(P),u.set(S,P)),P}function C(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:w,releaseProgram:C,releaseShaderCache:T,programs:h,dispose:N}}function XA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function qA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Eh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wh(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function r(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||qA),i.length>1&&i.sort(d||Eh),s.length>1&&s.sort(d||Eh)}function h(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function YA(){let n=new WeakMap;function e(i,s){const a=n.get(i);let o;return a===void 0?(o=new wh,n.set(i,[o])):s>=a.length?(o=new wh,a.push(o)):o=a[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function ZA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let KA=0;function JA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $A(n){const e=new jA,t=ZA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,a=new ot,o=new ot;function r(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,b=0,y=0,w=0,C=0,T=0;c.sort(JA);for(let x=0,S=c.length;x<S;x++){const P=c[x],H=P.color,G=P.intensity,j=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(P.sh.coefficients[Q],G);T++}else if(P.isDirectionalLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,J=t.get(P);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=Q,p++}else if(P.isSpotLight){const Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(H).multiplyScalar(G),Q.distance=j,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,i.spot[_]=Q;const k=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,k.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=k.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=X,y++}_++}else if(P.isRectAreaLight){const Q=e.get(P);Q.color.copy(H).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Q,m++}else if(P.isPointLight){const Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){const k=P.shadow,J=t.get(P);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,J.shadowCameraNear=k.camera.near,J.shadowCameraFar=k.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=Q,g++}else if(P.isHemisphereLight){const Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[f]=Q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const N=i.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==v||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==w||N.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,N.directionalLength=p,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=v,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=w,N.numLightProbes=T,i.version=KA++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const b=c[f];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:i}}function Ch(n){const e=new $A(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function e_(n){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let r;return o===void 0?(r=new Ch(n),e.set(s,[r])):a>=o.length?(r=new Ch(n),o.push(r)):r=o[a],r}function i(){e=new WeakMap}return{get:t,dispose:i}}const t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,i_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],s_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Th=new ot,Hs=new R,_o=new R;function a_(n,e,t){let i=new Jl;const s=new Ee,a=new Ee,o=new mt,r=new up,l=new dp,c={},h=t.maxTextureSize,u={[pi]:jt,[jt]:pi,[fn]:fn},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:t_,fragmentShader:n_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let f=this.type;this.render=function(C,T,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;C.type===Od&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),C.type=er);const x=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Yn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const G=f!==this.type;G&&T.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(X=>X.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,X=C.length;j<X;j++){const Q=C[j],k=Q.shadow;if(k===void 0){Ie("WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const J=k.getFrameExtents();if(s.multiply(J),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/J.x),s.x=a.x*J.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/J.y),s.y=a.y*J.y,k.mapSize.y=a.y)),k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ws){if(Q.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Nn(s.x,s.y,{format:Ss,type:$n,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),k.map.texture.name=Q.name+".shadowMap",k.map.depthTexture=new oa(s.x,s.y,Dn),k.map.depthTexture.name=Q.name+".shadowMapDepth",k.map.depthTexture.format=ei,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut}else{Q.isPointLight?(k.map=new Iu(s.x),k.map.depthTexture=new cp(s.x,Fn)):(k.map=new Nn(s.x,s.y),k.map.depthTexture=new oa(s.x,s.y,Fn)),k.map.depthTexture.name=Q.name+".shadowMap",k.map.depthTexture.format=ei;const le=n.state.buffers.depth.getReversed();this.type===er?(k.map.depthTexture.compareFunction=le?Wl:Ql,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut)}k.camera.updateProjectionMatrix()}const de=k.map.isWebGLCubeRenderTarget?6:1;for(let le=0;le<de;le++){if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,le),n.clear();else{le===0&&(n.setRenderTarget(k.map),n.clear());const fe=k.getViewport(le);o.set(a.x*fe.x,a.y*fe.y,a.x*fe.z,a.y*fe.w),H.viewport(o)}if(Q.isPointLight){const fe=k.camera,ze=k.matrix,Be=Q.distance||fe.far;Be!==fe.far&&(fe.far=Be,fe.updateProjectionMatrix()),Hs.setFromMatrixPosition(Q.matrixWorld),fe.position.copy(Hs),_o.copy(fe.position),_o.add(i_[le]),fe.up.copy(s_[le]),fe.lookAt(_o),fe.updateMatrixWorld(),ze.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Th.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Th,fe.coordinateSystem,fe.reversedDepth)}else k.updateMatrices(Q);i=k.getFrustum(),y(T,N,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Ws&&v(k,N),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,P)};function v(C,T){const N=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Nn(s.x,s.y,{format:Ss,type:$n})),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,N,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,N,p,_,null)}function b(C,T,N,x){let S=null;const P=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)S=P;else if(S=N.isPointLight===!0?l:r,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const H=S.uuid,G=T.uuid;let j=c[H];j===void 0&&(j={},c[H]=j);let X=j[G];X===void 0&&(X=S.clone(),j[G]=X,T.addEventListener("dispose",w)),S=X}if(S.visible=T.visible,S.wireframe=T.wireframe,x===Ws?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=n.properties.get(S);H.light=N}return S}function y(C,T,N,x,S){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ws)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const G=e.update(C),j=C.material;if(Array.isArray(j)){const X=G.groups;for(let Q=0,k=X.length;Q<k;Q++){const J=X[Q],de=j[J.materialIndex];if(de&&de.visible){const le=b(C,de,x,S);C.onBeforeShadow(n,C,T,N,G,le,J),n.renderBufferDirect(N,null,G,le,C,J),C.onAfterShadow(n,C,T,N,G,le,J)}}}else if(j.visible){const X=b(C,j,x,S);C.onBeforeShadow(n,C,T,N,G,X,null),n.renderBufferDirect(N,null,G,X,C,null),C.onAfterShadow(n,C,T,N,G,X,null)}}const H=C.children;for(let G=0,j=H.length;G<j;G++)y(H[G],T,N,x,S)}function w(C){C.target.removeEventListener("dispose",w);for(const N in c){const x=c[N],S=C.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}const r_={[Po]:Do,[Lo]:Bo,[Uo]:Fo,[xs]:No,[Do]:Po,[Bo]:Lo,[Fo]:Uo,[No]:xs};function o_(n,e){function t(){let D=!1;const ue=new mt;let ne=null;const pe=new mt(0,0,0,0);return{setMask:function(ee){ne!==ee&&!D&&(n.colorMask(ee,ee,ee,ee),ne=ee)},setLocked:function(ee){D=ee},setClear:function(ee,Z,ie,Pe,at){at===!0&&(ee*=Pe,Z*=Pe,ie*=Pe),ue.set(ee,Z,ie,Pe),pe.equals(ue)===!1&&(n.clearColor(ee,Z,ie,Pe),pe.copy(ue))},reset:function(){D=!1,ne=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,ue=!1,ne=null,pe=null,ee=null;return{setReversed:function(Z){if(ue!==Z){const ie=e.get("EXT_clip_control");Z?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ue=Z;const Pe=ee;ee=null,this.setClear(Pe)}},getReversed:function(){return ue},setTest:function(Z){Z?$(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Z){ne!==Z&&!D&&(n.depthMask(Z),ne=Z)},setFunc:function(Z){if(ue&&(Z=r_[Z]),pe!==Z){switch(Z){case Po:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Lo:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case Uo:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case Fo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Z}},setLocked:function(Z){D=Z},setClear:function(Z){ee!==Z&&(ue&&(Z=1-Z),n.clearDepth(Z),ee=Z)},reset:function(){D=!1,ne=null,pe=null,ee=null,ue=!1}}}function s(){let D=!1,ue=null,ne=null,pe=null,ee=null,Z=null,ie=null,Pe=null,at=null;return{setTest:function(je){D||(je?$(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(je){ue!==je&&!D&&(n.stencilMask(je),ue=je)},setFunc:function(je,Tn,zn){(ne!==je||pe!==Tn||ee!==zn)&&(n.stencilFunc(je,Tn,zn),ne=je,pe=Tn,ee=zn)},setOp:function(je,Tn,zn){(Z!==je||ie!==Tn||Pe!==zn)&&(n.stencilOp(je,Tn,zn),Z=je,ie=Tn,Pe=zn)},setLocked:function(je){D=je},setClear:function(je){at!==je&&(n.clearStencil(je),at=je)},reset:function(){D=!1,ue=null,ne=null,pe=null,ee=null,Z=null,ie=null,Pe=null,at=null}}}const a=new t,o=new i,r=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,b=null,y=null,w=null,C=null,T=new Ue(0,0,0),N=0,x=!1,S=null,P=null,H=null,G=null,j=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,k=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=k>=2);let de=null,le={};const fe=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Be=new mt().fromArray(fe),ut=new mt().fromArray(ze);function lt(D,ue,ne,pe){const ee=new Uint8Array(4),Z=n.createTexture();n.bindTexture(D,Z),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<ne;ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(ue+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Z}const Y={};Y[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),$(n.DEPTH_TEST),o.setFunc(xs),Fe(!1),_t(bc),$(n.CULL_FACE),Ye(Yn);function $(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function ge(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function De(D,ue){return u[D]!==ue?(n.bindFramebuffer(D,ue),u[D]=ue,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function xe(D,ue){let ne=p,pe=!1;if(D){ne=d.get(ue),ne===void 0&&(ne=[],d.set(ue,ne));const ee=D.textures;if(ne.length!==ee.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,ie=ee.length;Z<ie;Z++)ne[Z]=n.COLOR_ATTACHMENT0+Z;ne.length=ee.length,pe=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ne)}function We(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const Tt={[wi]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};Tt[Hd]=n.MIN,Tt[Vd]=n.MAX;const Ve={[Qd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[Io]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[Ro]:n.ONE_MINUS_SRC_ALPHA,[Kd]:n.ONE_MINUS_DST_COLOR,[jd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[ef]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[nf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(D,ue,ne,pe,ee,Z,ie,Pe,at,je){if(D===Yn){_===!0&&(ge(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),D!==zd){if(D!==m||je!==x){if((f!==wi||y!==wi)&&(n.blendEquation(n.FUNC_ADD),f=wi,y=wi),je)switch(D){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",D);break}else switch(D){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",D);break}v=null,b=null,w=null,C=null,T.set(0,0,0),N=0,m=D,x=je}return}ee=ee||ue,Z=Z||ne,ie=ie||pe,(ue!==f||ee!==y)&&(n.blendEquationSeparate(Tt[ue],Tt[ee]),f=ue,y=ee),(ne!==v||pe!==b||Z!==w||ie!==C)&&(n.blendFuncSeparate(Ve[ne],Ve[pe],Ve[Z],Ve[ie]),v=ne,b=pe,w=Z,C=ie),(Pe.equals(T)===!1||at!==N)&&(n.blendColor(Pe.r,Pe.g,Pe.b,at),T.copy(Pe),N=at),m=D,x=!1}function tt(D,ue){D.side===fn?ge(n.CULL_FACE):$(n.CULL_FACE);let ne=D.side===jt;ue&&(ne=!ne),Fe(ne),D.blending===fs&&D.transparent===!1?Ye(Yn):Ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),a.setMask(D.colorWrite);const pe=D.stencilWrite;r.setTest(pe),pe&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function _t(D){D!==Bd?($(n.CULL_FACE),D!==P&&(D===bc?n.cullFace(n.BACK):D===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),P=D}function I(D){D!==H&&(Q&&n.lineWidth(D),H=D)}function xt(D,ue,ne){D?($(n.POLYGON_OFFSET_FILL),(G!==ue||j!==ne)&&(n.polygonOffset(ue,ne),G=ue,j=ne)):ge(n.POLYGON_OFFSET_FILL)}function qe(D){D?$(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function st(D){D===void 0&&(D=n.TEXTURE0+X-1),de!==D&&(n.activeTexture(D),de=D)}function Me(D,ue,ne){ne===void 0&&(de===null?ne=n.TEXTURE0+X-1:ne=de);let pe=le[ne];pe===void 0&&(pe={type:void 0,texture:void 0},le[ne]=pe),(pe.type!==D||pe.texture!==ue)&&(de!==ne&&(n.activeTexture(ne),de=ne),n.bindTexture(D,ue||Y[D]),pe.type=D,pe.texture=ue)}function E(){const D=le[de];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function W(){try{n.texSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function K(){try{n.texSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function se(){try{n.texStorage2D(...arguments)}catch(D){He("WebGLState:",D)}}function ve(){try{n.texStorage3D(...arguments)}catch(D){He("WebGLState:",D)}}function Re(){try{n.texImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function te(){try{n.texImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function re(D){Be.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Be.copy(D))}function _e(D){ut.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function Se(D,ue){let ne=c.get(ue);ne===void 0&&(ne=new WeakMap,c.set(ue,ne));let pe=ne.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(ue,D.name),ne.set(D,pe))}function ae(D,ue){const pe=c.get(ue).get(D);l.get(ue)!==pe&&(n.uniformBlockBinding(ue,pe,D.__bindingPointIndex),l.set(ue,pe))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},de=null,le={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,b=null,y=null,w=null,C=null,T=new Ue(0,0,0),N=0,x=!1,S=null,P=null,H=null,G=null,j=null,Be.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:$,disable:ge,bindFramebuffer:De,drawBuffers:xe,useProgram:We,setBlending:Ye,setMaterial:tt,setFlipSided:Fe,setCullFace:_t,setLineWidth:I,setPolygonOffset:xt,setScissorTest:qe,activeTexture:st,bindTexture:Me,unbindTexture:E,compressedTexImage2D:A,compressedTexImage3D:L,texImage2D:Re,texImage3D:te,updateUBOMapping:Se,uniformBlockBinding:ae,texStorage2D:se,texStorage3D:ve,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:V,compressedTexSubImage3D:be,scissor:re,viewport:_e,reset:Oe}}function l_(n,e,t,i,s,a,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,A){return p?new OffscreenCanvas(E,A):sa("canvas")}function _(E,A,L){let W=1;const K=Me(E);if((K.width>L||K.height>L)&&(W=L/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const V=Math.floor(W*K.width),be=Math.floor(W*K.height);u===void 0&&(u=g(V,be));const se=A?g(V,be):u;return se.width=V,se.height=be,se.getContext("2d").drawImage(E,0,0,V,be),Ie("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+V+"x"+be+")."),se}else return"data"in E&&Ie("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,A,L,W,K=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V=A;if(A===n.RED&&(L===n.FLOAT&&(V=n.R32F),L===n.HALF_FLOAT&&(V=n.R16F),L===n.UNSIGNED_BYTE&&(V=n.R8)),A===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(V=n.R8UI),L===n.UNSIGNED_SHORT&&(V=n.R16UI),L===n.UNSIGNED_INT&&(V=n.R32UI),L===n.BYTE&&(V=n.R8I),L===n.SHORT&&(V=n.R16I),L===n.INT&&(V=n.R32I)),A===n.RG&&(L===n.FLOAT&&(V=n.RG32F),L===n.HALF_FLOAT&&(V=n.RG16F),L===n.UNSIGNED_BYTE&&(V=n.RG8)),A===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(V=n.RG8UI),L===n.UNSIGNED_SHORT&&(V=n.RG16UI),L===n.UNSIGNED_INT&&(V=n.RG32UI),L===n.BYTE&&(V=n.RG8I),L===n.SHORT&&(V=n.RG16I),L===n.INT&&(V=n.RG32I)),A===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(V=n.RGB8UI),L===n.UNSIGNED_SHORT&&(V=n.RGB16UI),L===n.UNSIGNED_INT&&(V=n.RGB32UI),L===n.BYTE&&(V=n.RGB8I),L===n.SHORT&&(V=n.RGB16I),L===n.INT&&(V=n.RGB32I)),A===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),L===n.UNSIGNED_INT&&(V=n.RGBA32UI),L===n.BYTE&&(V=n.RGBA8I),L===n.SHORT&&(V=n.RGBA16I),L===n.INT&&(V=n.RGBA32I)),A===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),A===n.RGBA){const be=K?lr:Qe.getTransfer(W);L===n.FLOAT&&(V=n.RGBA32F),L===n.HALF_FLOAT&&(V=n.RGBA16F),L===n.UNSIGNED_BYTE&&(V=be===Ke?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(E,A){let L;return E?A===null||A===Fn||A===ia?L=n.DEPTH24_STENCIL8:A===Dn?L=n.DEPTH32F_STENCIL8:A===na&&(L=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fn||A===ia?L=n.DEPTH_COMPONENT24:A===Dn?L=n.DEPTH_COMPONENT32F:A===na&&(L=n.DEPTH_COMPONENT16),L}function w(E,A){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==Pt?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function C(E){const A=E.target;A.removeEventListener("dispose",C),N(A),A.isVideoTexture&&h.delete(A)}function T(E){const A=E.target;A.removeEventListener("dispose",T),S(A)}function N(E){const A=i.get(E);if(A.__webglInit===void 0)return;const L=E.source,W=d.get(L);if(W){const K=W[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(E),Object.keys(W).length===0&&d.delete(L)}i.remove(E)}function x(E){const A=i.get(E);n.deleteTexture(A.__webglTexture);const L=E.source,W=d.get(L);delete W[A.__cacheKey],o.memory.textures--}function S(E){const A=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(A.__webglFramebuffer[W]))for(let K=0;K<A.__webglFramebuffer[W].length;K++)n.deleteFramebuffer(A.__webglFramebuffer[W][K]);else n.deleteFramebuffer(A.__webglFramebuffer[W]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[W])}else{if(Array.isArray(A.__webglFramebuffer))for(let W=0;W<A.__webglFramebuffer.length;W++)n.deleteFramebuffer(A.__webglFramebuffer[W]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let W=0;W<A.__webglColorRenderbuffer.length;W++)A.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[W]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const L=E.textures;for(let W=0,K=L.length;W<K;W++){const V=i.get(L[W]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(L[W])}i.remove(E)}let P=0;function H(){P=0}function G(){const E=P;return E>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function j(E){const A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function X(E,A){const L=i.get(E);if(E.isVideoTexture&&qe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){const W=E.image;if(W===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(L,E,A);return}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+A)}function Q(E,A){const L=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Y(L,E,A);return}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+A)}function k(E,A){const L=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version){Y(L,E,A);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+A)}function J(E,A){const L=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&L.__version!==E.version){$(L,E,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+A)}const de={[Ms]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[ko]:n.MIRRORED_REPEAT},le={[Ut]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[va]:n.NEAREST_MIPMAP_LINEAR,[Pt]:n.LINEAR,[zr]:n.LINEAR_MIPMAP_NEAREST,[Xn]:n.LINEAR_MIPMAP_LINEAR},fe={[cf]:n.NEVER,[pf]:n.ALWAYS,[hf]:n.LESS,[Ql]:n.LEQUAL,[uf]:n.EQUAL,[Wl]:n.GEQUAL,[df]:n.GREATER,[ff]:n.NOTEQUAL};function ze(E,A){if(A.type===Dn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Pt||A.magFilter===zr||A.magFilter===va||A.magFilter===Xn||A.minFilter===Pt||A.minFilter===zr||A.minFilter===va||A.minFilter===Xn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,de[A.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,de[A.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,de[A.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,le[A.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ut||A.minFilter!==va&&A.minFilter!==Xn||A.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Be(E,A){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",C));const W=A.source;let K=d.get(W);K===void 0&&(K={},d.set(W,K));const V=j(A);if(V!==E.__cacheKey){K[V]===void 0&&(K[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),K[V].usedTimes++;const be=K[E.__cacheKey];be!==void 0&&(K[E.__cacheKey].usedTimes--,be.usedTimes===0&&x(A)),E.__cacheKey=V,E.__webglTexture=K[V].texture}return L}function ut(E,A,L){return Math.floor(Math.floor(E/L)/A)}function lt(E,A,L,W){const V=E.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,L,W,A.data);else{V.sort((te,re)=>te.start-re.start);let be=0;for(let te=1;te<V.length;te++){const re=V[be],_e=V[te],Se=re.start+re.count,ae=ut(_e.start,A.width,4),Oe=ut(re.start,A.width,4);_e.start<=Se+1&&ae===Oe&&ut(_e.start+_e.count-1,A.width,4)===ae?re.count=Math.max(re.count,_e.start+_e.count-re.start):(++be,V[be]=_e)}V.length=be+1;const se=n.getParameter(n.UNPACK_ROW_LENGTH),ve=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let te=0,re=V.length;te<re;te++){const _e=V[te],Se=Math.floor(_e.start/4),ae=Math.ceil(_e.count/4),Oe=Se%A.width,D=Math.floor(Se/A.width),ue=ae,ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Oe,D,ue,ne,L,W,A.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function Y(E,A,L){let W=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(W=n.TEXTURE_3D);const K=Be(E,A),V=A.source;t.bindTexture(W,E.__webglTexture,n.TEXTURE0+L);const be=i.get(V);if(V.version!==be.__version||K===!0){t.activeTexture(n.TEXTURE0+L);const se=Qe.getPrimaries(Qe.workingColorSpace),ve=A.colorSpace===yn?null:Qe.getPrimaries(A.colorSpace),Re=A.colorSpace===yn||se===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let te=_(A.image,!1,s.maxTextureSize);te=st(A,te);const re=a.convert(A.format,A.colorSpace),_e=a.convert(A.type);let Se=b(A.internalFormat,re,_e,A.colorSpace,A.isVideoTexture);ze(W,A);let ae;const Oe=A.mipmaps,D=A.isVideoTexture!==!0,ue=be.__version===void 0||K===!0,ne=V.dataReady,pe=w(A,te);if(A.isDepthTexture)Se=y(A.format===Ii,A.type),ue&&(D?t.texStorage2D(n.TEXTURE_2D,1,Se,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Se,te.width,te.height,0,re,_e,null));else if(A.isDataTexture)if(Oe.length>0){D&&ue&&t.texStorage2D(n.TEXTURE_2D,pe,Se,Oe[0].width,Oe[0].height);for(let ee=0,Z=Oe.length;ee<Z;ee++)ae=Oe[ee],D?ne&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ae.width,ae.height,re,_e,ae.data):t.texImage2D(n.TEXTURE_2D,ee,Se,ae.width,ae.height,0,re,_e,ae.data);A.generateMipmaps=!1}else D?(ue&&t.texStorage2D(n.TEXTURE_2D,pe,Se,te.width,te.height),ne&&lt(A,te,re,_e)):t.texImage2D(n.TEXTURE_2D,0,Se,te.width,te.height,0,re,_e,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){D&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Se,Oe[0].width,Oe[0].height,te.depth);for(let ee=0,Z=Oe.length;ee<Z;ee++)if(ae=Oe[ee],A.format!==cn)if(re!==null)if(D){if(ne)if(A.layerUpdates.size>0){const ie=ah(ae.width,ae.height,A.format,A.type);for(const Pe of A.layerUpdates){const at=ae.data.subarray(Pe*ie/ae.data.BYTES_PER_ELEMENT,(Pe+1)*ie/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Pe,ae.width,ae.height,1,re,at)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ae.width,ae.height,te.depth,re,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Se,ae.width,ae.height,te.depth,0,ae.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,ae.width,ae.height,te.depth,re,_e,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Se,ae.width,ae.height,te.depth,0,re,_e,ae.data)}else{D&&ue&&t.texStorage2D(n.TEXTURE_2D,pe,Se,Oe[0].width,Oe[0].height);for(let ee=0,Z=Oe.length;ee<Z;ee++)ae=Oe[ee],A.format!==cn?re!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,ae.width,ae.height,re,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Se,ae.width,ae.height,0,ae.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ne&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,ae.width,ae.height,re,_e,ae.data):t.texImage2D(n.TEXTURE_2D,ee,Se,ae.width,ae.height,0,re,_e,ae.data)}else if(A.isDataArrayTexture)if(D){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Se,te.width,te.height,te.depth),ne)if(A.layerUpdates.size>0){const ee=ah(te.width,te.height,A.format,A.type);for(const Z of A.layerUpdates){const ie=te.data.subarray(Z*ee/te.data.BYTES_PER_ELEMENT,(Z+1)*ee/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,re,_e,ie)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,re,_e,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,te.width,te.height,te.depth,0,re,_e,te.data);else if(A.isData3DTexture)D?(ue&&t.texStorage3D(n.TEXTURE_3D,pe,Se,te.width,te.height,te.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,re,_e,te.data)):t.texImage3D(n.TEXTURE_3D,0,Se,te.width,te.height,te.depth,0,re,_e,te.data);else if(A.isFramebufferTexture){if(ue)if(D)t.texStorage2D(n.TEXTURE_2D,pe,Se,te.width,te.height);else{let ee=te.width,Z=te.height;for(let ie=0;ie<pe;ie++)t.texImage2D(n.TEXTURE_2D,ie,Se,ee,Z,0,re,_e,null),ee>>=1,Z>>=1}}else if(Oe.length>0){if(D&&ue){const ee=Me(Oe[0]);t.texStorage2D(n.TEXTURE_2D,pe,Se,ee.width,ee.height)}for(let ee=0,Z=Oe.length;ee<Z;ee++)ae=Oe[ee],D?ne&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,re,_e,ae):t.texImage2D(n.TEXTURE_2D,ee,Se,re,_e,ae);A.generateMipmaps=!1}else if(D){if(ue){const ee=Me(te);t.texStorage2D(n.TEXTURE_2D,pe,Se,ee.width,ee.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,_e,te)}else t.texImage2D(n.TEXTURE_2D,0,Se,re,_e,te);m(A)&&f(W),be.__version=V.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function $(E,A,L){if(A.image.length!==6)return;const W=Be(E,A),K=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+L);const V=i.get(K);if(K.version!==V.__version||W===!0){t.activeTexture(n.TEXTURE0+L);const be=Qe.getPrimaries(Qe.workingColorSpace),se=A.colorSpace===yn?null:Qe.getPrimaries(A.colorSpace),ve=A.colorSpace===yn||be===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Re=A.isCompressedTexture||A.image[0].isCompressedTexture,te=A.image[0]&&A.image[0].isDataTexture,re=[];for(let Z=0;Z<6;Z++)!Re&&!te?re[Z]=_(A.image[Z],!0,s.maxCubemapSize):re[Z]=te?A.image[Z].image:A.image[Z],re[Z]=st(A,re[Z]);const _e=re[0],Se=a.convert(A.format,A.colorSpace),ae=a.convert(A.type),Oe=b(A.internalFormat,Se,ae,A.colorSpace),D=A.isVideoTexture!==!0,ue=V.__version===void 0||W===!0,ne=K.dataReady;let pe=w(A,_e);ze(n.TEXTURE_CUBE_MAP,A);let ee;if(Re){D&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Oe,_e.width,_e.height);for(let Z=0;Z<6;Z++){ee=re[Z].mipmaps;for(let ie=0;ie<ee.length;ie++){const Pe=ee[ie];A.format!==cn?Se!==null?D?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie,0,0,Pe.width,Pe.height,Se,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie,Oe,Pe.width,Pe.height,0,Pe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie,0,0,Pe.width,Pe.height,Se,ae,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie,Oe,Pe.width,Pe.height,0,Se,ae,Pe.data)}}}else{if(ee=A.mipmaps,D&&ue){ee.length>0&&pe++;const Z=Me(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,Oe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,re[Z].width,re[Z].height,Se,ae,re[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,re[Z].width,re[Z].height,0,Se,ae,re[Z].data);for(let ie=0;ie<ee.length;ie++){const at=ee[ie].image[Z].image;D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie+1,0,0,at.width,at.height,Se,ae,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie+1,Oe,at.width,at.height,0,Se,ae,at.data)}}else{D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Se,ae,re[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Oe,Se,ae,re[Z]);for(let ie=0;ie<ee.length;ie++){const Pe=ee[ie];D?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie+1,0,0,Se,ae,Pe.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie+1,Oe,Se,ae,Pe.image[Z])}}}m(A)&&f(n.TEXTURE_CUBE_MAP),V.__version=K.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function ge(E,A,L,W,K,V){const be=a.convert(L.format,L.colorSpace),se=a.convert(L.type),ve=b(L.internalFormat,be,se,L.colorSpace),Re=i.get(A),te=i.get(L);if(te.__renderTarget=A,!Re.__hasExternalTextures){const re=Math.max(1,A.width>>V),_e=Math.max(1,A.height>>V);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,V,ve,re,_e,A.depth,0,be,se,null):t.texImage2D(K,V,ve,re,_e,0,be,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),xt(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,K,te.__webglTexture,0,I(A)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,K,te.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(E,A,L){if(n.bindRenderbuffer(n.RENDERBUFFER,E),A.depthBuffer){const W=A.depthTexture,K=W&&W.isDepthTexture?W.type:null,V=y(A.stencilBuffer,K),be=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(A)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(A),V,A.width,A.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(A),V,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,V,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,E)}else{const W=A.textures;for(let K=0;K<W.length;K++){const V=W[K],be=a.convert(V.format,V.colorSpace),se=a.convert(V.type),ve=b(V.internalFormat,be,se,V.colorSpace);xt(A)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(A),ve,A.width,A.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(A),ve,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ve,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(E,A,L){const W=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(A.depthTexture);if(K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W){if(K.__webglInit===void 0&&(K.__webglInit=!0,A.depthTexture.addEventListener("dispose",C)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ze(n.TEXTURE_CUBE_MAP,A.depthTexture);const Re=a.convert(A.depthTexture.format),te=a.convert(A.depthTexture.type);let re;A.depthTexture.format===ei?re=n.DEPTH_COMPONENT24:A.depthTexture.format===Ii&&(re=n.DEPTH24_STENCIL8);for(let _e=0;_e<6;_e++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,re,A.width,A.height,0,Re,te,null)}}else X(A.depthTexture,0);const V=K.__webglTexture,be=I(A),se=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,ve=A.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ei)xt(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,se,V,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,ve,se,V,0);else if(A.depthTexture.format===Ii)xt(A)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,se,V,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,ve,se,V,0);else throw new Error("Unknown depthTexture format")}function We(E){const A=i.get(E),L=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),W){const K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=W}if(E.depthTexture&&!A.__autoAllocateDepthBuffer)if(L)for(let W=0;W<6;W++)xe(A.__webglFramebuffer[W],E,W);else{const W=E.texture.mipmaps;W&&W.length>0?xe(A.__webglFramebuffer[0],E,0):xe(A.__webglFramebuffer,E,0)}else if(L){A.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[W]),A.__webglDepthbuffer[W]===void 0)A.__webglDepthbuffer[W]=n.createRenderbuffer(),De(A.__webglDepthbuffer[W],E,!1);else{const K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=A.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,V)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),De(A.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,V)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(E,A,L){const W=i.get(E);A!==void 0&&ge(W.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&We(E)}function Ve(E){const A=E.texture,L=i.get(E),W=i.get(A);E.addEventListener("dispose",T);const K=E.textures,V=E.isWebGLCubeRenderTarget===!0,be=K.length>1;if(be||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=A.version,o.memory.textures++),V){L.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0){L.__webglFramebuffer[se]=[];for(let ve=0;ve<A.mipmaps.length;ve++)L.__webglFramebuffer[se][ve]=n.createFramebuffer()}else L.__webglFramebuffer[se]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){L.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)L.__webglFramebuffer[se]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(be)for(let se=0,ve=K.length;se<ve;se++){const Re=i.get(K[se]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&xt(E)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let se=0;se<K.length;se++){const ve=K[se];L.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[se]);const Re=a.convert(ve.format,ve.colorSpace),te=a.convert(ve.type),re=b(ve.internalFormat,Re,te,ve.colorSpace,E.isXRRenderTarget===!0),_e=I(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,re,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,L.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),De(L.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ze(n.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ge(L.__webglFramebuffer[se][ve],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve);else ge(L.__webglFramebuffer[se],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(A)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let se=0,ve=K.length;se<ve;se++){const Re=K[se],te=i.get(Re);let re=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,te.__webglTexture),ze(re,Re),ge(L.__webglFramebuffer,E,Re,n.COLOR_ATTACHMENT0+se,re,0),m(Re)&&f(re)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),ze(se,A),A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ge(L.__webglFramebuffer[ve],E,A,n.COLOR_ATTACHMENT0,se,ve);else ge(L.__webglFramebuffer,E,A,n.COLOR_ATTACHMENT0,se,0);m(A)&&f(se),t.unbindTexture()}E.depthBuffer&&We(E)}function Ye(E){const A=E.textures;for(let L=0,W=A.length;L<W;L++){const K=A[L];if(m(K)){const V=v(E),be=i.get(K).__webglTexture;t.bindTexture(V,be),f(V),t.unbindTexture()}}}const tt=[],Fe=[];function _t(E){if(E.samples>0){if(xt(E)===!1){const A=E.textures,L=E.width,W=E.height;let K=n.COLOR_BUFFER_BIT;const V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(E),se=A.length>1;if(se)for(let Re=0;Re<A.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const ve=E.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<A.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);const te=i.get(A[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,L,W,0,0,L,W,K,n.NEAREST),l===!0&&(tt.length=0,Fe.length=0,tt.push(n.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(tt.push(V),Fe.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Re=0;Re<A.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);const te=i.get(A[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const A=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function I(E){return Math.min(s.maxSamples,E.samples)}function xt(E){const A=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(E){const A=o.render.frame;h.get(E)!==A&&(h.set(E,A),E.update())}function st(E,A){const L=E.colorSpace,W=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==bs&&L!==yn&&(Qe.getTransfer(L)===Ke?(W!==cn||K!==on)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",L)),A}function Me(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=X,this.setTexture2DArray=Q,this.setTexture3D=k,this.setTextureCube=J,this.rebindTextures=Tt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function c_(n,e){function t(i,s=yn){let a;const o=Qe.getTransfer(s);if(i===on)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===du)return n.BYTE;if(i===fu)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Fn)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===Au)return n.RGB;if(i===cn)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===tr||i===nr||i===ir||i===sr)if(o===Ke)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===tr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===tr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ir)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Go||i===Ho||i===Vo||i===Qo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Go)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===jo||i===Zo||i===Ko)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Wo||i===Xo)return o===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===qo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return a.COMPRESSED_R11_EAC;if(i===jo)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return a.COMPRESSED_RG11_EAC;if(i===Ko)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jo||i===$o||i===el||i===tl||i===nl||i===il||i===sl||i===al||i===rl||i===ol||i===ll||i===cl||i===hl||i===ul)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Jo)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===al)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===fl||i===pl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===dl)return o===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===Al||i===_l)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ml)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class d_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends Fi{constructor(e,t){super();const i=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new d_,f={},v=t.getContextAttributes();let b=null,y=null;const w=[],C=[],T=new Ee;let N=null;const x=new rn;x.viewport=new mt;const S=new rn;S.viewport=new mt;const P=[x,S],H=new Mp;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=w[Y];return $===void 0&&($=new ro,w[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=w[Y];return $===void 0&&($=new ro,w[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=w[Y];return $===void 0&&($=new ro,w[Y]=$),$.getHandSpace()};function X(Y){const $=C.indexOf(Y.inputSource);if($===-1)return;const ge=w[$];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<w.length;Y++){const $=C[Y];$!==null&&(C[Y]=null,w[Y].disconnect($))}G=null,j=null,m.reset();for(const Y in f)delete f[Y];e.setRenderTarget(b),p=null,d=null,u=null,s=null,y=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,De=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Ii:ei,De=v.stencil?ia:Fn);const We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Nn(d.textureWidth,d.textureHeight,{format:cn,type:on,depthTexture:new oa(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Nn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Y){for(let $=0;$<Y.removed.length;$++){const ge=Y.removed[$],De=C.indexOf(ge);De>=0&&(C[De]=null,w[De].disconnect(ge))}for(let $=0;$<Y.added.length;$++){const ge=Y.added[$];let De=C.indexOf(ge);if(De===-1){for(let We=0;We<w.length;We++)if(We>=C.length){C.push(ge),De=We;break}else if(C[We]===null){C[We]=ge,De=We;break}if(De===-1)break}const xe=w[De];xe&&xe.connect(ge)}}const J=new R,de=new R;function le(Y,$,ge){J.setFromMatrixPosition($.matrixWorld),de.setFromMatrixPosition(ge.matrixWorld);const De=J.distanceTo(de),xe=$.projectionMatrix.elements,We=ge.projectionMatrix.elements,Tt=xe[14]/(xe[10]-1),Ve=xe[14]/(xe[10]+1),Ye=(xe[9]+1)/xe[5],tt=(xe[9]-1)/xe[5],Fe=(xe[8]-1)/xe[0],_t=(We[8]+1)/We[0],I=Tt*Fe,xt=Tt*_t,qe=De/(-Fe+_t),st=qe*-Fe;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(st),Y.translateZ(qe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xe[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Me=Tt+qe,E=Ve+qe,A=I-st,L=xt+(De-st),W=Ye*Ve/E*Me,K=tt*Ve/E*Me;Y.projectionMatrix.makePerspective(A,L,W,K,Me,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),H.near=S.near=x.near=$,H.far=S.far=x.far=ge,(G!==H.near||j!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),G=H.near,j=H.far),H.layers.mask=Y.layers.mask|6,x.layers.mask=H.layers.mask&3,S.layers.mask=H.layers.mask&5;const De=Y.parent,xe=H.cameras;fe(H,De);for(let We=0;We<xe.length;We++)fe(xe[We],De);xe.length===2?le(H,x,S):H.projectionMatrix.copy(x.projectionMatrix),ze(Y,H,De)};function ze(Y,$,ge){ge===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ra*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Y){return f[Y]};let Be=null;function ut(Y,$){if(h=$.getViewerPose(c||o),g=$,h!==null){const ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let De=!1;ge.length!==H.cameras.length&&(H.cameras.length=0,De=!0);for(let Ve=0;Ve<ge.length;Ve++){const Ye=ge[Ve];let tt=null;if(p!==null)tt=p.getViewport(Ye);else{const _t=u.getViewSubImage(d,Ye);tt=_t.viewport,Ve===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let Fe=P[Ve];Fe===void 0&&(Fe=new rn,Fe.layers.enable(Ve),Fe.viewport=new mt,P[Ve]=Fe),Fe.matrix.fromArray(Ye.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ye.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(tt.x,tt.y,tt.width,tt.height),Ve===0&&(H.matrix.copy(Fe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),De===!0&&H.cameras.push(Fe)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Ve=u.getDepthInformation(ge[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ve=0;Ve<ge.length;Ve++){const Ye=ge[Ve].camera;if(Ye){let tt=f[Ye];tt||(tt=new Uu,f[Ye]=tt);const Fe=u.getCameraImage(Ye);tt.sourceTexture=Fe}}}}for(let ge=0;ge<w.length;ge++){const De=C[ge],xe=w[ge];De!==null&&xe!==void 0&&xe.update(De,$,c||o)}Be&&Be(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const lt=new Fu;lt.setAnimationLoop(ut),this.setAnimationLoop=function(Y){Be=Y},this.dispose=function(){}}}const Ei=new On,p_=new ot;function m_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,wu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),_(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,v,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===jt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===jt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ei)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g_(n,e,t,i){let s={},a={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const y=b.program;i.uniformBlockBinding(v,y)}function c(v,b){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));const w=b.program;i.updateUBOMapping(v,w);const C=e.render.frame;a[v.id]!==C&&(d(v),a[v.id]=C)}function h(v){const b=u();v.__bindingPointIndex=b;const y=n.createBuffer(),w=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let v=0;v<r;v++)if(o.indexOf(v)===-1)return o.push(v),v;return He("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const b=s[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,T=y.length;C<T;C++){const N=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,S=N.length;x<S;x++){const P=N[x];if(p(P,C,x,w)===!0){const H=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let X=0;X<G.length;X++){const Q=G[X],k=_(Q);typeof Q=="number"||typeof Q=="boolean"?(P.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,H+j,P.__data)):Q.isMatrix3?(P.__data[0]=Q.elements[0],P.__data[1]=Q.elements[1],P.__data[2]=Q.elements[2],P.__data[3]=0,P.__data[4]=Q.elements[3],P.__data[5]=Q.elements[4],P.__data[6]=Q.elements[5],P.__data[7]=0,P.__data[8]=Q.elements[6],P.__data[9]=Q.elements[7],P.__data[10]=Q.elements[8],P.__data[11]=0):(Q.toArray(P.__data,j),j+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,b,y,w){const C=v.value,T=b+"_"+y;if(w[T]===void 0)return typeof C=="number"||typeof C=="boolean"?w[T]=C:w[T]=C.clone(),!0;{const N=w[T];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return w[T]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(v){const b=v.uniforms;let y=0;const w=16;for(let T=0,N=b.length;T<N;T++){const x=Array.isArray(b[T])?b[T]:[b[T]];for(let S=0,P=x.length;S<P;S++){const H=x[S],G=Array.isArray(H.value)?H.value:[H.value];for(let j=0,X=G.length;j<X;j++){const Q=G[j],k=_(Q),J=y%w,de=J%k.boundary,le=J+de;y+=de,le!==0&&w-le<k.storage&&(y+=w-le),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=k.storage}}}const C=y%w;return C>0&&(y+=w-C),v.__size=y,v.__cache={},this}function _(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ie("WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){const b=v.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function f(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},a={}}return{bind:l,update:c,dispose:f}}const A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let In=null;function __(){return In===null&&(In=new Kl(A_,16,16,Ss,$n),In.name="DFG_LUT",In.minFilter=Pt,In.magFilter=Pt,In.wrapS=Wn,In.wrapT=Wn,In.generateMipmaps=!1,In.needsUpdate=!0),In}class x_{constructor(e={}){const{canvas:t=mf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=on}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=p,m=new Set([Vl,Hl,Gl]),f=new Set([on,Fn,na,ia,zl,kl]),v=new Uint32Array(4),b=new Int32Array(4);let y=null,w=null;const C=[],T=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let S=!1;this._outputColorSpace=Xt;let P=0,H=0,G=null,j=-1,X=null;const Q=new mt,k=new mt;let J=null;const de=new Ue(0);let le=0,fe=t.width,ze=t.height,Be=1,ut=null,lt=null;const Y=new mt(0,0,fe,ze),$=new mt(0,0,fe,ze);let ge=!1;const De=new Jl;let xe=!1,We=!1;const Tt=new ot,Ve=new R,Ye=new mt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function _t(){return G===null?Be:1}let I=i;function xt(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",je,!1),I===null){const U="webgl2";if(I=xt(U,M),I===null)throw xt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw He("WebGLRenderer: "+M.message),M}let qe,st,Me,E,A,L,W,K,V,be,se,ve,Re,te,re,_e,Se,ae,Oe,D,ue,ne,pe,ee;function Z(){qe=new _0(I),qe.init(),ne=new c_(I,qe),st=new c0(I,qe,e,ne),Me=new o_(I,qe),st.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),E=new M0(I),A=new XA,L=new l_(I,qe,Me,A,st,ne,E),W=new u0(x),K=new A0(x),V=new Ep(I),pe=new o0(I,V),be=new x0(I,V,E,pe),se=new b0(I,be,V,E),Oe=new S0(I,st,L),_e=new h0(A),ve=new WA(x,W,K,qe,st,pe,_e),Re=new m_(x,A),te=new YA,re=new e_(qe),ae=new r0(x,W,K,Me,se,g,l),Se=new a_(x,se,st),ee=new g_(I,E,st,Me),D=new l0(I,qe,E),ue=new v0(I,qe,E),E.programs=ve.programs,x.capabilities=st,x.extensions=qe,x.properties=A,x.renderLists=te,x.shadowMap=Se,x.state=Me,x.info=E}Z(),_!==on&&(N=new E0(_,t.width,t.height,s,a));const ie=new f_(x,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(M){M!==void 0&&(Be=M,this.setSize(fe,ze,!1))},this.getSize=function(M){return M.set(fe,ze)},this.setSize=function(M,U,z=!0){if(ie.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=M,ze=U,t.width=Math.floor(M*Be),t.height=Math.floor(U*Be),z===!0&&(t.style.width=M+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(fe*Be,ze*Be).floor()},this.setDrawingBufferSize=function(M,U,z){fe=M,ze=U,Be=z,t.width=Math.floor(M*z),t.height=Math.floor(U*z),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(_===on){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Q)},this.getViewport=function(M){return M.copy(Y)},this.setViewport=function(M,U,z,F){M.isVector4?Y.set(M.x,M.y,M.z,M.w):Y.set(M,U,z,F),Me.viewport(Q.copy(Y).multiplyScalar(Be).round())},this.getScissor=function(M){return M.copy($)},this.setScissor=function(M,U,z,F){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,U,z,F),Me.scissor(k.copy($).multiplyScalar(Be).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(M){Me.setScissorTest(ge=M)},this.setOpaqueSort=function(M){ut=M},this.setTransparentSort=function(M){lt=M},this.getClearColor=function(M){return M.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,z=!0){let F=0;if(M){let B=!1;if(G!==null){const oe=G.texture.format;B=m.has(oe)}if(B){const oe=G.texture.type,me=f.has(oe),he=ae.getClearColor(),Ae=ae.getClearAlpha(),ye=he.r,Te=he.g,we=he.b;me?(v[0]=ye,v[1]=Te,v[2]=we,v[3]=Ae,I.clearBufferuiv(I.COLOR,0,v)):(b[0]=ye,b[1]=Te,b[2]=we,b[3]=Ae,I.clearBufferiv(I.COLOR,0,b))}else F|=I.COLOR_BUFFER_BIT}U&&(F|=I.DEPTH_BUFFER_BIT),z&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",je,!1),ae.dispose(),te.dispose(),re.dispose(),A.dispose(),W.dispose(),K.dispose(),se.dispose(),pe.dispose(),ee.dispose(),ve.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",pc),ie.removeEventListener("sessionend",mc),Ai.stop()};function Pe(M){M.preventDefault(),hr("WebGLRenderer: Context Lost."),S=!0}function at(){hr("WebGLRenderer: Context Restored."),S=!1;const M=E.autoReset,U=Se.enabled,z=Se.autoUpdate,F=Se.needsUpdate,B=Se.type;Z(),E.autoReset=M,Se.enabled=U,Se.autoUpdate=z,Se.needsUpdate=F,Se.type=B}function je(M){He("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Tn(M){const U=M.target;U.removeEventListener("dispose",Tn),zn(U)}function zn(M){pd(M),A.remove(M)}function pd(M){const U=A.get(M).programs;U!==void 0&&(U.forEach(function(z){ve.releaseProgram(z)}),M.isShaderMaterial&&ve.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,z,F,B,oe){U===null&&(U=tt);const me=B.isMesh&&B.matrixWorld.determinant()<0,he=gd(M,U,z,F,B);Me.setMaterial(F,me);let Ae=z.index,ye=1;if(F.wireframe===!0){if(Ae=be.getWireframeAttribute(z),Ae===void 0)return;ye=2}const Te=z.drawRange,we=z.attributes.position;let ke=Te.start*ye,$e=(Te.start+Te.count)*ye;oe!==null&&(ke=Math.max(ke,oe.start*ye),$e=Math.min($e,(oe.start+oe.count)*ye)),Ae!==null?(ke=Math.max(ke,0),$e=Math.min($e,Ae.count)):we!=null&&(ke=Math.max(ke,0),$e=Math.min($e,we.count));const dt=$e-ke;if(dt<0||dt===1/0)return;pe.setup(B,F,he,z,Ae);let ft,nt=D;if(Ae!==null&&(ft=V.get(Ae),nt=ue,nt.setIndex(ft)),B.isMesh)F.wireframe===!0?(Me.setLineWidth(F.wireframeLinewidth*_t()),nt.setMode(I.LINES)):nt.setMode(I.TRIANGLES);else if(B.isLine){let Ce=F.linewidth;Ce===void 0&&(Ce=1),Me.setLineWidth(Ce*_t()),B.isLineSegments?nt.setMode(I.LINES):B.isLineLoop?nt.setMode(I.LINE_LOOP):nt.setMode(I.LINE_STRIP)}else B.isPoints?nt.setMode(I.POINTS):B.isSprite&&nt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)aa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))nt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ce=B._multiDrawStarts,Ze=B._multiDrawCounts,Xe=B._multiDrawCount,tn=Ae?V.get(Ae).bytesPerElement:1,zi=A.get(F).currentProgram.getUniforms();for(let nn=0;nn<Xe;nn++)zi.setValue(I,"_gl_DrawID",nn),nt.render(Ce[nn]/tn,Ze[nn])}else if(B.isInstancedMesh)nt.renderInstances(ke,dt,B.count);else if(z.isInstancedBufferGeometry){const Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ze=Math.min(z.instanceCount,Ce);nt.renderInstances(ke,dt,Ze)}else nt.render(ke,dt)};function fc(M,U,z){M.transparent===!0&&M.side===fn&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,xa(M,U,z),M.side=pi,M.needsUpdate=!0,xa(M,U,z),M.side=fn):xa(M,U,z)}this.compile=function(M,U,z=null){z===null&&(z=M),w=re.get(z),w.init(U),T.push(w),z.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),M!==z&&M.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights();const F=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){const he=oe[me];fc(he,z,B),F.add(he)}else fc(oe,z,B),F.add(oe)}),w=T.pop(),F},this.compileAsync=function(M,U,z=null){const F=this.compile(M,U,z);return new Promise(B=>{function oe(){if(F.forEach(function(me){A.get(me).currentProgram.isReady()&&F.delete(me)}),F.size===0){B(M);return}setTimeout(oe,10)}qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Nr=null;function md(M){Nr&&Nr(M)}function pc(){Ai.stop()}function mc(){Ai.start()}const Ai=new Fu;Ai.setAnimationLoop(md),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(M){Nr=M,ie.setAnimationLoop(M),M===null?Ai.stop():Ai.start()},ie.addEventListener("sessionstart",pc),ie.addEventListener("sessionend",mc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;const z=ie.enabled===!0&&ie.isPresenting===!0,F=N!==null&&(G===null||z)&&N.begin(x,G);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,U,G),w=re.get(M,T.length),w.init(U),T.push(w),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),De.setFromProjectionMatrix(Tt,Ln,U.reversedDepth),We=this.localClippingEnabled,xe=_e.init(this.clippingPlanes,We),y=te.get(M,C.length),y.init(),C.push(y),ie.enabled===!0&&ie.isPresenting===!0){const me=x.xr.getDepthSensingMesh();me!==null&&Br(me,U,-1/0,x.sortObjects)}Br(M,U,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(ut,lt),Fe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Fe&&ae.addToRenderList(y,M),this.info.render.frame++,xe===!0&&_e.beginShadows();const B=w.state.shadowsArray;if(Se.render(B,M,U),xe===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(F&&N.hasRenderPass())===!1){const me=y.opaque,he=y.transmissive;if(w.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(he.length>0)for(let ye=0,Te=Ae.length;ye<Te;ye++){const we=Ae[ye];Ac(me,he,M,we)}Fe&&ae.render(M);for(let ye=0,Te=Ae.length;ye<Te;ye++){const we=Ae[ye];gc(y,M,we,we.viewport)}}else he.length>0&&Ac(me,he,M,U),Fe&&ae.render(M),gc(y,M,U)}G!==null&&H===0&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),F&&N.end(x),M.isScene===!0&&M.onAfterRender(x,M,U),pe.resetDefaultState(),j=-1,X=null,T.pop(),T.length>0?(w=T[T.length-1],xe===!0&&_e.setGlobalState(x.clippingPlanes,w.state.camera)):w=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function Br(M,U,z,F){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||De.intersectsSprite(M)){F&&Ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Tt);const me=se.update(M),he=M.material;he.visible&&y.push(M,me,he,z,Ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||De.intersectsObject(M))){const me=se.update(M),he=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ye.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ye.copy(me.boundingSphere.center)),Ye.applyMatrix4(M.matrixWorld).applyMatrix4(Tt)),Array.isArray(he)){const Ae=me.groups;for(let ye=0,Te=Ae.length;ye<Te;ye++){const we=Ae[ye],ke=he[we.materialIndex];ke&&ke.visible&&y.push(M,me,ke,z,Ye.z,we)}}else he.visible&&y.push(M,me,he,z,Ye.z,null)}}const oe=M.children;for(let me=0,he=oe.length;me<he;me++)Br(oe[me],U,z,F)}function gc(M,U,z,F){const{opaque:B,transmissive:oe,transparent:me}=M;w.setupLightsView(z),xe===!0&&_e.setGlobalState(x.clippingPlanes,z),F&&Me.viewport(Q.copy(F)),B.length>0&&_a(B,U,z),oe.length>0&&_a(oe,U,z),me.length>0&&_a(me,U,z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ac(M,U,z,F){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){const ke=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new Nn(1,1,{generateMipmaps:!0,type:ke?$n:on,minFilter:Xn,samples:st.samples,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const oe=w.state.transmissionRenderTarget[F.id],me=F.viewport||Q;oe.setSize(me.z*x.transmissionResolutionScale,me.w*x.transmissionResolutionScale);const he=x.getRenderTarget(),Ae=x.getActiveCubeFace(),ye=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(de),le=x.getClearAlpha(),le<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&ae.render(z);const Te=x.toneMapping;x.toneMapping=Un;const we=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),xe===!0&&_e.setGlobalState(x.clippingPlanes,F),_a(M,z,F),L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let $e=0,dt=U.length;$e<dt;$e++){const ft=U[$e],{object:nt,geometry:Ce,material:Ze,group:Xe}=ft;if(Ze.side===fn&&nt.layers.test(F.layers)){const tn=Ze.side;Ze.side=jt,Ze.needsUpdate=!0,_c(nt,z,F,Ce,Ze,Xe),Ze.side=tn,Ze.needsUpdate=!0,ke=!0}}ke===!0&&(L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe))}x.setRenderTarget(he,Ae,ye),x.setClearColor(de,le),we!==void 0&&(F.viewport=we),x.toneMapping=Te}function _a(M,U,z){const F=U.isScene===!0?U.overrideMaterial:null;for(let B=0,oe=M.length;B<oe;B++){const me=M[B],{object:he,geometry:Ae,group:ye}=me;let Te=me.material;Te.allowOverride===!0&&F!==null&&(Te=F),he.layers.test(z.layers)&&_c(he,U,z,Ae,Te,ye)}}function _c(M,U,z,F,B,oe){M.onBeforeRender(x,U,z,F,B,oe),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(x,U,z,F,M,oe),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,x.renderBufferDirect(z,U,F,B,M,oe),B.side=pi,B.needsUpdate=!0,x.renderBufferDirect(z,U,F,B,M,oe),B.side=fn):x.renderBufferDirect(z,U,F,B,M,oe),M.onAfterRender(x,U,z,F,B,oe)}function xa(M,U,z){U.isScene!==!0&&(U=tt);const F=A.get(M),B=w.state.lights,oe=w.state.shadowsArray,me=B.state.version,he=ve.getParameters(M,B.state,oe,U,z),Ae=ve.getProgramCacheKey(he);let ye=F.programs;F.environment=M.isMeshStandardMaterial?U.environment:null,F.fog=U.fog,F.envMap=(M.isMeshStandardMaterial?K:W).get(M.envMap||F.environment),F.envMapRotation=F.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,ye===void 0&&(M.addEventListener("dispose",Tn),ye=new Map,F.programs=ye);let Te=ye.get(Ae);if(Te!==void 0){if(F.currentProgram===Te&&F.lightsStateVersion===me)return vc(M,he),Te}else he.uniforms=ve.getUniforms(M),M.onBeforeCompile(he,x),Te=ve.acquireProgram(he,Ae),ye.set(Ae,Te),F.uniforms=he.uniforms;const we=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=_e.uniform),vc(M,he),F.needsLights=_d(M),F.lightsStateVersion=me,F.needsLights&&(we.ambientLightColor.value=B.state.ambient,we.lightProbe.value=B.state.probe,we.directionalLights.value=B.state.directional,we.directionalLightShadows.value=B.state.directionalShadow,we.spotLights.value=B.state.spot,we.spotLightShadows.value=B.state.spotShadow,we.rectAreaLights.value=B.state.rectArea,we.ltc_1.value=B.state.rectAreaLTC1,we.ltc_2.value=B.state.rectAreaLTC2,we.pointLights.value=B.state.point,we.pointLightShadows.value=B.state.pointShadow,we.hemisphereLights.value=B.state.hemi,we.directionalShadowMap.value=B.state.directionalShadowMap,we.directionalShadowMatrix.value=B.state.directionalShadowMatrix,we.spotShadowMap.value=B.state.spotShadowMap,we.spotLightMatrix.value=B.state.spotLightMatrix,we.spotLightMap.value=B.state.spotLightMap,we.pointShadowMap.value=B.state.pointShadowMap,we.pointShadowMatrix.value=B.state.pointShadowMatrix),F.currentProgram=Te,F.uniformsList=null,Te}function xc(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=ar.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function vc(M,U){const z=A.get(M);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function gd(M,U,z,F,B){U.isScene!==!0&&(U=tt),L.resetTextureUnits();const oe=U.fog,me=F.isMeshStandardMaterial?U.environment:null,he=G===null?x.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:bs,Ae=(F.isMeshStandardMaterial?K:W).get(F.envMap||me),ye=F.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Te=!!z.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),we=!!z.morphAttributes.position,ke=!!z.morphAttributes.normal,$e=!!z.morphAttributes.color;let dt=Un;F.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(dt=x.toneMapping);const ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=ft!==void 0?ft.length:0,Ce=A.get(F),Ze=w.state.lights;if(xe===!0&&(We===!0||M!==X)){const Vt=M===X&&F.id===j;_e.setState(F,M,Vt)}let Xe=!1;F.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Ze.state.version||Ce.outputColorSpace!==he||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Ae||F.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==_e.numPlanes||Ce.numIntersection!==_e.numIntersection)||Ce.vertexAlphas!==ye||Ce.vertexTangents!==Te||Ce.morphTargets!==we||Ce.morphNormals!==ke||Ce.morphColors!==$e||Ce.toneMapping!==dt||Ce.morphTargetsCount!==nt)&&(Xe=!0):(Xe=!0,Ce.__version=F.version);let tn=Ce.currentProgram;Xe===!0&&(tn=xa(F,U,B));let zi=!1,nn=!1,Ds=!1;const rt=tn.getUniforms(),Kt=Ce.uniforms;if(Me.useProgram(tn.program)&&(zi=!0,nn=!0,Ds=!0),F.id!==j&&(j=F.id,nn=!0),zi||X!==M){Me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(I,"projectionMatrix",M.projectionMatrix),rt.setValue(I,"viewMatrix",M.matrixWorldInverse);const Jt=rt.map.cameraPosition;Jt!==void 0&&Jt.setValue(I,Ve.setFromMatrixPosition(M.matrixWorld)),st.logarithmicDepthBuffer&&rt.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&rt.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,nn=!0,Ds=!0)}if(Ce.needsLights&&(Ze.state.directionalShadowMap.length>0&&rt.setValue(I,"directionalShadowMap",Ze.state.directionalShadowMap,L),Ze.state.spotShadowMap.length>0&&rt.setValue(I,"spotShadowMap",Ze.state.spotShadowMap,L),Ze.state.pointShadowMap.length>0&&rt.setValue(I,"pointShadowMap",Ze.state.pointShadowMap,L)),B.isSkinnedMesh){rt.setOptional(I,B,"bindMatrix"),rt.setOptional(I,B,"bindMatrixInverse");const Vt=B.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),rt.setValue(I,"boneTexture",Vt.boneTexture,L))}B.isBatchedMesh&&(rt.setOptional(I,B,"batchingTexture"),rt.setValue(I,"batchingTexture",B._matricesTexture,L),rt.setOptional(I,B,"batchingIdTexture"),rt.setValue(I,"batchingIdTexture",B._indirectTexture,L),rt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&rt.setValue(I,"batchingColorTexture",B._colorsTexture,L));const hn=z.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Oe.update(B,z,tn),(nn||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,rt.setValue(I,"receiveShadow",B.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Kt.envMap.value=Ae,Kt.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=__()),nn&&(rt.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ce.needsLights&&Ad(Kt,Ds),oe&&F.fog===!0&&Re.refreshFogUniforms(Kt,oe),Re.refreshMaterialUniforms(Kt,F,Be,ze,w.state.transmissionRenderTarget[M.id]),ar.upload(I,xc(Ce),Kt,L)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ar.upload(I,xc(Ce),Kt,L),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&rt.setValue(I,"center",B.center),rt.setValue(I,"modelViewMatrix",B.modelViewMatrix),rt.setValue(I,"normalMatrix",B.normalMatrix),rt.setValue(I,"modelMatrix",B.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Vt=F.uniformsGroups;for(let Jt=0,Fr=Vt.length;Jt<Fr;Jt++){const _i=Vt[Jt];ee.update(_i,tn),ee.bind(_i,tn)}}return tn}function Ad(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function _d(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(M,U,z){const F=A.get(M);F.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),A.get(M.texture).__webglTexture=U,A.get(M.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:z,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const z=A.get(M);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const xd=I.createFramebuffer();this.setRenderTarget=function(M,U=0,z=0){G=M,P=U,H=z;let F=null,B=!1,oe=!1;if(M){const he=A.get(M);if(he.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(I.FRAMEBUFFER,he.__webglFramebuffer),Q.copy(M.viewport),k.copy(M.scissor),J=M.scissorTest,Me.viewport(Q),Me.scissor(k),Me.setScissorTest(J),j=-1;return}else if(he.__webglFramebuffer===void 0)L.setupRenderTarget(M);else if(he.__hasExternalTextures)L.rebindTextures(M,A.get(M.texture).__webglTexture,A.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Te=M.depthTexture;if(he.__boundDepthTexture!==Te){if(Te!==null&&A.has(Te)&&(M.width!==Te.image.width||M.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(M)}}const Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(oe=!0);const ye=A.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ye[U])?F=ye[U][z]:F=ye[U],B=!0):M.samples>0&&L.useMultisampledRTT(M)===!1?F=A.get(M).__webglMultisampledFramebuffer:Array.isArray(ye)?F=ye[z]:F=ye,Q.copy(M.viewport),k.copy(M.scissor),J=M.scissorTest}else Q.copy(Y).multiplyScalar(Be).floor(),k.copy($).multiplyScalar(Be).floor(),J=ge;if(z!==0&&(F=xd),Me.bindFramebuffer(I.FRAMEBUFFER,F)&&Me.drawBuffers(M,F),Me.viewport(Q),Me.scissor(k),Me.setScissorTest(J),B){const he=A.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,z)}else if(oe){const he=U;for(let Ae=0;Ae<M.textures.length;Ae++){const ye=A.get(M.textures[Ae]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ae,ye.__webglTexture,z,he)}}else if(M!==null&&z!==0){const he=A.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,he.__webglTexture,z)}j=-1},this.readRenderTargetPixels=function(M,U,z,F,B,oe,me,he=0){if(!(M&&M.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=A.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae){Me.bindFramebuffer(I.FRAMEBUFFER,Ae);try{const ye=M.textures[he],Te=ye.format,we=ye.type;if(!st.textureFormatReadable(Te)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(we)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-F&&z>=0&&z<=M.height-B&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he),I.readPixels(U,z,F,B,ne.convert(Te),ne.convert(we),oe))}finally{const ye=G!==null?A.get(G).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(M,U,z,F,B,oe,me,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=A.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(Ae=Ae[me]),Ae)if(U>=0&&U<=M.width-F&&z>=0&&z<=M.height-B){Me.bindFramebuffer(I.FRAMEBUFFER,Ae);const ye=M.textures[he],Te=ye.format,we=ye.type;if(!st.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+he),I.readPixels(U,z,F,B,ne.convert(Te),ne.convert(we),0);const $e=G!==null?A.get(G).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,$e);const dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await gf(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(ke),I.deleteSync(dt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,z=0){const F=Math.pow(2,-z),B=Math.floor(M.image.width*F),oe=Math.floor(M.image.height*F),me=U!==null?U.x:0,he=U!==null?U.y:0;L.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,me,he,B,oe),Me.unbindTexture()};const vd=I.createFramebuffer(),Md=I.createFramebuffer();this.copyTextureToTexture=function(M,U,z=null,F=null,B=0,oe=null){oe===null&&(B!==0?(aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=B,B=0):oe=0);let me,he,Ae,ye,Te,we,ke,$e,dt;const ft=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(z!==null)me=z.max.x-z.min.x,he=z.max.y-z.min.y,Ae=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,Te=z.min.y,we=z.isBox3?z.min.z:0;else{const hn=Math.pow(2,-B);me=Math.floor(ft.width*hn),he=Math.floor(ft.height*hn),M.isDataArrayTexture?Ae=ft.depth:M.isData3DTexture?Ae=Math.floor(ft.depth*hn):Ae=1,ye=0,Te=0,we=0}F!==null?(ke=F.x,$e=F.y,dt=F.z):(ke=0,$e=0,dt=0);const nt=ne.convert(U.format),Ce=ne.convert(U.type);let Ze;U.isData3DTexture?(L.setTexture3D(U,0),Ze=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(L.setTexture2DArray(U,0),Ze=I.TEXTURE_2D_ARRAY):(L.setTexture2D(U,0),Ze=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const Xe=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),zi=I.getParameter(I.UNPACK_SKIP_PIXELS),nn=I.getParameter(I.UNPACK_SKIP_ROWS),Ds=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,Te),I.pixelStorei(I.UNPACK_SKIP_IMAGES,we);const rt=M.isDataArrayTexture||M.isData3DTexture,Kt=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const hn=A.get(M),Vt=A.get(U),Jt=A.get(hn.__renderTarget),Fr=A.get(Vt.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let _i=0;_i<Ae;_i++)rt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,A.get(M).__webglTexture,B,we+_i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,A.get(U).__webglTexture,oe,dt+_i)),I.blitFramebuffer(ye,Te,me,he,ke,$e,me,he,I.DEPTH_BUFFER_BIT,I.NEAREST);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||A.has(M)){const hn=A.get(M),Vt=A.get(U);Me.bindFramebuffer(I.READ_FRAMEBUFFER,vd),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Md);for(let Jt=0;Jt<Ae;Jt++)rt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hn.__webglTexture,B,we+Jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hn.__webglTexture,B),Kt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,oe,dt+Jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vt.__webglTexture,oe),B!==0?I.blitFramebuffer(ye,Te,me,he,ke,$e,me,he,I.COLOR_BUFFER_BIT,I.NEAREST):Kt?I.copyTexSubImage3D(Ze,oe,ke,$e,dt+Jt,ye,Te,me,he):I.copyTexSubImage2D(Ze,oe,ke,$e,ye,Te,me,he);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Kt?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Ze,oe,ke,$e,dt,me,he,Ae,nt,Ce,ft.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ze,oe,ke,$e,dt,me,he,Ae,nt,ft.data):I.texSubImage3D(Ze,oe,ke,$e,dt,me,he,Ae,nt,Ce,ft):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,ke,$e,me,he,nt,Ce,ft.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,ke,$e,ft.width,ft.height,nt,ft.data):I.texSubImage2D(I.TEXTURE_2D,oe,ke,$e,me,he,nt,Ce,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zi),I.pixelStorei(I.UNPACK_SKIP_ROWS,nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ds),oe===0&&U.generateMipmaps&&I.generateMipmap(Ze),Me.unbindTexture()},this.initRenderTarget=function(M){A.get(M).__webglFramebuffer===void 0&&L.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?L.setTextureCube(M,0):M.isData3DTexture?L.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?L.setTexture2DArray(M,0):L.setTexture2D(M,0),Me.unbindTexture()},this.resetState=function(){P=0,H=0,G=null,Me.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const v_="/biosfera/assets/earth-2048-CW6WHP1w.webp",M_="/biosfera/assets/earth-4096-BozyhL6R.webp",S_="/biosfera/assets/earth-512-BoDWbCMC.webp",b_="/biosfera/assets/earth-clouds-2048-BOEuCrN_.webp",y_="/biosfera/assets/earth-clouds-512-ClpzYqNF.webp",E_="/biosfera/assets/earth-normal-2048-CDs5PXdi.webp",w_="/biosfera/assets/earth-normal-512-yIacILxH.webp",C_="/biosfera/assets/earth-relief-2048-CU3jr2cV.webp",T_="/biosfera/assets/earth-relief-512-DDViCOnI.webp",I_="/biosfera/assets/jupiter-2048-qsBeBJJJ.webp",R_="/biosfera/assets/jupiter-512-CAe0RtXt.webp",P_="data:image/webp;base64,UklGRnwAAABXRUJQVlA4TG8AAAAv/8f/AAfQ8AJG/wMCgWR/9QGK6H/Gf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5vwMA",D_="data:image/webp;base64,UklGRigAAABXRUJQVlA4TBsAAAAv/8E/AAfQ8AJG/wMAivT/P0X0P/W///3vPwAA",L_="/biosfera/assets/mars-2048-CskE3_wR.webp",U_="/biosfera/assets/mars-4096-BxlJHQew.webp",N_="/biosfera/assets/mars-512-CB3ZCFkP.webp",B_="/biosfera/assets/mars-relief-2048-a6y6M3nw.webp",F_="/biosfera/assets/mars-relief-512-DChOv6P_.webp",O_="/biosfera/assets/mercury-2048-BlWWL_JG.webp",z_="/biosfera/assets/mercury-512-D6bjq74w.webp",k_="/biosfera/assets/mercury-relief-2048-Dl5JPWtO.webp",G_="/biosfera/assets/mercury-relief-512-B8zZEWcO.webp",H_="/biosfera/assets/moon-2048-C5fIFtBz.webp",V_="/biosfera/assets/moon-4096-D8xx5Crq.webp",Q_="/biosfera/assets/moon-512-Bk3ddF64.webp",W_="/biosfera/assets/moon-relief-2048-D_NPUr0f.webp",X_="/biosfera/assets/moon-relief-512-DxVMv4BR.webp",q_="/biosfera/assets/neptune-2048-DTaTSdO8.webp",Y_="data:image/webp;base64,UklGRpINAABXRUJQVlA4IIYNAAAQgwCdASoAAgABPi0WiUOhoQgWZmoMAWJaW4t+b37gzXuiUcetht9YquxuNT2DGBPw67/ThaMuo/IcQDeJY2JsKPfkV/l4dWDvad+Tjo+vP/yLC+b/fPqnaleUb+7cF5SzST3mGhQDG+4ZDcWzlxggFU2AMEiW4GzOB899dujxnk5jqpGmjQY+7iU/gmnoVU+DSQ1RR6DQWhFewshdjgxVhZLXfHQVwcIZGJH2wldrnOrHuhz1jellaYleigw8R3c2MbTWaWxpyGgERH9vnYQ4PfPucXxsInu23xZVLYV3X3x02JGrTLt/loOCl4iT3/E/xhnmQ6O9UL3q7L76W5MKrobPlhtCmPBj2054bphr90OvxrSJhoOIbedyYLvLkkOBCiMUmj3DxxbnXXAUOTqFpXQijnOGJSWYcFFLbV6QHu75QPzzffv/+ZZBWfaDPGbPe4zDbvYIfD+B1vXO5XUBmxacpguxQiPU06D1R3GEbHycdjVpgoexKMtx0CU/wyG8F3z0t01Qe5iejB5705kSOlY/lBajUL9axWPVt5eQbgwbw0vcFLw3nay6xPUt3PtFogusA1HFa9toRte57IQTNbihPG7FMHqSk0BL1fQbDkdM5IW75uQ7QTJaZbEX9+27Rag4c+sVxuBMxoZqvEsMd7YccInzCTVyAO7iLumxglr9O4EKBKhDwzxZxLCjHnl1vfNbb10zhxLzNhCklknbYK1eypI9h4TmyKxkNa7apmlAwL5GK2l9CT3vEqF6MFl1VIjtqLc9B6zbPslq6LkjKLsc3Iu6weS8mzNaVK+sTPHY3pRM+Tmp/8HXYTOZGJsJ2s8hO8PGbC0gYI229sL9LEHsGQef6//IMpTqQo1xtd+C6OL09zD1w0FNwz2a2F+YLaeLhZ6QSzTy5YeZN6bVgHKzYBktPfQyE3g1QAD94FmjApsHPdUfSV8D3p0oMLCzfQPgutoE8ci2bXI7hXbXC3opWAGT3mGzoayUlG2s3Keo/STtrNCCJHChKx85i08z6WHVfJr4XYP8MEqH5a1+WLsW0UVwYxbM2wIbEKBnHKAIQzI6+C8vIAR/0axIVXxJU4exPnA4sY+GfJ5NuSg6Q9ibxPJp5hwEe+slkl+AsVM8bMi7VRC3QNE3ihOVzWNX3kMacmlQOm2drDfeF0U0fC9RMasvCkvEKKUBSMNR/Ncc+XCG4bRBNsBdvQoatUzy5gUQ/PifOmM4gVAkOOxAr6XI6u3B3UQmjHiZfRZSUIxlVHI1fCCxRP0YiZNc5mhZZKLIzyoBWBtu/SvdFfmQzbqK7Tlp6aiCKXnW3qq1I8hp7rl/nMqKfwfSeC2dyKRCU/7hJDxl/ggCp0BDMYoWSnVhXh76zMZV89ep+ZuN6fsGRzfFSXWXQdk7CmBQs6LmAP77G5JYn/7B3//pWP/9Kx/GF/nDwF07g+wAUWBaUN4ODNI0JNjEOLN/tEbM3dmlZA4mwAxAJvJy/ACneEcXnZneGGmxW9EDHbzL5QbS2hwqjMxfyd+GfBGCLzuJzulKRJclSTMY/D3EdU+krPaIjd1C8kRW+xupseDuus3rvBAKV25ZqgIf0ZQHQ1l9sPiMZG90sMj5eX7THJXpglpb60R9HbduOGdZL+bp1HMbBmnvysG29Zm6kc/hwnopwB1jhEO2VUz+16nJOBzoUGY8rZJy8kxHlsaGM+HqX3lW9oIzt1IJcREJMDv+ASIIpb/U2VJCZfUs88Ri8Mh9U+6p3u34o15w742Hob7Td/M/Bq3hertN1KTTN9czKFHpOb3nzwTNJrqsgeQ48wpvySO1oWNndP7sg2si6gNemrLd38IHWtG5qnOpj+dU59BoqV9ciF+6CMN2KfMMLFYmET6Zuy5I5gBtKSuDKbGN4YqaQ+5pWgIAW9tx04HG7loQ4wfEztmOheZr5r40nSBsDW5DmUfmBQgZrjXtCo4PipFn/Pb8q1qBb44Xc5lmMK5R8liG17DUOSVujkOipeXEU2w2HgIAjpPg+wAXkTwQv333pik0TSUkNUz9ZDAoMfGSRm5cF+Nu2Ojw8OeTpwSKOuHskav1DynJi6R41zUDdsKGeEWOegSJibjD69ufOG3OAu7JWOLU9hdPj52CdDcvExfcx2khGkMKjEVxj7YS218C+2oa8melc/LvH5OGJ3D165ye1GRSQiMtipZ/qVug1vIwGh28JdwozEf+zefQxzP9EogJJtyJLk0LEdDS8p+jMii3H8oP1AVbqh/AD+r5OcKT2zmG+KmFrID+4uB4b8uaImCmogJeKo18ZsXOOkZwKIGNfxJt+BnleG1UaqteNXz24q8minEdD7OrlYzs51/quRIWM7WHZ/kyULF0XetXDVCS4DdI7h/1AWw6izIMTfuUzTM9NJRg/R42aUy1+QhYxDQ/AZji9gL44GzfY1niK9HEJ5WhidGz/tQDN+rQGeEfQ1rMIm5ND2yyFbrzH7d6GGstSJX/iMIUikMdCI6oY14m/rCxquni23zaN2Nv5d64mBHYcEIvGExG8KlTGYbFyRtXYunHOi3R5PR1AXh9Gd1F/THAsVoTVVHrKKaEZ2SpyZVJIpwuXV6NocCXbc0346x0LVF++XACSt/D6v0w99fWhFKlMg/p4FRqdwYyFmqox+rs5C4QtFwdqnZSRv5YPB87ZZS9UG4x7Ggj9D8KO9j0F6W7k+/skC1pXBmtaBnaE/iyKfEW76P6xT2WnclCfyWr7LY80dDW2oiBo8QWN5QHyYirXRd9CuYmH1IS/v9tfnWyk6BajeZprRKuI8U+gL2i7m9XaDqMjYM9zntWKnywaPg3+M3YI1y+IRtVCkNomP24DA9v3fHf93IYbeKidx3W21ReBHhoC27kWk+0AizUynHxmaG40beFW2YWIRgrqe0rVKs2EyyRquOJOru8JuxZjWa52iukHO4A7sMmompKNzoMj938mWC46ccuy1tmBCAkuXTSnIBx+n6hWhflkapcOc7QIZN9PzOWhXiSzNIhI45J/yp3MFGDbH7XtAo+aU2uDtJvNj97xi3n6BPlTlpsKm/YEk7h8+ifilGfaWCmyO3Yo7xNZeBW7/IMmab1MC5YTtLFkUopsJOsqELbxliaE4DLCmqGjmQOCZPi3AGbTxHMhdYXQF95jYQ/vSSnAiyN3tOnRQTsP4b0gILkAMajlJk/CwPYGZ6Gb2GMQb7aYCGqfkJbE9XSCctcvj1JZhrz9IC7jly/4ySGrhEBTfeyzE16vv0T/SPq5Pk9wHd++joeLO5sq3WOHU1Q9tls4tjeLnAQBT2l5bTdGtIx6fSwzu92qR9o3xQXirI1owP9uYE2etWYZ5nHX1Dtbg4NatyiBpJCxlA/TIq60dejPBnwRe5P9ffNSLky6Cx91QBh8K+BJ/sVmhYdBLnf+/8iuEtwmWJaMLvoIyWEj4VHnb6wMRUAo4RaBm7WccsfZCL9rspYnPPt6nC4ms3uu96WBsg5Aw6p3NhuX/m3iCbRIlNjvDudp+y0p05H7nds5dSD6sVUlYVJ1K/N2055RM6IEQWDR71tmxr6tMRgLKuPQM1COuhGItGAwia6OQ34k/aRqLUvnapeLkK/t4rzUEZ5v+lmqaPXbNnEWR1+dL+kciYnnvNkmdYy90cw6UHPIt87FbVyxH0k9JofzpWDFM36LCAbk63m/k7b8XboDI2pHhlSpmvSc6Lx0kZSAkPnZ/YlmOcMdxFUcDTMuNJjkH6JVWU0CmsuJsc9nod4tDs63L0O1Q/cqnVkN8+a/vaB+g2GAJKCxFs57Itr1C95d/wTe0GNAU02ioxY0qer1ur86oXwXeIAyZ7rQOVv07ldjoBdyCN4iCyiggSGqj4k5e1R1NxdawIzZbRhtQ6XMN3CrSgK0VUtgrW/NWa+/03NPWBcf/McpygB+pxMQ04pezbvQo9FVt9g2ofMwHqxjO+8nVW9iUM3Zw4Ei34P2Cp87LHlx2nzJ5nkxcVPkZX3Cf/UTOKSYYe2BwbfwxjR37B3ina24HQ8HQPvgm6yLETxzuNqfwcziGe3GbxvZJ1CgHMsZT6RaZ3++Gtv3rdhALfdKngpWKtPptISD4DzDswV/lfY8NqHrOlSTAzutg7TomqdGxJQOyI5+ziFEICmZrrxSuRT2Z1LAGRUN45C9T+YDHFEAx3d/ZmwQAef8R6V3wF3tVdviUBm5tj8oIuo0IFXWss5ZpPuXNnmPRis/pxxwL7eUJ5AUIJ6+XlYoxA3pjOrs3Q0hTVclc3s65Pt+InCXAEhAPM9jGP+aBYgiv1vXK7Oiul7i9EuPf4hvTOl0DgIULsqDSXbz4zABSDN+vgdH4GthJLLDrLdMyq79Ki4Uki1RKEerBoHdGFiYZulRBeEDaUqkvf4ZBDkAp6WmjeMeic/KjGWnsygfjyfQSkgArFzRp406HLf7dvBuBmDySGHxGyG9Mm2XLlvsPuhUOWTZvWOEnKX5nAmpb/ZmR2qxp2Q2dkC/5YDxU6ewO8yJux5WKfAG7u+IFoE/y4wygJwCWu+v524qyokKqvl/iGRLccDI4AEE5hvEuprpa1Pk/33vbDCu+0RYqcYlttxkdCo6gHOTJLlbYnMyAFWpnJXPzfocMAAAAA=",j_="data:image/webp;base64,UklGRnwAAABXRUJQVlA4TG8AAAAv/8f/AAfQ8AJG/wMCgWR/9QGK6H/Gf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5vwMA",Z_="data:image/webp;base64,UklGRigAAABXRUJQVlA4TBsAAAAv/8E/AAfQ8AJG/wMAivT/P0X0P/W///3vPwAA",K_="/biosfera/assets/saturn-2048-CpPPhVbg.webp",J_="/biosfera/assets/saturn-512-Dv_h71yl.webp",$_="data:image/webp;base64,UklGRnwAAABXRUJQVlA4TG8AAAAv/8f/AAfQ8AJG/wMCgWR/9QGK6H/Gf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5vwMA",ex="data:image/webp;base64,UklGRigAAABXRUJQVlA4TBsAAAAv/8E/AAfQ8AJG/wMAivT/P0X0P/W///3vPwAA",tx="/biosfera/assets/sun-2048-IhdahPdq.webp",nx="/biosfera/assets/sun-512-C698SzKD.webp",ix="/biosfera/assets/uranus-2048-j7VOdc5Y.webp",sx="data:image/webp;base64,UklGRggEAABXRUJQVlA4IPwDAAAQOgCdASoAAgABPi0WikQhoSEQBAAYAsS0t3ATvl/2/9X/x/96Qgj0/7n/PqYzoOEA9pw/L13Y9wAr6l09veZVFexGCIOS+l3VSrisAAmygmoZhP5GrCdwu5f7wkFJAasOpp92XlGlw8/DHKNPSUWYaLh4Vrst96B9/lXQ6MooUcY57daYdCaQ9EPj9CaQ9EPj9CaQROnKh8OLQwOf071jiiHx95/P0R1k22AqybbAVZNtgKsm2Z1Vdlv5+GOUaekosw26+CFJLORTWXZb+FGHn4Y5Rp6SizDbr4IUks5FNZdlv5+GMt2eWMsrL00GiNc0btTu+ijj0OmFQH2NNsabY02xptjTbGm2NNsabY02xptjTbGm2NNsabY02xptjTbGm2NNsabY04Ap+hu89RU/eeoqfvPUVP3nqAF3nqKn7z1FT956ip+89RU/c5C1sUURuSFAvz131OLdqqMiFZVVUej5zjae+oomUYYGWKGlw86FJD4QErKIXOEYwiLCMYRFhGMIiwjGERYMAiMLC89UR4MTJ8EXEvBj5KlrnD7ceh98eIASf7QYzgCUTLwKx40GMtk22AqvAZolqrsfK5giLGm+4ZJWrxcmLNE3JaxtQOA0qBW81ru4eAD++/vT/6P0ZjjY///mCfxu+knuo8Nt288kj/PAJHrGlGuZ+0xihw1IKyCmojo9Y0o1zP2mMUbw8aydck4CKSJ7cE1h7fDa+mDgYCOkxFA/zt5Q3/SIGLBSe34lbLWpXckv5S3JEdJfl8uiyDbqGG/adV+PGyegErvl/hp8hxhEGhH15RUNv7ld9KY2H6InLaTwsBP7RumVHd0Lz+kxL3VJAAAAAAC+kuao1k1WXZoAAAAAAmxxL+RfgJsVQLw0C8NBrp62kRX19womg109bSIr6+4UTQa6etpEV9fcKJoNdtAg8287tHOg6DoOg6DoOg6D14pez8hgAAAAB1qET2HS4OqZkZRlGUZRlGUZRlGVj1PvP4/wKpIgAAAAAAAAABteQLzB/2g0uDpoUjoZ0a/UmXjFxolrPFa7IEH3beOtM5Up/qTLxi40S1nitdkCD7tvHWmgvRnQdmh4YqixM89tqRhXlsMUCn8OrmGEvR+8I1Sy/m+ZKVVfT+HVzDCXo/eEapZfziwf4eRn/C3zqqc1Ym8/7RTCo4ASM/4W+dVTmrE3n/aKYVHAEfiuMKaXB0rO7eKtApX2rKgW9WQeiCa+wgI9EMd3hxdYjQvqveoFeIyRyRCM8EKnnSSz8wDpdZTXWfFFfvild5VGaa6J9T86FPqKF0+NizhoU1MjmbpD5CBacDfc+Eblg2elwAHlEZUM+B5iI9AFODQAF7EZUM+JGAA=",ax="data:image/webp;base64,UklGRnwAAABXRUJQVlA4TG8AAAAv/8f/AAfQ8AJG/wMCgWR/9QGK6H/Gf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5vwMA",rx="data:image/webp;base64,UklGRigAAABXRUJQVlA4TBsAAAAv/8E/AAfQ8AJG/wMAivT/P0X0P/W///3vPwAA",ox="/biosfera/assets/venus-2048-ClpMs7hE.webp",lx="/biosfera/assets/venus-512-DCARToKx.webp",cx="data:image/webp;base64,UklGRnwAAABXRUJQVlA4TG8AAAAv/8f/AAfQ8AJG/wMCgWR/9QGK6H/Gf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5z3/+85///Oc///nPf/7zn//85z//+c9//vOf//znP//5vwMA",hx="data:image/webp;base64,UklGRigAAABXRUJQVlA4TBsAAAAv/8E/AAfQ8AJG/wMAivT/P0X0P/W///3vPwAA",ux={key:"earth",kind:"earth",width:4096,height:2048,source:"Solar System Scope",filename:"8k_earth_daymap.jpg",low:"earth-512.webp",high:"earth-4096.webp",sha256:"88ab060b6e7d241cfc590c69f528fab2b3247b738d40124cb590999a6fe44abc",reliefLow:"earth-relief-512.webp",reliefHigh:"earth-relief-2048.webp",normalLow:"earth-normal-512.webp",normalHigh:"earth-normal-2048.webp",medium:"earth-2048.webp"},dx={key:"moon",kind:"crater",width:4096,height:2048,source:"Solar System Scope",filename:"8k_moon.jpg",low:"moon-512.webp",high:"moon-4096.webp",sha256:"d1875bcec83588ca25e4802e576f6bb9f88b39e1e403cb41ff55867419c54796",reliefLow:"moon-relief-512.webp",reliefHigh:"moon-relief-2048.webp",medium:"moon-2048.webp"},fx={key:"mars",kind:"mars",width:4096,height:2048,source:"Solar System Scope",filename:"8k_mars.jpg",low:"mars-512.webp",high:"mars-4096.webp",sha256:"4cc52149924abc6ae507d63032f994e1d42a55cb82c09e002d1a567ff66c23ee",reliefLow:"mars-relief-512.webp",reliefHigh:"mars-relief-2048.webp",medium:"mars-2048.webp"},px={key:"mercury",kind:"crater",width:2048,height:1024,source:"Solar System Scope",filename:"2k_mercury.jpg",low:"mercury-512.webp",high:"mercury-2048.webp",sha256:"5a5c80607f643496bac9a631e71957def35ed788895f18b678ac849c2b38e48a",reliefLow:"mercury-relief-512.webp",reliefHigh:"mercury-relief-2048.webp"},mx={key:"venus",kind:"venus",width:2048,height:1024,source:"Solar System Scope",filename:"2k_venus_atmosphere.jpg",low:"venus-512.webp",high:"venus-2048.webp",sha256:"225012ad4911730605c4e189ca2a3bf674fce50cc48aab4102b936b47d6991ac",reliefLow:"venus-relief-512.webp",reliefHigh:"venus-relief-2048.webp"},gx={key:"jupiter",kind:"jupiter",width:2048,height:1024,source:"Solar System Scope",filename:"2k_jupiter.jpg",low:"jupiter-512.webp",high:"jupiter-2048.webp",sha256:"b0f04d005350252636b0e3396fc592548cbd9e9126b269d32d5c6abd4b0e4f2b",reliefLow:"jupiter-relief-512.webp",reliefHigh:"jupiter-relief-2048.webp"},Ax={key:"saturn",kind:"saturn",width:2048,height:1024,source:"Solar System Scope",filename:"2k_saturn.jpg",low:"saturn-512.webp",high:"saturn-2048.webp",sha256:"54a900ca9bf7ab62e70f862852759abdf342e6d6436a95a2fe9ebdb6bcd3bbac",reliefLow:"saturn-relief-512.webp",reliefHigh:"saturn-relief-2048.webp"},_x={key:"uranus",kind:"uranus",width:2048,height:1024,source:"Solar System Scope",filename:"2k_uranus.jpg",low:"uranus-512.webp",high:"uranus-2048.webp",sha256:"d15239d46f82d3ea13d2b260b5b29b2a382f42f2916dae0694d0387b1204a09d",reliefLow:"uranus-relief-512.webp",reliefHigh:"uranus-relief-2048.webp"},xx={key:"neptune",kind:"neptune",width:2048,height:1024,source:"Solar System Scope",filename:"2k_neptune.jpg",low:"neptune-512.webp",high:"neptune-2048.webp",sha256:"cb42ea82709741d28b0af44d8b283cbc6dbd0c521a7f0e1e1e010ade00977df6",reliefLow:"neptune-relief-512.webp",reliefHigh:"neptune-relief-2048.webp"},vx={key:"sun",kind:"sun",width:2048,height:1024,source:"Solar System Scope",filename:"2k_sun.jpg",low:"sun-512.webp",high:"sun-2048.webp",sha256:"ff0f076ba65e03b5ab518451bc96699325be38e3ccbdd5869ee1c00f3a0c8816"},Mx={key:"terrestrial1",kind:"rock",width:2e3,height:1e3,source:"Textures for Planets",filename:"Terrestrial1.png",low:"terrestrial1-512.webp",high:"terrestrial1-2000.webp",sha256:"c0ea5e8b8a88fd7a03ccbe49df1e6881458c5e9fdcdff8f9199ede0ded5129de",reliefLow:"terrestrial1-relief-512.webp",reliefHigh:"terrestrial1-relief-2000.webp"},Sx={key:"terrestrial2",kind:"rock",width:2e3,height:1e3,source:"Textures for Planets",filename:"Terrestrial2.png",low:"terrestrial2-512.webp",high:"terrestrial2-2000.webp",sha256:"1ecc2bedf60fd341e57abde04528cecc07b79a56b1dc9109835af2c555d0dd20",reliefLow:"terrestrial2-relief-512.webp",reliefHigh:"terrestrial2-relief-2000.webp"},bx={key:"terrestrial3",kind:"rock",width:2e3,height:1e3,source:"Textures for Planets",filename:"Terrestrial3.png",low:"terrestrial3-512.webp",high:"terrestrial3-2000.webp",sha256:"e153eae1b92dea130f56d7b05635358cb13c6c3ae2cab8c776e5347457631076",reliefLow:"terrestrial3-relief-512.webp",reliefHigh:"terrestrial3-relief-2000.webp"},yx={key:"terrestrial4",kind:"rock",width:2e3,height:1e3,source:"Textures for Planets",filename:"Terrestrial4.png",low:"terrestrial4-512.webp",high:"terrestrial4-2000.webp",sha256:"eb190e22f706c3534f23099724f8517481fb6a79b670a63d863dffcedbc12e47",reliefLow:"terrestrial4-relief-512.webp",reliefHigh:"terrestrial4-relief-2000.webp"},Ex={key:"gas1",kind:"jupiter",width:2e3,height:1e3,source:"Textures for Planets",filename:"Gaseous1.png",low:"gas1-512.webp",high:"gas1-2000.webp",sha256:"f9ffca5fcae06ec79e773d6d08e79d58405624ff5aecd17d5808556f157157bc",reliefLow:"gas1-relief-512.webp",reliefHigh:"gas1-relief-2000.webp"},wx={key:"gas2",kind:"jupiter",width:2e3,height:1e3,source:"Textures for Planets",filename:"Gaseous2.png",low:"gas2-512.webp",high:"gas2-2000.webp",sha256:"9a4b20f746144b84de178f808504b878da1ad94fa7e20994fcf01bcf79ca65ce",reliefLow:"gas2-relief-512.webp",reliefHigh:"gas2-relief-2000.webp"},Cx={key:"gas3",kind:"jupiter",width:2e3,height:1e3,source:"Textures for Planets",filename:"Gaseous3.png",low:"gas3-512.webp",high:"gas3-2000.webp",sha256:"adc7f848040b6efb1e5a740e0d4c73a761d0134052e1a89a12a2b4c9d9a663af",reliefLow:"gas3-relief-512.webp",reliefHigh:"gas3-relief-2000.webp"},Tx={key:"gas4",kind:"jupiter",width:2e3,height:1e3,source:"Textures for Planets",filename:"Gaseous4.png",low:"gas4-512.webp",high:"gas4-2000.webp",sha256:"ab7e4d85035b015de2faa441a206a463376035a52c37bad0d0521274e731c0a8",reliefLow:"gas4-relief-512.webp",reliefHigh:"gas4-relief-2000.webp"},Ix={key:"alpine",kind:"earth",width:2e3,height:1e3,source:"Textures for Planets",filename:"Alpine.png",low:"alpine-512.webp",high:"alpine-2000.webp",sha256:"716b041ffada13ba7bda5bccfabc45394a748522e2a2e52b318c8691597116b1",reliefLow:"alpine-relief-512.webp",reliefHigh:"alpine-relief-2000.webp"},Rx={key:"savannah",kind:"earth",width:2e3,height:1e3,source:"Textures for Planets",filename:"Savannah.png",low:"savannah-512.webp",high:"savannah-2000.webp",sha256:"ac121ae2772ef205663660fc4623eced7b03d13d00e920448b9b2d0bcf09227f",reliefLow:"savannah-relief-512.webp",reliefHigh:"savannah-relief-2000.webp"},Px={key:"swamp",kind:"earth",width:2e3,height:1e3,source:"Textures for Planets",filename:"Swamp.png",low:"swamp-512.webp",high:"swamp-2000.webp",sha256:"a7352d6515bb38b8ee6b2f873c70925515701dcd079b72862787907b36277a10",reliefLow:"swamp-relief-512.webp",reliefHigh:"swamp-relief-2000.webp"},Dx={key:"tropical",kind:"earth",width:2e3,height:1e3,source:"Textures for Planets",filename:"Tropical.png",low:"tropical-512.webp",high:"tropical-2000.webp",sha256:"66c10bbb5f089c75d10ef177b9edba12d4099d7fb7857664246482b495d34d4f",reliefLow:"tropical-relief-512.webp",reliefHigh:"tropical-relief-2000.webp"},Lx={key:"icy",kind:"ice",width:2e3,height:1e3,source:"Textures for Planets",filename:"Icy.png",low:"icy-512.webp",high:"icy-2000.webp",sha256:"d1a182f031d92262e436beed17eba563c393d9100c6465c20672dd7717b7a426",reliefLow:"icy-relief-512.webp",reliefHigh:"icy-relief-2000.webp"},Ux={key:"martian",kind:"mars",width:2e3,height:1e3,source:"Textures for Planets",filename:"Martian.png",low:"martian-512.webp",high:"martian-2000.webp",sha256:"29310b474d5789b82e520958a9d5a8fbd9a3db369a3c395bd8b91e3cbf3d38d1",reliefLow:"martian-relief-512.webp",reliefHigh:"martian-relief-2000.webp"},Nx={key:"venusian",kind:"venus",width:2e3,height:1e3,source:"Textures for Planets",filename:"Venusian.png",low:"venusian-512.webp",high:"venusian-2000.webp",sha256:"ddb7a0e4723e0f47a61c2090a5ce73bd996e3c715590c0902d7eca54ad210221",reliefLow:"venusian-relief-512.webp",reliefHigh:"venusian-relief-2000.webp"},Bx={key:"volcanic",kind:"lava",width:2e3,height:1e3,source:"Textures for Planets",filename:"Volcanic.png",low:"volcanic-512.webp",high:"volcanic-2000.webp",sha256:"a86cbf72816822b0f3da3b80619db69922b0ffa8da0dad26f9707f9d59a0d07b",reliefLow:"volcanic-relief-512.webp",reliefHigh:"volcanic-relief-2000.webp"},Fx={key:"cloud1",kind:"cloud",width:2e3,height:1e3,source:"Textures for Planets",filename:"Clouds1.png",low:"cloud1-512.webp",high:"cloud1-2000.webp",sha256:"063b922a8e45cb7525bf58acc4db65557c722a5ba9892c597c7fd28c56ebc19b"},Ox={key:"cloud2",kind:"cloud",width:2e3,height:1e3,source:"Textures for Planets",filename:"Clouds2.png",low:"cloud2-512.webp",high:"cloud2-2000.webp",sha256:"dec6ecfe11de2b45117ff77f8119c2c8f0b0d1cca7f9962d6945096f913fbc7f"},zx={key:"cloud3",kind:"cloud",width:2e3,height:1e3,source:"Textures for Planets",filename:"Clouds3.png",low:"cloud3-512.webp",high:"cloud3-2000.webp",sha256:"4f2d6f103556022f4c29391d3e6e1b7258e4f9b801bed1143ca66b8b3b0f6ad5"},kx={key:"cloud4",kind:"cloud",width:2e3,height:1e3,source:"Textures for Planets",filename:"Clouds4.png",low:"cloud4-512.webp",high:"cloud4-2000.webp",sha256:"db63868cb20bf1b2e85b1ef173546708e1404440980a794a371a8df3aada8491"},nc={earth:ux,moon:dx,mars:fx,mercury:px,venus:mx,jupiter:gx,saturn:Ax,uranus:_x,neptune:xx,sun:vx,"earth-clouds":{key:"earth-clouds",kind:"cloud",width:2048,height:1024,source:"Solar System Scope",filename:"2k_earth_clouds.jpg",low:"earth-clouds-512.webp",high:"earth-clouds-2048.webp",sha256:"fffd7f68d41b37274822150e54a6ef605af1d3ec35624d9f628c3b896bfa42ed"},terrestrial1:Mx,terrestrial2:Sx,terrestrial3:bx,terrestrial4:yx,gas1:Ex,gas2:wx,gas3:Cx,gas4:Tx,alpine:Ix,savannah:Rx,swamp:Px,tropical:Dx,icy:Lx,martian:Ux,venusian:Nx,volcanic:Bx,cloud1:Fx,cloud2:Ox,cloud3:zx,cloud4:kx},Hu=nc;function Vu(n){let e=2166136261;for(const t of String(n.name||n.id))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}const Ih={Mercurio:"mercury",Venus:"venus",Tierra:"earth",Marte:"mars",Júpiter:"jupiter",Saturno:"saturn",Urano:"uranus",Neptuno:"neptune",Luna:"moon",Sol:"sun"},Rh={earth:["alpine","savannah","swamp","tropical"],rock:["terrestrial1","terrestrial2","terrestrial3","terrestrial4","martian","alpine","savannah","tropical"],crater:["moon","mercury","martian","terrestrial4"],ice:["icy","icy","moon","alpine","terrestrial3"],lava:["volcanic"],venus:["venusian","venus"],jupiter:["gas1","gas2","gas3","gas4","jupiter","saturn"],saturn:["gas1","gas2","gas3","gas4","saturn"],neptune:["neptune","uranus","gas2","gas3"],uranus:["uranus","gas2"]};function Gx(n,e){let t=Ih[n.name];if(!t){const i=Rh[e]||Rh.rock;t=i[Vu(n)%i.length]}return{...nc[t],real:!!Ih[n.name]}}function Hx(n){return nc[n.name==="Tierra"?"earth-clouds":"cloud"+(Vu(n)%4+1)]}const Vx=Object.assign({"./assets/planet-library/earth-2048.webp":v_,"./assets/planet-library/earth-4096.webp":M_,"./assets/planet-library/earth-512.webp":S_,"./assets/planet-library/earth-clouds-2048.webp":b_,"./assets/planet-library/earth-clouds-512.webp":y_,"./assets/planet-library/earth-normal-2048.webp":E_,"./assets/planet-library/earth-normal-512.webp":w_,"./assets/planet-library/earth-relief-2048.webp":C_,"./assets/planet-library/earth-relief-512.webp":T_,"./assets/planet-library/jupiter-2048.webp":I_,"./assets/planet-library/jupiter-512.webp":R_,"./assets/planet-library/jupiter-relief-2048.webp":P_,"./assets/planet-library/jupiter-relief-512.webp":D_,"./assets/planet-library/mars-2048.webp":L_,"./assets/planet-library/mars-4096.webp":U_,"./assets/planet-library/mars-512.webp":N_,"./assets/planet-library/mars-relief-2048.webp":B_,"./assets/planet-library/mars-relief-512.webp":F_,"./assets/planet-library/mercury-2048.webp":O_,"./assets/planet-library/mercury-512.webp":z_,"./assets/planet-library/mercury-relief-2048.webp":k_,"./assets/planet-library/mercury-relief-512.webp":G_,"./assets/planet-library/moon-2048.webp":H_,"./assets/planet-library/moon-4096.webp":V_,"./assets/planet-library/moon-512.webp":Q_,"./assets/planet-library/moon-relief-2048.webp":W_,"./assets/planet-library/moon-relief-512.webp":X_,"./assets/planet-library/neptune-2048.webp":q_,"./assets/planet-library/neptune-512.webp":Y_,"./assets/planet-library/neptune-relief-2048.webp":j_,"./assets/planet-library/neptune-relief-512.webp":Z_,"./assets/planet-library/saturn-2048.webp":K_,"./assets/planet-library/saturn-512.webp":J_,"./assets/planet-library/saturn-relief-2048.webp":$_,"./assets/planet-library/saturn-relief-512.webp":ex,"./assets/planet-library/sun-2048.webp":tx,"./assets/planet-library/sun-512.webp":nx,"./assets/planet-library/uranus-2048.webp":ix,"./assets/planet-library/uranus-512.webp":sx,"./assets/planet-library/uranus-relief-2048.webp":ax,"./assets/planet-library/uranus-relief-512.webp":rx,"./assets/planet-library/venus-2048.webp":ox,"./assets/planet-library/venus-512.webp":lx,"./assets/planet-library/venus-relief-2048.webp":cx,"./assets/planet-library/venus-relief-512.webp":hx}),Ph=new Map,Qx=new gp;let Qu=4,Wu=4096;function Wx(n){Qu=Math.min(8,n.capabilities.getMaxAnisotropy()),Wu=Math.min(innerWidth<700?2048:4096,n.capabilities.maxTextureSize)}function xo(n,e=255,t=!1){const i=document.createElement("canvas");i.width=i.height=1;const s=i.getContext("2d");s.fillStyle=`rgba(${n.join(",")},${e/255})`,s.fillRect(0,0,1,1);const a=new Lu(i);return a.colorSpace=t?Xt:yn,a.wrapS=Ms,a.anisotropy=Qu,a}function vo(n){const e=Vx["./assets/planet-library/"+n];return e?new Promise((t,i)=>{Qx.load(e,s=>{const a=s.image;s.dispose(),t(a)},void 0,i)}):Promise.reject(new Error("Missing local texture "+n))}function Mo(n,e){n.dispose(),n.image=e,n.needsUpdate=!0}function So(n,e){Mo(n.color,e.color),e.relief&&Mo(n.relief,e.relief),e.normal&&Mo(n.normal,e.normal),n.width=e.color.width,n.height=e.color.height}async function ic(n,e){const t=n.spec,i=e?Math.min(t.width,Wu):512;if(n.requested=i,!e&&n.base){n.token++,So(n,n.base);return}if(e&&n.width>=i)return;const s=++n.token;try{const[a,o,r]=await Promise.all([vo(e?i<t.width&&t.medium?t.medium:t.high:t.low),t.reliefLow?vo(e&&t.reliefHigh||t.reliefLow):null,t.normalLow?vo(e?t.normalHigh:t.normalLow):null]),l={color:a,relief:o,normal:r};e||(n.base=l),s===n.token&&So(n,l)}catch(a){n.error=String(a),n.base&&n.width<512&&So(n,n.base)}}function sc(n){let e=Ph.get(n.key);return e||(e={key:n.key,type:n.kind,source:n.source,spec:n,library:!0,width:1,height:1,requested:512,token:0,color:xo([115,112,105],n.kind==="cloud"?0:255,!0),relief:xo([128,230,0]),normal:n.normalLow?xo([128,128,255]):null},Ph.set(n.key,e),ic(e,!1),e)}const Xx=(n,e)=>sc(n.referenceTexture?Hu[n.referenceTexture]:Gx(n,e)),qx=n=>sc(Hx(n)),Yx=()=>{const n=sc(Hu.sun);return yl(n),n.color};function yl(n){ic(n,!0)}function Dh(n){ic(n,!1)}const Lh={type:"change"},ac={type:"start"},Xu={type:"end"},qa=new pa,Uh=new oi,jx=Math.cos(70*Mu.DEG2RAD),bt=new R,$t=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bo=1e-6;class Zx extends bp{constructor(e,t=null){super(e,t),this.state=et.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Ni,this._lastTargetPosition=new R,this._quat=new Ni().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sh,this._sphericalDelta=new sh,this._scale=1,this._panOffset=new R,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new R,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jx.bind(this),this._onPointerDown=Kx.bind(this),this._onPointerUp=$x.bind(this),this._onContextMenu=rv.bind(this),this._onMouseWheel=nv.bind(this),this._onKeyDown=iv.bind(this),this._onTouchStart=sv.bind(this),this._onTouchMove=av.bind(this),this._onMouseDown=ev.bind(this),this._onMouseMove=tv.bind(this),this._interceptControlDown=ov.bind(this),this._interceptControlUp=lv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lh),this.update(),this.state=et.NONE}update(e=null){const t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$t:i>Math.PI&&(i-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=bt.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new R(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<jx?this.object.lookAt(this.target):(Uh.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(Uh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>bo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bo||this._lastTargetPosition.distanceToSquared(this.target)>bo?(this.dispatchEvent(Lh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;bt.copy(s).sub(this.target);let a=bt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,o=i.width,r=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Kx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Jx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function $x(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xu),this.state=et.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ev(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=et.DOLLY;break;case ds.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=et.ROTATE}break;case ds.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(ac)}function tv(n){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function nv(n){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(n.preventDefault(),this.dispatchEvent(ac),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Xu))}function iv(n){this.enabled!==!1&&this._handleKeyDown(n)}function sv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=et.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=et.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(ac)}function av(n){switch(this._trackPointer(n),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=et.NONE}}function rv(n){this.enabled!==!1&&n.preventDefault()}function ov(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(n,e,t={id:0,star:n.star,motion:n.starMotion}){if(!n.bodies.includes(e))return 0;const i=dn(n,e),s=pt(t.star,n.age)*Nt,a=t.motion,o=e.motion;if(a&&o)for(const r of["x","y","z","vx","vy","vz"])a[r]=(a[r]*s+o[r]*i)/(s+i);return t.star.accretedEarth=(t.star.accretedEarth||0)+i,n.bodies=n.bodies.filter(r=>r!==e),n.moons=n.moons.filter(r=>r.parentId!==e.id),n.dynamicsRevision=(n.dynamicsRevision||0)+1,n.log(`${e.name} ha sido absorbido por ${t.star.name||"la estrella"}.`,"impact"),i}function hv(n){let e=0;for(const t of[...n.bodies])if(t.motion)for(const i of Cs(n)){if(!i.motion)continue;const s=i.motion,a=t.motion;if(Math.hypot(a.x-s.x,a.y-s.y,a.z-s.z)<=Nl(i.star,n.age)+_s(t)*Rd){cv(n,t,i),e++;break}}return e}function Nh(n,e,t,i,s){if(!(i>0&&i<t)||!e.motion)return;const a=e.motion,o=Cs(n),r=[];for(const d of n.bodies){if(!d.motion)continue;const p=or(d,a,t,dn(n,d)/Nt);if(!p?.bound)continue;const g=t/(p.R*p.R),_=o.filter(m=>m.id!==e.id&&m.motion).reduce((m,f)=>m+(s.get(f.id)||pt(f.star,n.age))/Math.max(1e-20,(d.motion.x-f.motion.x)**2+(d.motion.y-f.motion.y)**2+(d.motion.z-f.motion.z)**2),0);g<9*_||r.push({s:d.motion,m:dn(n,d)/Nt,orbit:p})}if(o.length===2)for(const d of o){if(d.id===e.id||!d.motion)continue;const p=s.get(d.id)||pt(d.star,n.age),g=or({motion:d.motion},a,t,p);g?.bound&&r.push({s:d.motion,m:p,orbit:g})}if(!r.length)return;const l=["x","y","z","vx","vy","vz"],c=Object.fromEntries(l.map(d=>[d,a[d]])),h=i+r.reduce((d,p)=>d+p.m,0),u=l.map(d=>i*c[d]+r.reduce((p,g)=>p+g.m*g.s[d],0));for(const d of r){const p=(t+d.m)/(i+d.m);d.relative=l.map((g,_)=>(d.s[g]-c[g])*(_<3?p:1/p))}l.forEach((d,p)=>{a[d]=(u[p]-r.reduce((g,_)=>g+_.m*_.relative[p],0))/h});for(const d of r)l.forEach((p,g)=>d.s[p]=a[p]+d.relative[g])}function Bh(n,e,t){const i=Cs(n),s=new Map(i.map(a=>[a.id,pt(a.star,e)]));for(const a of i){const o=en(a.star,e),r=en(a.star,t),l=o.mass,c=r.mass;if(Math.abs(c-l)<1e-15)continue;const h=(a.star.born||0)+o.life*1.1;if(o.initialMass>=8&&e<h&&t>=h){const d=o.initialMass*.85+(a.star.accretedEarth||0)/Nt;Nh(n,a,l,d,s),s.set(a.id,c),n.log(`Supernova: ${a.star.name||"la estrella"} pasa de ${d.toFixed(3)} a ${c.toFixed(3)} M☉. La eyección rápida puede liberar órbitas.`,"star")}else Nh(n,a,l,c,s),s.set(a.id,c);n.dynamicsRevision=(n.dynamicsRevision||0)+1}}function ms(n,e){return Math.sqrt(n*n*n/e)}function uv(n,e,t){const i=(n.phase+2*Math.PI*e/ms(n.a,t))%(2*Math.PI),s=n.e||0;let a=i;for(let u=0;u<6;u++)a-=(a-s*Math.sin(a)-i)/(1-s*Math.cos(a));const o=n.a*(Math.cos(a)-s),r=n.a*Math.sqrt(1-s*s)*Math.sin(a),l=n.node||0,c=o*Math.cos(l)-r*Math.sin(l),h=o*Math.sin(l)+r*Math.cos(l);return{x:c,y:h*Math.sin(n.inc||0),z:h*Math.cos(n.inc||0)}}function as(n){return n>=.1?"planet":n>=.005?"embryo":"asteroid"}class Oi{constructor(e=Math.floor(Math.random()*di.length)){this.chemistryModelVersion=1,this.physicsModelVersion=8,this.age=0,this.nextId=1,this.systemSeed=Math.floor(Math.random()*4294967296),this.star={type:e,born:0},this.bodies=[],this.clouds=[],this.companions=[],this.lost=0,this.input=0,this.events=[],this.mergers=0,this.fragmentations=0,this.moons=[],this.impacts=[],this.impactId=0,this.evolve=!0,this.systemName="Universo libre",this.log("Una nube molecular comienza a colapsar.","birth")}log(e,t="info"){this.events.unshift({age:this.age,text:e,kind:t}),this.events=this.events.slice(0,40)}addBody(e,t,i={}){const s={id:this.nextId++,mass:e,a:t,e:.02+Math.random()*.06,inc:(Math.random()-.5)*.09,node:Math.random()*6.28,phase:Math.random()*6.28,ice:t>2.7*Math.sqrt(en(this.star,this.age).lum),...i};return s.name=s.name||Ya(s.id),s.appearanceSeed??=rs(this.systemSeed^Math.imul(s.id,2654435761)),s.composition=s.composition?Gt(s.composition):ta(s),s.gas=(s.composition.H||0)+(s.composition.He||0)>45,s.kind=s.isPlanet?"planet":as(s.mass),this.bodies.push(s),s}add(e,t,i=1,s=null){const a=s?Gt(s):null;if(this.bodies.length>220)return this.log("Límite del MVP: espera a que la materia se agregue."),!1;if(e==="companion")return this.companions.length?!1:(this.companions.push({id:this.nextId++,type:Math.floor(Math.random()*3),born:this.age,a:Math.max(50,t*5),phase:Math.random()*6.28}),this.log("Compañera añadida: gravedad recíproca activa. Estado orbital inicial aproximado."),!0);if(this.evolve||(this.evolve=!0,this.log("Materia añadida: evolución y colisiones activadas.","info")),this.input+=i,e==="cloud"||e==="gas")this.clouds.push({id:this.nextId++,name:Ya(this.nextId),a:t,mass:i,initial:i,born:this.age,gas:e==="gas",composition:a||Gt(ci[e==="gas"?"gas":"rock"])}),this.log(e==="gas"?"Nube de hidrógeno y helio añadida.":"Disco de polvo y roca añadido.");else if(e==="planet")this.addBody(i,t,{isPlanet:!0,gas:i>=15,...a?{composition:a}:{}}),this.log("Cuerpo planetario añadido: gravedad mutua activa.","formation");else{for(let o=0;o<24;o++)this.addBody(i/24,t*(.88+Math.random()*.24),a?{composition:a}:{});this.log("Enjambre de planetesimales en órbitas próximas.")}return!0}step(e){if(!Number.isFinite(e)||e<=0||!this.evolve)return;const t=this.age;this.age+=e,Bh(this,t,this.age);for(const a of[...this.clouds]){const o=1-Math.exp(-e/(a.gas?1.5:.6)),r=a.mass*o;if(a.gas){const l=this.bodies.find(c=>c.mass>=10&&Math.abs(c.a-a.a)<a.a*.35);l?(Mc(l,r,a.composition||Gt(ci.gas)),l.kind="planet"):this.lost+=r}else r>1e-10&&(this.bodies.length<220?this.addBody(r,a.a*(.85+Math.random()*.3),{composition:a.composition||Gt(ci.rock)}):Mc(this.bodies.reduce((l,c)=>Math.abs(l.a-a.a)<Math.abs(c.a-a.a)?l:c),r,a.composition||Gt(ci.rock)));a.mass-=r,a.mass<a.initial*.01&&(this.lost+=a.mass,this.clouds=this.clouds.filter(l=>l!==a),this.log(a.gas?"El gas libre se ha dispersado.":"El polvo se ha condensado en planetesimales.","formation"))}const i=Math.min(60,Math.ceil(this.bodies.length*e*4));for(let a=0;a<i&&this.bodies.length>1;a++){const o=Math.floor(Math.random()*this.bodies.length),r=this.bodies[o],l=this.bodies.filter(p=>p!==r&&!r.motion&&!p.motion&&!r.isPlanet&&!p.isPlanet&&Math.abs(p.a-r.a)<.12*r.a+(r.e+p.e)*r.a*.5);if(!l.length||Math.random()>Math.min(.9,e*10))continue;const c=l[Math.floor(Math.random()*l.length)],h=r.mass+c.mass,u=Math.sqrt(887*pt(this.star,this.age)/r.a)*(r.e+c.e)*.5,d=11.2*Math.pow(h,1/3);this.collide(r,c,u>d*2&&Math.random()<.45?"fragment":"merge")}const s=en(this.star,this.age);this.lastStage&&this.lastStage!==s.name&&this.log("Evolución estelar: "+s.name+".","star"),this.lastStage=s.name,hv(this)}collide(e,t,i="merge"){if(e===t||!this.bodies.includes(e)||!this.bodies.includes(t))return null;dn(this,t)>dn(this,e)&&([e,t]=[t,e]);const s={id:++this.impactId,kind:i,age:this.age,a:{...e},b:{...t},survivor:e.id},a=dn(this,e),o=dn(this,t),r=_s(e),l=_s(t),c=e.motion&&t.motion?Object.fromEntries(["x","y","z","vx","vy","vz"].map(p=>[p,(e.motion[p]*a+t.motion[p]*o)/(a+o)])):null,h=e.mass+t.mass,u=as(Math.max(e.mass,t.mass)),d=Zh(e.composition,e.mass,t.composition,t.mass);if(i==="fragment"){e.composition={...d},t.composition={...d};for(const p of[e,t])delete p.referenceTexture,delete p.appearance,delete p.surfaceFamily,delete p.climate,p.gas=(d.H||0)+(d.He||0)>45;this.lost+=h*.04,e.mass*=.96,t.mass*=.96,c||(e.e*=.8,t.e*=.8),e.radius&&(e.radius*=Math.cbrt(.96)),t.radius&&(t.radius*=Math.cbrt(.96)),e.kind=as(e.mass),t.kind=as(t.mass),this.fragmentations++}else{e.a=((e.mass*Math.sqrt(e.a*(1-e.e*e.e))+t.mass*Math.sqrt(t.a*(1-t.e*t.e)))/h)**2,c&&(e.motion=c),e.composition=d,delete e.climate,delete e.referenceTexture,delete e.appearance,delete e.surfaceFamily,e.mass=h,e.radius=Math.cbrt(r**3+l**3),t.mass>.01*s.a.mass&&(delete e.referenceTexture,delete e.appearance),e.isPlanet=e.isPlanet||t.isPlanet,e.e=Math.min(e.e,t.e)*.7,e.kind=e.isPlanet?"planet":as(h),e.ice=e.ice||t.ice,e.gas=(d.H||0)+(d.He||0)>45,e.inc*=.9,this.bodies=this.bodies.filter(g=>g!==t);for(const g of this.moons)g.parentId===t.id&&(g.parentId=e.id);if(c){const g=or(e,this.starMotion,pt(this.star,this.age),dn(this,e)/Nt);g&&(e.a=g.bound?g.a:g.R,e.e=Math.min(.99,g.e))}this.mergers++;const p=Math.sqrt(887*pt(this.star,this.age)/e.a)*(s.a.e+s.b.e)*.5;e.mass>=.25&&p>11.2*Math.cbrt(h)*.1&&Math.random()<.35&&this.formMoon(e.id),e.kind!==u&&this.log(`${e.name}: ${e.kind==="planet"?"se ha formado un protoplaneta":"ha nacido un embrión planetario"}.`,"formation")}return this.log(`${s.a.name} + ${s.b.name}: ${i==="fragment"?"impacto con fragmentación":"fusión por impacto"}.`,"impact"),this.validateMoons(),this.impacts.push(s),this.impacts.length>32&&this.impacts.shift(),this.dynamicsRevision=(this.dynamicsRevision||0)+1,s}formMoon(e,t={}){const i=this.bodies.find(h=>h.id===e);if(!i||i.mass<.1||this.moons.filter(h=>h.parentId===e).length>=4)return null;const s=t.mass||i.mass*.01,a=i.mass-s,o=Sc(this,{...i,mass:a}),r=3*42635e-9*Math.cbrt(a),l=t.a||Math.sqrt(r*.3*o);if(s<=0||a<=0||l<=r||l>=.35*o)return null;const c={id:this.nextId++,parentId:e,mass:s,a:l,e:.01,inc:.08,phase:Math.random()*6.28,name:t.name||Ya(this.nextId)+" "+(this.moons.filter(h=>h.parentId===e).length+1),...t};return c.composition=Gt(i.composition),c.appearanceSeed??=rs(this.systemSeed^Math.imul(c.id,2654435761)),i.mass-=s,i.kind=as(i.mass),this.moons.push(c),this.log(`${i.name} tiene un nuevo satélite: ${c.name}.`,"moon"),c}validateMoons(){this.moons=this.moons.filter(e=>{const t=this.bodies.find(s=>s.id===e.parentId);if(!t)return this.lost+=e.mass,!1;const i=Sc(this,t);return e.a>.35*i||e.a<3*42635e-9*Math.cbrt(t.mass)?(this.lost+=e.mass,this.log(`${e.name} se ha dispersado fuera de su órbita estable.`),!1):!0})}totalMass(){return $h(this)+this.moons.reduce((e,t)=>e+t.mass,0)+this.lost+this.bodies.reduce((e,t)=>e+t.mass,0)+this.clouds.reduce((e,t)=>e+t.mass,0)}toJSON(){return{...this}}static restore(e){if(!e||!Number.isFinite(e.age)||!e.star||!di[e.star.type]||!Array.isArray(e.bodies)||!Array.isArray(e.clouds)||!Array.isArray(e.companions))throw new Error("Partida no válida");const t=Object.assign(new Oi(e.star.type),e);t.systemSeed=e.systemSeed??iu(JSON.stringify([e.star,e.systemName,e.input])),t.moons=e.moons||[],t.moons.forEach(s=>s.appearanceSeed??=rs(t.systemSeed^Math.imul(s.id,2654435761)));for(const s of[...t.bodies,...t.moons])s.composition=s.composition?Gt(s.composition):ta(s);for(const s of t.clouds)s.composition=s.composition?Gt(s.composition):Gt(ci[s.gas?"gas":"rock"]);t.impacts=[],t.impactId=e.impactId||0;const i={Mercurio:"mercury",Venus:"venus",Tierra:"earth",Marte:"mars",Júpiter:"jupiter",Saturno:"saturn",Urano:"uranus",Neptuno:"neptune"};if(t.systemName==="Sistema Solar"){for(const s of t.bodies)(!e.chemistryModelVersion||s.appearanceSeed===void 0)&&(s.referenceTexture??=i[s.name]);for(const s of t.moons)s.name==="Luna"&&!e.chemistryModelVersion&&(s.referenceTexture??="moon")}return t.bodies.forEach(s=>{s.name=s.name||Ya(s.id),s.appearanceSeed??=rs(t.systemSeed^Math.imul(s.id,2654435761))}),(!e.physicsModelVersion||e.physicsModelVersion<8)&&(Bh(t,0,t.age),t.physicsModelVersion=8,t.log("Dinámica de partida antigua actualizada: gravedad con masa estelar actual.","info")),t.chemistryModelVersion=1,t}}const dv=["Aure","Né","Vela","Ori","Tal","Ly","Iria","Cae","Eri","Ze","Astra","Eo","Nara","Soli","Kea","El"],fv=["lia","ron","tis","na","dara","mon","ris","thia","lon","va","nia","dor","lis","ra","no","mia"];function Ya(n){return dv[n%16]+fv[Math.floor(n/16)%16]+(n>=256?" "+Math.floor(n/256):"")}const El=[{id:"solar",name:"Sistema Solar",description:"Sol, ocho planetas y una selección de lunas. Elementos orbitales medios; sin efemérides."},{id:"alpha",name:"Alfa Centauri · Próxima",description:"Entorno de Próxima Centauri b. Alfa Centauri A y B se indican como estrellas lejanas, fuera de escala; condiciones iniciales esquemáticas con gravedad mutua, no efemérides del sistema triple."},{id:"trappist",name:"TRAPPIST-1",description:"Siete mundos compactos. Masas y semiejes redondeados; apariencias artísticas, no fotografías."},{id:"gallery",name:"Galería procedural",description:"Diecinueve familias de mundos generados: cambia la semilla con Nueva superficie. Escenario artístico para explorar el generador; no es un sistema real."},{id:"encounter",name:"Encuentro gravitatorio",description:"Experimento ficticio: un mundo rocoso pasa cerca de un gigante. Gravedad mutua activa; observa su trayectoria y excentricidad."},{id:"massloss",name:"Evolución y pérdida de masa",description:"Experimento: una estrella solar al inicio de su fase gigante. Observa cómo baja su masa y se expanden las órbitas; después queda una enana blanca."},{id:"nursery",name:"Vivero de mundos",description:"Escenario ficticio de acreción activa: enjambres y polvo para observar impactos y formación de satélites."}];function pv(n){const e=new Oi(n==="solar"?2:0);e.systemName=El.find(s=>s.id===n)?.name||"Universo libre",e.evolve=n==="nursery"||n==="massloss",e.events=[],e.age=n==="solar"?4570:n==="trappist"?7600:4800;function t(s,a,o,r,l={}){return e.addBody(a,o,{name:s,appearance:r,referenceTexture:n==="solar"&&{Mercurio:"mercury",Venus:"venus",Tierra:"earth",Marte:"mars",Júpiter:"jupiter",Saturno:"saturn",Urano:"uranus",Neptuno:"neptune"}[s]||null,isPlanet:!0,e:.01,inc:0,node:0,...l})}function i(s,a,o,r){return s.mass+=o,e.formMoon(s.id,{name:a,mass:o,a:r,referenceTexture:n==="solar"&&a==="Luna"?"moon":null})}if(n==="solar"){e.star={type:2,born:0,name:"Sol",mass:1,temp:5772,lum:1},t("Mercurio",.0553,.387,"crater",{e:.2056,radius:.383,climate:{albedo:.088,greenhouse:0}}),t("Venus",.815,.723,"venus",{radius:.949,climate:{albedo:.77,greenhouse:505}});const s=t("Tierra",1,1,"earth",{e:.0167,radius:1,climate:{albedo:.3,greenhouse:33}});i(s,"Luna",.0123,.00257);const a=t("Marte",.1074,1.524,"mars",{e:.0934,radius:.532,climate:{albedo:.25,greenhouse:5}});i(a,"Fobos",18e-10,63e-6),i(a,"Deimos",25e-11,157e-6);const o=t("Júpiter",317.83,5.203,"jupiter",{gas:!0,radius:11.21});i(o,"Ío",.01495,.00282),i(o,"Europa",.008,.00449),i(o,"Ganímedes",.0248,.00715),i(o,"Calisto",.018,.01259);const r=t("Saturno",95.16,9.537,"saturn",{gas:!0,radius:9.45,rings:!0});i(r,"Titán",.0225,.00817),i(r,"Encélado",18e-6,.00159);const l=t("Urano",14.54,19.19,"uranus",{gas:!0,radius:4.01});i(l,"Titania",59e-5,.00291);const c=t("Neptuno",17.15,30.07,"neptune",{gas:!0,radius:3.88});i(c,"Tritón",.00358,.00237)}else if(n==="alpha")e.star={type:0,born:0,name:"Próxima Centauri",mass:.122,temp:3042,lum:.0017},t("Próxima Centauri b",1.07,.04856,"rock",{e:.02}),e.companions=[{id:e.nextId++,type:2,name:"Alfa Centauri A",mass:1.1,a:13e3,phase:.5,schematic:!0},{id:e.nextId++,type:1,name:"Alfa Centauri B",mass:.91,a:23.4,e:.52,phase:.8,schematic:!0}],e.companions[1].parentStarId=e.companions[0].id;else if(n==="trappist"){e.star={type:0,born:0,name:"TRAPPIST-1",mass:.0898,temp:2566,lum:553e-6};const s=[1.374,1.308,.388,.692,1.039,1.321,.326],a=[.01154,.0158,.02227,.02925,.03849,.04683,.06189];for(let o=0;o<7;o++)t("TRAPPIST-1 "+String.fromCharCode(98+o),s[o],a[o],o<3?"lava":o<5?"rock":"ice")}else if(n==="gallery"){e.age=100,e.star={type:2,born:0};for(let s=0;s<19;s++)t(nu[s],s>=16?95:1,1.2+s*.45,s>=16?"jupiter":s>=13?"lava":s>=10?"ice":"rock",{surfaceFamily:s,gas:s>=16,phase:s*2.399963,inc:.02,node:0})}else if(n==="encounter")e.age=100,e.star={type:2,born:0},e.starMotion={x:0,y:0,z:0,vx:0,vy:0,vz:0},t("Atlas",317.83,3,"jupiter",{gas:!0,radius:11.21,motion:{x:3,y:0,z:0,vx:0,vy:0,vz:3.6276}}),t("Viajero",1,3.2,"rock",{motion:{x:2.72,y:.012,z:-.24,vx:.55,vy:0,vz:4.15}});else if(n==="massloss")e.age=1e4,e.star={type:2,born:0,name:"Helia",mass:1},e.suggestedSpeed=3,t("Testigo",1,5,"rock",{e:.12,phase:0}),t("Frontera",12,10,"ice",{e:.18,phase:2});else if(n==="nursery"){e.age=3,e.star={type:2,born:0},e.add("asteroids",2.5,12),e.add("cloud",2.8,8);const s=t("Aurelia",.8,3.4,"lava",{e:.025});e.formMoon(s.id)}return e.input=e.totalMass(),e.log(El.find(s=>s.id===n)?.description||"Système chargé."),e}const mv=[[16,12],[48,32],[96,64],[192,128]],gv=(n,e=0)=>n>200&&e<2?3:n>65?2:n>12?1:0,qu=`(function(){"use strict";var Z="data:application/wasm;base64,AGFzbQEAAAABKgdgAn9/AGAAAX9gAABgAn9/AX9gAX8Bf2ADfX19AX1gCH19fX19fX19AAMPDgEBAQMEAAUAAgYAAAACBQUBAQSAGAelAQ4GbWVtb3J5AgAKcGFyYW1zX3B0cgAACnBsYXRlc19wdHIAAQpzdG9ybXNfcHRyAAIEaW5pdAADA3B0cgAEDHRlcnJhaW5fcm93cwAFCmVyb2RlX3Jvd3MABwxlcm9kZV9jb21taXQACAZjcmF0ZXIACQ1tYXRlcmlhbF9yb3dzAAoKY29sb3Jfcm93cwALCmNsb3VkX3Jvd3MADAZzdGl0Y2gADQrGUg4GAEGAgAgLBgBBgIIICwYAQYCKCAuwBAEHfwJAIAFBIGtB4B9LDQAgAUEBcQ0AQYSNCCABNgIAQYCNCCAANgIAQYiNCCABQQF2IgA2AgBBjI0IQYAQIAEgAUGAEE8bIgM2AgBBlI0IQYAIIAEgAUGACE8bIgU2AgBBnI0IQfCNCDYCAEGQjQggA0EBdiIGNgIAQZiNCCAFQQF2Igc2AgBBoI0IIAFBAnQiCCAAbEH/jQhqQXBxIgA2AgBBpI0IIAAgBiADQQJ0IgZsQQxqIgBqQXBxIgI2AgBBqI0IIAAgAmpBcHEiAjYCAEGsjQggByAFQQJ0IgdsIAJqQQxqQXBxIgI2AgBBsI0IIAAgAmpBcHEiAjYCAEG0jQggACACakFwcSICNgIAQbiNCCAAIAJqQXBxIgA2AgBBvI0IIAAgCEEIaiIAakFwcSIINgIAQcCNCCAAIAhqQXBxIgA2AgBBxI0IIAAgAUEBdEEMaiIAakFwcSIBNgIAQciNCCAAIAFqQXBxIgA2AgBBzI0IIAAgBkEIaiIAakFwcSIBNgIAQdCNCCAAIAFqQXBxIgA2AgBB1I0IIAAgA0EBdEEMaiIAakFwcSIBNgIAQdiNCCAAIAFqQXBxIgA2AgBB3I0IIAAgB0EIaiIAakFwcSIBNgIAQeCNCCAAIAFqQXBxIgA2AgBB5I0IIAAgBUEBdCIAakEMakFwcSIBNgIAIAAgAWoiAEH8/wNqQRB2IgE/ACIDSwRAIAEgA2tAAEF/Rg0BCyAAIQQLIAQL3gEBAX8CQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAA4UAAECAxEREQQFBgcICQoLDA0ODxARC0GcjQgoAgAPC0GgjQgoAgAPC0GkjQgoAgAPC0GojQgoAgAPC0G4jQgoAgAPC0G8jQgoAgAPC0HAjQgoAgAPC0HEjQgoAgAPC0HIjQgoAgAPC0HMjQgoAgAPC0HQjQgoAgAPC0HUjQgoAgAPC0HYjQgoAgAPC0HcjQgoAgAPC0HgjQgoAgAPC0HkjQgoAgAPC0GsjQgoAgAhAQsgAQvHDQIVfxN9AkAgACAAIAFqIgFBkI0IKAIAIgIgASACSBsiCk4NAEGMjQgoAgAiA0UNAEG0jQgoAgAhC0GsjQgoAgAhDAJAQYCACCoCAPwAIghBD0wEQEHMjQgoAgAhCUHQjQgoAgAhDUHIjQgoAgAhDkHUjQgoAgAhD0GogAgqAgD8ACIQQQBMIREgCEEFayESIAhBCUshEwwBCyADQQJ0IQggA0EDcSEGQQAgA0F8cWshCSAMIAAgA2xBAnQiAWohBCABIAtqIQcgA0EESSEDA0BBACEBAkAgAwR/QQAFQQAhBSAEIQEgByECA0AgAkEANgIAIAFBADYCACACQQRqQQA2AgAgAUEEakEANgIAIAJBCGpBADYCACABQQhqQQA2AgAgAkEMakEANgIAIAFBDGpBADYCACABQRBqIQEgAkEQaiECIAkgBUEEayIFRw0ACyAGRQ0BQQAgBWsLQQJ0IQEgBiECA0AgASAHakEANgIAIAEgBGpBADYCACABQQRqIQEgAkEBayICDQALCyAEIAhqIQQgByAIaiEHIABBAWoiACAKRw0ACwwBCwNAIAAgA2whFCANIABBAnQiAWohFSABIA9qIRZBACEGA0BBACEBIA4gBkECdCICaioCACAWKgIAIhiUIhpDzczMP5QiF0MAAOBAkiAVKgIAIh5DzczMP5QiGSACIAlqKgIAIBiUIh9DzczMP5QiGBAGQYiACCoCACIblCAakiEcIBcgGUMAAIhBkiAYEAYgG5QgHpIhHSAXIBkgGEMAADDBkhAGIBuUIB+SIRtDAAAAACEgQQAhAkMAAAAAIRkgEUUEQEMAABDBIRhBgIIIIQFBACEFQQAhBEMAABDBIRcDQAJAIBcgAUEEaioCACAelCABKgIAIBqUkiABQQhqKgIAIB+UkiIZXQRAIBchGCAEIQUgAiIHIQQgGSEXDAELIAIgBSAYIBldGyEFIBggGZchGCAXIRkgBCEHCyABQSBqIQEgECACQQFqIgJHDQALIAVBBXQhAiAZIBiTQwAAgEGUQwAAAACXQwAAgD+WIRkgB0EFdCEBC0GEgAgqAgAiFyAclCIYIBcgHZQiGiAXIBuUIhcQBiEeIBhD4XoEQJRDzcyIQZIiGCAaQ+F6BECUQzMzE8GSIhogF0PhegRAlEOamVlAkiIXEAYhHyAYQ+F6BECUQ83MiEGSIhggGkPhegRAlEMzMxPBkiIaIBdD4XoEQJRDmplZQJIiFxAGISEgGEPhegRAlEPNzIhBkiIYIBpD4XoEQJRDMzMTwZIiGiAXQ+F6BECUQ5qZWUCSIhcQBiEiIBhD4XoEQJRDzcyIQZIgGkPhegRAlEMzMxPBkiAXQ+F6BECUQ5qZWUCSEAYhGCAcQwAAmEGUIB1DAACYQZQgG0MAAJhBlBAGIRogHEPrUR1ClEPNzIhBkiIjIB1D61EdQpRDMzMTwZIiJCAbQ+tRHUKUQ5qZWUCSIiUQBiEmQwAAgD8gGZMiFyAXlEGMgAgqAgAiJ5QgAkGEgghqKgIAIAFBhIIIaioCAJMgAUGUgghqKgIAIAJBlIIIaioCAJOUIAJBgIIIaioCACABQYCCCGoqAgCTIAFBkIIIaioCACACQZCCCGoqAgCTlJIgAkGIgghqKgIAIAFBiIIIaioCAJMgAUGYgghqKgIAIAJBmIIIaioCAJOUkkMAAIC/l0MAAIA/lpQiKCABQYyCCGoqAgAgAkGMgghqKgIAIimTIBlDAAAAAJdDAACAP5YiFyAXlEMAAAA/lEMAAEBAIBcgF5KTlEMAAAA/kpQgKZIiGUMzMzM/lJIgGEMAAAA9lCAiQwAAgD2UICFDAAAAPpQgH0MAAIA+lCAeQwAAAD+UkpKSkiIYQ2ZmJj+UkkMAAIA/ICND4XoEQJRDzcyIQZIgJEPhegRAlEMzMxPBkiAlQ+F6BECUQ5qZWUCSEAZDZmZmPpQgJkNmZuY+lCAaQ2ZmZj+UkpKLkyIXIBeUICcgGUMAAAAAl0PNzMw9kpSUkiAcQwAArkKUIB1DAACuQpQgG0MAAK5ClBAGQ7x0kzyUkiEZAkACQCASDgcAAQEBAQEAAQsgGUMAAIA/IBxDAABAQZQgHUMAAEBBlCAbQwAAQEGUEAaLQxzHsUGUQwAAAACXQwAAgD+WkyIgQylcD72UkiEZCwJAIBMNAEEBIAh0QaAGcUUNACAYQ2Zm5j6UIChDmpmZPpSSIBdDj8J1PZSSIRkLIAwgBiAUakECdCIBaiAZOAIAIAEgC2ogIDgCACAGQQFqIgYgA0cNAAsgAEEBaiIAIApHDQALCwvaBQIJfwJ9IAIgAo4iDJMiAiAClCAClCACQwAAwECUQwAAcMGSIAKUQwAAIEGSlEGAjQgoAgAiCCAM/ABBn+bq2HxsIglB4ZmVpwNrcyIDIAGOIgz8AEHB8NjAfWwiBCAAjiIC/ABBw+aa7XhsIgZzIgpzIgdBEHYgB3NBreqs/wdsIgdBD3YgB3NBi82yo3hsIgdBGHYgB0EIdnOzQwEAADSUIg1DAACAv5IgAyAEIAZBvZnlkgdrIgdzIgtzIgVBEHYgBXNBreqs/wdsIgVBD3YgBXNBi82yo3hsIgVBGHYgBUEIdnOzQwEAADSUIA2TIAAgApMiACAAlCAAlCAAQwAAwECUQwAAcMGSIACUQwAAIEGSlCIClJIiACADIARBv4+nvwJrIgQgBnMiBnMiBUEQdiAFc0Gt6qz/B2wiBUEPdiAFc0GLzbKjeGwiBUEYdiAFQQh2c7NDAQAANJQiDUMAAIC/kiADIAQgB3MiBHMiA0EQdiADc0Gt6qz/B2wiA0EPdiADc0GLzbKjeGwiA0EYdiADQQh2c7NDAQAANJQgDZMgApSSIACTIAEgDJMiACAAlCAAlCAAQwAAwECUQwAAcMGSIACUQwAAIEGSlCIAlJIgCCAJcyIDIAZzIgZBEHYgBnNBreqs/wdsIgZBD3YgBnNBi82yo3hsIgZBGHYgBkEIdnOzQwEAADSUIgFDAACAv5IgAyAEcyIEQRB2IARzQa3qrP8HbCIEQQ92IARzQYvNsqN4bCIEQRh2IARBCHZzs0MBAAA0lCABkyAClJIgAyAKcyIEQRB2IARzQa3qrP8HbCIEQQ92IARzQYvNsqN4bCIEQRh2IARBCHZzs0MBAAA0lCIBQwAAgL+SIAMgC3MiA0EQdiADc0Gt6qz/B2wiA0EPdiADc0GLzbKjeGwiA0EYdiADQQh2c7NDAQAANJQgAZMgApSSIgGTIACUIAGSIgCTlCAAkgvgBQIGfQ5/AkAgACAAIAFqIgFBkI0IKAIAIhEgASARSBsiFE4NAEGMjQgoAgAiCEUNACAIQQJ0IQlBrI0IKAIAIgtBBGohEiALIAAgCGxBAnQiAWohDCABQbCNCCgCACIVakEEaiENA0AgCyAAIAhsQQJ0IgFqIg4gCWpBCGsqAgAgDioCACIGkyICiyIDQ6abxLuSIgQgBIwgAkMAAAAAXhtDAAAAACADQ6abxDteGyECIAsgCCAAIABBAEdrIgpsQQJ0aioCACAGkyEDIAsgCCAAQQFqIhMgACARIBNKGyIAbEECdGoqAgAhBCAOQQRqKgIAIAaTIgWLIgdDppvEO19FBEAgB0Omm8S7kiIHIAeMIAVDAAAAAF4bIAKSIQILIAOLIgVDppvEO19FBEAgBUOmm8S7kiIFIAWMIANDAAAAAF4bIAKSIQILIAEgFWogBCAGkyIDiyIEQ6abxDtfBH0gAgUgBEOmm8S7kiIEIASMIANDAAAAAF4bIAKSC0N7FK49lCAGkjgCACAIQQFHBEAgEiAJIApsaiEBIBIgACAJbGohD0EBIQAgDSEQIAwhCgNAIAoqAgAgCkEEaiIKKgIAIgaTIgKLIgNDppvEu5IiBCAEjCACQwAAAABeG0MAAAAAIANDppvEO14bIQIgASoCACAGkyEDIA5BASAAQQFqIgAgACAITxtBAnRqKgIAIAaTIgSLIgVDppvEO19FBEAgBUOmm8S7kiIFIAWMIARDAAAAAF4bIAKSIQILIA8qAgAgBpMhBCADiyIFQ6abxDtfRQRAIAVDppvEu5IiBSAFjCADQwAAAABeGyACkiECCyAQIASLIgNDppvEO18EfSACBSADQ6abxLuSIgMgA4wgBEMAAAAAXhsgApILQ3sUrj2UIAaSOAIAIAFBBGohASAPQQRqIQ8gEEEEaiEQIAAgCEcNAAsLIAkgDWohDSAJIAxqIQwgEyIAIBRHDQALCwskAQF/QayNCCgCACEAQayNCEGwjQgoAgA2AgBBsI0IIAA2AgALwQQCEX8DfQJAIAQgBUMeKuQ+lCIZk0GQjQgoAgAiCLMiGpT8ACIKQQAgCkEAShsiDCAZIASSIBqU/ABBAWoiCiAIIAggCkobIg9ODQBBACADIAVDMzOzP5RDAACAPyABIAGUk0MAAAAAl5FDj8L1PZdD2w/JQJSVIgSTQYyNCCgCACIJsyIZlPwAIgggBCADkiAZlPwAQQFqIg0gCGsgCUoiCBsiCiAJIA0gCBsiDU4NACAHQ83MzD6UIQdBtI0IKAIAIRBBrI0IKAIAIRFBzI0IKAIAIRJB0I0IKAIAIRNByI0IKAIAIRRB1I0IKAIAIRVDAACAPyAFlSEZA0AgCSAMbCEWIBMgDEECdCIIaiEXIAggFWohGCAKIQgDQEMAAABAIBIgCCAJbyAJaiAJbyILQQJ0Ig5qKgIAIAKUIA4gFGoqAgAgAJSSIBgqAgCUIBcqAgAgAZSSIgMgA5KTQwAAAACXkSAZlCIEQzMzsz9eRQRAQwAAAAAhA0MAAIA/IAQgBJQiGpMiGyAbjJRDAAAAACAEQ5qZWT9dGyEbQwAAgD8gBEN7FG6/kiIEIASUQwAAcEOUQwAAgD+SlSEEIBEgCyAWakECdCILaiIOIA4qAgAgBUPsUTg9XgR9Q5qZGT4gGkMAABZDlEMAAIA/kpUFQwAAAAALIBsgBCAElEOPwvU+lCAElJKSIAaUkjgCACALIBBqIgsgCyoCACAHIASUlzgCAAsgDSAIQQFqIghHDQALIAxBAWoiDCAPRw0ACwsLxggCDX0XfwJAIAAgACABaiIBQZCNCCgCACITIAEgE0gbIhxODQBBjI0IKAIAIhBFDQAgE7NDg/kiPpQhCSAQQQJrIR1BzI0IKAIAIR5B0I0IKAIAIR9ByI0IKAIAISBB1I0IKAIAISEgELMhCiAQQQJ0IREgACAQbEECdCIBQaSNCCgCAGohFEGgjQgoAgAgAWohFUGsjQgoAgAiFiABaiEXA0AgFiAQIABBAWoiGSAAIBMgGUobbEECdGohIiAfIABBAnQiAWohIyABICFqISQgFiAAIBBsQQJ0aiEaIBYgESAAIABBAEdrbGohJUEAIQBBACEBA0BBACEYIAAgF2oqAgAiCEG0gAgqAgAiAl1BoIAIKgIAQwAAAABecSESIAAgHmoqAgAgJCoCACIDlCEFIAAgIGoqAgAgA5QhBiAjKgIAIQdBgIAIKgIAIgT8ACIPQRBrQX1PBEAgCCACk0MAACBClEMAAAAAl0MAAIA/liICIAKUIAIgApJDAABAwJKUQwAAgD+SQwAAgD8gBkMAAEBAlCAHQwAAQECUIAVDAABAQJQQBkPNzEw/lCAGQwAAMEGUkiAHQwAAMEGUIAVDAAAwQZQQBotDXXSRQZRDAAAAAJdDAACAP5aTIgIgApRDzcwMP0MAAIA/IA9BDkYblJdDAAAAAJdDAACAP5ZDAAB/Q5RDAAAAP5L8ASEYCyAaQQEgASIPQQFqIgEgASAQTxtBAnRqKgIAIQsgACAlaioCACEMIAAgImoqAgAhDSAaIA9BAWsgHSAAG0ECdGoqAgAhDkGQgAgqAgAhAiAAIBRqIg9BA2pB/wE6AAAgD0ECakMAAAA/QwAAgD8gAiAKlCALIA6TlCADQ+xROD2XQ9sPSUGUlSIDIAOUQwAAgD+SIAkgApQgDSAMk5QiAiAClJKRIARDAACAQWAgEnIiGxsiBJVDAAAAP5JDAAAAAJdDAACAP5ZDAAB/Q5RDAAAAP5L8AToAACAPQQFqQwAAAD9DAAAAACACIBsbIAQgBJIiApWTQwAAAACXQwAAgD+WQwAAf0OUQwAAAD+S/AE6AAAgD0MAAAA/QwAAAAAgAyAbGyAClZNDAAAAAJdDAACAP5ZDAAB/Q5RDAAAAP5L8AToAACAAIBVqIg8gCEMzM7M+lEMAAAA/kkMAAAAAl0MAAIA/lkMAAH9DlEMAAAA/kvwBOgAAAn9BKyASDQAaAkBBgIAIKgIAIgJDAAAgQV0NACACQwAAQEFfRQ0AQfoADAELIAZDAAAgQpQgB0MAACBClCAFQwAAIEKUEAZDCtejPZRBvIAIKgIAkkPNzMw+l0MAAIA/lkMAAH9DlEMAAAA/kvwBCyESIA9BA2pB/wE6AAAgD0ECaiAYOgAAIA9BAWogEjoAACAAQQRqIQAgASAQRw0ACyARIBRqIRQgESAVaiEVIBEgF2ohFyAZIgAgHEcNAAsLC+AdAhx9HX8CQCAAIAAgAWoiIEGIjQgoAgAiASABICBKGyIvTg0AQYCNCCgCACIfQeEAcEGEjQgoAgAiJUUNALNDCtcjPJQiAyADjiIGkyIDIAOUIAOUIANDAADAQJRDAABwwZIgA5RDAAAgQZKUIRVBgIAIKgIA/AAiIEEKayEmIAb8AEGf5urYfGwiIiAfcyEkICJB4ZmVpwNrIB9zISJBkI0IKAIAIjBBAWuzIRZBjI0IKAIAIidBAWuzIRdBnI0IKAIAITFBtI0IKAIAIShBrI0IKAIAISlBvI0IKAIAITJBwI0IKAIAITNBuI0IKAIAITRBxI0IKAIAITVDAACAPyAlQQFrs5UhGEMAAIA/IAFBAWuzlSEZICBBEEghNiAgQQVIISoDQCAoIACyIBmUQwAAAACXQwAAgD+WIBaUIgP8ACIBQQFqIh8gASAfIDBIGyAnbEECdCIfaiErIB8gKWohLCADIAOPkyESIAAgJWwhNyAzIABBAnQiH2ohOCAfIDVqITkgKCABICdsQQJ0IgFqIS0gASApaiEuQQAhHwNAIC0gFyAfs5QgGJQiAvwAIh5BAnQiAWoqAgAhBSAtIB5BAWogJ3BBAnQiHmoqAgAhCSABICtqKgIAIQcgHiAraioCACEKIAEgLmoqAgAhCCAeIC5qKgIAIQwgASAsaioCACEEIB4gLGoqAgAhDSA0IB9BAnQiAWoqAgAgOSoCACIGlCILQwAAF0OUIDgqAgAiA0MAABdDlCABIDJqKgIAIAaUIgZDAAAXQ5QQBiETAkACfQJAIDZFBEBDAAAAAEGsgAgqAgD8ACIeQQBMDQIaIAMgA5IhDiALIAuSIRAgBiAGkiERQwAAAAAhB0GAigghASAGIQIgAyEEIAshCANAIAFBEGoqAgBDzcwsQJQiCSABKgIAIgogA5QgAUEEaioCACIMIAuUk5QgAUEMaioCACIFIAWUIgUgBUMAAABAIAwgDpQgCiAQlJIgAUEIaioCACINIBGUkpNDAAAAAJeSlSIFIAWUIgWUIAKSIQIgCSANIAuUIAogBpSTlCAFlCAEkiEEIAkgDCAGlCANIAOUk5QgBZQgCJIhCCAHIAUgAUEUaioCAJSXIQcgAUEYaiEBIB5BAWsiHg0ACwwBCyAEIA0gBJMgAiACj5MiBJSSIAQgDCAIk5QgCJIiApMgEpQgApIhAkG0gAgqAgAhCAJAQaCACCoCACINQwAAAABfDQAgAiAIYA0AIAIgCJNDYyd2QZRDAACAP5JDAAAAAJdDAACAP5YiAyADlEMzMzM/lEMAAEBAIAMgA5KTlCIDQdiACCoCACIGQ8zMjD+UQciACCoCAEPNzMw9lJKUIAaSIQIgA0HUgAgqAgAiBkPMzIw/lEHEgAgqAgBDzczMPZSSlCAGkiEEIANB0IAIKgIAIgNDzMyMP5RBwIAIKgIAQ83MzD2UkpQgA5IhBQwDCyAHIAogB5MgBJSSIAkgBZMgBJQgBZIiBJMgEpQgBJIhCSALQwAAQECUIhpDAAAQQZIiBCADQwAAQECUIhsgBkMAAEBAlCIcEAYhBSAEQ+F6BECUQ83MiEGSIgQgA0NSuMZAlEMzMxPBkiIHIAZDUrjGQJRDmplZQJIiChAGIQxDAACAP0GUgAgqAgAgBEPhegRAlEPNzIhBkiAHQ+F6BECUQzMzE8GSIApD4XoEQJRDmplZQJIQBkOamZk9lCAMQ5qZGT6UIAVDmpmZPpSSkpJDmpmZviADi0MzM7O+kiIEIASUQwAAyEKUQwAAgD+SlZJDAAAAAJdDAACAP5aTIQogC0MAABRClCADQwAAFEKUIAZDAAAUQpQQBkO4HgU+lENSuF4/kiIUQcCACCoCACIHlCEFQwAAQEAgAyADlEMAAHBClEGYgAgqAgCTIAIgCJMiHUMAAAAAl0MAADRClJJDuB6FPZRDwvWNQZJDAAAAAJdDAACAP5YiCCAIkpMhDiACQwAAQECUQ4/C9b6SQwAAAACXQwAAgD+WIgQgBJRDAABAP5RDAABAQCAEIASSk5QhDEHggAgqAgAhBCANQwAAAABeIgEEQCAFQzQzs76UIARDMzOzPpSSIAqUIAWSIQULIAggCJQgDpQhCCAJQwAAAD+UIQ0gCUMAAEA/lCEOIAJDZmbmPpJDAAAAAJdDAACAP5YhECACQ83MzD6SQwAAAACXQwAAgD+WIREgDCAEIAWTlCAFkiEFAkAgIEEETARAIAhDCtdjPyAFk5QgBZIhBQwBCyAgQQVGBEAgDUHwgAgqAgAgByAEkyAQlCAEkiICk5QgApIhBQwBCyAmQQJLDQAgDkHwgAgqAgBDH4VrPyAHkyARlCAHkiICk5QgApIhBQsgFEHEgAgqAgAiD5QhAiAMQeSACCoCACIEIAEEQCACQzQzs76UIARDMzOzPpSSIAqUIAKSIQILIAKTlCACkiEHAkAgKkUEQCAgQQVHBEAgJkECSw0CIA5B9IAIKgIAQx+Faz8gD5MgEZQgD5IiApOUIAKSIQcMAgsgDUH0gAgqAgAgDyAEkyAQlCAEkiICk5QgApIhBwwBCyAIQ3npZj8gB5OUIAeSIQcLIBRByIAIKgIAIg+UIQJB6IAIKgIAIQQgAQRAIAJDNDOzvpQgBEMzM7M+lJIgCpQgApIhAgsgCUMpXA89lCEJIAUgE0O4HoU9lEMAAIA/kiIKlCAHIAqUIQcgDCAEIAKTlCACkiECAkAgKkUEQCAgQQVHBEAgJkECSw0CIA5B+IAIKgIAQx+Faz8gD5MgEZQgD5IiApOUIAKSIQIMAgsgDUH4gAgqAgAgDyAEkyAQlCAEkiICk5QgApIhAgwBCyAIQ+f7aT8gApOUIAKSIQILIAmSIQUgByAJkiEEIAIgCpQgCZIhAkGAgAgqAgD8ACIBQRBrQXxNDQIgHUMAACBClEMAAAAAl0MAAIA/liIIIAiUIAggCJJDAABAwJKUQwAAgD+SQwAAgD8gGiAbIBwQBkPNzEw/lCALQwAAMEGUkiADQwAAMEGUIAZDAAAwQZQQBotDXXSRQZRDAAAAAJdDAACAP5aTIgMgA5RDzcwMP0MAAIA/IAFBDkYblJdDAAAAAJdDAACAP5YiA0MAAAAAXw0CQfiACCoCACACQzMzsz6UIgaTIAOUIAaSIQJB9IAIKgIAIARDMzOzPpQiBpMgA5QgBpIhBEHwgAgqAgAgBUMzM7M+lCIGkyADlCAGkiEFDAILIAghCyAEIQMgAiEGIAdDMzMzP5QLIQUgC0MAAABBlCADQwAAAEGUIAZDAAAAQZQQBiECIAtD4XqEQZRDzcyIQZIiBCADQ+F6hEGUQzMzE8GSIgggBkPheoRBlEOamVlAkiIHEAYhCSAEQ+F6BECUQ83MiEGSIAhD4XoEQJRDMzMTwZIgB0PhegRAlEOamVlAkhAGIQQgC0MAAGBBlCADQwAAkEKUIAZDAABgQZQQBiEIIAtDCtfnQZRDzcyIQZIiByADQz0KFUOUQzMzE8GSIgogBkMK1+dBlEOamVlAkiIMEAYhDSAHQ+F6BECUQ83MiEGSIApD4XoEQJRDMzMTwZIgDEPhegRAlEOamVlAkhAGIQcgC0MAAFxClCADQwAAgkOUIAZDAABcQpQQBiEKIAVB+IAIKgIAIBNDCtejPJRDAAAAP5IgFSAiQaSACCoCACAEQ7x0EzuUIAlDvHSTO5QgAkO8dBM8lJKSIAOSlCICjiIE/ABBwfDYwH1sIgFzIh5BEHYgHnNBreqs/wdsIh5BD3YgHnNBi82yo3hsIh5BGHYgHkEIdnOzQwEAADSUIglDAACAv5IgIiABQcPmmu14cyI6cyIeQRB2IB5zQa3qrP8HbCIeQQ92IB5zQYvNsqN4bCIeQRh2IB5BCHZzs0MBAAA0lCAJk0OGPW09lJIiCSAiIAFBv4+nvwJrIh5zIiFBEHYgIXNBreqs/wdsIiFBD3YgIXNBi82yo3hsIiFBGHYgIUEIdnOzQwEAADSUIgxDAACAv5IgIiAeQcPmmu14cyIhcyIjQRB2ICNzQa3qrP8HbCIjQQ92ICNzQYvNsqN4bCIjQRh2ICNBCHZzs0MBAAA0lCAMk0OGPW09lJIgCZMgAiAEkyICIAKUIAKUIAJDAADAQJRDAABwwZIgApRDAAAgQZKUIgKUkiAeICRzIh5BEHYgHnNBreqs/wdsIh5BD3YgHnNBi82yo3hsIh5BGHYgHkEIdnOzQwEAADSUIgRDAACAv5IgISAkcyIeQRB2IB5zQa3qrP8HbCIeQQ92IB5zQYvNsqN4bCIeQRh2IB5BCHZzs0MBAAA0lCAEk0OGPW09lJIgASAkcyIBQRB2IAFzQa3qrP8HbCIBQQ92IAFzQYvNsqN4bCIBQRh2IAFBCHZzs0MBAAA0lCIEQwAAgL+SICQgOnMiAUEQdiABc0Gt6qz/B2wiAUEPdiABc0GLzbKjeGwiAUEYdiABQQh2c7NDAQAANJQgBJNDhj1tPZSSIgSTIAKUIASSIgKTlCACkkOamRk/lJIgC0Mzs+NClEPNzIhBkiADQ82MBkSUQzMzE8GSIAZDM7PjQpRDmplZQJIQBkPz/VQ8lCAKQ/P91DyUkiAHQ7geBT2UIA1DuB6FPZQgCEO4HgU+lJKSkpJDAAAAAJdDAACAP5ZDAAAAAJdDAACAP5YiAyADlEMAAEBAIAMgA5KTlCIDQeiACCoCAEHIgAgqAgBDH4XrPpQiBpOUIAaSIgaTlCAGkiECIAVB9IAIKgIAIANB5IAIKgIAQcSACCoCAEMfhes+lCIGk5QgBpIiBpOUIAaSIQQgBUHwgAgqAgAgA0HggAgqAgBBwIAIKgIAQx+F6z6UIgOTlCADkiIDk5QgA5IhBQsgMSAfIDdqQQJ0aiIBQf8BOgADIAEgAkMAAAAAl0MAAIA/lkMAAH9DlEMAAAA/kvwBOgACIAEgBEMAAAAAl0MAAIA/lkMAAH9DlEMAAAA/kvwBOgABIAEgBUMAAAAAl0MAAIA/lkMAAH9DlEMAAAA/kvwBOgAAIB9BAWoiHyAlRw0ACyAAQQFqIgAgL0cNAAsLC/AFAgh9EX8CQCAAIAAgAWoiCkGYjQgoAgAiASABIApKGyIRTg0AQZSNCCgCACIKRQ0AQdyNCCgCACESQeCNCCgCACETQdiNCCgCACEUQeSNCCgCACEVIApBAnQhFkGojQgoAgAiFyAAIApsQQJ0aiELA0AgACAKbCEYIBMgAEECdCIBaiEZIAEgFWohGiASIQwgFCENIAohECALIQFBACEOA0ACf0GcgAgqAgAiBkMAAAAAXkUEQCABQf//AzsAACABQQJqQf8BOgAAQQAhDyAXIA4gGGpBAnRqDAELIA0qAgAgGioCACIClCIDIAOSIBkqAgAiBSAFkiAMKgIAIAKUIgQgBJIQBkOamZk+lCICIANDAACgQJSSIgMgBUMAABBBlCAEQwAAoECUIAKTIgIQBiEHIAND4XoEQJRDzcyIQZIiBCAFQz0KlUGUQzMzE8GSIgMgAkPhegRAlEOamVlAkiICEAYhCCAEQ+F6BECUQ83MiEGSIgQgA0PhegRAlEMzMxPBkiIDIAJD4XoEQJRDmplZQJIiAhAGIQkgBEPhegRAlEPNzIhBkiIFIAND4XoEQJRDMzMTwZIiBCACQ+F6BECUQ5qZWUCSIgIQBiEDIAVD4XoEQJRDzcyIQZIgBEPhegRAlEMzMxPBkiACQ+F6BECUQ5qZWUCSEAYhAiABQQJqQfoBOgAAIAFB8u0DOwAAQQAhDyABQZyACCoCAEMAAAAAXw0AGiAGQzMzMz+UQzMzs76SIAJDAAAAPZQgA0MAAIA9lCAJQwAAAD6UIAhDAACAPpQgB0MAAAA/lJKSkpKSQwAAoECUQ83MzD6SQwAAAACXQwAAgD+WIgIgApRDmplZP5RDAABAQCACIAKSk5RDAAAAAJdDAACAP5ZDAAB/Q5RDAAAAP5L8ASEPIAELIA86AAMgDEEEaiEMIA1BBGohDSABQQRqIQEgDkEBaiEOIBBBAWsiEA0ACyALIBZqIQsgAEEBaiIAIBFHDQALCwuRAgEOfwJAQZCNCCgCACIARQ0AQbSNCCgCACEDQYyNCCgCACECQayNCCgCACEEIAQgAEEBRwR/IABBAXFBACAAQX5xayEGIAQgAkECdEEEayIAaiEHIAAgA2ohCCAEIAJBA3QiCUEEayIAaiEKIAAgA2ohC0EAIQADQCAAIAdqIgwgACAEaioCADgCACAAIAhqIg0gACADaioCADgCACAAIApqIAxBBGoqAgA4AgAgACALaiANQQRqKgIAOAIAIAAgCWohACAGIAFBAmsiAUcNAAtFDQFBACABawVBAAsgAmxBAnQiAGoiASACQQJ0IgJqQQRrIAEqAgA4AgAgACADaiIAIAJqQQRrIAAqAgA4AgALCwB4CXByb2R1Y2VycwEMcHJvY2Vzc2VkLWJ5AQVjbGFuZ1gyNC4wLjBnaXQgKGh0dHBzOi9naXRodWIuY29tL2xsdm0vbGx2bS1wcm9qZWN0IDUxMDEyNjI1NWY4OWQ2OTM3MTdjMWNlNzEwNWI1OTNmOTk1ZjA3YzEpAJQBD3RhcmdldF9mZWF0dXJlcwgrD211dGFibGUtZ2xvYmFscysTbm9udHJhcHBpbmctZnB0b2ludCsLYnVsay1tZW1vcnkrCHNpZ24tZXh0Kw9yZWZlcmVuY2UtdHlwZXMrCm11bHRpdmFsdWUrD2J1bGstbWVtb3J5LW9wdCsWY2FsbC1pbmRpcmVjdC1vdmVybG9uZw==";const N="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" "),d="Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Zinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario Lantano Cerio Praseodimio Neodimio Prometio Samario Europio Gadolinio Terbio Disprosio Holmio Erbio Tulio Iterbio Lutecio Hafnio Tantalio Wolframio Renio Osmio Iridio Platino Oro Mercurio Talio Plomo Bismuto Polonio Astato Radón Francio Radio Actinio Torio Protactinio Uranio Neptunio Plutonio Americio Curio Berkelio Californio Einsteinio Fermio Mendelevio Nobelio Lawrencio Rutherfordio Dubnio Seaborgio Bohrio Hassio Meitnerio Darmstadtio Roentgenio Copernicio Nihonio Flerovio Moscovio Livermorio Teneso Oganesón".split(" ");N.map((g,i)=>({symbol:g,name:d[i],number:i+1})),new Set(N);function H(g){return g=(g^g>>>16)>>>0,g=Math.imul(g,2146121005),g=(g^g>>>15)>>>0,g=Math.imul(g,2221713035),(g^g>>>16)>>>0}function K(g){let i=g>>>0;return()=>{i=i+1831565813|0;let D=Math.imul(i^i>>>15,1|i);return D^=D+Math.imul(D^D>>>7,61|D),((D^D>>>14)>>>0)/4294967296}}async function m(g){const{instance:i,module:D}=await WebAssembly.instantiate(g,{}),C=i.exports,Q=(A,B)=>new Float32Array(C.memory.buffer,A,B),M=(A,B)=>new Uint8Array(C.memory.buffer,A,B).slice();function w(A,B,s){const R=Q(C.ptr(s),A),y=Q(C.ptr(s+1),A),p=Q(C.ptr(s+2),B),t=Q(C.ptr(s+3),B);for(let E=0;E<A;E++){const l=E/(A-1)*Math.PI*2;R[E]=Math.cos(l),y[E]=Math.sin(l)}for(let E=0;E<B;E++){const l=(E/(B-1)-.5)*Math.PI;p[E]=Math.sin(l),t[E]=Math.cos(l)}}return{imports:WebAssembly.Module.imports(D),async generate(A,B,{cancelled:s=()=>!1,onProgress:R=()=>{},yieldControl:y=()=>new Promise(t=>setTimeout(t,6)),budgetMs:p=8}={}){const t=performance.now();let E=performance.now(),l=0;async function S(I){if(s()||(R(I),performance.now()-E>=p&&(l+=performance.now()-E,await y(),E=performance.now(),s())))throw Error("cancelled")}if(!C.init(A.seed,B))throw Error("Texture allocation failed");const h=B/2,U=Math.min(B,2048),a=U/2,J=Math.min(B,1024),G=J/2,r=Q(C.params_ptr(),64);r.fill(0),r.set([A.family,A.frequency,A.warp,A.ridge,A.relief,A.humidity,A.temperature,A.clouds,A.oceanCoverage,A.jets,A.plates.length,A.stormsList.length,0,0,A.atmosphere,A.roughness]),r.set(A.land,16),r.set(A.ocean,20),r.set(A.gas?A.land.map(I=>.45+I*.55):A.high,24),r.set(A.accent,28),Q(C.plates_ptr(),256).fill(0),Q(C.plates_ptr(),256).set(A.plates.flat()),Q(C.storms_ptr(),96).fill(0),Q(C.storms_ptr(),96).set(A.stormsList.flat()),w(B,h,7),w(U,a,11),w(J,G,15);for(let I=0;I<a;I+=8)C.terrain_rows(I,8),await S(.3*I/a);if(!A.gas)for(let I=0;I<3;I++){for(let o=0;o<a;o+=16)C.erode_rows(o,16),await S(.3+.1*(I+o/a)/3);C.erode_commit()}const n=K(H(A.seed^2056434525));for(let I=0;I<A.craters;I++){const o=n()*1.94-.97,c=n()*Math.PI*2,k=c/(Math.PI*2),F=Math.asin(o)/Math.PI+.5,q=Math.sqrt(1-o*o),z=.002+n()**3*.14,f=.015+Math.sqrt(z)*.11;C.crater(q*Math.cos(c),o,q*Math.sin(c),k,F,z,f,.2+n()*.8),I%16||await S(.4+.1*I/Math.max(1,A.craters))}if(C.stitch(),A.oceanCoverage>0||A.hot){const I=Q(C.ptr(19),U*a),o=[];for(let k=0;k<I.length;k+=Math.max(1,Math.floor(I.length/8192)))o.push(I[k]);o.sort((k,F)=>k-F);const c=A.hot?A.family===15?.32:A.family===13?.045:.008:A.oceanCoverage;r[13]=o[Math.floor(o.length*c)]}for(let I=0;I<a;I+=8)C.material_rows(I,8),await S(.5+.1*I/a);for(let I=0;I<h;I+=8)C.color_rows(I,8),await S(.6+.3*I/h);for(let I=0;I<G;I+=8)C.cloud_rows(I,8),await S(.9+.1*I/G);return l+=performance.now()-E,{width:B,height:h,pw:U,ph:a,cw:J,ch:G,pixels:M(C.ptr(0),B*h*4),packed:M(C.ptr(1),U*a*4),normals:M(C.ptr(2),U*a*4),clouds:M(C.ptr(3),J*G*4),backend:"wasm",cpuMs:l,wallMs:performance.now()-t,genome:{seed:A.seed,key:A.key,family:A.family,familyName:A.familyName,oceanCoverage:A.oceanCoverage,craters:A.craters,plates:A.plates.length}}}}}let P=null,e=0;self.onmessage=async({data:g})=>{if(g.action==="cancel"){e++;return}const i=++e;try{P??=fetch(Z).then(M=>M.arrayBuffer()).then(m);const D=await P;if(i!==e)return;let C=0;const Q=await D.generate(g.genome,g.width,{cancelled:()=>i!==e,onProgress:M=>{const w=performance.now();w-C>160&&(self.postMessage({id:g.id,key:g.key,progress:M}),C=w)}});if(i!==e)return;self.postMessage({...Q,id:g.id,key:g.key},[Q.pixels.buffer,Q.packed.buffer,Q.normals.buffer,Q.clouds.buffer])}catch(D){i===e&&self.postMessage({id:g.id,key:g.key,error:String(D)})}}})();
`,Fh=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",qu],{type:"text/javascript;charset=utf-8"});function Av(n){let e;try{if(e=Fh&&(self.URL||self.webkitURL).createObjectURL(Fh),!e)throw"";const t=new Worker(e,{name:n?.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(qu),{name:n?.name})}}const gs=new Map,mn=new Set;let Sn=null,Mt=null,gt=null,_v=1,yo=0;const As={backend:"wasm-worker",completed:0,cancelled:0,cpuMs:0,wallMs:0};let Yu=4,mr=4096;function xv(n){Yu=Math.min(8,n.capabilities.getMaxAnisotropy()),mr=Math.min(innerWidth<700?2048:4096,n.capabilities.maxTextureSize)}function ja(n,e=1,t=1,i=!1){const s=new Kl(n,e,t,cn);return s.colorSpace=i?Xt:yn,s.wrapS=Ms,s.magFilter=Pt,s.minFilter=Xn,s.generateMipmaps=!0,s.anisotropy=Yu,s.needsUpdate=!0,s}function Za(n,e,t,i){n.dispose(),n.image={data:e,width:t,height:i},n.needsUpdate=!0}function ju(n,e){Za(n.color,e.pixels,e.width,e.height),Za(n.relief,e.packed,e.pw,e.ph),Za(n.normal,e.normals,e.pw,e.ph),Za(n.cloudPack.color,e.clouds,e.cw,e.ch),n.width=e.width,n.height=e.height,n.progress=1,n.cpuMs=e.cpuMs,n.wallMs=e.wallMs,e.width===128&&(n.base=e)}function li(n){return[128,512,1024,2048,4096].find(e=>e>n.width&&e<=n.wanted)||0}function Es(){if(Mt)return;const n=[...mn].filter(s=>li(s));mn.clear();for(const s of n)mn.add(s);if(!n.length)return;n.sort((s,a)=>{const o=r=>r===gt?li(r)<=1024||yo>=8?-10:0:li(r)===128?-5:1;return o(s)-o(a)});const e=n[0],t=li(e),i=_v++;mn.delete(e),Mt={entry:e,width:t,id:i},e.progress=0,Sn??=new Av,Sn.onmessage=({data:s})=>{if(!Mt||s.id!==Mt.id)return;if(s.progress!==void 0){e.progress=s.progress;return}const a=Mt;Mt=null,s.error?a.entry.error=s.error:a.width<=a.entry.wanted&&(ju(a.entry,s),As.completed++,As.cpuMs=s.cpuMs,As.wallMs=s.wallMs,a.entry!==gt&&a.width===128?yo++:a.entry===gt&&a.width>1024&&(yo=0)),li(a.entry)&&mn.add(a.entry),a.width>=2048&&(!li(a.entry)||a.width>=mr)&&(Sn.terminate(),Sn=null),Es()},Sn.onerror=s=>{Mt&&(Mt.entry.error=s.message||"WASM generator failed"),Mt=null,Sn?.terminate(),Sn=null,Es()},Sn.postMessage({id:i,key:e.key,genome:e.genome,width:t})}function vv(n,e){const t=Nd(n,e);let i=gs.get(t.key);return i?(!i.error&&li(i)&&(mn.add(i),Es()),i):(i={key:t.key,genome:t,type:e,source:"Generador procedural WASM",library:!1,width:1,height:1,wanted:128,requested:128,progress:0,color:ja(new Uint8Array([...t.land.map(s=>s*255),255]),1,1,!0),relief:ja(new Uint8Array([128,230,0,255])),normal:ja(new Uint8Array([128,128,255])),cloudPack:{library:!1,color:ja(new Uint8Array([245,248,255,0]),1,1,!0)}},gs.set(i.key,i),mn.add(i),Es(),i)}function Eo(n,e=mr){gt&&gt!==n&&(gt.wanted=gt.requested=128,mn.delete(gt),gt.base&&gt.width>128&&ju(gt,gt.base),Mt?.entry===gt&&Mt.width>128&&(Sn.terminate(),Sn=null,As.cancelled++,Mt=null)),gt=n||null,gt&&(gt.wanted=gt.requested=Math.min(e,mr),li(gt)&&mn.add(gt)),Es()}function Mv(n){const e=new Set(n);for(const t of mn)e.has(t.key)||mn.delete(t);Mt&&!e.has(Mt.entry.key)&&(Sn?.postMessage({action:"cancel"}),Mt=null,As.cancelled++);for(const[t,i]of gs){if(gs.size<=300)break;e.has(t)||i===gt||i===Mt?.entry||(i.color.dispose(),i.relief.dispose(),i.normal.dispose(),i.cloudPack.color.dispose(),i.base=null,gs.delete(t))}Es()}function Sv(){return{...As,cached:gs.size,queued:mn.size,active:Mt?{key:Mt.entry.key,width:Mt.width,progress:Mt.entry.progress}:null,primary:gt?.key||null}}let Zu=8,gr=4096,qs=null,Vs=null,wl=0;function bv(n){Wx(n),xv(n),Zu=Math.min(8,n.capabilities.getMaxAnisotropy()),gr=Math.min(innerWidth<700?2048:4096,n.capabilities.maxTextureSize)}const Pi=mv.map(([n,e])=>new ga(1,n,e));function Ku(n){return Pi.includes(n)}function Ju(n,e){if(Vs&&Vs!==n){const i=Vs.userData.surfacePack;i?.library&&Dh(i);const s=Vs.userData.cloudPack;s?.library&&Dh(s)}Vs=n||null;const t=n?.userData.surfacePack;if(!t){Eo(null);return}t.library?(Eo(null),t.width<e&&yl(t),n.userData.cloudPack?.library&&yl(n.userData.cloudPack)):Eo(t,e)}function Pr(n){qs=n||null,Ju(n,n?gr:128),wl=0}function yv(n,e,t,i,s=0){const a=(_,m)=>{const f=new R().subVectors(e.position,_),v=f.lengthSq();v<(m*1.08)**2&&(v<1e-14&&f.set(0,0,1),e.position.copy(_).addScaledVector(f.normalize(),m*1.08),e.updateMatrixWorld())};for(const _ of n)_.visible&&_.userData.round!==!1&&e.position.distanceToSquared(_.position)<(_.scale.x*1.08)**2&&a(_.position,_.scale.x);if(s>0&&e.position.lengthSq()<(s*1.08)**2&&a(new R,s),i-wl<100)return;wl=i,Mv(n.map(_=>_.userData.surfacePack?.key));const o=t/(2*Math.tan(Mu.degToRad(e.fov*.5))),r=new R,l=[];for(const _ of n){if(!_.visible)continue;const m=e.position.distanceTo(_.position),f=_.scale.x,v=f*o/Math.max(f,m);r.copy(_.position).project(e);const b=r.z>-1&&r.z<1&&Math.abs(r.x)<1+v/t*2&&Math.abs(r.y)<1+v/t*2;l.push({obj:_,pixels:b?v:0,d:m})}l.sort((_,m)=>m.pixels-_.pixels);let c=0;for(const{obj:_,pixels:m}of l){let f=gv(m,c);f===3&&c++,_.userData.round!==!1&&_.userData.lod!==f&&(_.traverse(v=>{Ku(v.geometry)&&(v.geometry=Pi[f])}),_.userData.lod=f,_.userData.segments=Pi[f].parameters.widthSegments)}const h=qs&&n.includes(qs)?qs:l[0]?.pixels>55?l[0].obj:null,u=l.find(_=>_.obj===h)?.pixels||0,d=h===qs||u>360?gr:u>160?2048:u>65?1024:512;Ju(h,d);const p=l.reduce((_,m)=>Math.min(_,Math.max(0,m.d-m.obj.scale.x)),1/0),g=Math.max(5e-4,Math.min(.1,p*.035));Math.abs(e.near-g)>g*.25&&(e.near=g,e.updateProjectionMatrix())}function Ev(n,e,t,i=!1){const s=new Kl(n,e,t,cn);return s.colorSpace=i?Xt:yn,s.wrapS=Ms,s.minFilter=Xn,s.magFilter=Pt,s.generateMipmaps=!0,s.anisotropy=Zu,s.needsUpdate=!0,s}const wv={vertexShader:"varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform vec3 tint;varying vec3 vN;varying vec3 vV;void main(){float rim=pow(1.-max(0.,dot(normalize(vN),normalize(vV))),3.5);gl_FragColor=vec4(tint,rim*.5);}"};let Ka;function Cv(){if(Ka)return Ka;const n=2048,e=new Uint8Array(n*4);for(let t=0;t<n;t++){const i=1.3+t/(n-1)*1.05,s=Math.sin(t*1.7)*.12+Math.sin(t*.39)*.1,a=.62+.18*Math.sin(t*.018)+s,o=Math.exp(-(((i-2.02)/.025)**2)),r=Math.min(1,(i-1.3)*18),l=Math.min(1,(2.35-i)*24),c=Math.max(0,a-o)*r*l;e.set([204+s*35,188+s*30,151+s*25,c*230],t*4)}return Ka=Ev(e,n,1,!0),Ka}function Tv(n,e=1){if(n.referenceTexture&&n.appearance)return n.appearance;if(n.composition){const i=Ul({...n,surfaceLuminosity:e});return i.gas?n.mass>50?"jupiter":"neptune":i.temperature>650?"lava":i.family===11?"ice":"rock"}if(n.appearance)return n.appearance;if(n.gas)return n.mass>50?"jupiter":"neptune";const t=278*e**.25/Math.sqrt(n.a);return t>650?"lava":t<180||n.ice?"ice":"rock"}function $u(n,e){const t=n.genome?.gas||["jupiter","saturn","uranus","neptune","venus"].includes(e),i=new pr({map:n.color,bumpMap:!n.normal&&!t?n.relief:null,bumpScale:.025,normalMap:n.normal||null,normalScale:new Ee(.8,.8),roughnessMap:n.relief,roughness:1,metalness:n.genome?.family===8?.22:0});return(n.genome?.hot||e==="lava")&&(i.emissive.set("#ff5b0d"),i.emissiveIntensity=1.4,i.onBeforeCompile=s=>{s.uniforms.lavaRelief={value:n.relief},s.fragmentShader=`uniform sampler2D lavaRelief;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= texture2D(lavaRelief,vMapUv).b;`)},i.customProgramCacheKey=()=>"biosfera-lava-detail"),i}function Ar(n,e){return n.referenceTexture?"ref:"+n.referenceTexture:[n.appearanceSeed,e,n.mass<.05,n.surfaceFamily??"-",!!n.gas,Jh(n)].join(":")}function ed(n,e){return n.referenceTexture?Xx(n,e):vv(n,e)}function Oh(n,e){const t=new hi,i=ed(n,e),s=i.library?i.spec.kind:i.genome.gas?"jupiter":i.genome.hot?"lava":i.genome.icy?"ice":i.genome.water?"earth":e,a=new St(Pi[0],$u(i,s));a.userData.id=n.id,t.add(a);const o=i.library?s==="earth"?qx(n):null:i.genome.clouds>.02&&!i.genome.gas?i.cloudPack:null;if(o){const l=new St(Pi[0],new pr({map:o.color,transparent:!0,opacity:.8,depthWrite:!1,roughness:1}));l.scale.setScalar(1.007),l.userData.clouds=!0,t.add(l),t.userData.cloudPack=o}if(i.library?["earth","neptune","uranus","venus"].includes(s):i.genome.atmosphere>.08){const l=i.genome?i.genome.gas?new Ue().setRGB(...i.genome.land):new Ue(i.genome.hot?"#c3a47a":"#5a9ee3"):new Ue(s==="venus"?"#d9b880":"#4c9fff"),c=new St(Pi[0],new An({...wv,uniforms:{tint:{value:l}},transparent:!0,depthWrite:!1,blending:Jn}));c.scale.setScalar(1.024),t.add(c)}if(n.rings){const l=new Is(1.3,2.35,256),c=l.attributes.position,h=l.attributes.uv;for(let d=0;d<c.count;d++)h.setXY(d,(Math.hypot(c.getX(d),c.getY(d))-1.3)/1.05,.5);const u=new St(l,new pr({map:Cv(),transparent:!0,opacity:.95,side:fn,roughness:1,depthWrite:!1}));u.rotation.x=Math.PI/2+.24,t.add(u)}return Object.assign(t.userData,{id:n.id,type:e,surfacePack:i,signature:Ar(n,e),sharedGeometry:!0,round:!0,lod:0,segments:16}),t}function Iv(n,e){const t=ed(n,n.ice?"ice":"crater"),i=n.kind==="embryo"||n.mass>=15e-5,s=new St(i?Pi[0]:e,$u(t,n.ice?"ice":"crater"));return s.userData={id:n.id,type:"minor",surfacePack:t,signature:Ar(n,n.ice?"ice":"crater"),round:i,lod:0,segments:i?16:0},s}function Rv(n,e){for(const t of n.children)t.userData.clouds&&(t.rotation.y+=e*.018)}function Ys(n){const e=n?.userData.surfacePack;return e?{key:e.key,source:e.source,error:e.error||null,width:e.width,height:e.height,requested:e.requested,colorSpace:e.color.colorSpace,relief:e.relief.image.width,clouds:!!n.userData.cloudPack,seed:e.genome?.seed,family:e.genome?.familyName,genome:e.genome?{oceanCoverage:e.genome.oceanCoverage,plates:e.genome.plates.length,craters:e.genome.craters}:null,lod:n.userData.lod,segments:n.userData.segments,round:n.userData.round,progress:e.progress}:null}const Pv=Sv,Dv=Ku;class Lv{constructor(e,t){this.scene=e,this.glowMap=t,this.effects=[],this.enabled=!1,this.context=null,this.lastSound=-1/0,this.soundCount=0,this.total=0,this.shake=0}async setAudio(e){if(e&&!this.context){const t=window.AudioContext||window.webkitAudioContext;if(!t)throw new Error("Audio no disponible");this.context=new t}return e&&await this.context.resume(),this.enabled=e,e}async toggleAudio(){return await this.setAudio(!this.enabled),this.enabled&&(this.lastSound=-1/0,this.sound(.65)),this.enabled}sound(e,t=0){if(!this.enabled||!this.context||this.context.state!=="running")return;const i=this.context.currentTime;if(i-this.lastSound<.12)return;this.lastSound=i,this.soundCount++;const s=.3+e*.4,a=this.context.createOscillator(),o=this.context.createGain();a.type="sine",a.frequency.setValueAtTime(110+e*60,i),a.frequency.exponentialRampToValueAtTime(27,i+s),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.24,i+.015),o.gain.exponentialRampToValueAtTime(1e-4,i+s);const r=this.context.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,t)),a.connect(o),o.connect(r),r.connect(this.context.destination),a.start(i),a.stop(i+s);const l=this.context.createBuffer(1,Math.ceil(this.context.sampleRate*.2),this.context.sampleRate),c=l.getChannelData(0);for(let d=0;d<c.length;d++)c[d]=(Math.random()*2-1)*(1-d/c.length)**3*.15;const h=this.context.createBufferSource(),u=this.context.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.buffer=l,h.connect(u),u.connect(o),h.start(i),h.stop(i+.2)}spawn(e,t,i,s,a){if(this.effects.length>=12){if(!e.contact)return;this.dispose(this.effects.shift())}this.total++;const o=new hi,r=e.kind==="fragment"?"#92bfff":"#ffb363",l=[],c=[];for(let m=0;m<44;m++){l.push(0,0,0);const f=new R(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(1+Math.random()*3);c.push(f)}const h=new At;h.setAttribute("position",new ht(l,3));const u=new $l(h,new wr({map:this.glowMap,alphaTest:.02,color:r,size:.09+a*.05,transparent:!0,opacity:1,depthWrite:!1,blending:Jn}));o.add(u);const d=new Zl(new Er({map:this.glowMap,color:r,transparent:!0,blending:Jn,depthWrite:!1}));o.add(d);const p=new St(new Is(.9,1,64),new Ts({color:r,transparent:!0,opacity:1,side:fn,depthWrite:!1}));p.rotation.x=-Math.PI/2,o.add(p),o.position.copy(s),this.scene.add(o);const g=[t,i].map((m,f)=>{const v=new St(new Cr(Math.max(.09,a*(f?.45:.65)),1),new pr({color:"#c7a68b",emissive:"#5c2411",emissiveIntensity:.7}));return v.position.copy(m),this.scene.add(v),{mesh:v,start:m.clone()}}),_={group:o,flash:d,ring:p,points:u,vel:c,incoming:g,target:s.clone(),radius:a,t:0,approachDuration:e.contact?0:.65,hit:!1,energy:Math.min(1,Math.log10(1+(e.a.mass+e.b.mass)*20)/2)};return this.effects.push(_),_}update(e,t){this.shake*=Math.exp(-e*10);for(const i of[...this.effects]){i.t+=e;const s=Math.min(1,i.approachDuration?i.t/i.approachDuration:1);for(const l of i.incoming)l.mesh.position.lerpVectors(l.start,i.target,s*s);if(s<1){i.group.visible=!1;continue}i.group.visible=!0;for(const l of i.incoming)l.mesh.visible=!1;if(!i.hit){i.hit=!0;const l=i.target.clone().project(t);this.sound(i.energy,l.x),this.shake=Math.max(this.shake,.03+i.energy*.06)}const a=i.t-i.approachDuration,o=Math.max(0,1-a/1.6);i.flash.scale.setScalar((i.radius*7+1)*Math.exp(-a*4)),i.flash.material.opacity=o,i.ring.scale.setScalar((.1+a*4)*(i.radius+1)),i.ring.material.opacity=o*.6,i.points.material.opacity=o;const r=i.points.geometry.attributes.position;for(let l=0;l<i.vel.length;l++){const c=i.vel[l];r.setXYZ(l,c.x*a*(i.radius+1),c.y*a*(i.radius+1),c.z*a*(i.radius+1))}r.needsUpdate=!0,a>1.6&&(this.dispose(i),this.effects=this.effects.filter(l=>l!==i))}}dispose(e){for(const t of[e.group,...e.incoming.map(i=>i.mesh)])this.scene.remove(t),t.traverse(i=>{i.geometry?.dispose(),i.material?.dispose()})}clear(){for(const e of this.effects)this.dispose(e);this.effects=[],this.shake=0}}const td='(function(){"use strict";const $="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" "),st="Hidrógeno Helio Litio Berilio Boro Carbono Nitrógeno Oxígeno Flúor Neón Sodio Magnesio Aluminio Silicio Fósforo Azufre Cloro Argón Potasio Calcio Escandio Titanio Vanadio Cromo Manganeso Hierro Cobalto Níquel Cobre Zinc Galio Germanio Arsénico Selenio Bromo Kriptón Rubidio Estroncio Itrio Circonio Niobio Molibdeno Tecnecio Rutenio Rodio Paladio Plata Cadmio Indio Estaño Antimonio Telurio Yodo Xenón Cesio Bario Lantano Cerio Praseodimio Neodimio Prometio Samario Europio Gadolinio Terbio Disprosio Holmio Erbio Tulio Iterbio Lutecio Hafnio Tantalio Wolframio Renio Osmio Iridio Platino Oro Mercurio Talio Plomo Bismuto Polonio Astato Radón Francio Radio Actinio Torio Protactinio Uranio Neptunio Plutonio Americio Curio Berkelio Californio Einsteinio Fermio Mendelevio Nobelio Lawrencio Rutherfordio Dubnio Seaborgio Bohrio Hassio Meitnerio Darmstadtio Roentgenio Copernicio Nihonio Flerovio Moscovio Livermorio Teneso Oganesón".split(" ");$.map((t,e)=>({symbol:t,name:st[e],number:e+1}));const ot=new Set($),E={rock:{O:30,Fe:32,Si:16,Mg:15,Ni:2,S:2,Ca:1.5,Al:1.4,C:.05,H:.02,N:.01,P:.02},metal:{Fe:85,Ni:12,S:3},carbon:{O:35,C:20,Si:15,Mg:12,Fe:10,H:5,N:2,S:1},ice:{O:75,H:9,Si:6,Mg:4,Fe:4,C:1,N:1},gas:{H:74,He:24,O:1,C:1}};function y(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Selecciona al menos un elemento.");const e=Object.entries(t);if(e.some(([o,i])=>!ot.has(o)||typeof i!="number"||!Number.isFinite(i)||i<0))throw new Error("Composición química no válida.");const s=e.reduce((o,[,i])=>o+i,0);if(!Number.isFinite(s)||s<=0)throw new Error("La composición debe contener una cantidad positiva.");return Object.fromEntries(e.filter(([,o])=>o>0).map(([o,i])=>[o,i/s*100]))}function q(t){return y(E[t.gas?"gas":t.ice?"ice":"rock"])}function V(t,e,s,o){return y(Object.fromEntries([...new Set([...Object.keys(t),...Object.keys(s)])].map(i=>[i,(t[i]||0)*e+(s[i]||0)*o])))}function G(t,e,s){t.composition=V(t.composition||q(t),t.mass,s,e),t.mass+=e,delete t.referenceTexture,delete t.appearance,delete t.surfaceFamily,delete t.climate,t.gas=(t.composition.H||0)+(t.composition.He||0)>45}function P(t){return t=(t^t>>>16)>>>0,t=Math.imul(t,2146121005),t=(t^t>>>15)>>>0,t=Math.imul(t,2221713035),(t^t>>>16)>>>0}function it(t){let e=2166136261;for(const s of String(t))e=Math.imul(e^s.charCodeAt(0),16777619);return P(e)}const b=332946,w=[{name:"Enana roja",spectral:"M",mass:.25,temp:3300,color:"#ff7958"},{name:"Enana naranja",spectral:"K",mass:.7,temp:4500,color:"#ffb26a"},{name:"Enana amarilla",spectral:"G",mass:1,temp:5772,color:"#ffda96"},{name:"Estrella blanca",spectral:"A",mass:2,temp:8800,color:"#f1f5ff"},{name:"Estrella azul-blanca",spectral:"B",mass:8,temp:22e3,color:"#94beff"},{name:"Estrella azul masiva",spectral:"O",mass:20,temp:33e3,color:"#779eff"}],at=t=>1e4*t**-2.5,nt=t=>t<.43?.23*t**2.3:t**3.5,N=t=>({...w[t.type],...t});function rt(t){return t<8?Math.min(t*.98,Math.min(1.35,.109*t+.394)):t<20?1.4:t*.2}function z(t,e){const s=N(t),o=s.mass,i=at(o),a=Math.max(0,e-(t.born||0)),h=(t.accretedEarth||0)/b,n=s.lum??nt(o),m=rt(o);if(a<i)return{...s,initialMass:o,evolutionMass:o,mass:o+h,stage:"Secuencia principal",lum:n,life:i,progress:a/i,ejectedMass:0};if(a<i*1.1){const r=Math.max(0,Math.min(1,(a/i-1)/.1)),l=r*r*(3-2*r),f=o<8?m:o*.85,c=o+(f-o)*l,d=3500+(s.temp-3500)*(1-r)**4,p=o<8?5e3*o**1.25:Math.max(n*3,1e5*(o/8)**1.2),u=n*Math.pow(p/n,r**.65);return{...s,initialMass:o,evolutionMass:c,mass:c+h,name:o>=8?"Supergigante roja":"Gigante roja",stage:"Expansión estelar",temp:d,color:"#ff795b",lum:u,life:i,progress:1,giantProgress:r,ejectedMass:o-c}}if(o<8){const r=Math.max(4e3,4e4/Math.sqrt(1+(a-i*1.1)/100)),l=.012*(m/.6)**(-1/3),f=l*l*(r/5772)**4;return{...s,initialMass:o,evolutionMass:m,mass:m+h,name:"Enana blanca",stage:"Remanente · enfriamiento",temp:r,color:"#c6deff",lum:f,life:i,progress:1,ejectedMass:o-m}}return{...s,initialMass:o,evolutionMass:m,mass:m+h,name:o<20?"Estrella de neutrones":"Agujero negro",stage:"Remanente de supernova",temp:0,color:o<20?"#b8e3ff":"#181b26",lum:0,life:i,progress:1,ejectedMass:o-m}}const g=(t,e)=>z(t,e).mass;function I(t,e){const s=z(t,e);return s.name==="Enana blanca"?55806e-9*(s.mass/.6)**(-1/3):s.name==="Estrella de neutrones"?12/1495978707e-1:s.name==="Agujero negro"?2.953*s.mass/1495978707e-1:.00465047*Math.sqrt(s.lum)*(5772/s.temp)**2}const T=t=>[{id:0,star:t.star,motion:t.starMotion},...t.companions.map(e=>({id:e.id,star:e,motion:e.motion}))],ct=t=>T(t).reduce((e,s)=>e+(s.star.accretedEarth||0),0),mt=4*Math.PI*Math.PI,lt=426352e-10;function R(t){return t.radius||(t.gas?Math.min(11.5,3.8*Math.pow(t.mass/15,.3)):Math.pow(t.mass,.28))}const S=(t,e)=>e.mass+t.moons.filter(s=>s.parentId===e.id).reduce((s,o)=>s+o.mass,0);function H(t,e,s,o=0){if(!t.motion||!e)return null;const i=t.motion,a=[i.x-e.x,i.y-e.y,i.z-e.z],h=[i.vx-e.vx,i.vy-e.vy,i.vz-e.vz],n=Math.hypot(...a),m=mt*(s+o);if(n<1e-14||m<=0)return null;const r=[a[1]*h[2]-a[2]*h[1],a[2]*h[0]-a[0]*h[2],a[0]*h[1]-a[1]*h[0]],l=Math.hypot(...r),f=h.reduce((p,u)=>p+u*u,0)/2-m/n,c=Math.sqrt(Math.max(0,1+2*f*l*l/(m*m))),d=l*l/m;return{r:a,v:h,R:n,mu:m,h:r,H:l,energy:f,e:c,a:f?-m/(2*f):1/0,peri:d/(1+c),bound:f<0,speed:Math.hypot(...h)}}function U(t,e){const s=H(e,t.starMotion,g(t.star,t.age),S(t,e)/b);return(s?Math.min(s.R,s.peri||s.R):e.a*(1-e.e))*Math.cbrt(e.mass/(3*g(t.star,t.age)*b))}function D(t,e,s={id:0,star:t.star,motion:t.starMotion}){if(!t.bodies.includes(e))return 0;const o=S(t,e),i=g(s.star,t.age)*b,a=s.motion,h=e.motion;if(a&&h)for(const n of["x","y","z","vx","vy","vz"])a[n]=(a[n]*i+h[n]*o)/(i+o);return s.star.accretedEarth=(s.star.accretedEarth||0)+o,t.bodies=t.bodies.filter(n=>n!==e),t.moons=t.moons.filter(n=>n.parentId!==e.id),t.dynamicsRevision=(t.dynamicsRevision||0)+1,t.log(`${e.name} ha sido absorbido por ${s.star.name||"la estrella"}.`,"impact"),o}function Y(t){let e=0;for(const s of[...t.bodies])if(s.motion)for(const o of T(t)){if(!o.motion)continue;const i=o.motion,a=s.motion;if(Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z)<=I(o.star,t.age)+R(s)*lt){D(t,s,o),e++;break}}return e}function K(t,e,s,o,i){if(!(o>0&&o<s)||!e.motion)return;const a=e.motion,h=T(t),n=[];for(const c of t.bodies){if(!c.motion)continue;const d=H(c,a,s,S(t,c)/b);if(!d?.bound)continue;const p=s/(d.R*d.R),u=h.filter(M=>M.id!==e.id&&M.motion).reduce((M,v)=>M+(i.get(v.id)||g(v.star,t.age))/Math.max(1e-20,(c.motion.x-v.motion.x)**2+(c.motion.y-v.motion.y)**2+(c.motion.z-v.motion.z)**2),0);p<9*u||n.push({s:c.motion,m:S(t,c)/b,orbit:d})}if(h.length===2)for(const c of h){if(c.id===e.id||!c.motion)continue;const d=i.get(c.id)||g(c.star,t.age),p=H({motion:c.motion},a,s,d);p?.bound&&n.push({s:c.motion,m:d,orbit:p})}if(!n.length)return;const m=["x","y","z","vx","vy","vz"],r=Object.fromEntries(m.map(c=>[c,a[c]])),l=o+n.reduce((c,d)=>c+d.m,0),f=m.map(c=>o*r[c]+n.reduce((d,p)=>d+p.m*p.s[c],0));for(const c of n){const d=(s+c.m)/(o+c.m);c.relative=m.map((p,u)=>(c.s[p]-r[p])*(u<3?d:1/d))}m.forEach((c,d)=>{a[c]=(f[d]-n.reduce((p,u)=>p+u.m*u.relative[d],0))/l});for(const c of n)m.forEach((d,p)=>c.s[d]=a[d]+c.relative[p])}function J(t,e,s){const o=T(t),i=new Map(o.map(a=>[a.id,g(a.star,e)]));for(const a of o){const h=z(a.star,e),n=z(a.star,s),m=h.mass,r=n.mass;if(Math.abs(r-m)<1e-15)continue;const l=(a.star.born||0)+h.life*1.1;if(h.initialMass>=8&&e<l&&s>=l){const c=h.initialMass*.85+(a.star.accretedEarth||0)/b;K(t,a,m,c,i),i.set(a.id,r),t.log(`Supernova: ${a.star.name||"la estrella"} pasa de ${c.toFixed(3)} a ${r.toFixed(3)} M☉. La eyección rápida puede liberar órbitas.`,"star")}else K(t,a,m,r,i),i.set(a.id,r);t.dynamicsRevision=(t.dynamicsRevision||0)+1}}function C(t){return t>=.1?"planet":t>=.005?"embryo":"asteroid"}class j{constructor(e=Math.floor(Math.random()*w.length)){this.chemistryModelVersion=1,this.physicsModelVersion=8,this.age=0,this.nextId=1,this.systemSeed=Math.floor(Math.random()*4294967296),this.star={type:e,born:0},this.bodies=[],this.clouds=[],this.companions=[],this.lost=0,this.input=0,this.events=[],this.mergers=0,this.fragmentations=0,this.moons=[],this.impacts=[],this.impactId=0,this.evolve=!0,this.systemName="Universo libre",this.log("Una nube molecular comienza a colapsar.","birth")}log(e,s="info"){this.events.unshift({age:this.age,text:e,kind:s}),this.events=this.events.slice(0,40)}addBody(e,s,o={}){const i={id:this.nextId++,mass:e,a:s,e:.02+Math.random()*.06,inc:(Math.random()-.5)*.09,node:Math.random()*6.28,phase:Math.random()*6.28,ice:s>2.7*Math.sqrt(z(this.star,this.age).lum),...o};return i.name=i.name||F(i.id),i.appearanceSeed??=P(this.systemSeed^Math.imul(i.id,2654435761)),i.composition=i.composition?y(i.composition):q(i),i.gas=(i.composition.H||0)+(i.composition.He||0)>45,i.kind=i.isPlanet?"planet":C(i.mass),this.bodies.push(i),i}add(e,s,o=1,i=null){const a=i?y(i):null;if(this.bodies.length>220)return this.log("Límite del MVP: espera a que la materia se agregue."),!1;if(e==="companion")return this.companions.length?!1:(this.companions.push({id:this.nextId++,type:Math.floor(Math.random()*3),born:this.age,a:Math.max(50,s*5),phase:Math.random()*6.28}),this.log("Compañera añadida: gravedad recíproca activa. Estado orbital inicial aproximado."),!0);if(this.evolve||(this.evolve=!0,this.log("Materia añadida: evolución y colisiones activadas.","info")),this.input+=o,e==="cloud"||e==="gas")this.clouds.push({id:this.nextId++,name:F(this.nextId),a:s,mass:o,initial:o,born:this.age,gas:e==="gas",composition:a||y(E[e==="gas"?"gas":"rock"])}),this.log(e==="gas"?"Nube de hidrógeno y helio añadida.":"Disco de polvo y roca añadido.");else if(e==="planet")this.addBody(o,s,{isPlanet:!0,gas:o>=15,...a?{composition:a}:{}}),this.log("Cuerpo planetario añadido: gravedad mutua activa.","formation");else{for(let h=0;h<24;h++)this.addBody(o/24,s*(.88+Math.random()*.24),a?{composition:a}:{});this.log("Enjambre de planetesimales en órbitas próximas.")}return!0}step(e){if(!Number.isFinite(e)||e<=0||!this.evolve)return;const s=this.age;this.age+=e,J(this,s,this.age);for(const a of[...this.clouds]){const h=1-Math.exp(-e/(a.gas?1.5:.6)),n=a.mass*h;if(a.gas){const m=this.bodies.find(r=>r.mass>=10&&Math.abs(r.a-a.a)<a.a*.35);m?(G(m,n,a.composition||y(E.gas)),m.kind="planet"):this.lost+=n}else n>1e-10&&(this.bodies.length<220?this.addBody(n,a.a*(.85+Math.random()*.3),{composition:a.composition||y(E.rock)}):G(this.bodies.reduce((m,r)=>Math.abs(m.a-a.a)<Math.abs(r.a-a.a)?m:r),n,a.composition||y(E.rock)));a.mass-=n,a.mass<a.initial*.01&&(this.lost+=a.mass,this.clouds=this.clouds.filter(m=>m!==a),this.log(a.gas?"El gas libre se ha dispersado.":"El polvo se ha condensado en planetesimales.","formation"))}const o=Math.min(60,Math.ceil(this.bodies.length*e*4));for(let a=0;a<o&&this.bodies.length>1;a++){const h=Math.floor(Math.random()*this.bodies.length),n=this.bodies[h],m=this.bodies.filter(d=>d!==n&&!n.motion&&!d.motion&&!n.isPlanet&&!d.isPlanet&&Math.abs(d.a-n.a)<.12*n.a+(n.e+d.e)*n.a*.5);if(!m.length||Math.random()>Math.min(.9,e*10))continue;const r=m[Math.floor(Math.random()*m.length)],l=n.mass+r.mass,f=Math.sqrt(887*g(this.star,this.age)/n.a)*(n.e+r.e)*.5,c=11.2*Math.pow(l,1/3);this.collide(n,r,f>c*2&&Math.random()<.45?"fragment":"merge")}const i=z(this.star,this.age);this.lastStage&&this.lastStage!==i.name&&this.log("Evolución estelar: "+i.name+".","star"),this.lastStage=i.name,Y(this)}collide(e,s,o="merge"){if(e===s||!this.bodies.includes(e)||!this.bodies.includes(s))return null;S(this,s)>S(this,e)&&([e,s]=[s,e]);const i={id:++this.impactId,kind:o,age:this.age,a:{...e},b:{...s},survivor:e.id},a=S(this,e),h=S(this,s),n=R(e),m=R(s),r=e.motion&&s.motion?Object.fromEntries(["x","y","z","vx","vy","vz"].map(d=>[d,(e.motion[d]*a+s.motion[d]*h)/(a+h)])):null,l=e.mass+s.mass,f=C(Math.max(e.mass,s.mass)),c=V(e.composition,e.mass,s.composition,s.mass);if(o==="fragment"){e.composition={...c},s.composition={...c};for(const d of[e,s])delete d.referenceTexture,delete d.appearance,delete d.surfaceFamily,delete d.climate,d.gas=(c.H||0)+(c.He||0)>45;this.lost+=l*.04,e.mass*=.96,s.mass*=.96,r||(e.e*=.8,s.e*=.8),e.radius&&(e.radius*=Math.cbrt(.96)),s.radius&&(s.radius*=Math.cbrt(.96)),e.kind=C(e.mass),s.kind=C(s.mass),this.fragmentations++}else{e.a=((e.mass*Math.sqrt(e.a*(1-e.e*e.e))+s.mass*Math.sqrt(s.a*(1-s.e*s.e)))/l)**2,r&&(e.motion=r),e.composition=c,delete e.climate,delete e.referenceTexture,delete e.appearance,delete e.surfaceFamily,e.mass=l,e.radius=Math.cbrt(n**3+m**3),s.mass>.01*i.a.mass&&(delete e.referenceTexture,delete e.appearance),e.isPlanet=e.isPlanet||s.isPlanet,e.e=Math.min(e.e,s.e)*.7,e.kind=e.isPlanet?"planet":C(l),e.ice=e.ice||s.ice,e.gas=(c.H||0)+(c.He||0)>45,e.inc*=.9,this.bodies=this.bodies.filter(p=>p!==s);for(const p of this.moons)p.parentId===s.id&&(p.parentId=e.id);if(r){const p=H(e,this.starMotion,g(this.star,this.age),S(this,e)/b);p&&(e.a=p.bound?p.a:p.R,e.e=Math.min(.99,p.e))}this.mergers++;const d=Math.sqrt(887*g(this.star,this.age)/e.a)*(i.a.e+i.b.e)*.5;e.mass>=.25&&d>11.2*Math.cbrt(l)*.1&&Math.random()<.35&&this.formMoon(e.id),e.kind!==f&&this.log(`${e.name}: ${e.kind==="planet"?"se ha formado un protoplaneta":"ha nacido un embrión planetario"}.`,"formation")}return this.log(`${i.a.name} + ${i.b.name}: ${o==="fragment"?"impacto con fragmentación":"fusión por impacto"}.`,"impact"),this.validateMoons(),this.impacts.push(i),this.impacts.length>32&&this.impacts.shift(),this.dynamicsRevision=(this.dynamicsRevision||0)+1,i}formMoon(e,s={}){const o=this.bodies.find(l=>l.id===e);if(!o||o.mass<.1||this.moons.filter(l=>l.parentId===e).length>=4)return null;const i=s.mass||o.mass*.01,a=o.mass-i,h=U(this,{...o,mass:a}),n=3*42635e-9*Math.cbrt(a),m=s.a||Math.sqrt(n*.3*h);if(i<=0||a<=0||m<=n||m>=.35*h)return null;const r={id:this.nextId++,parentId:e,mass:i,a:m,e:.01,inc:.08,phase:Math.random()*6.28,name:s.name||F(this.nextId)+" "+(this.moons.filter(l=>l.parentId===e).length+1),...s};return r.composition=y(o.composition),r.appearanceSeed??=P(this.systemSeed^Math.imul(r.id,2654435761)),o.mass-=i,o.kind=C(o.mass),this.moons.push(r),this.log(`${o.name} tiene un nuevo satélite: ${r.name}.`,"moon"),r}validateMoons(){this.moons=this.moons.filter(e=>{const s=this.bodies.find(i=>i.id===e.parentId);if(!s)return this.lost+=e.mass,!1;const o=U(this,s);return e.a>.35*o||e.a<3*42635e-9*Math.cbrt(s.mass)?(this.lost+=e.mass,this.log(`${e.name} se ha dispersado fuera de su órbita estable.`),!1):!0})}totalMass(){return ct(this)+this.moons.reduce((e,s)=>e+s.mass,0)+this.lost+this.bodies.reduce((e,s)=>e+s.mass,0)+this.clouds.reduce((e,s)=>e+s.mass,0)}toJSON(){return{...this}}static restore(e){if(!e||!Number.isFinite(e.age)||!e.star||!w[e.star.type]||!Array.isArray(e.bodies)||!Array.isArray(e.clouds)||!Array.isArray(e.companions))throw new Error("Partida no válida");const s=Object.assign(new j(e.star.type),e);s.systemSeed=e.systemSeed??it(JSON.stringify([e.star,e.systemName,e.input])),s.moons=e.moons||[],s.moons.forEach(i=>i.appearanceSeed??=P(s.systemSeed^Math.imul(i.id,2654435761)));for(const i of[...s.bodies,...s.moons])i.composition=i.composition?y(i.composition):q(i);for(const i of s.clouds)i.composition=i.composition?y(i.composition):y(E[i.gas?"gas":"rock"]);s.impacts=[],s.impactId=e.impactId||0;const o={Mercurio:"mercury",Venus:"venus",Tierra:"earth",Marte:"mars",Júpiter:"jupiter",Saturno:"saturn",Urano:"uranus",Neptuno:"neptune"};if(s.systemName==="Sistema Solar"){for(const i of s.bodies)(!e.chemistryModelVersion||i.appearanceSeed===void 0)&&(i.referenceTexture??=o[i.name]);for(const i of s.moons)i.name==="Luna"&&!e.chemistryModelVersion&&(i.referenceTexture??="moon")}return s.bodies.forEach(i=>{i.name=i.name||F(i.id),i.appearanceSeed??=P(s.systemSeed^Math.imul(i.id,2654435761))}),(!e.physicsModelVersion||e.physicsModelVersion<8)&&(J(s,0,s.age),s.physicsModelVersion=8,s.log("Dinámica de partida antigua actualizada: gravedad con masa estelar actual.","info")),s.chemistryModelVersion=1,s}}const dt=["Aure","Né","Vela","Ori","Tal","Ly","Iria","Cae","Eri","Ze","Astra","Eo","Nara","Soli","Kea","El"],ht=["lia","ron","tis","na","dara","mon","ris","thia","lon","va","nia","dor","lis","ra","no","mia"];function F(t){return dt[t%16]+ht[Math.floor(t/16)%16]+(t>=256?" "+Math.floor(t/256):"")}function Z(t,e){const s=N(t),o=z(t,e);let i=1.15*s.mass**.32;if(o.stage==="Expansión estelar"){const a=o.giantProgress||0;i*=1+1.6*a*a*(3-2*a)}return o.name==="Enana blanca"&&(i=.32),o.name==="Estrella de neutrones"&&(i=.17),o.name==="Agujero negro"&&(i=.65),{physicalRadiusAU:I(t,e),visualRadius:i}}function A(t,e=1,s=null){const o=s?.physicalRadiusAU??.00465*e**.8,i=s?.visualRadius??1.15*e**.32;if(t<=o)return i*Math.max(0,t)/o;const a=8*(e<.15?8:1);return i+a*(t**.55-o**.55)}function ft(t,e,s=1,o=null){const i=t.e||0,a=A(t.a*(1-i),s,o),h=A(t.a*(1+i),s,o),n=o?.visualRadius??1.15*s**.32;let m=(a-n)*.6;for(const r of e){if(r.id===t.id||!r.isPlanet&&r.mass<.1)continue;const l=r.e||0,f=A(r.a*(1-l),s,o),c=A(r.a*(1+l),s,o),d=Math.max(a-c,f-h);d>0&&(m=Math.min(m,d))}return Math.max(.02,m)}function pt(t,e,s,o=1,i=null){const a=t.kind==="planet"?Math.min(1.6,.24+.27*Math.pow(R(t),.65)):.065+Math.cbrt(t.mass)*.45,h=s.some(n=>n.parentId===t.id);return Math.min(a,ft(t,e,o,i)*(h?.12:.22))}function ut(t,e,s,o,i){const a=t.x-s.x,h=t.y-s.y,n=t.z-s.z,m=e.x-o.x-a,r=e.y-o.y-h,l=e.z-o.z-n,f=m*m+r*r+l*l,c=f?Math.max(0,Math.min(1,-(a*m+h*r+n*l)/f)):0;return(a+m*c)**2+(h+r*c)**2+(n+l*c)**2<=i*i?c:null}const O=4*Math.PI*Math.PI,Mt=426352e-10;function W(t,e,s){const o=t.e||0,i=(t.phase||0)+Math.sqrt(O*s/t.a**3)*e;let a=i%(2*Math.PI);for(let d=0;d<8;d++)a-=(a-o*Math.sin(a)-i%(2*Math.PI))/(1-o*Math.cos(a));const h=Math.sqrt(O*s/t.a**3),n=1-o*Math.cos(a),m=t.node||0,r=t.inc||0,l=(d,p)=>{const u=d*Math.cos(m)-p*Math.sin(m),M=d*Math.sin(m)+p*Math.cos(m);return[u,M*Math.sin(r),M*Math.cos(r)]},f=l(t.a*(Math.cos(a)-o),t.a*Math.sqrt(1-o*o)*Math.sin(a)),c=l(-t.a*h*Math.sin(a)/n,t.a*h*Math.sqrt(1-o*o)*Math.cos(a)/n);return{x:f[0],y:f[1],z:f[2],vx:c[0],vy:c[1],vz:c[2]}}function _(t,e=0){t.starMotion??={x:0,y:0,z:0,vx:0,vy:0,vz:0};const s=new Map;for(const o of t.companions)o.parentStarId&&s.set(o.parentStarId,o);for(const o of t.companions)if(!o.motion){const i=t.companions.find(l=>l.id===o.parentStarId),a=i?.motion||t.starMotion,h=s.get(o.id),n=g(i||t.star,t.age),m=g(o,t.age)+(h?g(h,t.age):0),r=W({...o,e:o.e||0,inc:o.inc||0,node:o.node||0},e,n+m);if(i){const l=g(o,t.age)/(n+g(o,t.age));for(const f of["x","y","z","vx","vy","vz"]){const c=a[f];a[f]=c-r[f]*l,r[f]=c+r[f]*(1-l)}}else for(const l of["x","y","z","vx","vy","vz"])r[l]+=a[l];o.motion=r}for(const o of t.bodies)if(!o.motion){const i=W(o,e,g(t.star,t.age)+S(t,o)/b);for(const a of["x","y","z","vx","vy","vz"])i[a]+=t.starMotion[a];o.motion=i}}function X(t){const e=new Map;for(const o of t.moons)e.set(o.parentId,(e.get(o.parentId)||0)+o.mass);const s=g(t.star,t.age);return[{id:0,star:t.star,s:t.starMotion,m:s,r:I(t.star,t.age)},...t.companions.map(o=>({id:o.id,star:o,s:o.motion,m:g(o,t.age),r:I(o,t.age)})),...t.bodies.map(o=>({id:o.id,b:o,s:o.motion,m:(o.mass+(e.get(o.id)||0))/b,r:R(o)*Mt}))]}function L(t,e){e.fill(0);let s=.02;const o=[];for(let i=0;i<t.length;i++)for(let a=i+1;a<t.length;a++){const h=t[i],n=t[a],m=n.s.x-h.s.x,r=n.s.y-h.s.y,l=n.s.z-h.s.z,f=m*m+r*r+l*l,c=f+1e-14,d=Math.sqrt(c),p=O/(c*d),u=p*h.m,M=p*n.m,v=i*3,x=a*3;e[v]+=m*M,e[v+1]+=r*M,e[v+2]+=l*M,e[x]-=m*u,e[x+1]-=r*u,e[x+2]-=l*u;const B=n.s.vx-h.s.vx,k=n.s.vy-h.s.vy,Q=n.s.vz-h.s.vz,bt=B*B+k*k+Q*Q,tt=.035*Math.sqrt(Math.max(d,1e-7)**3/(O*(h.m+n.m))),et=.08*Math.max(d,h.r+n.r)/Math.sqrt(Math.max(bt,1e-16));tt<s&&(s=tt),et<s&&(s=et),f<=(h.r+n.r)**2&&o.push([i,a])}return{limit:Math.max(1e-8,s),contacts:o}}function gt(t,e,s){if(!s.length)return!1;const o=new Set;let i=!1;for(const[a,h]of s){const n=e[a],m=e[h];if(!(o.has(n.id)||o.has(m.id))){if(n.star&&m.star){const r=n.id===0?n:m.id===0?m:n,l=r===n?m:n,f=["x","y","z","vx","vy","vz"],c=z(r.star,t.age),d=z(l.star,t.age),p=c.evolutionMass+d.evolutionMass,u=(r.star.windHistorySun||0)+(l.star.windHistorySun||0)+c.ejectedMass+d.ejectedMass,M=(r.star.accretedEarth||0)+(l.star.accretedEarth||0);for(const x of f)r.s[x]=(n.s[x]*n.m+m.s[x]*m.m)/(n.m+m.m);const v=w.reduce((x,B,k)=>Math.abs(B.mass-p)<Math.abs(w[x].mass-p)?k:x,0);Object.assign(r.star,{type:v,mass:p,born:t.age,accretedEarth:M,windHistorySun:u}),delete r.star.lum,delete r.star.temp,t.companions=t.companions.filter(x=>x.id!==l.id),t.log("Fusión estelar idealizada: masa y momento conservados.","star"),o.add(n.id),o.add(m.id),t.dynamicsRevision=(t.dynamicsRevision||0)+1}else if(n.star||m.star){const r=n.star?n:m,l=n.b?n:m;D(t,l.b,{id:r.id,star:r.star,motion:r.s}),o.add(l.id)}else{const r=[(n.s.x+m.s.x)/2-t.starMotion.x,(n.s.y+m.s.y)/2-t.starMotion.y,(n.s.z+m.s.z)/2-t.starMotion.z];t.collide(n.b,m.b),t.impacts.at(-1).physicalContact=r,t.contacts=(t.contacts||0)+1,o.add(n.id),o.add(m.id)}i=!0}}return i}function vt(t,e,s=180,{budgetMs:o=1/0}={}){if(!Number.isFinite(e)||e<=0)return 0;_(t),Y(t);const i=performance.now();let a=0,h=0,n=X(t),m=new Float64Array(n.length*3),r=new Float64Array(n.length*3),l=L(n,m);for(;a<e-1e-12&&h<s;){const f=Math.min(e-a,l.limit),c=f*.5;for(let p=0;p<n.length;p++){const u=n[p].s,M=p*3;u.vx+=m[M]*c,u.vy+=m[M+1]*c,u.vz+=m[M+2]*c,u.x+=u.vx*f,u.y+=u.vy*f,u.z+=u.vz*f}l=L(n,r),gt(t,n,l.contacts)&&(n=X(t),m=new Float64Array(n.length*3),r=new Float64Array(n.length*3),l=L(n,r));for(let p=0;p<n.length;p++){const u=n[p].s,M=p*3;u.vx+=r[M]*c,u.vy+=r[M+1]*c,u.vz+=r[M+2]*c}const d=m;if(m=r,r=d,a+=f,h++,performance.now()-i>=o)break}return t.orbitYears=(t.orbitYears||0)+a,t.lastPhysicsMs=performance.now()-i,t.lastPhysicsSteps=h,a}function yt(t,e,s){const o=(t.expandedContactTime||0)+s;t.expandedContactTime=o;const i=N(t.star).mass,a=t.starMotion,h=Z(t.star,t.age),n=new Set,m=l=>{const f=l.motion,c=f.x-a.x,d=f.y-a.y,p=f.z-a.z,u=Math.hypot(c,d,p),M=u?A(u,i,h)/u:0;return{x:c*M,y:d*M,z:p*M}},r=t.bodies.map(l=>({b:l,p:m(l),r:pt(l,t.bodies,t.moons,i,h)}));for(let l=0;l<r.length;l++)for(let f=l+1;f<r.length;f++){const c=r[l],d=r[f];if(n.has(c.b.id)||n.has(d.b.id)||(c.b.expandedCooldown||0)>o||(d.b.expandedCooldown||0)>o||ut(e.get(c.b.id)||c.p,c.p,e.get(d.b.id)||d.p,d.p,c.r+d.r)===null)continue;t.collide(c.b,d.b);const u=t.impacts.at(-1),M=t.bodies.find(v=>v.id===u.survivor);M&&(M.expandedCooldown=o+.8),u.contact=[(c.p.x+d.p.x)/2,(c.p.y+d.p.y)/2,(c.p.z+d.p.z)/2],t.contacts=(t.contacts||0)+1,n.add(c.b.id),n.add(d.b.id)}}function xt(t){const e=performance.now(),s=j.restore(t.universe),o=t.budgetMs??8,i=s.age;_(s);const a=new Map;if(t.expandedContacts){const l=s.starMotion||{x:0,y:0,z:0};for(const f of s.bodies)if(f.motion){const c=f.motion.x-l.x,d=f.motion.y-l.y,p=f.motion.z-l.z,u=Math.hypot(c,d,p),M=u?A(u,N(s.star).mass,Z(s.star,s.age))/u:0;a.set(f.id,{x:c*M,y:d*M,z:p*M})}}const h=vt(s,t.orbitalYears,t.maxSteps??500,{budgetMs:o*.7});t.expandedContacts&&yt(s,a,t.wallSeconds);const n=Math.max(0,t.evolutionMyr||0),m=Math.min(240,Math.max(1,Math.ceil(n/.08))),r=n/m;if(n&&s.evolve)for(let l=0;l<m&&(s.step(r),!(performance.now()-e>=o));l++);return{id:t.id,generation:t.generation,universe:s.toJSON(),advanced:h,evolved:s.age-i,wallSeconds:t.wallSeconds,computeMs:performance.now()-e}}self.onmessage=({data:t})=>{try{self.postMessage(xt(t))}catch(e){self.postMessage({id:t.id,generation:t.generation,error:String(e)})}}})();\n',zh=typeof self<"u"&&self.Blob&&new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);",td],{type:"text/javascript;charset=utf-8"});function Uv(n){let e;try{if(e=zh&&(self.URL||self.webkitURL).createObjectURL(zh),!e)throw"";const t=new Worker(e,{name:n?.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(td),{name:n?.name})}}const Ja={balanced:{hz:30,budgetMs:8},eco:{hz:15,budgetMs:4},fast:{hz:45,budgetMs:12}},wo=(n,e)=>({x:n.motion.x-e.starMotion.x,y:n.motion.y-e.starMotion.y,z:n.motion.z-e.starMotion.z});class Nv{constructor({createWorker:e,onUpdate:t,onError:i=()=>{},profile:s="balanced",clock:a=()=>performance.now()}){Object.assign(this,{createWorker:e,onUpdate:t,onError:i,profile:s,clock:a}),this.generation=0,this.nextId=1,this.worker=null,this.pending=null,this.active=!1,this.failed=!1,this.lastDispatch=0,this.wallStart=null,this.from=new Map,this.to=new Map,this.lastReceipt=0,this.fromYears=null,this.toYears=null,this.duration=34,this.transition=0,this.stats={backend:"worker",submitted:0,completed:0,discarded:0,computeMs:0,submitMs:0,receiveMs:0}}invalidate(){this.generation++,this.from.clear(),this.to.clear(),this.fromYears=null,this.toYears=null,this.wallStart=this.clock(),this.lastDispatch=0}setProfile(e){Ja[e]&&(this.profile=e,this.invalidate())}position(e,t,i=this.clock()){const s=this.to.get(e.id);if(!s)return e.motion&&t.starMotion?wo(e,t):null;const a=this.from.get(e.id)||s,o=Math.max(0,Math.min(1,(i-this.transition)/this.duration)),r=Math.hypot(a.x,a.y,a.z),l=Math.hypot(s.x,s.y,s.z),c=r+(l-r)*o;if(r<1e-12||l<1e-12)return{x:s.x,y:s.y,z:s.z};const h=Math.max(-1,Math.min(1,(a.x*s.x+a.y*s.y+a.z*s.z)/(r*l)));let u,d,p;if(h<-.9995){const _=a.x/r,m=a.y/r,f=a.z/r,v=Math.abs(m)<.9?{x:-f,y:0,z:_}:{x:m,y:-_,z:0},b=Math.hypot(v.x,v.y,v.z),y=Math.PI*o;u=_*Math.cos(y)+v.x/b*Math.sin(y),d=m*Math.cos(y)+v.y/b*Math.sin(y),p=f*Math.cos(y)+v.z/b*Math.sin(y)}else{const _=Math.acos(h),m=Math.sin(_),f=m>.001?Math.sin((1-o)*_)/m:1-o,v=m>.001?Math.sin(o*_)/m:o;u=a.x/r*f+s.x/l*v,d=a.y/r*f+s.y/l*v,p=a.z/r*f+s.z/l*v}const g=Math.hypot(u,d,p)||1;return{x:u/g*c,y:d/g*c,z:p/g*c}}renderYears(e=this.clock()){if(this.toYears===null)return null;const t=Math.max(0,Math.min(1,(e-this.transition)/this.duration));return this.fromYears+(this.toYears-this.fromYears)*t}capture(e,t){const i=this.renderYears(t),s=new Map,a=new Map;for(const o of[...e.bodies,...e.companions||[]])o.motion&&(s.set(o.id,this.position(o,e,t)||wo(o,e)),a.set(o.id,wo(o,e)));this.from=s,this.to=a,this.fromYears=i??(e.orbitYears||0),this.toYears=e.orbitYears||0,this.duration=Math.max(16,Math.min(120,this.lastReceipt?t-this.lastReceipt:1e3/Ja[this.profile].hz)),this.transition=t,this.lastReceipt=t}receive(e){if(!this.pending||e.id!==this.pending.id)return;if(this.pending=null,e.generation!==this.generation||!this.active){this.stats.discarded++;return}if(e.error){this.fail(e.error);return}const t=this.clock();this.onUpdate(e)!==!1?(this.capture(e.universe,t),this.stats.completed++,this.stats.computeMs=e.computeMs):this.stats.discarded++,this.stats.receiveMs=this.clock()-t}fail(e){this.worker?.terminate(),this.worker=null,this.pending=null,this.failed=!0,this.stats.backend="unavailable",this.onError(e)}tick(e,{now:t=this.clock(),active:i,orbitRate:s,evolutionRate:a,expandedContacts:o=!1}){if(!i)return this.active&&this.invalidate(),this.active=!1,this.wallStart=t,!1;this.active||(this.active=!0,this.wallStart=t);const r=Ja[this.profile];if(this.failed||this.pending||t-this.lastDispatch<1e3/r.hz)return!1;const l=Math.min(.1,Math.max(0,(t-this.wallStart)/1e3));if(!l)return!1;try{this.worker||(this.worker=this.createWorker(),this.worker.onmessage=({data:u})=>this.receive(u),this.worker.onerror=u=>this.fail(u.message||"No se pudo iniciar el worker de física."));const c=this.clock(),h=this.nextId++;return this.pending={id:h,generation:this.generation},this.worker.postMessage({id:h,generation:this.generation,universe:{...e.toJSON(),impacts:[]},orbitalYears:l*s,evolutionMyr:l*a,wallSeconds:l,expandedContacts:o,budgetMs:r.budgetMs}),this.lastDispatch=t,this.wallStart=t,this.stats.submitted++,this.stats.submitMs=this.clock()-c,!0}catch(c){return this.fail(String(c)),!1}}diagnostics(){return{...this.stats,profile:this.profile,pending:!!this.pending,queued:this.pending?1:0,hz:Ja[this.profile].hz}}}const Cl=4*Math.PI*Math.PI;function kh(n,e,t){const i=n.e||0,s=(n.phase||0)+Math.sqrt(Cl*t/n.a**3)*e;let a=s%(2*Math.PI);for(let p=0;p<8;p++)a-=(a-i*Math.sin(a)-s%(2*Math.PI))/(1-i*Math.cos(a));const o=Math.sqrt(Cl*t/n.a**3),r=1-i*Math.cos(a),l=n.node||0,c=n.inc||0,h=(p,g)=>{const _=p*Math.cos(l)-g*Math.sin(l),m=p*Math.sin(l)+g*Math.cos(l);return[_,m*Math.sin(c),m*Math.cos(c)]},u=h(n.a*(Math.cos(a)-i),n.a*Math.sqrt(1-i*i)*Math.sin(a)),d=h(-n.a*o*Math.sin(a)/r,n.a*o*Math.sqrt(1-i*i)*Math.cos(a)/r);return{x:u[0],y:u[1],z:u[2],vx:d[0],vy:d[1],vz:d[2]}}function nd(n,e=0){n.starMotion??={x:0,y:0,z:0,vx:0,vy:0,vz:0};const t=new Map;for(const i of n.companions)i.parentStarId&&t.set(i.parentStarId,i);for(const i of n.companions)if(!i.motion){const s=n.companions.find(h=>h.id===i.parentStarId),a=s?.motion||n.starMotion,o=t.get(i.id),r=pt(s||n.star,n.age),l=pt(i,n.age)+(o?pt(o,n.age):0),c=kh({...i,e:i.e||0,inc:i.inc||0,node:i.node||0},e,r+l);if(s){const h=pt(i,n.age)/(r+pt(i,n.age));for(const u of["x","y","z","vx","vy","vz"]){const d=a[u];a[u]=d-c[u]*h,c[u]=d+c[u]*(1-h)}}else for(const h of["x","y","z","vx","vy","vz"])c[h]+=a[h];i.motion=c}for(const i of n.bodies)if(!i.motion){const s=kh(i,e,pt(n.star,n.age)+dn(n,i)/Nt);for(const a of["x","y","z","vx","vy","vz"])s[a]+=n.starMotion[a];i.motion=s}}function Bi(n,e){const t=n.motion,i=e.starMotion;if(!t||!i)return null;const s=[t.x-i.x,t.y-i.y,t.z-i.z],a=[t.vx-i.vx,t.vy-i.vy,t.vz-i.vz],o=Math.hypot(...s),r=Cl*(pt(e.star,e.age)+dn(e,n)/Nt),l=(v,b)=>[v[1]*b[2]-v[2]*b[1],v[2]*b[0]-v[0]*b[2],v[0]*b[1]-v[1]*b[0]],c=l(s,a),h=Math.hypot(...c),u=l(a,c),d=u.map((v,b)=>v/r-s[b]/o),p=Math.hypot(...d),g=a.reduce((v,b)=>v+b*b,0)/2-r/o,_=p>1e-6?d.map(v=>v/p):s.map(v=>v/o),m=h>1e-14?c.map(v=>v/h):[0,1,0],f=l(m,_);return{a:-r/(2*g),e:p,energy:g,p:_,q:f,l:h*h/r,r:o,speed:Math.hypot(...a),bound:g<0}}function Bv(n,e,t=96){const i=Bi(n,e);if(!i||!i.bound||i.e>.98)return[];const s=[];for(let a=0;a<=t;a++){const o=a/t*Math.PI*2,r=i.l/(1+i.e*Math.cos(o));s.push(i.p.map((l,c)=>r*(l*Math.cos(o)+i.q[c]*Math.sin(o))))}return s}function _r(n,e){const t=fi(n),i=en(n,e);let s=1.15*t.mass**.32;if(i.stage==="Expansión estelar"){const a=i.giantProgress||0;s*=1+1.6*a*a*(3-2*a)}return i.name==="Enana blanca"&&(s=.32),i.name==="Estrella de neutrones"&&(s=.17),i.name==="Agujero negro"&&(s=.65),{physicalRadiusAU:Nl(n,e),visualRadius:s}}function js(n,e=1,t=null){const i=t?.physicalRadiusAU??.00465*e**.8,s=t?.visualRadius??1.15*e**.32;if(n<=i)return s*Math.max(0,n)/i;const a=8*(e<.15?8:1);return s+a*(n**.55-i**.55)}function Fv(n,e,t){const i=e.x-n.x,s=e.y-n.y,a=e.z-n.z,o=i*i+s*s+a*a,r=2*(n.x*i+n.y*s+n.z*a),l=n.x*n.x+n.y*n.y+n.z*n.z-t*t;if(o<1e-20)return l>=0?[[n,e]]:[];const c=r*r-4*o*l;if(c<=0)return l>=0?[[n,e]]:[];const h=Math.sqrt(c),u=(-r-h)/(2*o),d=(-r+h)/(2*o),p=[],g=_=>({x:n.x+i*_,y:n.y+s*_,z:n.z+a*_});return u>0&&p.push([n,g(Math.min(1,u))]),d<1&&p.push([g(Math.max(0,d)),e]),p}function id(n,e,t=1,i=null){const s=n.e||0,a=js(n.a*(1-s),t,i),o=js(n.a*(1+s),t,i),r=i?.visualRadius??1.15*t**.32;let l=(a-r)*.6;for(const c of e){if(c.id===n.id||!c.isPlanet&&c.mass<.1)continue;const h=c.e||0,u=js(c.a*(1-h),t,i),d=js(c.a*(1+h),t,i),p=Math.max(a-d,u-o);p>0&&(l=Math.min(l,p))}return Math.max(.02,l)}function rc(n,e,t,i=1,s=null){const a=n.kind==="planet"?Math.min(1.6,.24+.27*Math.pow(_s(n),.65)):.065+Math.cbrt(n.mass)*.45,o=t.some(r=>r.parentId===n.id);return Math.min(a,id(n,e,i,s)*(o?.12:.22))}function Ov(n,e,t,i,s=1,a=null){const o=i.filter(u=>u.parentId===e.id).sort((u,d)=>u.a-d.a||u.id-d.id),r=o.findIndex(u=>u.id===n.id),l=rc(e,t,i,s,a),c=Math.min(id(e,t,s,a)*.42,l*5),h=l*2.15;return h+(c-h)*(r+1)/Math.max(1,o.length)}const q=n=>document.getElementById(n),sd=n=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${n}</svg>`,Gh={dust:'<path d="M5 17a4 4 0 0 1-1-8 6 6 0 0 1 11-2 5 5 0 0 1 3 10H5Z"/><path d="m7 20 1-1m4 2 1-2m4 1 1-1"/>',rock:'<path d="m5 5 6-2 7 4 3 8-7 6-9-3-3-7Z"/><path d="m5 5 4 8 9-6M9 13l5 8"/>',gas:'<ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/>',companion:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>'};for(const n of document.querySelectorAll(".object-icon")){const e=Object.keys(Gh).find(t=>n.classList.contains(t));e&&(n.innerHTML=sd(Gh[e]))}document.querySelector(".brandmark").innerHTML=sd('<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(-35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="5" transform="rotate(35 12 12)"/>');q("matter-toggle").onclick=()=>document.body.classList.toggle("matter-open");let xr=1,vr=0,Ti=!1,Ht=null,Mr=0,Di=null,Cn="",la="";const oc=matchMedia("(prefers-reduced-motion: reduce)").matches;let O=new Oi,ln=!1,Kn=1,kt=0,Lt=!1,mi=0,yt=null,Hh="",Vh;const lc=[.01,.1,1,100,1e3];let gn=_r(O.star,O.age);const Dt=new Nv({createWorker:()=>new Uv,profile:innerWidth<700?"eco":"balanced",onUpdate:n=>{if(!Lt||ln||document.hidden||document.querySelector("dialog[open]"))return!1;const e=O.impacts,t=Oi.restore(n.universe);return t.impacts=[...e,...n.universe.impacts||[]],O=t,mi=O.orbitYears||0,vr=n.wallSeconds?n.advanced/n.wallSeconds:0,!0},onError:()=>Et("El navegador no pudo iniciar la física en segundo plano. Recarga el juego.")}),it=new np;it.background=new Ue("#080e1a");it.fog=new jl("#080e1a",6e-4);const ct=new rn(42,innerWidth/innerHeight,.1,4e3);ct.position.set(0,42,67);let _n;try{_n=new x_({antialias:!0,alpha:!1})}catch(n){throw q("scene").innerHTML='<p style="padding:30px">Tu navegador no pudo iniciar WebGL. Prueba con aceleración gráfica activada.</p>',n}bv(_n);_n.setPixelRatio(Math.min(devicePixelRatio,2));_n.setSize(innerWidth,innerHeight);_n.toneMapping=Fl;_n.toneMappingExposure=1.2;q("scene").appendChild(_n.domElement);const Zt=new Zx(ct,_n.domElement);Zt.enableDamping=!0;Zt.dampingFactor=.055;Zt.minDistance=.25;Zt.maxDistance=650;Zt.maxPolarAngle=Math.PI*.88;Zt.target.set(0,0,0);it.add(new vp("#b8c5dd",.65));const ad=new xp("#fff1da",3,0,0);it.add(ad);const ls=new Map,qt=new Map,Rt=new Map,cs=new Map,hs=new Map,Bn=new hi;it.add(Bn);const cc=new ga(1,128,80),rd=new Cr(1,2);function zv(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(255,255,255,.6)"),t.addColorStop(.4,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Lu(n)}const Aa=zv(),Yt=new Lv(it,Aa),Tl=new An({uniforms:{time:{value:0},color:{value:new Ue("#ffdb9a")},surfaceMap:{value:Yx()}},vertexShader:"varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform float time;uniform vec3 color;uniform sampler2D surfaceMap;varying vec2 vUv;varying vec3 vN;varying vec3 vV;
void main(){float grain=dot(texture2D(surfaceMap,vUv+vec2(time*.0008,0.)).rgb,vec3(.2126,.7152,.0722));float mu=max(0.,dot(normalize(vN),normalize(vV)));float limb=mix(.48,1.08,sqrt(mu));gl_FragColor=vec4(color*(.9+grain*1.6)*limb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Zs=new St(cc,Tl);it.add(Zs);const rr=new Zl(new Er({map:Aa,color:"#ffb45c",transparent:!0,blending:Jn,depthWrite:!1}));it.add(rr);const Il=new St(new ga(1,40,28),new Ts({color:"#ffbb77",transparent:!0,opacity:.08,side:jt,blending:Jn,depthWrite:!1}));it.add(Il);function kv(){const n=[],e=[];for(let i=0;i<4200;i++){const s=500+Math.random()*900,a=Math.random()*Math.PI*2,o=Math.random()*2-1,r=Math.sqrt(1-o*o);n.push(s*r*Math.cos(a),s*o,s*r*Math.sin(a));const l=new Ue().setHSL(.56+Math.random()*.15,.1+Math.random()*.2,.35+Math.random()*.5);e.push(l.r,l.g,l.b)}const t=new At;t.setAttribute("position",new ht(n,3)),t.setAttribute("color",new ht(e,3)),it.add(new $l(t,new wr({map:Aa,alphaTest:.02,size:1.2,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.8})))}kv();function od(n,e,t,i,s){const a=[];for(let r=0;r<n;r++){const l=Math.random()*Math.PI*2,c=e+(t-e)*Math.sqrt(Math.random());a.push(Math.cos(l)*c,(Math.random()-.5)*c*.07,Math.sin(l)*c)}const o=new At;return o.setAttribute("position",new ht(a,3)),new $l(o,new wr({map:Aa,alphaTest:.02,color:i,size:.12,transparent:!0,opacity:s,depthWrite:!1,blending:Jn}))}const Ks=od(4500,1,20,"#b99585",.75);it.add(Ks);const Li=new St(new Is(1,1.05,160),new Ts({color:"#70baa9",transparent:!0,opacity:.065,side:fn,depthWrite:!1}));Li.rotation.x=-Math.PI/2;it.add(Li);function Gv(n){Li.geometry.dispose();const e=Math.sqrt(n.lum);Li.geometry=new Is(ha(.95*e),ha(1.67*e),160)}function ca(n){const e=Math.hypot(n.x,n.y,n.z),t=e?ha(e)/e:0;return new R(n.x*t,n.y*t,n.z*t)}const Sr={starView:{value:new R},starRadius:{value:1}};function ld(n){const e=new Pu(n);return e.onBeforeCompile=t=>{t.uniforms.biosStarView=Sr.starView,t.uniforms.biosStarRadius=Sr.starRadius,t.vertexShader=`varying vec3 biosGuideView;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 biosGuideView=mvPosition.xyz;`),t.fragmentShader=`uniform vec3 biosStarView;uniform float biosStarRadius;varying vec3 biosGuideView;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 vec3 guideRay=normalize(biosGuideView);float along=dot(biosStarView,guideRay);float miss=dot(biosStarView,biosStarView)-along*along;if(along>0.&&miss<biosStarRadius*biosStarRadius*1.006)discard;`)},e.customProgramCacheKey=()=>"biosfera-guide-photosphere-mask",e}function cd(n){const e=Bv(n,O,96).map(i=>ca({x:i[0],y:i[1],z:i[2]})),t=[];for(let i=1;i<e.length;i++)for(const[s,a]of Fv(e[i-1],e[i],gn.visualRadius*1.015))t.push(new R(s.x,s.y,s.z),new R(a.x,a.y,a.z));return t}function Hv(n,e){const t=cd(n),i=new At().setFromPoints(t);return new op(i,ld({color:n.kind==="planet"?"#6685af":"#354a6b",transparent:!0,opacity:n.kind==="planet"?.4:.13}))}function bn(n){n.traverse(e=>{e.geometry&&e.geometry!==cc&&e.geometry!==rd&&!Dv(e.geometry)&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}function Qs(n){for(const e of n.values())it.remove(e),bn(e);n.clear()}let hc=new Map,Rl="",Pl="",Dl=0;const us=new Map;function ws(){nd(O,mi),gn=_r(O.star,O.age),hc=new Map(O.bodies.map(r=>[r.id,rc(r,O.bodies,O.moons,fi(O.star).mass,gn)]));const n=new Set(O.bodies.map(r=>r.id));for(const[r,l]of Rt)n.has(r)||(it.remove(l),bn(l),Rt.delete(r));const e=en(O.star,O.age).lum;for(const r of O.bodies){const l=Bi(r,O),c={...r,surfaceLuminosity:e,surfaceDistance:l?.r||r.a};let h=Rt.get(c.id);const u=Tv(c,e),d=c.kind==="planet"?u:"minor";h&&(h.userData.type!==d||h.userData.signature!==Ar(c,c.kind==="planet"?u:c.ice?"ice":"crater"))&&(it.remove(h),bn(h),Rt.delete(c.id),h=null),h||(c.kind==="planet"?h=Oh(c,u):h=Iv(c,rd),it.add(h),Rt.set(c.id,h),Ht===c.id&&Pr(h)),h.scale.setScalar(ua(c))}const t=new Set(O.moons.map(r=>r.id));for(const[r,l]of ls)t.has(r)||(it.remove(l),bn(l),ls.delete(r));for(const[r,l]of qt)t.has(r)||(it.remove(l),bn(l),qt.delete(r));for(const r of O.moons){const l=O.bodies.find(d=>d.id===r.parentId),c={...r,surfaceLuminosity:e,surfaceDistance:l?Bi(l,O)?.r||l.a:1},h=qt.get(c.id);if(h&&h.userData.signature!==Ar(c,h.userData.type)&&(it.remove(h),bn(h),qt.delete(c.id)),!qt.has(c.id)){const d=Oh(c,/Europa|Encélado|Tritón|Ganímedes/.test(c.name)?"ice":/Ío/.test(c.name)?"lava":/Titán/.test(c.name)?"venus":"crater");d.traverse(p=>p.userData.id=c.id),it.add(d),qt.set(c.id,d)}const u=O.bodies.find(d=>d.id===c.parentId);qt.get(c.id).scale.setScalar(Math.min(Math.max(.008,.15*Math.cbrt(c.mass/.0123)),u?ua(u)*.14:.02))}for(const r of O.moons){const l=O.bodies.find(u=>u.id===r.parentId);if(!l)continue;const c=br(r,l);let h=ls.get(r.id);if(!h){const u=[];for(let d=0;d<=96;d++){const p=d/96*2*Math.PI;u.push(new R(Math.cos(p),Math.sin(p)*Math.sin(r.inc),Math.sin(p)*Math.cos(r.inc)))}h=new lp(new At().setFromPoints(u),ld({color:"#90b0ca",transparent:!0,opacity:.3})),ls.set(r.id,h),it.add(h)}h.scale.setScalar(c)}const i=O.bodies.map(r=>`${r.id}:${r.kind}`).join("|"),s=performance.now();if(Bn.visible&&(i!==Rl||s-Dl>700)){const r=[...O.bodies].sort((c,h)=>(h.id===yt?1:0)-(c.id===yt?1:0)||+!!h.isPlanet-+!!c.isPlanet||h.mass-c.mass).slice(0,48),l=new Set(r.map(c=>c.id));for(const[c,h]of us)l.has(c)||(Bn.remove(h),bn(h),us.delete(c));for(const c of r){let h=us.get(c.id);if(!h)h=Hv(c,fi(O.star).mass),Bn.add(h),us.set(c.id,h);else{const u=cd(c),d=h.geometry.attributes.position;if(d&&d.count===u.length){for(let p=0;p<u.length;p++){const g=u[p];d.setXYZ(p,g.x,g.y,g.z)}d.needsUpdate=!0,h.geometry.computeBoundingSphere()}else h.geometry.dispose(),h.geometry=new At().setFromPoints(u)}}Rl=i,Dl=s}const a=new Set(O.clouds.map(r=>r.id));for(const[r,l]of cs)a.has(r)||(it.remove(l),bn(l),cs.delete(r));for(const r of O.clouds){let l=cs.get(r.id);l||(l=od(1200,ha(r.a)*.83,ha(r.a)*1.17,r.gas?"#929bcc":"#c6ac8a",.65),it.add(l),cs.set(r.id,l)),l.material.opacity=.65*Math.sqrt(r.mass/r.initial)}const o=new Set(O.companions.map(r=>r.id));for(const[r,l]of hs)o.has(r)||(it.remove(l),bn(l),hs.delete(r));for(const r of O.companions)if(!hs.has(r.id)){const l=new hi,c=new St(cc,new Ts({color:di[r.type].color}));c.scale.setScalar(.6),l.add(c);const h=new Zl(new Er({map:Aa,color:di[r.type].color,blending:Jn,transparent:!0,depthWrite:!1}));h.scale.set(8,8,1),l.add(h),it.add(l),hs.set(r.id,l)}}function Qh(n){return n<.001?`${Math.round(n*1e6)} años`:n<1?`${(n*1e3).toFixed(1)} mil años`:n>=1e3?`${(n/1e3).toFixed(2)} mil Ma`:`${n.toFixed(2)} Ma`}function Et(n){q("toast").textContent=n,q("toast").classList.add("visible"),clearTimeout(Vh),Vh=setTimeout(()=>q("toast").classList.remove("visible"),3200)}function ha(n){return js(n,fi(O.star).mass,gn)}function ua(n){return hc.get(n.id)??rc(n,O.bodies,O.moons,fi(O.star).mass,gn)}function Js(n){if(n.motion)return ca(Dt.position(n,O));const e=uv(n,mi,pt(O.star,O.age));return ca(e)}function br(n,e){const t=Ov(n,e,O.bodies,O.moons,fi(O.star).mass,gn),i=Rt.get(e.id),s=(i?.position.length()||Js(e).length())-gn.visualRadius;return Math.min(t,Math.max(.001,s)*.6)}function Dr(n){if(n===null)return null;const e=O.bodies.find(i=>i.id===n);if(e)return{b:e,parent:null};const t=O.moons.find(i=>i.id===n);return t?{b:t,parent:O.bodies.find(i=>i.id===t.parentId)}:null}function Ri(n){return Rt.get(n)||qt.get(n)}const qn=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Lr(n){yt=n,Cn="",la="",Ur()}function hd(){const n=q("body-search").value.toLocaleLowerCase("es"),e=[...O.bodies].sort((a,o)=>o.mass-a.mass),t=JSON.stringify([yt,n,e.map(a=>[a.id,a.kind,a.mass.toFixed(2)]),O.moons.map(a=>[a.id,a.parentId]),O.clouds.map(a=>a.id),O.companions.map(a=>[a.id,a.type,a.name,pt(a,O.age).toFixed(3)])]);if(q("moon-count").textContent=O.moons.length+" satélites",t===la)return;la=t;const i=[],s=(a,o)=>{if(n&&!a.name.toLocaleLowerCase("es").includes(n))return;const r=o?"Satélite de "+o.name:a.gas?"Gigante gaseoso":a.kind==="planet"?"Planeta / protoplaneta":a.kind==="embryo"?"Embrión":"Planetesimal",l=o?"#aab5c5":a.gas?"#a4bfd4":a.ice?"#a4d5e0":"#bda087";i.push(`<button role="listitem" class="body-row ${o?"moon":""} ${yt===a.id?"selected":""}" data-body="${a.id}" style="--planet-color:${l}"><span></span><span><b>${qn(a.name)}</b><small>${qn(r)}</small></span><span class="body-mass">${a.mass.toFixed(2)}</span></button>`)};for(const a of e){s(a,null);for(const o of O.moons.filter(r=>r.parentId===a.id))s(o,a)}for(const a of O.clouds){const o=(a.gas?"Nube de gas ":"Nube de polvo ")+(a.name||"#"+a.id);(!n||o.toLowerCase().includes(n))&&i.push(`<div class="cloud-row">${qn(o)} · ${a.mass.toFixed(2)} M⊕</div>`)}for(const a of O.companions)i.push(`<div class="cloud-row">${qn(a.name||"Estrella compañera")} · ${pt(a,O.age).toFixed(3)} M☉ · gravedad activa</div>`);q("body-list").innerHTML=i.length?i.join(""):'<p class="empty-roster">'+(n?"Sin coincidencias.":"Los cuerpos aparecerán aquí al condensarse el polvo.")+"</p>"}let Wh="";function Vv(n){const e=O.bodies.filter(i=>i.kind==="planet").map(i=>{const s=Bi(i,O);return{b:i,h:To(i,n,s?.r||i.a)}}).sort((i,s)=>s.h.score-i.h.score),t=JSON.stringify(e.map(({b:i,h:s})=>[i.id,i.name,s.score,s.inZone]));t!==Wh&&(Wh=t,q("habitable-candidates").innerHTML=e.length?e.map(({b:i,h:s})=>`<button data-candidate="${i.id}"><b>${qn(i.name)}</b><span>${s.score}/100 · ${s.label}</span></button>`).join(""):'<p class="muted">Aún no hay planetas.</p>')}q("habitable-candidates").onclick=n=>{const e=n.target.closest("[data-candidate]");e&&Lr(+e.dataset.candidate)};function Ur(){const n=Dr(yt);if(!n){q("selection").hidden=!0,yt=null,Cn="";return}const{b:e,parent:t}=n,i=en(O.star,O.age),s=t?"SATÉLITE DE "+t.name:e.gas?"GIGANTE GASEOSO":e.kind==="planet"?"PLANETA / PROTOPLANETA":e.kind==="embryo"?"EMBRIÓN PLANETARIO":"PLANETESIMAL",a=[e.id,!!t,Ht===e.id].join(":");a!==Cn&&(Cn=a,q("selection").hidden=!1,q("selection").innerHTML=`<button class="selection-close" data-inspect="close" aria-label="Cerrar ficha">×</button><div class="inspector-kind">${qn(s)}</div><h3>${qn(e.name)}</h3><div id="inspection-data"></div><div class="inspect-actions"><button data-inspect="follow">${Ht===e.id?"Reencuadrar":"Acercar y seguir"}</button>${e.referenceTexture?"":'<button data-inspect="regenerate">Nueva superficie</button>'}${!t&&e.mass>=.1?'<button data-inspect="moon">Crear satélite</button>':""}</div><p class="muted">Radios y distancias visuales ampliados. ${t?"Órbita lunar idealizada.":"Órbita actual calculada con gravedad mutua. Temperatura sin atmósfera."}</p>`);const o=t?null:Bi(e,O),r=t?Bi(t,O):o,l=r?.r||(t?t.a:e.a),c=To(e,i.lum,l).equilibrium,h=t?ms(e.a,(t.mass+e.mass)/Nt):o?.bound?ms(o.a,i.mass+e.mass/Nt):null,u=To(e,i.lum,l);q("inspection-data").innerHTML=`<p>${qn(Ys(Ri(e.id))?.family||"Superficie cartográfica")}</p><p>Textura: ${Ys(Ri(e.id))?.width||512} px${Ys(Ri(e.id))?.requested>Ys(Ri(e.id))?.width?" · refinando…":""}</p><p>Masa: <b>${e.mass.toFixed(5)} M⊕</b></p><p>Densidad estimada: ${(5.514*e.mass/_s(e)**3).toFixed(2)} g/cm³</p><p>Radio estimado: ${_s(e).toFixed(2)} R⊕</p><p>${t?"Distancia al planeta":"Semieje inicial"}: ${t?Math.round(e.a*149597870).toLocaleString("es")+" km":e.a.toFixed(4)+" UA"}</p><p>Período: ${h===null?"No ligada":h<1?(h*365.25).toFixed(2)+" días":h.toFixed(2)+" años"}</p><p>Equilibrio térmico: ${Math.round(c)} K</p>${o?"<p>Excentricidad actual: "+o.e.toFixed(4)+"</p><p>Velocidad: "+(o.speed*4.74047).toFixed(2)+" km/s</p><p>Órbita: "+(o.bound?"ligada · a = "+o.a.toFixed(4)+" UA":"trayectoria de escape")+"</p>":""}<h4>Composición global · % en masa</h4><p class="muted">Inventario del modelo; mezclas iniciales orientativas, no abundancias atmosféricas.</p>${Ed(e.composition)}<h4>Habitabilidad superficial</h4><p><b>${u.label} · ${u.score}/100</b></p><p>Temperatura superficial estimada: ${Math.round(u.temperature)} K · zona habitable: ${u.inZone?"dentro":"fuera"}</p><ul>${u.reasons.map(d=>"<li>"+qn(d)+"</li>").join("")}</ul><p class="muted">${u.caveat} Efecto invernadero supuesto: +${Math.round(u.greenhouse)} K.</p>${t?"":"<p>Satélites: "+O.moons.filter(d=>d.parentId===e.id).length+"</p>"}`}function Qv(n){const e=Ri(n);e&&(Ht=n,Pr(e),Mr=oc?.001:1,Di=e.position.clone(),Zt.minDistance=Math.max(.005,e.scale.x*1.25),ct.near=.001,ct.updateProjectionMatrix(),q("follow-badge").hidden=!1,document.body.classList.add("following"),Cn="",Ur())}function uc(){Pr(null),ct.near=.1,ct.updateProjectionMatrix(),Zt.minDistance=.25,Ht=null,Di=null,Mr=0,q("follow-badge").hidden=!0,document.body.classList.remove("following")}function Wv(n){if(!Ht)return;const e=Ri(Ht),t=Dr(Ht);if(!e||!t){uc();return}if(Di){const i=e.position.clone().sub(Di);ct.position.add(i),Zt.target.add(i)}if(Di=e.position.clone(),Mr>0){const i=e.scale.x,s=Math.max(.08,i*4.4),a=e.position.clone().negate().normalize(),o=new R().crossVectors(a,new R(0,1,0)).normalize(),r=e.position.clone().addScaledVector(a,s*.9).addScaledVector(o,s*.4).add(new R(0,s*.35,0)),l=oc?1:1-Math.exp(-n*5);ct.position.lerp(r,l),Zt.target.lerp(e.position,l),Mr-=n}else Zt.target.copy(e.position);q("follow-name").textContent="SIGUIENDO · "+t.b.name}q("body-list").onclick=n=>{const e=n.target.closest("[data-body]");e&&Lr(+e.dataset.body)};q("body-search").oninput=()=>{la="",hd()};q("selection").onclick=n=>{const e=n.target.closest("[data-inspect]")?.dataset.inspect;if(e==="close"&&(yt=null,Cn="",q("selection").hidden=!0),e==="follow"&&Qv(yt),e==="regenerate"){const t=Dr(yt);if(t&&!t.b.referenceTexture){Dt.invalidate(),t.b.appearanceSeed=rs((t.b.appearanceSeed||1)+2654435769);const i=qt.get(yt);i&&(it.remove(i),bn(i),qt.delete(yt)),ws(),Cn="",Ur(),Et("Nueva geografía. Masa y órbita conservadas.")}}e==="moon"&&(Dt.invalidate(),O.formMoon(yt)?(ws(),Cn="",Ps(),Et("Satélite creado con masa del planeta. Órbita idealizada estable.")):Et("No hay órbita estable o se alcanzó el límite de cuatro satélites."))};q("stop-follow").onclick=uc;function ud(){const n=Yt.enabled;q("audio").textContent=n?"Sonido: sí":"Activar sonido",q("audio").setAttribute("aria-pressed",String(n))}q("audio").onclick=async()=>{try{const n=await Yt.toggleAudio();ud(),Et(n?"Sonido activado · prueba audible de impacto.":"Sonido desactivado.")}catch{Et("El navegador no ha permitido activar el audio.")}};let $a=!1;document.addEventListener("pointerdown",n=>{if(n.target.closest("#audio")){$a=!0;return}$a?Yt.enabled&&Yt.context?.state==="suspended"&&Yt.context.resume().catch(()=>{}):($a=!0,Yt.setAudio(!0).then(ud).catch(()=>{$a=!1}))});q("evolution").onclick=()=>{Dt.invalidate(),O.evolve=!O.evolve,Ps(),Et(O.evolve?"Evolución estelar y de materia activada.":"Reloj evolutivo detenido. La gravedad y las órbitas siguen activas.")};q("presets").onclick=()=>q("presets-dialog").showModal();q("close-presets").onclick=()=>q("presets-dialog").close();q("preset-options").innerHTML=El.map(n=>`<button data-preset="${n.id}"><b>${n.name}</b><small>${n.description}</small></button>`).join("");q("preset-options").onclick=n=>{const e=n.target.closest("[data-preset]");if(!e)return;const t=pv(e.dataset.preset);dc(t.star.type),O=t,t.suggestedSpeed!==void 0&&(Kn=t.suggestedSpeed,q("speed").value=Kn,q("speed-label").textContent=`${lc[Kn]} Ma/s`),Lt=!0,kt=8,document.body.classList.add("birth-done"),document.querySelectorAll("[data-add]").forEach(i=>i.disabled=!1),ws(),Ps(),q("presets-dialog").close(),Et(O.systemName+" · "+(O.evolve?"evolución activa":"modo observación"))};function Ps(){const n=en(O.star,O.age),e=fi(O.star);q("star-name").textContent=Lt?n.name:"Protoestrella",q("stage").textContent=Lt?n.stage:"COLAPSO GRAVITATORIO",q("star-mass").textContent=`${n.mass.toFixed(4)} M☉`,q("star-wind").textContent=`${n.ejectedMass.toFixed(4)} M☉`,q("star-radius").textContent=`${Nl(O.star,O.age).toPrecision(4)} UA`,q("star-temp").textContent=n.temp?`${Math.round(n.temp).toLocaleString("es")} K`:"—",q("star-lum").textContent=`${n.lum<.01?n.lum.toFixed(4):n.lum.toFixed(2)} L☉`,q("star-class").textContent=n.stage==="Secuencia principal"?e.spectral:"—",q("star-dot").style.background=n.color,q("life-value").textContent=`${Math.min(100,n.progress*100).toFixed(1)} %`,q("life-bar").style.width=`${Math.min(100,n.progress*100)}%`,q("lifetime").textContent=`Vida estimada: ${Qh(n.life)}`,q("planets").textContent=O.bodies.filter(s=>s.kind==="planet").length,q("solids").textContent=O.bodies.filter(s=>s.kind!=="planet").length,q("clouds").textContent=O.clouds.length,q("mass-total").textContent=`${O.input.toFixed(1)} M⊕`,q("age").innerHTML=O.age>=1e3?`${(O.age/1e3).toFixed(2)} <small>mil Ma</small>`:`${O.age.toFixed(2)} <small>Ma</small>`;const t=JSON.stringify(O.events);if(t!==Hh){q("events").replaceChildren();for(const s of O.events.slice(0,7)){const a=document.createElement("div");a.className="event";const o=document.createElement("time");o.textContent=Qh(s.age);const r=document.createElement("span");r.textContent=s.text,a.append(o,r),q("events").append(a)}Hh=t}q("event-count").textContent=String(O.events.length).padStart(2,"0");const i=n.name+n.lum;i!==Pl&&(Gv(n),Pl=i),Vv(n.lum),hd(),Ur(),q("impact-number").textContent=O.mergers+O.fragmentations,q("effect-state").textContent=ln?"EN PAUSA":"GRAVEDAD MUTUA · "+(O.evolve?"EVOLUCIÓN":"OBSERVACIÓN"),q("orbital-clock").textContent=(O.orbitYears||0).toFixed(2)+" años orbitales · "+vr.toFixed(vr<.01?4:2)+" años/s",q("evolution").textContent="Evolución: "+(O.evolve?"sí":"no"),q("evolution").classList.toggle("active",O.evolve),q("evolution").setAttribute("aria-pressed",String(O.evolve))}function dd(){Lt||(Lt=!0,kt=8,O.age=3,document.body.classList.add("birth-done"),O.log("Fusión de hidrógeno estable. El sistema está en tus manos.","star"),O.add("cloud",2.8,1.5),document.querySelectorAll("[data-add]").forEach(n=>n.disabled=!1),Et("Tu estrella ha nacido. Añade materia para formar mundos."))}function dc(n){Dt.invalidate(),O=new Oi(n),ct.near=.1,ct.updateProjectionMatrix(),kt=0,Lt=!1,mi=0,ln=!1,yt=null,Ht=null,Di=null,Cn="",la="",Yt.clear(),Pr(null),hc.clear(),q("follow-badge").hidden=!0,document.body.classList.remove("following"),Qs(qt),Qs(ls);for(const e of us.values())Bn.remove(e),bn(e);us.clear(),Dl=0,Rl="",Pl="",q("pause").textContent="Ⅱ",q("pause").setAttribute("aria-label","Pausar simulación"),q("selection").hidden=!0,document.body.classList.remove("birth-done"),Qs(Rt),Qs(cs),Qs(hs),document.querySelectorAll("[data-add]").forEach(e=>e.disabled=!0),ct.position.set(0,42,67),Zt.target.set(0,0,0)}const Xv=wd();q("skip").onclick=dd;document.querySelectorAll("[data-add]").forEach(n=>{n.disabled=!0,n.onclick=()=>{let e=null;if(["asteroids","cloud","planet"].includes(n.dataset.add))try{e=Xv.read()}catch(s){Et(s.message);return}Dt.invalidate();const t=!O.evolve,i=O.add(n.dataset.add,+q("radius").value,+q("amount").value,e);i&&(ws(),Ps()),Et(i&&t?"Materia añadida: evolución y colisiones activadas.":i?n.dataset.add==="companion"?"Compañera creada a distancia amplia. Aleja la cámara para verla.":"Materia añadida. Observa su evolución.":"No se pudo añadir: límite de cuerpos o compañera alcanzado.")}});for(const n of["radius","amount"])q(n).oninput=()=>q(n+"-val").textContent=(+q(n).value).toFixed(1);q("pause").onclick=()=>{Dt.invalidate(),ln=!ln,q("pause").textContent=ln?"▶":"Ⅱ",q("pause").setAttribute("aria-label",ln?"Reanudar simulación":"Pausar simulación")};q("speed").oninput=()=>{Dt.invalidate(),Kn=+q("speed").value,q("speed-label").textContent=`${lc[Kn].toLocaleString("es")} Ma/s`};q("orbits").onclick=()=>{Bn.visible=!Bn.visible,q("orbits").classList.toggle("active",Bn.visible)};q("habitable").onclick=()=>{Li.visible=!Li.visible,q("habitable").classList.toggle("active",Li.visible)};q("focus").onclick=()=>{ct.position.set(0,42,67),Zt.target.set(0,0,0),uc(),yt=null,q("selection").hidden=!0,Cn=""};q("help").onclick=()=>q("model-dialog").showModal();q("close-help").onclick=q("understood").onclick=()=>q("model-dialog").close();for(let n=0;n<di.length;n++){const e=document.createElement("option");e.value=n,e.textContent=di[n].name,q("star-type").append(e)}q("new").onclick=()=>q("new-dialog").showModal();q("cancel-new").onclick=()=>q("new-dialog").close();q("confirm-new").onclick=()=>{const n=q("star-type").value;dc(n==="random"?Math.floor(Math.random()*di.length):+n),q("new-dialog").close()};q("save").onclick=()=>{try{localStorage.setItem("biosfera-v1",JSON.stringify({version:1,universe:O.toJSON(),born:Lt,birth:kt,visualYears:mi,speed:Kn})),Et("Universo guardado en este navegador.")}catch{Et("El navegador no permite guardar la partida.")}};q("load").onclick=()=>{try{const n=JSON.parse(localStorage.getItem("biosfera-v1"));if(!n){Et("Todavía no hay una partida guardada.");return}const e=Oi.restore(n.universe);dc(e.star.type),O=e,ws(),Lt=!!n.born,kt=+n.birth||0,mi=+n.visualYears||0,Kn=Number.isInteger(n.speed)&&n.speed>=0&&n.speed<=4?n.speed:1,q("speed").value=Kn,q("speed").oninput(),document.body.classList.toggle("birth-done",Lt),document.querySelectorAll("[data-add]").forEach(t=>t.disabled=!Lt),Et("Universo recuperado.")}catch{Et("No se pudo recuperar una partida válida.")}};const Xh=new Sp,qh=new Ee;let Ll={x:0,y:0};_n.domElement.addEventListener("pointerdown",n=>Ll={x:n.clientX,y:n.clientY});_n.domElement.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-Ll.x,n.clientY-Ll.y)>6)return;qh.set(n.clientX/innerWidth*2-1,-n.clientY/innerHeight*2+1),Xh.setFromCamera(qh,ct);const e=Xh.intersectObjects([...Rt.values(),...qt.values()],!0).find(t=>t.object.userData.id);e?Lr(e.object.userData.id):Ht||(yt=null,Cn="",q("selection").hidden=!0)});addEventListener("resize",()=>{ct.aspect=innerWidth/innerHeight,ct.updateProjectionMatrix(),_n.setSize(innerWidth,innerHeight)});addEventListener("keydown",n=>{n.code==="Space"&&!["INPUT","SELECT","BUTTON"].includes(document.activeElement.tagName)&&!document.querySelector("dialog[open]")&&(n.preventDefault(),q("pause").click())});q("orbital-speed").onchange=()=>{Dt.invalidate(),xr=+q("orbital-speed").value};q("expanded-contacts").onclick=()=>{Dt.invalidate(),Ti=!Ti,q("expanded-contacts").textContent="Impactos ampliados: "+(Ti?"sí":"no"),q("expanded-contacts").setAttribute("aria-pressed",String(Ti)),Et(Ti?"Demostración: contactos con radios visuales, no físicos.":"Contactos físicos: radios reales. Un solapamiento visual no implica choque.")};q("physics-profile").value=Dt.profile;q("physics-profile").onchange=()=>Dt.setProfile(q("physics-profile").value);let Yh=performance.now(),Co=0;const Rn={frames:0,mainMs:0,maxMainMs:0,samples:[]};function fd(n){requestAnimationFrame(fd);const e=performance.now(),t=document.hidden?0:Math.min((n-Yh)/1e3,.05);Yh=n;const i=!!document.querySelector("dialog[open]"),s=Lt&&!ln&&!i&&!document.hidden;if(s||Dt.tick(O,{now:n,active:!1}),!ln&&!i){const h=Dr(Ht),u=h?h.parent?ms(h.b.a,h.parent.mass/Nt):ms(h.b.a,pt(O.star,O.age)):6;Lt&&(nd(O,mi),Dt.tick(O,{now:n,active:s,orbitRate:Ht?Math.min(xr,Math.max(5e-5,u/35)):xr,evolutionRate:lc[Kn],expandedContacts:Ti})),Lt||(kt+=t,O.age=Math.min(3,kt/8*3),q("birth-progress").style.width=`${Math.min(100,kt/8*100)}%`,q("birth-title").textContent=kt<3?"De polvo a luz.":kt<6?"La gravedad crea.":"Una estrella despierta.",q("birth-detail").textContent=kt<3?"La gravedad reúne el gas de una nube molecular.":kt<6?"El núcleo se contrae y aumenta su temperatura.":"La fusión nuclear comienza a iluminar el sistema.",kt>=8&&dd())}const a=Dt.renderYears(n)??mi,o=en(O.star,O.age);gn=_r(O.star,O.age);let r=gn.visualRadius;Lt||(r*=.15+.85*kt/8),Zs.scale.setScalar(r),Tl.uniforms.time.value=n/1e3,Tl.uniforms.color.value.set(o.color),rr.material.color.set(o.color),rr.scale.setScalar(r*(o.lum===0?5:12)),rr.material.opacity=o.lum===0?.12:.7,Il.scale.setScalar(r*1.08),Il.material.color.set(o.color),!ln&&!i&&(Zs.rotation.y+=t*.04),ad.color.set("#fff1e0"),Ks.visible=!Lt,Ks.rotation.y=a*.12,Ks.scale.setScalar(1.6-.9*Math.min(1,kt/8)),Ks.material.opacity=.8*(1-Math.min(1,kt/8)*.7);for(const h of O.bodies){const u=Rt.get(h.id);if(u){u.position.copy(Js(h));const d=u.position.length()-gn.visualRadius;u.visible=d>0,u.scale.setScalar(Math.min(ua(h),Math.max(1e-4,d*.35))),!ln&&!i&&(u.rotation.y+=t*.2,Rv(u,t))}}for(const h of cs.values())h.rotation.y=a*.04;for(const h of O.companions){const u=hs.get(h.id);if(u){h.motion&&(u.position.copy(ca(Dt.position(h,O))),h.schematic&&u.position.setLength(90+h.id%2*18));const d=en(h,O.age);u.children[0].material.color.set(d.color),u.children[0].scale.setScalar(Math.max(.12,Math.min(3,_r(h,O.age).visualRadius))),u.children[1].material.color.set(d.color)}}for(const h of O.moons){const u=O.bodies.find(g=>g.id===h.parentId),d=qt.get(h.id),p=ls.get(h.id);if(p&&u){const g=Rt.get(u.id);g&&p.position.copy(g.position),p.scale.setScalar(br(h,u)),p.visible=Bn.visible}if(u&&d){const g=Rt.get(u.id);if(g){const _=h.phase+a*2*Math.PI/Math.max(.3,ms(h.a,u.mass/Nt)),m=br(h,u);d.scale.setScalar(Math.min(Math.max(.008,.15*Math.cbrt(h.mass/.0123)),m*.1)),d.position.copy(g.position).add(new R(Math.cos(_)*m,Math.sin(_)*m*Math.sin(h.inc),Math.sin(_)*m*Math.cos(h.inc)))}}}if(O.impacts.length){const h=O.impacts.splice(0);for(const d of h)d.physicalContact&&(d.contact=ca({x:d.physicalContact[0],y:d.physicalContact[1],z:d.physicalContact[2]}).toArray()),d.kind==="merge"&&yt===d.b.id&&Lr(d.survivor),d.kind==="merge"&&Ht===d.b.id&&(Ht=d.survivor,Di=null);const u=[...h.filter(d=>d.contact),...h.filter(d=>!d.contact).sort((d,p)=>p.a.mass+p.b.mass-(d.a.mass+d.b.mass))].slice(0,6);for(const d of u){const p=d.contact?new R(...d.contact):Rt.get(d.survivor)?.position.clone()||Js(d.a),g=Yt.spawn(d,Js(d.a),Js(d.b),p,ua(d.a));g&&!d.contact&&(g.anchorId=d.survivor)}}for(const h of Yt.effects){const u=Rt.get(h.anchorId);u&&h.target.copy(u.position),h.group.position.copy(h.target)}Yt.update(ln||i?0:t,ct),Wv(t),Co+=t,Co>.18&&(ws(),Ps(),Co=0),Zt.update(),ct.updateMatrixWorld(),yv([...Rt.values(),...qt.values()],ct,innerHeight,n,Zs.scale.x),Sr.starView.value.set(0,0,0).applyMatrix4(ct.matrixWorldInverse),Sr.starRadius.value=Zs.scale.x;const l=!oc&&Ht?Yt.shake:0;l&&(ct.position.x+=Math.sin(n*.04)*l,ct.position.y+=Math.cos(n*.05)*l),_n.render(it,ct),l&&(ct.position.x-=Math.sin(n*.04)*l,ct.position.y-=Math.cos(n*.05)*l);const c=performance.now()-e;Rn.frames++,Rn.mainMs=c,Rn.maxMainMs=Math.max(Rn.maxMainMs,c),Rn.samples.push(c),Rn.samples.length>180&&Rn.samples.shift()}Ps();requestAnimationFrame(fd);window.biosfera={physicalDiagnostics:()=>Pd(O),geometry:()=>({starLayout:gn,orbitSegments:Bn.children.map(n=>Array.from(n.geometry.attributes.position.array))}),performance:()=>({textures:Pv(),physics:Dt.diagnostics(),render:{...Rn,samples:[...Rn.samples]},bodies:O.bodies.length,orbitYears:O.orbitYears||0}),snapshot:()=>JSON.parse(JSON.stringify({starLayout:gn,physics:Dt.diagnostics(),render:Rn,selectedTexture:Ys(Ri(yt)),orbitYears:O.orbitYears||0,orbitRate:xr,actualOrbitRate:vr,expandedContacts:Ti,gravity:"velocity-verlet",orbits:O.bodies.map(n=>({id:n.id,...Bi(n,O)})),age:O.age,born:Lt,paused:ln,camera:ct.position.toArray(),target:Zt.target.toArray(),following:Ht,selected:yt,effectCount:Yt.total,audio:Yt.enabled,audioState:Yt.context?.state,audioPlays:Yt.soundCount,layout:O.bodies.map(n=>({id:n.id,radius:Rt.get(n.id)?.scale.x||ua(n),visible:Rt.get(n.id)?.visible,position:Rt.get(n.id)?.position.toArray()})),moonLayout:O.moons.map(n=>({id:n.id,parentId:n.parentId,distance:br(n,O.bodies.find(e=>e.id===n.parentId)),radius:qt.get(n.id)?.scale.x})),evolve:O.evolve,system:O.systemName,moons:O.moons,bodies:O.bodies,clouds:O.clouds,companions:O.companions,mass:O.totalMass(),input:O.input,mergers:O.mergers,contacts:O.contacts||0,fragmentations:O.fragmentations,stellarLedger:eu(O),star:en(O.star,O.age)}))};
