import {ELEMENTS,COMPOSITIONS,normalizeComposition} from './chemistry.js';
export function compositionHTML(composition={}){return '<div class="composition-readout">'+Object.entries(composition).sort((a,b)=>b[1]-a[1]).map(([symbol,value])=>`<span><b>${symbol}</b> ${value<.01?value.toExponential(1):value.toFixed(2)}%</span>`).join('')+'</div>';}
export function setupChemistryEditor(){
 const table=document.getElementById('periodic-elements'),inputs=document.getElementById('composition-inputs'),total=document.getElementById('composition-total');
 let values=normalizeComposition(COMPOSITIONS.rock);
 // Conventional 18-group table, with detached f-block rows.
 const rows=[['H',...Array(16).fill(''),'He'],['Li','Be',...Array(10).fill(''),'B','C','N','O','F','Ne'],['Na','Mg',...Array(10).fill(''),'Al','Si','P','S','Cl','Ar'],['K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'],['Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe'],['Cs','Ba','La','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn'],['Fr','Ra','Ac','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og'],['','','',...ELEMENTS.slice(57,71).map(e=>e.symbol)],['','','',...ELEMENTS.slice(89,103).map(e=>e.symbol)]];
 table.innerHTML=rows.flatMap((row,r)=>row.map((symbol,c)=>{if(!symbol)return '';const e=ELEMENTS.find(e=>e.symbol===symbol);return `<button type="button" data-element="${symbol}" style="grid-row:${r+1};grid-column:${c+1}" aria-label="${e.name}, ${symbol}, número atómico ${e.number}" title="${e.name}"><small>${e.number}</small>${symbol}</button>`;})).join('');
 const status=()=>{const sum=Object.values(values).reduce((a,b)=>a+b,0);total.textContent=`Total: ${sum.toFixed(2)}% · ${Math.abs(sum-100)<=.01?'listo':'debe sumar 100%'}`;total.classList.toggle('invalid',!Number.isFinite(sum)||Math.abs(sum-100)>.01);};
 const render=()=>{inputs.innerHTML=Object.entries(values).map(([s,v])=>`<label>${s}<input type="number" min="0" max="100" step="0.01" value="${+v.toFixed(6)}" data-percent="${s}" aria-label="Porcentaje en masa de ${s}"><button type="button" data-remove="${s}" aria-label="Quitar ${s}">×</button></label>`).join('');table.querySelectorAll('[data-element]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.element in values)));status();};
 table.onclick=e=>{const b=e.target.closest('[data-element]');if(!b)return;const s=b.dataset.element;if(s in values)delete values[s];else values[s]=0;render();};
 inputs.oninput=e=>{if(e.target.dataset.percent){values[e.target.dataset.percent]=e.target.value===''?NaN:e.target.valueAsNumber;status();}};
 inputs.onclick=e=>{const s=e.target.closest('[data-remove]')?.dataset.remove;if(s){delete values[s];render();}};
 document.getElementById('composition-preset').onchange=e=>{values=normalizeComposition(COMPOSITIONS[e.target.value]);render();};
 document.getElementById('composition-normalize').onclick=()=>{try{values=normalizeComposition(values);render();}catch(error){total.textContent=error.message;}};
 render();return {read(){if(Object.values(values).some(v=>!Number.isFinite(v)||v<0||v>100)||Math.abs(Object.values(values).reduce((a,b)=>a+b,0)-100)>.01)throw new Error('La composición debe sumar 100%. Ajusta los porcentajes o pulsa Normalizar.');return normalizeComposition(values);}};
}
