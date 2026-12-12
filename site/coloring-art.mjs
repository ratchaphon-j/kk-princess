// Hand-authored vector coloring pages. No raster edge tracing.
// All shapes share the same 420 x 640 coordinate system.
const path=(d,fill="white",w=3)=>`<path d="${d}" fill="${fill}" stroke="#202027" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellipse=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="white" stroke="#202027" stroke-width="3"/>`;
const circle=(x,y,r)=>ellipse(x,y,r,r);
const line=d=>path(d,"none",2.5);
const heart=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${path("M0 19C-28 1 -17 -20 0 -8C17 -20 28 1 0 19Z")}</g>`;
const star=(x,y)=>`<g transform="translate(${x} ${y})">${path("M0 -13L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z")}</g>`;
const flower=(x,y)=>`<g transform="translate(${x} ${y})">${path("M0 -7C-17 -27 -27 -5 -10 2C-28 14 -8 27 0 11C8 27 28 14 10 2C27 -5 17 -27 0 -7Z")}${circle(0,2,5)}</g>`;
const gem=(x,y)=>`<g transform="translate(${x} ${y})">${path("M0 -15L12 0L0 15L-12 0Z")}${line("M-12 0H12M0 -15L-5 0L0 15L5 0Z")}</g>`;
const moon=(x,y)=>`<g transform="translate(${x} ${y})">${path("M8 -15C-20 -20 -24 18 8 17C-4 9 -8 -4 8 -15Z")}</g>`;
const bow=(x,y)=>`<g transform="translate(${x} ${y})">${path("M-5 -4Q-40 -29 -40 -4Q-40 20 -5 7ZM5 -4Q40 -29 40 -4Q40 20 5 7Z")}${ellipse(0,1,7,9)}</g>`;
const motifs=[heart,flower,flower,star,flower,gem,gem,gem,star,heart,moon,star,flower,star,star,flower];
const headTypes=[0,1,2,2,1,2,2,1,0,1,2,2,3,4,5,6];
function headdress(i){
 const t=headTypes[i];
 if(t===0)return bow(210,108);
 if(t===1)return [163,186,210,234,257].map((x,j)=>flower(x,111-Math.sin(j*Math.PI/4)*15)).join("");
 if(t===3)return path("M157 134Q145 100 166 86Q210 50 254 86Q275 100 263 134Q210 110 157 134Z")+circle(155,110,14)+circle(265,110,14)+ellipse(210,99,24,16)+circle(202,97,3)+circle(218,97,3)+line("M202 107Q210 113 218 107");
 if(t===4)return path("M159 119L164 65Q210 47 256 65L261 119Z")+path("M157 119Q210 132 263 119L251 132H169Z")+star(210,88)+path("M248 63Q278 32 280 70L255 93Z");
 if(t===5)return path("M150 120Q150 65 205 62Q246 45 270 97L253 110Q231 85 221 99L219 120Z")+circle(271,102,13)+path("M150 111Q210 99 267 111V127Q210 118 150 127Z");
 if(t===6)return path("M180 117L210 54L240 117Z")+gem(210,99)+flower(258,120);
 return path("M157 124L150 87L180 103L210 65L240 103L270 87L263 124Z")+gem(210,100)+circle(178,114,5)+circle(242,114,5);
}
function garment(i){
 const m=motifs[i],special=i>=12;
 const skirt=i===15?"M174 317L246 317L279 482Q210 503 141 482Z":i===12?"M175 317L245 317L299 469L275 465L256 490L235 475L210 500L185 475L164 490L145 465L121 469Z":"M174 317L246 317Q267 360 316 475Q210 522 104 475Q153 360 174 317Z";
 let s=path(skirt)+path("M174 317L153 271Q168 250 186 249L210 264L234 249Q252 250 267 271L246 317Z");
 s+=path("M154 259Q130 247 121 279Q126 298 153 299L166 273Z")+path("M266 259Q290 247 299 279Q294 298 267 299L254 273Z");
 s+=path("M174 309Q210 319 246 309L246 325Q210 335 174 325Z")+m(210,286);
 if(i===15)s+=path("M179 250L198 252L256 317L236 327Z")+line("M185 335L164 474M237 335L259 474");
 else if(i===12)s+=line("M171 343L150 408L177 396L185 431L210 407L235 431L243 396L270 408L249 343");
 else if(i===13)s+=path("M165 350Q210 368 255 350L276 395Q210 417 144 395Z")+line("M178 335L161 350M242 335L259 350");
 else if(i===14)s+=path("M114 462Q210 500 306 462L316 475Q210 522 104 475Z")+bow(210,332);
 else if(i%3===0)s+=path("M166 351Q210 393 254 351L277 402Q210 451 143 402Z");
 else if(i%3===1)s+=line("M174 338Q171 402 145 475M246 338Q249 402 275 475");
 else s+=path("M174 329Q170 390 121 437Q161 450 210 408Q259 450 299 437Q250 390 246 329Z");
 if(!special||i===14)for(const [x,y] of [[160,454],[210,467],[260,454]])s+=m(x,y);
 return s;
}
export function coloringSvg(i){
 if(!Number.isInteger(i)||i<0||i>15)throw Error("Invalid coloring ID");
 let s=path("M177 224V250L210 267L243 250V224Z");
 s+=path("M166 476L202 483L199 548L166 548Z")+path("M218 483L254 476V548H221Z");
 s+=path("M165 540Q184 551 199 540L203 568Q183 582 154 570Q151 559 165 540Z")+path("M221 540Q236 551 255 540Q269 559 266 570Q237 582 217 568Z");
 s+=path("M138 282Q116 311 98 346L76 373Q70 384 81 388Q95 388 107 373L152 304Z")+path("M282 282Q304 311 322 346L344 373Q350 384 339 388Q325 388 313 373L268 304Z");
 s+=garment(i);
 s+=path("M139 172Q125 106 171 89Q210 66 249 89Q295 106 281 172L277 220Q264 237 245 226H175Q153 237 143 220Z");
 s+=path("M152 150Q168 131 210 132Q252 131 268 150L266 187Q261 230 210 237Q159 230 154 187Z");
 s+=path("M150 157Q140 126 165 105Q210 79 254 105Q280 126 270 157Q251 151 242 125Q220 151 200 142L202 124Q180 152 150 157Z");
 s+=line("M170 176Q182 164 194 176M226 176Q238 164 250 176M205 190Q210 193 215 190M193 207Q210 222 227 207");
 s+=ellipse(172,196,8,4)+ellipse(248,196,8,4)+headdress(i);
 s+=line("M180 249Q210 280 240 249")+motifs[i](210,265);
 const decorations=i===10||i===3?[star,moon]:i===7?[gem,star]:[motifs[i],star];
 s+=decorations[0](68,124)+decorations[1](351,190)+decorations[0](65,460)+decorations[1](354,510);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="640" viewBox="0 0 420 640"><rect width="420" height="640" fill="white"/>${s}</svg>`;
}
export const coloringVectorImage=i=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(coloringSvg(i));
