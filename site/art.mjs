// Original editable illustration system. Coordinates are based on the reference
// child's rounded cheeks, short dark fringe, smiling eyes and closed-lip smile.
// No photographic texture or image data is used in the artwork.
let serial=0;
const palettes=[
 ['#f9d265','#e3a236','#254777','#152c55','#e94758'],['#c7efff','#64a7db','#81c9ef','#497aaa','#e9faff'],
 ['#ffd0dd','#d66d9b','#bd537f','#802c61','#fff1d0'],['#d9bcfa','#9772ce','#ad83dd','#72469b','#fff0be'],
 ['#b2eddb','#49aa9f','#55b5c4','#267783','#ffdb96'],['#ffdf89','#d5a249','#e9ad56','#9e662b','#fff4c7'],
 ['#ffb0b4','#c94556','#bd4757','#82263c','#ffedcc'],['#c5dcff','#759fe4','#769bd8','#455da0','#f7fbff'],
 ['#bac5ef','#6d79b8','#6f7ab7','#3d467c','#fce6a6'],['#d7ecb2','#81b178','#80b79a','#48765a','#ffdfec'],
 ['#fff5e0','#c9abc4','#d1adc9','#946b9d','#f8dca2'],['#f0c4ea','#ac83d5','#8eaddc','#6d77b0','#fff0a6']
];
const skins=[['#ffdfbd','#e5a078','#af6751'],['#f6c89b','#cb875f','#9a5945'],['#d39a73','#9b5e43','#704132'],['#ffe9d4','#efb59c','#b77a68']];
const hairs=[['#59413d','#2b2329','#17151d'],['#a87551','#6f4034','#3c2530'],['#ffe4a1','#c99a50','#95603a'],['#d89071','#93433e','#5c2c35'],['#b39bda','#76528e','#4b365e']];
const backgrounds=[['#fff0d9','#ecc3d3','#94ae7d'],['#e9e8ff','#e8bcd0','#98a3b5'],['#e5f7ff','#b7d7ef','#d7ecf2'],['#d9f6e9','#89ced2','#72a9b1'],['#b8aedb','#465784','#838db5']];
const shoeColors=['#e9bc63','#c84661','#78b7e6','#e99bb5','#a889d1'];
const line='#75474b';
const spark=(x,y,s=1,col='#fff3ce')=>'<path transform="translate('+x+' '+y+') scale('+s+')" d="M0-9Q1-1 9 0Q1 1 0 9Q-1 1-9 0Q-1-1 0-9Z" fill="'+col+'"/>';
const petals=(x,y,s=1,col='#e79ab2')=>'<g transform="translate('+x+' '+y+') scale('+s+')" fill="'+col+'">'+Array.from({length:5},(_,i)=>'<ellipse cy="-8" rx="6.7" ry="9" transform="rotate('+(i*72)+')"/>').join('')+'<circle r="5" fill="#ffda87" stroke="#c58b56" stroke-width=".7"/></g>';
const gem=(x,y,s=1,col='#d14c72')=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#966079" stroke-width="1" stroke-linejoin="round"><path d="M-12-6L-6-12H6L12-6 0 12Z" fill="'+col+'"/><path d="M-12-6H12M-6-12L0 12 6-12M-6-12L0-6 6-12" fill="none" stroke="#fff" opacity=".65"/></g>';
function castle(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#8f7aa3" stroke-width="1.3" stroke-linejoin="round"><path d="M-30 38V-10H-14V38M14 38V-10H30V38M-13 38V-23H13V38" fill="#f8e8d6"/><path d="M-34-10L-22-32-10-10M10-10L22-32 34-10M-17-23L0-51 17-23" fill="#ac91c5"/><path d="M-6 38V20Q0 9 6 20V38" fill="#9e86a9"/><path d="M-25 0h6v11h-6zM19 0h6v11h-6zM-4-12h8v12h-8z" fill="#f5cb8a"/><path d="M0-51V-65L19-59 0-55" fill="#e88eac" stroke="none"/></g>'}
function scene(i,id){
 const [a,b,g]=backgrounds[i];
 let ornaments='';
 if(i===0) ornaments='<g opacity=".65" fill="#91ac7f"><circle cx="12" cy="182" r="52"/><circle cx="226" cy="183" r="55"/><path d="M0 120Q34 146 44 203M240 122Q203 148 196 210" stroke="#718f6d" stroke-width="4" fill="none"/></g>'+castle(190,87,.56);
 if(i===1) ornaments=castle(120,115,1.6)+'<path d="M0 231Q120 172 240 231" fill="none" stroke="#f9e5d2" stroke-width="17"/>';
 if(i===2) ornaments='<g fill="#91b9cd" opacity=".45"><path d="M12 213L47 102 79 213ZM164 213L200 92 235 213Z"/></g>'+castle(190,101,.68);
 if(i===3) ornaments='<g fill="#d0a0bf" opacity=".8"><path d="M0 256Q12 176 23 227Q30 165 45 255M191 256Q204 186 214 230Q232 162 240 256Z"/></g><g fill="none" stroke="#effdf9" stroke-width="1.8" opacity=".8"><circle cx="25" cy="88" r="7"/><circle cx="40" cy="65" r="4"/><circle cx="211" cy="112" r="10"/></g>';
 if(i===4) ornaments='<circle cx="191" cy="56" r="24" fill="#fff0bf"/><circle cx="201" cy="49" r="23" fill="#777eb0"/>'+castle(49,127,.8);
 const foreground=i===0||i===1?petals(18,270,1.2)+petals(217,275,1.05,'#f7c3bd')+petals(32,296,.7,'#f5d5ae')+petals(228,303,.8):'';
 return '<defs><linearGradient id="'+id+'bg" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="240" height="320" rx="18" fill="url(#'+id+'bg)"/><circle cx="120" cy="91" r="72" fill="#fff6dd" opacity=".54"/>'+ornaments+'<path d="M0 233Q44 203 120 230Q185 202 240 232V320H0Z" fill="'+g+'" opacity=".8"/><ellipse cx="120" cy="282" rx="87" ry="24" fill="#fff5e3" opacity=".33"/>'+foreground+spark(30,50,.75)+spark(208,44,.85)+spark(194,157,.48)+spark(48,130,.5);
}
const backPaths=[
 'M66 112C47 85 47 46 70 29Q120-1 169 31C190 52 188 88 174 120Q151 134 120 125Q88 135 66 112Z',
 'M62 162C45 111 45 49 69 29Q120-1 170 31C194 56 193 119 178 170Q159 186 120 173Q89 185 62 162Z',
 'M62 117C47 91 47 47 70 29Q120-1 170 31Q195 61 177 119L168 156 145 160 143 112Z',
 'M69 107Q40 64 70 30Q120-1 169 31Q194 60 172 109Z',
 'M61 124Q32 131 33 91Q31 62 57 52Q66 12 120 18Q173 12 183 52Q209 63 207 91Q208 131 179 124Z'
];
function hairFront(id,style){
 let fringe='M66 70C61 44 79 27 105 24Q151 12 171 43Q181 54 176 82L169 72Q166 55 155 45Q158 58 151 64L145 48 139 67 132 44 124 63 116 45 110 65 101 48 94 67 88 51 79 72 76 64 68 88Z';
 if(style===1)fringe='M65 87Q52 40 91 24Q133 4 165 38Q184 53 176 89L168 79Q168 50 145 39Q118 66 79 70L72 94Z';
 if(style===2)fringe='M66 88Q52 51 75 32Q118 3 163 32Q188 49 176 89L169 78Q161 48 151 39Q120 60 78 69L72 91Z';
 if(style===3)fringe='M65 86Q54 45 85 28Q124 10 160 30Q185 49 176 85L169 75Q161 51 144 39Q124 64 76 68L72 91Z';
 return '<g data-layer="hair-front"><path d="'+fringe+'" fill="url(#'+id+'hair)" stroke="#3e2935" stroke-width="1.7"/><g fill="none" stroke="#fff5de" opacity=".19" stroke-linecap="round"><path d="M71 52Q89 29 112 29M77 61Q97 34 122 31M128 28Q151 27 166 50" stroke-width="2.8"/><path d="M71 75Q70 49 90 38M168 54Q175 74 171 94" stroke-width="1.1"/></g></g>';
}
function headdress(i){return [
 '<g transform="translate(120 27)" stroke="#a7733c" stroke-width="1.6"><path d="M-30 6L-35-14-17-5 0-25 17-5 35-14 30 6Q0 15-30 6Z" fill="#f3ce78"/><path d="M-27 5Q0 0 27 5" fill="none" stroke="#fff2c0" stroke-width="3"/>'+gem(0,-6,.7)+'<circle cx="-32" cy="-14" r="3" fill="#fff3c4"/><circle cx="32" cy="-14" r="3" fill="#fff3c4"/></g>',
 '<g transform="translate(145 31) rotate(12)" stroke="#8f3048" stroke-width="1.8"><path d="M-5-2Q-24-23-35-13Q-43 4-27 14Q-14 17-4 5M5-2Q25-22 35-13Q43 4 27 14Q14 17 4 5" fill="#d94a60"/><path d="M-29-9Q-18-8-6 0M29-9Q18-8 6 0" fill="none" stroke="#ff9a9d" stroke-width="2"/><rect x="-7" y="-7" width="14" height="14" rx="5" fill="#ed7584"/></g>',
 '<g transform="translate(120 29)"><path d="M-35 10Q0-15 35 10" fill="none" stroke="#81a17d" stroke-width="4"/>'+petals(-23,3,.7)+petals(0,-5,.9,'#f5c4bd')+petals(23,3,.7)+'</g>',
 '<g transform="translate(120 28)" fill="none" stroke="#f2e8e6" stroke-width="4"><path d="M-32 9Q-22-19 0 1Q22-19 32 9M-29 9Q0 15 29 9"/>'+gem(0,-7,.65,'#8ccde5')+'</g>',''
 ][i]}
export function drawPortrait(c,o){
 const id='kk'+(++serial),[light,shade,bodice,dark,trim]=palettes[o.dress], [skin,skinShade,skinLine]=skins[o.skin], [hLight,hMid,hDark]=hairs[o.hair], shoe=shoeColors[o.shoes];
 const p=(d,fill,stroke=line,w=1.6)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 const dressSkirts=[
 'M99 186Q78 205 49 269Q84 291 120 283Q156 291 191 269Q162 205 141 186Z',
 'M99 186Q82 214 57 275Q120 302 183 275Q158 214 141 186Z',
 'M99 186C79 204 55 217 40 262Q57 288 120 286Q183 288 200 262C185 217 161 204 141 186Z',
 'M99 186Q86 215 60 276Q120 290 180 276Q154 215 141 186Z',
 'M99 186Q94 235 76 263Q99 283 120 270Q141 283 164 263Q146 235 141 186Z',
 'M99 186Q72 210 44 267Q120 296 196 267Q168 210 141 186Z',
 'M99 186Q82 214 61 257Q120 276 179 257Q158 214 141 186Z',
 'M99 186C77 211 44 229 41 269Q120 298 199 269C196 229 163 211 141 186Z',
 'M99 186Q82 222 53 273Q120 294 187 273Q158 222 141 186Z',
 'M99 186Q74 212 51 266Q68 286 89 277Q120 295 151 277Q172 286 189 266Q166 212 141 186Z',
 'M99 186Q87 222 59 273Q120 292 181 273Q153 222 141 186Z',
 'M99 186Q74 211 45 270Q120 295 195 270Q166 211 141 186Z'
 ];
 const skirt=dressSkirts[o.dress];
 const jewelry=['<path d="M120 160C110 149 104 159 120 169C136 159 130 149 120 160Z" fill="#d94f6e" stroke="#9e4763"/>','<g fill="#fff5de" stroke="#bb9f91"><circle cx="110" cy="157" r="3"/><circle cx="120" cy="160" r="4"/><circle cx="130" cy="157" r="3"/></g>',spark(120,160,.85,'#f3c664'),gem(120,160,.55,'#85c9e8'),''][o.necklace];
 const skirtDecor=Array.from({length:7},(_,j)=>{const x=66+j*18,y=263+Math.sin(j*Math.PI/6)*10;return o.dress===2||o.dress===9?petals(x,y,.45,trim):o.dress===1||o.dress===8?spark(x,y,.44,trim):'<g fill="'+trim+'" opacity=".8"><circle cx="'+x+'" cy="'+y+'" r="2.6"/><path d="M'+(x-5)+' '+(y+5)+'q5 5 10 0" stroke="'+trim+'" fill="none" stroke-width="1.3"/></g>'}).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320" role="img" aria-label="'+c.name+'"><defs>'+
 '<linearGradient id="'+id+'skin" x2=".3" y2="1"><stop stop-color="'+skin+'"/><stop offset="1" stop-color="'+skinShade+'"/></linearGradient>'+
 '<radialGradient id="'+id+'face" cx=".45" cy=".3" r=".85"><stop stop-color="'+skin+'"/><stop offset=".74" stop-color="'+skin+'"/><stop offset="1" stop-color="'+skinShade+'"/></radialGradient>'+
 '<radialGradient id="'+id+'blush"><stop stop-color="#df777d" stop-opacity=".5"/><stop offset="1" stop-color="#df777d" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="'+id+'hair" x2=".8" y2="1"><stop stop-color="'+hLight+'"/><stop offset=".55" stop-color="'+hMid+'"/><stop offset="1" stop-color="'+hDark+'"/></linearGradient>'+
 '<linearGradient id="'+id+'silk" x2="1" y2=".25"><stop stop-color="'+shade+'"/><stop offset=".35" stop-color="'+light+'"/><stop offset=".62" stop-color="'+light+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>'+
 '<linearGradient id="'+id+'body" x2=".7" y2="1"><stop stop-color="'+bodice+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient>'+
 '<clipPath id="'+id+'skirt"><path d="'+skirt+'"/></clipPath></defs>'+
 '<g data-layer="scene">'+scene(o.scene,id)+'</g><ellipse cx="120" cy="295" rx="63" ry="8" fill="#553a55" opacity=".18"/>'+
 '<g data-layer="hair-back">'+(o.style===3?'<ellipse cx="120" cy="20" rx="25" ry="17" fill="url(#'+id+'hair)" stroke="#3e2935" stroke-width="1.8"/>':'')+p(backPaths[o.style],'url(#'+id+'hair)','#3e2935',2)+'</g>'+
 '<g data-layer="skin">'+p('M99 260L99 286Q104 293 113 285L115 257Z','url(#'+id+'skin)',skinLine)+p('M125 257L127 285Q135 293 141 286L141 260Z','url(#'+id+'skin)',skinLine)+p('M85 155Q72 166 65 180L55 192Q50 201 56 204Q60 208 68 201L81 190 101 168Z','url(#'+id+'skin)',skinLine)+p('M155 155Q168 166 175 180L185 192Q190 201 184 204Q180 208 172 201L159 190 139 168Z','url(#'+id+'skin)',skinLine)+p('M109 123L109 143Q120 153 131 143L131 123Z','url(#'+id+'skin)',skinLine)+'</g>'+
 '<g data-layer="shoes">'+p('M98 282Q89 286 88 292Q90 298 104 297L114 295 115 283Q107 288 98 282Z',shoe,'#956647')+p('M142 282Q151 286 152 292Q150 298 136 297L126 295 125 283Q133 288 142 282Z',shoe,'#956647')+'<path d="M96 287L111 289M129 289L144 287" stroke="#fff2d4" stroke-width="2.7" stroke-linecap="round"/></g>'+
 '<g data-layer="dress">'+(o.dress===6?p('M96 143Q54 149 42 253Q120 273 198 253Q186 149 144 143Z','#b84454','#8f3048'):'')+
 p(skirt,'url(#'+id+'silk)',dark,2)+'<g clip-path="url(#'+id+'skirt)"><path d="M106 185Q87 226 73 287M116 189Q109 233 108 293M132 187Q152 231 164 288" stroke="'+shade+'" stroke-width="6" opacity=".45" fill="none"/><path d="M102 190Q82 231 82 283M128 190Q136 234 146 286" stroke="#fff7db" stroke-width="4" opacity=".36" fill="none"/><path d="M40 264Q120 294 200 264" stroke="'+trim+'" stroke-width="7" fill="none"/><path d="M40 258Q120 288 200 258" stroke="#fff7d7" stroke-width="1.5" fill="none"/>'+skirtDecor+'</g>'+
 p('M101 143Q120 153 139 143L153 157Q144 173 141 186Q120 195 99 186Q96 173 87 157Z','url(#'+id+'body)',dark,2)+
 p('M98 145Q80 135 74 151Q69 166 86 173L97 166Z','url(#'+id+'body)',dark)+p('M142 145Q160 135 166 151Q171 166 154 173L143 166Z','url(#'+id+'body)',dark)+
 '<path d="M79 149Q81 162 88 166M161 149Q159 162 152 166" stroke="'+trim+'" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M101 146Q120 159 139 146" stroke="'+trim+'" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M101 185Q120 190 139 185" stroke="'+trim+'" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M112 160Q107 171 117 180M128 160Q133 171 123 180" stroke="'+trim+'" stroke-width="1.5" opacity=".85" fill="none"/>'+gem(120,185,.43,trim)+'</g>'+
 '<g data-layer="necklace">'+(o.necklace===4?'':'<path d="M107 143Q120 163 133 143" stroke="#e9bb66" stroke-width="2.1" fill="none"/>'+jewelry)+'</g>'+
 '<g data-layer="face">'+p('M74 83Q63 78 64 92Q65 104 78 104M166 83Q177 78 176 92Q175 104 162 104','url(#'+id+'skin)',skinLine,1.4)+
 p('M120 34C91 32 72 51 70 78C68 97 77 113 91 125Q106 137 120 137Q135 137 149 125C164 113 172 97 170 78C168 51 149 32 120 34Z','url(#'+id+'face)',skinLine,1.8)+
 '<ellipse cx="88" cy="104" rx="17" ry="13" fill="url(#'+id+'blush)"/><ellipse cx="152" cy="104" rx="17" ry="13" fill="url(#'+id+'blush)"/>'+
 '<g stroke="#62403b" stroke-linecap="round" fill="none"><path d="M81 77Q91 70 102 76M138 76Q149 70 159 77" stroke-width="2.2"/><path d="M80 89Q91 81 103 89M137 89Q149 81 160 89" stroke-width="3.4"/><path d="M80 89L76 86M160 89L164 86" stroke-width="1.6"/><path d="M85 94Q92 96 99 94M141 94Q148 96 155 94" opacity=".38" stroke-width="1.2"/></g>'+
 '<path d="M119 91Q115 101 110 103Q115 108 120 105Q125 108 130 103Q125 101 123 98" fill="'+skinShade+'" fill-opacity=".38" stroke="'+skinLine+'" stroke-width="1.15" stroke-linecap="round"/>'+
 '<path d="M99 113Q110 117 120 114Q130 117 141 113Q134 124 120 125Q106 124 99 113Z" fill="#c97776" stroke="#9e5e60" stroke-width="1.1"/><path d="M99 113Q120 120 141 113" fill="none" stroke="#865357" stroke-width="1.5" stroke-linecap="round"/><path d="M111 121Q120 123 129 121" stroke="#f6b1a5" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M96 109Q93 112 96 116M144 109Q147 112 144 116" fill="none" stroke="'+skinLine+'" stroke-width="1.2" stroke-linecap="round"/></g>'+
 hairFront(id,o.style)+(o.style===2?'<g data-layer="braid" stroke="#3e2935" stroke-width="1.3" fill="url(#'+id+'hair)">'+Array.from({length:6},(_,i)=>'<ellipse transform="rotate('+ (i%2?26:-26)+' '+(166+i*1.8)+' '+(112+i*10)+')" cx="'+(166+i*1.8)+'" cy="'+(112+i*10)+'" rx="9" ry="12"/>').join('')+'<path d="M175 170L189 170 184 185 178 184Z"/><path d="M175 168L189 172" stroke="'+trim+'" stroke-width="4"/></g>':'')+
 '<g data-layer="head">'+headdress(o.head)+'</g>'+spark(40,217,.6)+spark(202,211,.65)+'</svg>';
}
const starShape='<path d="M0-28L8-9 28-8 13 6 17 27 0 16-17 27-13 6-28-8-8-9Z" fill="#f4c45c" stroke="#b78043" stroke-width="2.3" stroke-linejoin="round"/><path d="M0-20L6-5 18-4" fill="none" stroke="#fff4bb" stroke-width="3" stroke-linecap="round"/>';
function symbolInner(name){
 if(name==='star')return starShape;
 if(name==='pink')return petals(0,0,1.7,'#e99cb9');
 if(name==='yellow')return petals(0,0,1.7,'#f3cb6c');
 if(name==='gem')return gem(0,0,2,'#9ecbe9');
 if(name==='moon')return '<path d="M12-27A28 28 0 1 0 24 19A25 25 0 0 1 12-27Z" fill="#f9d88c" stroke="#bd9256" stroke-width="2"/>'+spark(19,-17,.7,'#e6b9d5');
 if(name==='apple')return '<path d="M0-14C-18-31-35-8-24 14Q-13 34 0 24Q13 34 24 14C35-8 18-31 0-14Z" fill="#d95e69" stroke="#a84258" stroke-width="2"/><path d="M0-15Q-3-24 5-32" fill="none" stroke="#79583d" stroke-width="4" stroke-linecap="round"/><path d="M3-23Q20-34 27-23Q17-10 3-23Z" fill="#92b780" stroke="#638b69" stroke-width="1.5"/><path d="M-17-8Q-23 3-17 10" fill="none" stroke="#ffa8a3" stroke-width="4" stroke-linecap="round"/>';
 if(name==='castle')return castle(0,4,.75);
 if(name==='dress')return '<path d="M-9-27Q0-19 9-27L21-19 15-7 9-12 7 0Q19 11 29 28Q0 39-29 28Q-19 11-7 0L-9-12-15-7-21-19Z" fill="#e6a5c5" stroke="#a65e92" stroke-width="2" stroke-linejoin="round"/><path d="M-7 0Q0 5 7 0M-17 29Q0 36 17 29M-5 4L-12 30M5 4L12 30" stroke="#fff0d7" fill="none" stroke-width="2.5"/>'+gem(0,0,.36);
 if(name==='memory')return '<g transform="rotate(-12) translate(-15 0)"><rect x="-17" y="-28" width="34" height="51" rx="5" fill="#a88bc7" stroke="#8061a6" stroke-width="2"/>'+spark(0,-2,1.3)+'</g><g transform="rotate(12) translate(15 0)"><rect x="-17" y="-28" width="34" height="51" rx="5" fill="#fff1d9" stroke="#cb9a60" stroke-width="2"/>'+petals(0,-3,.9)+'</g>';
 if(name==='music')return '<path d="M-12 16V-20L23-27V7" stroke="#8c70b4" stroke-width="6" fill="none" stroke-linejoin="round"/><ellipse cx="-20" cy="17" rx="13" ry="9" fill="#ad92d3"/><ellipse cx="15" cy="8" rx="13" ry="9" fill="#ad92d3"/>'+spark(30,-15,.6,'#edc371');
 if(name==='order')return '<g stroke="#b48a62" stroke-width="1.5"><rect x="-32" y="7" width="20" height="21" rx="5" fill="#eec68b"/><rect x="-10" y="-5" width="20" height="33" rx="5" fill="#b8d6b4"/><rect x="12" y="-18" width="20" height="46" rx="5" fill="#d7b5e7"/></g><g fill="#6b496a" text-anchor="middle" font-size="15" font-weight="bold" font-family="sans-serif"><text x="-22" y="23">1</text><text x="0" y="15">2</text><text x="22" y="3">3</text></g>';
 if(name==='pattern')return '<path d="M-30-7Q0 40 30-7" fill="none" stroke="#c7a168" stroke-width="3"/>'+gem(-21,2,.65,'#e6a2ba')+gem(0,17,.8,'#9ccbe0')+gem(21,2,.65,'#e6a2ba');
 if(name==='math')return '<g transform="translate(-15 -5) scale(.65)">'+symbolInner('apple')+'</g><g transform="translate(16 9) scale(.65)">'+symbolInner('apple')+'</g>'+spark(25,-22,.75,'#e2b970');
 if(name==='odd')return petals(-13,5,1.15)+petals(19,-8,1.05,'#f2cc72');
 return starShape;
}
export function symbol(name){return '<svg class="illustrated-symbol" viewBox="-40 -40 80 80" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+symbolInner(name)+'</svg>'}
export function gameIllustration(name){
 const icon=({count:'star',sequence:'music',maze:'castle',catch:'star'})[name]||name;
 return '<svg viewBox="0 0 160 110" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><ellipse cx="80" cy="83" rx="46" ry="10" fill="#9b7197" opacity=".12"/><circle cx="80" cy="53" r="43" fill="#fff8e6" opacity=".65"/><path d="M27 81Q16 49 30 29M133 81Q144 49 130 29" fill="none" stroke="#c4a879" stroke-width="1.6" opacity=".65"/>'+spark(34,20,.8)+spark(126,28,.6)+spark(119,91,.5)+'<g transform="translate(80 54) scale(1.14)">'+symbolInner(icon)+'</g></svg>';
}
