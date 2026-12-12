import {referenceScenes} from './reference-scenes.mjs?v=3.3';
import {referenceDresses,referenceLooks} from './reference-assets.mjs?v=3.3';
import {assets} from './assets-pack.mjs?v=3.1';
import {coloringSvg as vectorColoringSvg} from './coloring-art.mjs?v=3.4';
const safe=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
const img=(key,layer='asset',w=420,h=640)=>{if(!assets[key])throw Error('Missing registered art: '+key);return '<image data-layer="'+layer+'" href="'+assets[key]+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>'};
const svg=(content,viewBox='0 0 420 640',label='')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'" '+(label?'role="img" aria-label="'+safe(label)+'"':'aria-hidden="true"')+'>'+content+'</svg>';

// Every garment and accessory shares a 420 x 640 registration canvas.
const webp=(uri,w=420,h=640,extra='')=>'<image href="'+uri+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" '+extra+'/>';
const group=(layer,inner)=>'<g data-layer="'+layer+'">'+inner+'</g>';
const clamp=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;
const crop=(key,id)=>'<g clip-path="url(#'+id+')">'+webp(assets[key])+'</g>';
// Original theme-specific accessories on the same 420x640 registration grid.
const shape=(d,f,s='#93612f',w=1.6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const orb=(x,y,rx,ry,f,s='#93612f')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="1.2"/>`;
const place=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
const jewel=(x,y,color,scale=1)=>place(x,y,scale,shape('M0 -13L11 -3L7 9L0 14L-7 9L-11 -3Z',color)+shape('M0 -13L-5 -3L0 14L5 -3Z','#ffffff66','none')+shape('M-11 -3H11','none','#fff4cd',.8)+orb(-3,-4,2,3,'#fff9','none'));
const pearl=(x,y,s=1)=>place(x,y,s,orb(0,0,5,5,'#fff4dd','#bd9661')+orb(-1.5,-1.7,1.5,1.5,'white','none'));
const star=(x,y,scale=1)=>place(x,y,scale,shape('M0 -10L3 -3L11 -3L5 2L7 10L0 6L-7 10L-5 2L-11 -3L-3 -3Z','#fff2a6'));
const bow=(x,y,scale,c1,c2)=>place(x,y,scale,shape('M-7 -4Q-38 -28 -43 -14Q-52 8 -10 11ZM7 -4Q38 -28 43 -14Q52 8 10 11Z',c1,c2,2)+shape('M-6 8L-27 34L-5 25L0 13L5 25L27 34L6 8Z',c1,c2,2)+shape('M-12 1Q-25 -4 -34 -5M12 1Q25 -4 34 -5','none','#ffffffa0',2)+orb(0,2,9,10,c2,'#f7d697')+orb(-2,0,2,4,'#ffffffaa','none'));
const shell=(x,y,scale)=>place(x,y,scale,shape('M0 15Q-31 4 -24 -13Q-16 -26 -7 -19Q0 -33 7 -19Q16 -26 24 -13Q31 4 0 15Z','#fff1ca','#bc904e')+shape('M0 14L-14 -15M0 14V-24M0 14L14 -15','none','#d4a35c',2)+pearl(0,12,.7));
function themedHead(h){
 const band=shape('M153 90Q210 57 267 90L265 100Q210 72 155 100Z','#f5d786','#a57431',2)+shape('M158 90Q210 62 262 90','none','#fff8d2',2);
 if(h===13)return bow(210,58,1.12,'#eab0dd','#9969a6')+pearl(210,60,.8);
 if(h===17)return bow(208,58,1.08,'#f3bad8','#bd6c95')+bow(211,54,.72,'#a8d8f6','#6f9ec6')+star(210,59,.75);
 if(h===16)return band+shell(165,78,.68)+shell(188,63,.7)+shell(210,56,1.05)+shell(232,63,.7)+shell(255,78,.68);
 if(h===14)return band+shape('M223 27C173 15 169 75 216 72C193 59 192 38 223 27Z','#ffdf73','#aa7735',2)+star(177,65,1)+star(245,65,1)+pearl(210,81);
 if(h===11)return band+shape('M157 88L166 51L187 70L210 23L233 70L254 51L263 88Q210 62 157 88Z','#d5f6ff','#78a8c4',2)+jewel(210,55,'#67bfeb',1.05)+jewel(179,72,'#b9e9f9',.65)+jewel(241,72,'#b9e9f9',.65)+pearl(164,88,.55)+pearl(256,88,.55);
 if(h===12)return band+shape('M157 88L166 58Q181 69 191 52L210 28L229 52Q239 69 254 58L263 88Z','#dfba64')+jewel(210,54,'#3fbb89',1.05)+jewel(178,73,'#8bdbab',.68)+jewel(242,73,'#8bdbab',.68)+pearl(161,88,.55)+pearl(259,88,.55);
 if(h===10)return band+shape('M158 88Q152 57 177 69Q173 44 195 56L210 25L225 56Q247 44 243 69Q268 57 262 88Z','#e7d6ff','#9a78ba',2)+jewel(210,55,'#a481da',1.08)+jewel(180,75,'#c2a6ef',.62)+jewel(240,75,'#c2a6ef',.62)+pearl(167,86,.55)+pearl(253,86,.55);
 return band+shape('M155 88L160 55L184 64L193 38L210 20L227 38L236 64L260 55L265 88Z','#f7d879')+jewel(210,50,'#e34286',1.18)+jewel(182,72,'#e8a3ed',.8)+jewel(238,72,'#8bb9f5',.8)+star(166,83,.48)+star(254,83,.48);
}
function crown(h,style){
 if(h===5)return '';
 // Hats use their own source art; the eight previously recolored accessories now have distinct geometry.
 const shift=style===1?-8:0;
 if(h>=10)return place(0,shift,1,themedHead(h));
 const transform={0:'translate(32 -10) scale(.85)',1:'translate(-42 -30)',2:'translate(0 -22)',3:'translate(-14 -8)',4:'translate(31 -5) scale(.85)',6:'translate(0 2)',7:'translate(-22 5)',8:'translate(-5 0)',9:'translate(-8 -7)'}[h]||'';
 return '<g transform="translate(0 '+shift+') '+transform+'">'+webp(assets['head-'+h])+'</g>';
}
function necklaceArt(n){
 if(n===4)return '';
 const chain=shape('M180 198Q210 220 240 198','none','#b18343',2.5)+shape('M181 197Q210 217 239 197','none','#ffebac',1.2);
 if(n===0)return chain+[-24,-16,-8,0,8,16,24].map(x=>pearl(210+x,209-0.018*x*x,.65)).join('');
 if(n===1)return chain+place(210,212,.72,shape('M0 11C-23 -3 -12 -17 0 -7C12 -17 23 -3 0 11Z','#d84e63','#f6d492',2)+orb(-4,-3,2,3,'#ffc0ca','none'));
 if(n===2)return chain+jewel(210,213,'#74bfe6',.62);
 return chain+place(210,212,.65,shape('M0 -1Q-24 -20 -19 -2Q-23 15 0 5Q23 15 19 -2Q24 -20 0 -1Z','#ed9dc5','#b17c42',2)+orb(0,3,2,9,'#c99049'));
}
function shoeArt(shoe){
 if(shoe>=5)return webp(assets['shoes-'+shoe]);
 const [main,light]=[['#bc354d','#ff9ca5'],['#bd8437','#ffe29a'],['#c86c95','#ffd2e6'],['#d6d0db','#fffdf6'],['#3d72b6','#a8d7ff']][shoe];
 return [163,245].map(x=>place(x,0,1,shape('M-19 550Q0 557 19 550L23 570Q23 587 0 587Q-23 587 -23 570Z',main,'#79534c',1.5)+shape('M-20 570Q0 578 20 570L20 576Q0 585 -20 576Z',light,'none')+shape('M-18 554Q0 563 18 554L18 560Q0 569 -18 560Z',light,'#a77d52',1)+bow(0,562,.24,light,main))).join('');
}
let portraitSerial=0;
export function drawPortrait(c,o={}){
 const dress=clamp(o.dress,16),skin=clamp(o.skin,4),style=clamp(o.style,5),hair=clamp(o.hair,5),head=clamp(o.head,18),neck=clamp(o.necklace,5),shoe=clamp(o.shoes,9),scene=clamp(o.scene,17);
 const uid="kk"+(++portraitSerial)+"-";
 const defs='<defs><clipPath id="kk-body-33"><path d="M166 186H254V226H166Z M124 246L164 246L164 273L120 355L79 387L62 384L68 360L100 323Z M296 246L256 246L256 273L300 355L341 387L358 384L352 360L320 323Z M131 417H289V564H131Z"/></clipPath><clipPath id="kk-head-33"><rect x="100" y="0" width="220" height="205"/></clipPath><clipPath id="kk-face-33"><path d="M153 120Q162 96 210 96Q258 96 267 120L265 164Q260 194 210 202Q160 194 155 164Z"/></clipPath><clipPath id="kk-hair-33"><rect x="74" y="0" width="272" height="275"/></clipPath><clipPath id="kk-shoes-33"><rect x="120" y="548" width="180" height="47"/></clipPath><clipPath id="kk-arms-33"><path d="M118 285L157 285L139 327L111 356L79 387L61 384L72 357L98 326Z M302 285L263 285L281 327L309 356L341 387L359 384L348 357L322 326Z"/></clipPath></defs>';
 // The stored base-face PNG contains an entire doll. Crop before compositing.
 const face=style===0?crop('default-head-'+skin+(hair?'-'+hair:''),'kk-head-33'):crop('face-'+skin,'kk-face-33');
 const front=style===0?'':crop('hair-'+style+'-'+hair,'kk-hair-33');
 const body='<g clip-path="url(#kk-body-33)">'+webp(assets['body-'+skin])+'</g>';
 const sceneMap=[null,0,7,4,10,12,13,14,15,1,2,3,5,6,8,9,11];
 const background=sceneMap[scene]===null?assets['scene-0']:referenceScenes[sceneMap[scene]];
 const feet=shoeArt(shoe);
 const hands='<g clip-path="url(#kk-arms-33)">'+webp(assets['body-'+skin])+'</g>';
 const necklace=necklaceArt(neck);
 return svg((defs+group('scene',webp(background))+group('hair-back','')+
 group('skin',body)+group('shoes',feet)+
 group('dress',webp(referenceDresses[dress])+hands)+group('face',face)+
 group('hair-front',front)+group('necklace',necklace)+group('head',crown(head,style))).replace(/kk-(body|head|face|hair|shoes|arms)-33/g, m=>uid+m),
 '0 0 420 640',c.name);
}
export const heroIllustration=()=>lookIllustration(0);
export const expression=i=>svg(img('expression-'+i,'expression',250,340),'0 0 250 340');
export const coloringSvg=vectorColoringSvg;
export const coloringImage=i=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(coloringSvg(i));
export function lookIllustration(i){return svg('<image href="'+referenceLooks[clamp(i,16)]+'" width="420" height="640" preserveAspectRatio="xMidYMid slice"/>','0 0 420 640','ชุดเจ้าหญิง');}
export function symbol(name){return svg(img('icon-'+name,'icon',128,128),'0 0 128 128')}
export function gameIllustration(name){if(name==='color')return svg('<g transform="translate(6 8)"><rect width="110" height="112" rx="11" fill="#fff8ed" stroke="#b99569" stroke-width="2"/><path d="M22 73L45 38 66 67 87 32 100 81Z" fill="#c6e0d0" stroke="#9b7292" stroke-width="2"/><circle cx="78" cy="26" r="9" fill="#f7ce64"/><path d="M16 96L86 14 98 24 28 106 12 110Z" fill="#db719c" stroke="#a35c80" stroke-width="2"/></g>','0 0 128 128');const map={memory:'memory',count:'star',math:'apple',pattern:'gem',odd:'pink',sequence:'music',order:'crown',catch:'wand',dress:'dress'};return svg(img('icon-'+map[name],'game',128,128),'0 0 128 128')}
