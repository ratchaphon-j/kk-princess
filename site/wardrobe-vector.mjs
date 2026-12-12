// Original editable vector wardrobe. One registration grid for every layer.
export const anchors=Object.freeze({viewBox:"0 0 420 640",head:[210,158],neck:[210,243],shoulders:[165,252,255,252],waist:[210,314],feet:[187,526,233,526]});
const themes=[
["#ec9ab6","#ffe1e9","#a84b77","flower",0],["#d84f78","#ffd4dc","#a83154","rose",1],["#aa86d6","#e7d5ff","#73539d","flower",2],["#91d2eb","#e9faff","#498eb4","snow",3],
["#89bf91","#f8e5a8","#498e66","flower",4],["#e9b955","#fff0b6","#a97827","gem",5],["#c6d8b0","#fff1d0","#729a71","gem",2],["#59c3c8","#c9f5e8","#238c9d","shell",6],
["#eea7cd","#e4d6fc","#a37bb9","star",7],["#cc5672","#ffbdce","#912d58","gem",8],["#7a8fc9","#d9dcfa","#515aa0","moon",5],["#afbbd4","#f1f5ff","#6b7fa2","star",3],
["#92644b","#d8b28b","#61422f","leaf",9],["#5079b9","#f0c966","#344e88","star",10],["#d94b59","#fff2e9","#9d3443","star",11],["#e6ae58","#f4d1d9","#976734","flower",12]];
const skins=["#ffdfc6","#edbc92","#a66d50","#fff0dc"],hairs=["#49323d","#88553d","#e9b95d","#ad5043","#805893"],shoeColors=["#cc476d","#d5a541","#d98cab","#f2eef5","#6488bf","#8a6049","#47649b","#bf394d","#d4a34a"];
const sceneColors=[["#fbe1ec","#f5c4d9"],["#fbebcf","#f0d9b5"],["#d8f4f8","#b3dde8"],["#e9f4e0","#c4e4c6"],["#e1e4fb","#b9bee9"],["#d5ebd2","#a9cda5"],["#dcecf9","#c2d6ef"],["#fce5e5","#ead1d4"],["#e9d9f5","#c5b8e7"]];
const preset=[[1,1,0,0],[2,1,2,3],[0,2,2,3],[0,2,3,4],[2,3,2,3],[0,1,1,1],[0,0,1,1],[2,2,4,2],[1,3,2,3],[2,1,0,1],[0,2,4,4],[0,0,3,1],[6,4,5,5],[7,2,6,6],[8,4,7,7],[9,1,8,8]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const valid=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;
export function vectorLayers(options={},lineArt=false){
 const o={style:valid(options.style,5),hair:valid(options.hair,5),head:valid(options.head,10),dress:valid(options.dress,16),necklace:valid(options.necklace,5),shoes:valid(options.shoes,9),scene:valid(options.scene,9),skin:valid(options.skin,4)};
 const [main,light,dark,motif,cut]=themes[o.dress],skin=skins[o.skin],hair=hairs[o.hair],gold="#edc264",ink=lineArt?"#202027":"#503447";
 const p=(d,f="none",w=2.6)=>'<path d="'+d+'" fill="'+(lineArt&&f!=="none"?"white":f)+'" stroke="'+ink+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
 const el=(x,y,rx,ry,f,w=2.6)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+(lineArt&&f!=="none"?"white":f)+'" stroke="'+ink+'" stroke-width="'+w+'"/>';
 const circ=(x,y,r,f,w)=>el(x,y,r,r,f,w);
 const ln=d=>p(d,"none",2.2);
 const at=(x,y,s,v)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+v+'</g>';
 const flower=(f=light)=>p("M0 -6C-10 -24 -25 -12 -13 1C-30 12 -10 24 0 12C10 24 30 12 13 1C25 -12 10 -24 0 -6Z",f)+circ(0,3,5,gold);
 const rose=()=>circ(0,0,16,light)+ln("M-10 -1C-10 -12 12 -12 10 2C8 13 -8 8 -5 0C-2 -5 5 -4 5 2");
 const gem=()=>p("M0 -15L13 -3 8 11 0 16 -8 11 -13 -3Z",light)+ln("M-13 -3H13M0 -15L-5 -3 0 16 5 -3Z");
 const star=()=>p("M0 -14L4 -5 14 -4 7 3 9 13 0 8 -9 13 -7 3 -14 -4 -4 -5Z",gold);
 const heart=()=>p("M0 13C-25 -1 -13 -19 0 -8C13 -19 25 -1 0 13Z",light);
 const shell=()=>p("M0 14C-10 8 -23 -2 -15 -10Q0 -24 15 -10C23 -2 10 8 0 14Z",light)+ln("M0 14V-14M0 14L-10 -10M0 14L10 -10");
 const moon=()=>p("M9 -16C-22 -16 -23 18 9 16C-5 7 -5 -7 9 -16Z",gold);
 const snow=()=>ln("M0 -15V15M-13 -8L13 8M-13 8L13 -8M-5 -10L0 -5 5 -10M-5 10L0 5 5 10");
 const leaf=()=>p("M0 16Q-21 -3 0 -19Q21 -3 0 16Z",light)+ln("M0 -12V12");
 const mark=(x,y,s=1,type=motif)=>at(x,y,s,({flower,rose,gem,star,heart,shell,moon,snow,leaf}[type]||flower)());
 const bow=(x,y,s=1,f=light)=>at(x,y,s,p("M-5 -5Q-35 -27 -37 -5Q-40 16 -5 7ZM5 -5Q35 -27 37 -5Q40 16 5 7Z",f)+p("M-4 7L-20 29 -2 22 0 9 2 22 20 29 4 7Z",f)+el(0,1,7,9,gold));
 const scene=(()=>{
 const [sky,ground]=sceneColors[o.scene];
 let s='<rect width="420" height="640" fill="'+(lineArt?"white":sky)+'"/>';
 if(!lineArt)s+=el(210,569,147,16,ground,0);
 const hill=ln("M8 485Q54 451 96 482M324 482Q366 451 412 485");
 const tree=(x,y)=>at(x,y,1,p("M-7 80H7V40H-7Z","#a88972")+p("M0 -35L-31 12H-17L-39 42H-21L-45 65H45L21 42H39L17 12H31Z","#a7cba2"));
 const castle=(x,y)=>at(x,y,.9,p("M-42 85V12H-17V-8H17V12H42V85Z",light)+p("M-47 12L-30 -20 -13 12ZM-20 -8L0 -48 20 -8ZM13 12L30 -20 47 12Z",main)+p("M-7 85V60Q0 46 7 60V85Z",ground)+ln("M-30 30V43M30 30V43M0 12V26"));
 const stem=(x,y)=>at(x,y,1,ln("M0 4Q-10 28 0 65M0 43Q-27 19 -19 44L0 48M0 30Q25 14 19 35L0 40")+flower(light));
 if([0,1].includes(o.scene)){for(const x of [33,387])s+=p("M"+(x-11)+" 470H"+(x+11)+"V160H"+(x-11)+"Z",light)+p("M"+(x-18)+" 160H"+(x+18)+"V145H"+(x-18)+"Z",ground);s+=ln("M33 145Q210 -20 387 145");}
 else if(o.scene===2){
 s+=ln("M0 410Q42 397 84 410M336 410Q378 397 420 410M0 490Q47 475 94 490M326 490Q373 475 420 490");
 const fish=(x,y)=>at(x,y,1,p("M-20 0Q0 -19 20 0Q0 19 -20 0ZM20 0L33 -12V12Z","#f3c897")+circ(-8,-2,2.5,ink,1));
 s+=fish(57,170)+fish(359,285);
 for(const [x,y] of [[42,110],[60,83],[367,190],[382,160],[48,395],[365,370]])s+=circ(x,y,7,"#ecfbff");
 for(const x of [43,377])s+=at(x,510,1,p("M0 10Q-31 -21 -10 -53Q-5 -30 0 -10Q6 -40 22 -56Q29 -24 0 10Z","#8bc8b1")+ln("M0 9V-14"))+mark(x,550,.9,"shell");
 }
 else if(o.scene===5){s+=tree(45,320)+tree(373,328)+hill+stem(55,482)+stem(365,482);}
 else if(o.scene===3){s+=hill+stem(44,430)+stem(375,440)+stem(70,520)+stem(350,520);}
 else if(o.scene===4){s+=mark(55,88,1.7,"moon")+mark(365,142,1,"star")+castle(365,340)+hill;}
 else if(o.scene===6){s+=ln("M0 375L112 420M0 405L112 435M420 375L308 420M420 405L308 435M0 460H100M320 460H420");for(const x of [43,377])s+=ln("M"+x+" 290V395")+p("M"+x+" 290l38 10 -38 15Z",main);}
 else if(o.scene===7){s+=tree(47,340)+tree(373,340)+mark(47,292,1,"star")+mark(365,200,1,"snow");}
 else {s+=castle(52,360)+mark(370,90,1.4,"moon")+ln("M0 490Q45 480 100 490M320 490Q375 480 420 490M0 515Q45 505 100 515M320 515Q375 505 420 515");for(const x of [60,360])s+=at(x,530,.85,p("M-26 0L-19 -18 -9 -7 0 -22 9 -7 19 -18 26 0Q0 13 -26 0Z",main)+p("M-4 -18V-37H4V-18Z",gold)+p("M0 -39Q-9 -49 0 -55Q9 -49 0 -39Z",light));}
 return s;
 })();
 const back=(()=>{let s=p("M139 170Q112 105 157 83Q210 51 263 83Q308 105 281 170L282 226Q266 252 239 228H181Q154 252 138 226Z",hair);if(o.style===1)s+=circ(210,71,35,hair);if(o.style===2)s+=el(120,195,27,53,hair)+el(300,195,27,53,hair);if(o.style===3)s+=p("M140 186Q112 223 132 272Q157 284 159 245L165 208Z",hair)+p("M280 186Q308 223 288 272Q263 284 261 245L255 208Z",hair);if(o.style===4)s+=p("M143 170Q100 196 125 243Q101 265 132 286Q168 283 168 231Z",hair)+p("M277 170Q320 196 295 243Q319 265 288 286Q252 283 252 231Z",hair);return s;})();
 const body=p("M187 217V240Q166 241 155 254L139 288 111 337Q99 345 100 355Q107 370 124 356L167 301L177 310H243L253 301 296 356Q313 370 320 355Q321 345 309 337L281 288 265 254Q254 241 233 240V217Z",skin)+p("M176 471L202 477 201 529H174Z",skin)+p("M218 477L244 471 246 529H219Z",skin);
 const shoe=shoeColors[o.shoes],boots=o.shoes>=5&&o.shoes<=7;
 const shoes=[187,233].map(x=>at(x,530,1,p(boots?"M-16 -29H16V0Q27 14 18 22Q0 29 -20 21Q-25 13 -16 0Z":"M-15 -5Q0 2 15 -5Q25 9 20 19Q0 29 -20 19Q-25 9 -15 -5Z",shoe)+p("M-14 1Q0 7 14 1L13 8Q0 14 -13 8Z",light))).join("");
 const dress=(()=>{
 const hem=["M175 309Q153 369 96 473Q210 530 324 473Q267 369 245 309Z","M175 309Q135 362 94 467Q115 483 132 476Q153 505 180 488Q210 515 240 488Q267 505 288 476Q305 483 326 467Q285 362 245 309Z","M175 309Q153 391 111 479Q210 526 309 479Q267 391 245 309Z","M175 309Q151 369 102 476Q210 511 318 476Q269 369 245 309Z","M175 309Q142 382 98 468L112 487 145 486 161 500 210 505 259 500 275 486 308 487 322 468Q278 382 245 309Z","M175 309L110 477Q210 523 310 477L245 309Z","M175 309Q156 370 100 474Q132 494 157 482Q184 506 210 492Q236 506 263 482Q288 494 320 474Q264 370 245 309Z","M175 309Q153 363 106 474Q135 488 158 480Q185 508 210 491Q235 508 262 480Q285 488 314 474Q267 363 245 309Z","M175 309L104 470 154 495 210 504 266 495 316 470 245 309Z","M175 309Q150 355 120 419L111 460 132 452 149 483 170 472 188 503 210 485 232 503 250 472 271 483 288 452 309 460 300 419Q270 355 245 309Z","M175 309L130 435Q210 474 290 435L245 309Z","M175 309Q150 373 108 467Q210 509 312 467Q270 373 245 309Z","M175 309L132 486Q210 508 288 486L245 309Z"][cut];
 let s=p(hem,main)+p("M175 309L155 267Q168 246 184 244Q210 263 236 244Q252 246 265 267L245 309Z",light);
 const sleeve= cut===3||cut===11?p("M156 251Q131 245 124 270Q120 287 148 292L165 267Z",light)+p("M264 251Q289 245 296 270Q300 287 272 292L255 267Z",light):p("M158 249Q134 242 130 268Q134 281 151 283L167 263Z",main)+p("M262 249Q286 242 290 268Q286 281 269 283L253 263Z",main);
 s+=sleeve+p("M175 304Q210 317 245 304L245 317Q210 329 175 317Z",dark)+mark(210,311,.63,"gem");
 if(cut===12){s+=p("M178 245L194 250 252 310 238 322 173 265Z",dark)+ln("M180 330L157 481M242 330L263 481");for(const x of [178,210,242])s+=mark(x,452,.64,"flower");}
 else if(cut===9){for(const y of [352,397,444])for(const x of [172,210,248])s+=mark(x,y,.72,"leaf");}
 else if(cut===10){s+=p("M170 253L185 245 247 305 234 314Z",gold)+p("M160 350Q210 371 260 350L275 387Q210 409 145 387Z",light)+ln("M166 399Q210 418 254 399");for(const x of [170,210,250])s+=mark(x,431,.55,"star");}
 else if(cut===11){s+=p("M116 452Q210 493 304 452L312 467Q210 509 108 467Z",light)+bow(210,272,.72,main)+ln("M176 326L145 448M244 326L275 448");}
 else if(cut===8){s+=p("M175 326L210 403 245 326 275 453 210 492 145 453Z",light)+ln("M210 403V492M145 453L210 403 275 453");}
 else if(cut===7||cut===6){s+=p("M175 327Q152 363 135 382Q158 398 181 383Q210 410 239 383Q262 398 285 382Q268 363 245 327Z",cut===7?"#f7d68a":light)+p("M155 401Q128 430 115 450Q150 467 181 449Q210 474 239 449Q270 467 305 450Q292 430 265 401Z",cut===7?"#a5dbdb":light);}
 else {s+=p("M175 326Q158 358 136 389Q174 405 210 370Q246 405 284 389Q262 358 245 326Z",light)+ln("M180 399Q172 450 151 483M240 399Q248 450 269 483");for(const x of [150,210,270])s+=mark(x,x===210?469:451,.7);}
 if(cut===1){s+=mark(143,390,.85,"rose")+mark(277,390,.85,"rose");}
 if(cut===3)s+=mark(210,439,.9,"snow");
 if(cut===4)s+=mark(210,419,.8,"flower");
 if(cut===0)s+=bow(210,275,.53,main);
 return s;
 })();
 const face=el(147,177,10,15,skin)+el(273,177,10,15,skin)+p("M151 144Q158 113 210 112Q262 113 269 144L267 184Q263 228 210 237Q157 228 153 184Z",skin)+ln("M171 176Q184 163 197 176M223 176Q236 163 249 176M207 189Q210 193 213 189M195 207Q210 220 225 207")+el(171,196,9,4,"#f2a6ac",0)+el(249,196,9,4,"#f2a6ac",0);
 const fronts=["M145 159Q134 119 166 94Q209 74 250 94Q280 111 275 154Q255 149 245 122Q227 149 200 143L205 126Q177 151 145 159Z","M145 158Q137 111 174 94Q211 77 246 95Q278 111 275 154Q248 145 234 117Q213 148 180 147L193 126Q169 148 145 158Z","M145 158Q135 115 165 95Q210 74 255 95Q285 115 275 158Q253 145 235 130L225 149 210 131 195 149 185 130Q167 145 145 158Z","M145 158Q136 112 174 92Q210 76 246 92Q284 112 275 158Q240 148 210 115Q180 148 145 158Z","M145 158Q134 117 168 94Q210 75 251 94Q283 115 275 158Q250 157 241 132Q219 150 198 141Q177 158 145 158Z"];
 const front=p(fronts[o.style],hair)+ln("M154 137Q167 107 195 100M255 136Q248 115 233 107");
 const head=(()=>{
 switch(o.head){
 case 0:return p("M153 117L148 84 175 98 210 62 245 98 272 84 267 117Q210 104 153 117Z",gold)+mark(210,95,.65,"gem")+circ(174,105,4,light)+circ(246,105,4,light);
 case 1:return bow(210,92,.9,"#ed88a9");
 case 2:return [-42,-21,0,21,42].map((v,i)=>mark(210+v,105-Math.sin(i*Math.PI/4)*12,.68,"rose")).join("");
 case 3:return p("M153 113Q150 71 210 70Q270 71 267 113Z",main)+el(210,116,68,11,light)+bow(248,102,.48,dark);
 case 4:return el(182,76,13,36,light)+el(238,76,13,36,light)+p("M154 115Q210 96 266 115L264 123Q210 105 156 123Z",main);
 case 5:return "";
 case 6:return p("M151 118Q139 82 164 70Q210 42 256 70Q281 82 269 118Q210 104 151 118Z","#946b52")+circ(149,92,14,"#a47c60")+circ(271,92,14,"#a47c60")+el(210,82,28,18,"#e3b995")+circ(200,78,3,ink)+circ(220,78,3,ink)+ln("M202 89Q210 97 218 89");
 case 7:return p("M155 112L160 63Q210 48 260 63L265 112Z","#4a70af")+p("M151 111Q210 124 269 111L261 124H159Z",gold)+mark(210,86,.86,"gem")+p("M248 64Q273 24 285 52Q288 72 259 87Z",light);
 case 8:return p("M151 112Q155 57 213 57Q252 45 277 92L260 107Q236 76 222 96L218 114Z","#d84959")+circ(277,99,14,"#fff3eb")+p("M150 107Q210 95 268 107L267 124Q210 111 151 124Z","#fff3eb");
 case 9:return p("M177 113L210 49 243 113Z",gold)+mark(210,93,.65,"gem")+mark(258,110,.9,"flower");
 }
 })();
 const necklace= o.necklace===4?"":ln("M185 242Q210 268 235 242")+(o.necklace===0?[-16,-8,0,8,16].map((x,i)=>circ(210+x,253+4*Math.sin(i*Math.PI/4),4,"#fff1da")).join(""):mark(210,260,.56,["gem","heart","gem","flower"][o.necklace]));
 return {scene,"hair-back":back,skin:body,shoes,dress,face,"hair-front":front,necklace,head};
}
export function vectorPortrait(c,o,lineArt=false){
 const layers=vectorLayers(o,lineArt);
 return '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="640" viewBox="0 0 420 640" role="img" aria-label="'+esc(c.name||"")+'">'+Object.entries(layers).map(([k,v])=>'<g data-layer="'+k+'">'+v+'</g>').join("")+'</svg>';
}
export function vectorColoring(i){
 if(!Number.isInteger(i)||i<0||i>=16)throw Error("Invalid coloring ID");
 const [head,necklace,shoes,scene]=preset[i];
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(vectorPortrait({name:"Coloring "+(i+1)},{dress:i,head,necklace,shoes,scene,style:0,hair:0,skin:0},true));
}
