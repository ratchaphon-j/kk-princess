import { assets } from './assets-pack.mjs';
const safe = s => String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
const img = (key,layer='asset',w=420,h=640) => {
  if (!assets[key]) throw new Error('Missing artwork: '+key);
  return '<image data-layer="'+layer+'" href="'+assets[key]+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>';
};
const svg=(content,viewBox='0 0 420 640',label='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'" '+(label?'role="img" aria-label="'+safe(label)+'"':'aria-hidden="true"')+'>'+content+'</svg>';
export function drawPortrait(c,o){
  return svg(img('scene-'+o.scene,'scene')+img(o.skin?'body-skin-'+o.skin:'body','skin')+img('shoes-'+o.shoes,'shoes')+img('dress-'+o.dress,'dress')+img(o.skin?'hair-skin-'+o.style+'-'+o.skin:'hair-'+o.style,'face')+(o.hair?img('hair-color-'+o.style+'-'+o.hair,'hair-front'):'<g data-layer="hair-front"/>')+'<g data-layer="hair-back"/>'+img('neck-'+o.necklace,'necklace')+(o.head===5?'<g data-layer="head"/>':img('head-'+o.head,'head')),'0 0 420 640',c.name);
}
export const heroIllustration=()=>svg(img('hero','hero'),'0 0 420 640','เจ้าหญิงในเทพนิยาย');
export const expression=(i)=>svg(img('expression-'+i,'expression',250,340),'0 0 250 340');
export function symbol(name){return svg(img('icon-'+name,'icon',128,128),'0 0 128 128');}
export function gameIllustration(name){const map={memory:'memory',count:'star',math:'apple',pattern:'gem',odd:'pink',sequence:'music',order:'crown',maze:'castle',catch:'wand',dress:'dress'};return svg(img('icon-'+map[name],'game',128,128),'0 0 128 128');}
