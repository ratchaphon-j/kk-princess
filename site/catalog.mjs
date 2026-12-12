export const characters = [
  "สโนว์ไวท์","หิมะ","กุหลาบ","ราพันเซล","เงือกน้อย","ดาวทอง","หมวกแดง","ซินเดอเรลล่า","จันทรา","ดอกไม้","ไข่มุก","สายรุ้ง",
].map((name, id) => ({
  id,
  name,
  color: [
    "#a88acb",
    "#e69eb7",
    "#79bccc",
    "#e9bd68",
    "#9cbd94",
    "#b1d1e2",
    "#dc9b75",
    "#ba99cd",
    "#8d9fd3",
    "#ecbaa3",
    "#86bdb0",
    "#c4acd2",
  ][id],
  hair: ["#44334e", "#885137", "#273b56", "#a47746"][id % 4],
}));
export const games = [
  ["memory", "สมบัติจับคู่", "ฝึกความจำ", "✦"],
  ["count", "นับดาวบนฟ้า", "เรียนรู้ตัวเลข", "★"],
  ["math", "ร้านขนมบวกลบ", "คิดคำนวณ", "＋"],
  ["pattern", "สร้อยสายรุ้ง", "รู้จักแบบแผน", "◈"],
  ["odd", "นักสืบดอกไม้", "สังเกตสิ่งรอบตัว", "❀"],
  ["sequence", "ทำนองวิเศษ", "จำลำดับ", "♫"],
  ["order", "บันไดดวงดาว", "เรียงตัวเลข", "↗"],
  ["maze", "ทางกลับปราสาท", "วางแผน", "♜"],
  ["catch", "สวนดาวตก", "ฝึกการตอบสนอง", "☄"],
  ["dress", "ห้องแต่งตัว", "สร้างสรรค์", "♕"],
].map(([id, name, skill, icon]) => ({ id, name, skill, icon }));

