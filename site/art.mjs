import {referenceScenes} from './reference-scenes.mjs?v=3.3';
import {referenceDresses,referenceColoring,referenceLooks} from './reference-assets.mjs?v=3.3';
import {assets} from './assets-pack.mjs?v=3.1';
const safe=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
const img=(key,layer='asset',w=420,h=640)=>{if(!assets[key])throw Error('Missing registered art: '+key);return '<image data-layer="'+layer+'" href="'+assets[key]+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>'};
const svg=(content,viewBox='0 0 420 640',label='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'" '+(label?'role="img" aria-label="'+safe(label)+'"':'aria-hidden="true"')+'>'+content+'</svg>';

// Every garment and accessory shares a 420 x 640 registration canvas.
const webp=(uri,w=420,h=640,extra='')=>'<image href="'+uri+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" '+extra+'/>';
const group=(layer,inner)=>'<g data-layer="'+layer+'">'+inner+'</g>';
const clamp=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;
const crop=(key,id)=>'<g clip-path="url(#'+id+')">'+webp(assets[key])+'</g>';
const headArt=[0,1,2,3,4,null,6,7,8,9,0,0,0,1,0,0,0,1];
const headHue={10:220,11:175,12:115,13:310,14:225,15:295,16:165,17:300};
function crown(h){
 if(h===5)return '';
 const key=headArt[h]??0;
 const transform={0:'translate(32 -10) scale(.85)',1:'translate(-42 -30)',2:'translate(0 -22)',3:'translate(-14 -8)',4:'translate(31 -5) scale(.85)',6:'translate(0 2)',7:'translate(-22 5)',8:'translate(-5 0)',9:'translate(-8 -7)'}[key]||'';
 const hue=headHue[h];
 return '<g transform="'+transform+'">'+webp(assets['head-'+key],420,640,hue===undefined?'':'style="filter:hue-rotate('+hue+'deg)"')+'</g>';
}
export function drawPortrait(c,o={}){
 const dress=clamp(o.dress,16),skin=clamp(o.skin,4),style=clamp(o.style,5),hair=clamp(o.hair,5),head=clamp(o.head,18),neck=clamp(o.necklace,5),shoe=clamp(o.shoes,9),scene=clamp(o.scene,17);
 const defs='<defs><clipPath id="kk-body-33"><path d="M166 186H254V226H166Z M124 246L164 246L164 273L120 355L79 387L62 384L68 360L100 323Z M296 246L256 246L256 273L300 355L341 387L358 384L352 360L320 323Z M131 417H289V564H131Z"/></clipPath><clipPath id="kk-head-33"><rect x="100" y="0" width="220" height="205"/></clipPath><clipPath id="kk-face-33"><rect x="149" y="86" width="124" height="119"/></clipPath><clipPath id="kk-hair-33"><rect x="74" y="0" width="272" height="224"/></clipPath><clipPath id="kk-shoes-33"><rect x="120" y="548" width="180" height="47"/></clipPath><clipPath id="kk-arms-33"><path d="M118 285L157 285L139 327L111 356L79 387L61 384L72 357L98 326Z M302 285L263 285L281 327L309 356L341 387L359 384L348 357L322 326Z"/></clipPath></defs>';
 // The stored base-face PNG contains an entire doll. Crop before compositing.
 const face=style===0?crop('default-head-'+skin+(hair?'-'+hair:''),'kk-head-33'):crop('face-'+skin,'kk-face-33');
 const front=style===0?'':crop('hair-'+style+'-'+hair,'kk-hair-33');
 const body='<g clip-path="url(#kk-body-33)">'+webp(assets['body-'+skin])+'</g>';
 const sceneMap=[null,0,7,4,10,12,13,14,15,1,2,3,5,6,8,9,11];
 const background=sceneMap[scene]===null?assets['scene-0']:referenceScenes[sceneMap[scene]];
 const shoeFilter=['hue-rotate(-42deg) saturate(2)','none','hue-rotate(-76deg) saturate(1.4)','grayscale(.9) brightness(1.15)','hue-rotate(165deg) saturate(1.8)'][shoe];
 const feet=shoe<5?'<g clip-path="url(#kk-shoes-33)">'+webp(assets['body-'+skin],420,640,'style="filter:'+shoeFilter+'"')+'</g>':webp(assets['shoes-'+shoe]);
 const hands='<g clip-path="url(#kk-arms-33)">'+webp(assets['body-'+skin])+'</g>';
 const necklace=neck===4?'':'<g transform="translate(50 43) scale(.76)">'+webp(assets['neck-'+neck])+'</g>';
 return svg(defs+group('scene',webp(background))+group('hair-back','')+
 group('skin',body)+group('shoes',feet)+
 group('dress',webp(referenceDresses[dress])+hands)+group('face',face)+
 group('hair-front',front)+group('necklace',necklace)+group('head',crown(head)),
 '0 0 420 640',c.name);
}
export const heroIllustration=()=>lookIllustration(0);
export const expression=i=>svg(img('expression-'+i,'expression',250,340),'0 0 250 340');
export function coloringSvg(i){
 if(!Number.isInteger(i)||i<0||i>=16)throw Error('Invalid coloring page');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="500" viewBox="0 0 640 500" role="img" aria-label="Coloring '+(i+1)+'"><rect width="640" height="500" fill="white"/>'+webp(referenceColoring[i],640,500)+'</svg>';
}
export const coloringImage=i=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(coloringSvg(i));
export function lookIllustration(i){return svg('<image href="'+referenceLooks[clamp(i,16)]+'" width="420" height="640" preserveAspectRatio="xMidYMid slice"/>','0 0 420 640','ชุดเจ้าหญิง');}
export function symbol(name){return svg(img('icon-'+name,'icon',128,128),'0 0 128 128')}
export function gameIllustration(name){if(name==='color')return svg('<g transform="translate(6 8)"><rect width="110" height="112" rx="11" fill="#fff8ed" stroke="#b99569" stroke-width="2"/><path d="M22 73L45 38 66 67 87 32 100 81Z" fill="#c6e0d0" stroke="#9b7292" stroke-width="2"/><circle cx="78" cy="26" r="9" fill="#f7ce64"/><path d="M16 96L86 14 98 24 28 106 12 110Z" fill="#db719c" stroke="#a35c80" stroke-width="2"/></g>','0 0 128 128');const map={memory:'memory',count:'star',math:'apple',pattern:'gem',odd:'pink',sequence:'music',order:'crown',catch:'wand',dress:'dress'};return svg(img('icon-'+map[name],'game',128,128),'0 0 128 128')}
