import {assets} from './assets-pack.mjs?v=3.1';
const safe=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
const img=(key,layer='asset',w=420,h=640)=>{if(!assets[key])throw Error('Missing registered art: '+key);return '<image data-layer="'+layer+'" href="'+assets[key]+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>'};
const svg=(content,viewBox='0 0 420 640',label='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'" '+(label?'role="img" aria-label="'+safe(label)+'"':'aria-hidden="true"')+'>'+content+'</svg>';
export function drawPortrait(c,o){
 const head=o.style===0?img('default-head-'+o.skin+(o.hair?'-'+o.hair:''),'face') :img('face-'+o.skin,'face')+img('hair-'+o.style+'-'+o.hair,'hair-front');
 return svg(img('scene-'+o.scene,'scene')+img('body-'+o.skin,'skin')+img('shoes-'+o.shoes,'shoes')+img('dress-'+o.dress,'dress')+head+(o.style===0?'<g data-layer="hair-front"/>':'')+'<g data-layer="hair-back"/>'+img('neck-'+o.necklace,'necklace')+(o.head===5?'<g data-layer="head"/>':img('head-'+o.head,'head')),'0 0 420 640',c.name);
}
export const heroIllustration=()=>svg(img('hero','hero'),'0 0 420 640','เจ้าหญิงในเทพนิยาย');
export const expression=i=>svg(img('expression-'+i,'expression',250,340),'0 0 250 340');
export const coloringImage=i=>{const key='color-'+i;if(!assets[key])throw Error('Missing coloring page '+i);return assets[key]};
export const lookIllustration=i=>svg(img('look-'+i,'look'),'0 0 420 640','ชุดแฟนซี');
export function symbol(name){return svg(img('icon-'+name,'icon',128,128),'0 0 128 128')}
export function gameIllustration(name){if(name==='color')return svg('<g transform="translate(6 8)"><rect width="110" height="112" rx="11" fill="#fff8ed" stroke="#b99569" stroke-width="2"/><path d="M22 73L45 38 66 67 87 32 100 81Z" fill="#c6e0d0" stroke="#9b7292" stroke-width="2"/><circle cx="78" cy="26" r="9" fill="#f7ce64"/><path d="M16 96L86 14 98 24 28 106 12 110Z" fill="#db719c" stroke="#a35c80" stroke-width="2"/></g>','0 0 128 128');const map={memory:'memory',count:'star',math:'apple',pattern:'gem',odd:'pink',sequence:'music',order:'crown',catch:'wand',dress:'dress'};return svg(img('icon-'+map[name],'game',128,128),'0 0 128 128')}