const face="data:image/webp;base64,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";
export const wardrobe={
 style:{label:"ทรงผม",values:["หน้าม้า","ผมยาว","ผมเปีย","มวยผม","แกละ"]},
 hair:{label:"สีผม",values:["ดำ","น้ำตาล","ทอง","แดง","ม่วง"]},
 head:{label:"เครื่องประดับหัว",values:["มงกุฎ","โบแดง","ดอกไม้","เทียร่า","ไม่ใส่"]},
 dress:{label:"ชุดเจ้าหญิง",values:["สโนว์ไวท์","หิมะ","กุหลาบ","ราพันเซล","เงือก","ดาวทอง","หมวกแดง","ซินเดอเรลล่า","จันทรา","ดอกไม้","ไข่มุก","สายรุ้ง"]},
 necklace:{label:"สร้อยคอ",values:["หัวใจ","มุก","ดาว","คริสตัล","ไม่ใส่"]},
 shoes:{label:"รองเท้า",values:["ทอง","แดง","ฟ้า","ชมพู","ม่วง"]},
 scene:{label:"ฉากหลัง",values:["สวนดอกไม้","ปราสาท","หิมะ","ใต้ทะเล","ราตรี"]},
 skin:{label:"สีผิว",values:["ตามภาพ","โทนอุ่น","โทนเข้ม","โทนอ่อน"]}
};
export function outfit(c){return {style:0,hair:0,head:c.id===0?1:c.id%4,dress:c.id,necklace:0,shoes:c.id%5,scene:c.id%5,skin:0}}
let counter=0;
export function portrait(c,opts={}){
 const o={...outfit(c),...opts},id="art"+(++counter), hair=["#241c20","#75462e","#d7b16a","#a54b38","#7755a5"][o.hair],skin=["#e7aa7f","#cf9165","#a36b4d","#f3c5a8"][o.skin];
 const [skirt,top,trim]=[["#f5ca55","#263f79","#df344f"],["#9edcf3","#488fb7","#f5fcff"],["#f5a7c2","#a63c79","#fff0f6"],["#c5a7f0","#7753a8","#f0e4ff"],["#72cdbd","#257a83","#b2ebd9"],["#f3d58a","#ac7a2e","#fff2bd"],["#e65b66","#982941","#fce7d8"],["#a6c5f7","#547ec5","#e7f0ff"],["#8495ce","#405187","#fff3b0"],["#b4d59d","#52836b","#ffd6e6"],["#f5efdc","#bf9cb6","#fff"],["#d9b0e8","#6d9acb","#ffdc8c"]][o.dress];
 const sky=["#f7dce8","#ded6f2","#dff2fb","#cdece9","#34466e"][o.scene],ground=["#b8d6a3","#d7c1aa","#f6fcff","#75c5c8","#6776a3"][o.scene],shoe=["#d8a648","#b62849","#73aad8","#e28db7","#9569bb"][o.shoes];
 const scenery=['<g fill="#ed91b4"><circle cx="18" cy="157" r="8"/><circle cx="144" cy="163" r="9"/><circle cx="25" cy="184" r="5"/></g>','<g fill="#e8cce1" stroke="#a48ab7"><path d="M10 155V72H35V155M135 155V63H156V155"/><path d="M7 73L22 48 38 73M131 64L145 40 159 64"/></g>','<g fill="white"><circle cx="18" cy="42" r="3"/><circle cx="142" cy="64" r="4"/><circle cx="23" cy="110" r="4"/><circle cx="145" cy="120" r="3"/></g>','<g fill="none" stroke="#fff" stroke-width="2"><circle cx="21" cy="62" r="7"/><circle cx="146" cy="82" r="5"/><circle cx="27" cy="120" r="5"/></g>','<g fill="#fff3b1"><circle cx="137" cy="37" r="13"/><path d="M20 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>'][o.scene];
 const back=["M52 102Q30 22 83 22Q136 22 114 102Z","M48 157Q25 18 83 19Q143 18 119 157Z","M51 107Q32 18 83 19Q135 20 115 109L128 157 116 165 105 109Z","M48 92Q30 23 82 23Q134 21 119 93Z","M42 125Q15 64 43 52Q43 16 82 20Q125 15 123 52Q148 66 126 125Z"][o.style];
 const head=['<path d="M57 33L52 14 69 23 83 7 97 23 114 14 109 33Z" fill="#dfaf43" stroke="#996a28"/><circle cx="83" cy="23" r="5" fill="#d73359"/>','<path d="M90 26Q61 1 65 30Q67 47 90 29Q119 48 121 28Q125 4 90 26Z" fill="#c92f49" stroke="#8b2038"/><circle cx="90" cy="27" r="5" fill="#ee5f70"/>','<g fill="#f49bc6" stroke="#b95c8c"><circle cx="64" cy="28" r="9"/><circle cx="82" cy="21" r="10"/><circle cx="102" cy="28" r="9"/></g>','<path d="M55 34Q68 10 83 28Q99 10 111 34" stroke="#c1d7e5" stroke-width="6" fill="none"/><path d="M83 13L91 25 83 35 75 25Z" fill="#88d8ef"/>',''][o.head];
 const jewel=['<path d="M83 117q-11-12-11-4t11 12q11-5 11-12t-11 4" fill="#cf3659"/>','<circle cx="83" cy="118" r="5" fill="#fff7e9"/>','<path d="M83 110l3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1z" fill="#ffdb65"/>','<path d="M83 110l7 8-7 10-7-10z" fill="#8cdaf4"/>',''][o.necklace];
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 166 220" role="img" aria-label="'+c.name+'"><defs><clipPath id="'+id+'f"><ellipse cx="83" cy="72" rx="34" ry="37"/></clipPath><linearGradient id="'+id+'d"><stop stop-color="'+trim+'"/><stop offset=".4" stop-color="'+skirt+'"/><stop offset="1" stop-color="'+skirt+'"/></linearGradient><filter id="'+id+'s" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="'+[1,.94,.72,1.05][o.skin]+'"/><feFuncG type="linear" slope="'+[1,.86,.62,1.06][o.skin]+'"/><feFuncB type="linear" slope="'+[1,.78,.55,1.1][o.skin]+'"/></feComponentTransfer></filter></defs><rect width="166" height="220" rx="14" fill="'+sky+'"/><circle cx="83" cy="71" r="52" fill="#fff8db" opacity=".55"/><path d="M0 173Q35 148 83 172Q130 150 166 170V220H0Z" fill="'+ground+'"/>'+scenery+'<ellipse cx="83" cy="209" rx="45" ry="5" fill="#46344c" opacity=".18"/><path d="'+back+'" fill="'+hair+'"/>'+(o.style===3?'<circle cx="83" cy="20" r="18" fill="'+hair+'"/>':'')+'<path d="M69 188V202M97 188V202" stroke="'+skin+'" stroke-width="13" stroke-linecap="round"/><path d="M60 201q-8 9 8 9h10v-9M90 201v9h10q16 0 8-9" fill="'+shoe+'" stroke="#846440"/><path d="M58 116L37 151M108 116L129 151" stroke="'+skin+'" stroke-width="13" stroke-linecap="round"/><path d="M75 98H91V117H75Z" fill="'+skin+'"/><path d="M57 112Q83 104 109 112L101 137Q125 153 148 194Q83 209 18 194Q41 153 65 137Z" fill="url(#'+id+'d)" stroke="'+top+'"/><path d="M64 137L57 112Q83 105 109 112L102 137 83 146Z" fill="'+top+'"/><path d="M62 112Q44 100 42 123Q46 139 64 126M104 112Q122 100 124 123Q120 139 102 126" fill="'+top+'" stroke="'+trim+'" stroke-width="3"/><path d="M67 141Q48 165 41 199M80 146L72 205M99 141Q120 164 128 199M20 191Q83 209 146 191" stroke="'+trim+'" stroke-width="3" fill="none"/>'+(o.necklace!==4?'<path d="M68 109Q83 126 98 109" stroke="#e7bc69" stroke-width="2" fill="none"/>':'')+jewel+'<image href="'+face+'" x="47" y="34" width="72" height="77" preserveAspectRatio="none" clip-path="url(#'+id+'f)" filter="url(#'+id+'s)"/><path d="M47 65Q40 35 65 29Q96 16 117 40L120 67 111 61 108 44 103 55 96 41 92 55 84 40 78 56 73 44 66 57 60 46 54 65Z" fill="'+hair+'"/><path d="M55 43Q73 25 104 39" fill="none" stroke="#fff" opacity=".19" stroke-width="2"/>'+head+'</svg>';
}
export function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
export function question(mode, round = 0, random = Math.random) {
  const n = () => 1 + Math.floor(random() * 5);
  let answer, prompt, choices;
  if (mode === "count") {
    answer = n();
    prompt = "★ ".repeat(answer);
    choices = [answer, answer === 5 ? 3 : answer + 1, answer === 1 ? 3 : answer - 1];
  } else if (mode === "math") {
    const a = 1 + Math.floor(random()*3), b = 1 + Math.floor(random()*2);
    answer = round % 2 ? Math.abs(a - b) : a + b;
    prompt =
      round % 2
        ? Math.max(a, b) + " − " + Math.min(a, b) + " = ?"
        : a + " + " + b + " = ?";
    choices = [answer, answer + 1, answer === 0 ? 2 : answer - 1];
  } else {
    const s = ["🌸", "💎", "🌙"],
      len = 2;
    answer = s[4 % len];
    prompt = Array.from({ length: 4 }, (_, i) => s[i % len]).join("  ") + "  ?";
    choices = [...s];
  }
  return { answer, prompt, choices: shuffle(choices) };
}
export const maze = ["#####","#S..#","###.#","#..G#","#####"];
export function move(p, dx, dy) {
  const x = p.x + dx,
    y = p.y + dy;
  return maze[y]?.[x] && maze[y][x] !== "#" ? { x, y } : p;
}
