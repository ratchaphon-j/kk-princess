import { drawPortrait } from "./art.mjs?v=3.4";
export const characters = ["คลาสสิก","กุหลาบ","ลาเวนเดอร์","หิมะ","สวนดอกไม้","ทอง","มรกต","ทะเล","สายรุ้ง","อัญมณี","จันทรา","พาสเทล","คิงคองในป่าใหญ่","ดรัมเมเยอร์กีฬาสี","ซานต้าครอส","ชุดไทยลอยกระทง"].map((name,id)=>({id,name,color:"#a88acb",hair:"#44334e"}));
export const games = [
  ["memory", "สมบัติจับคู่", "ฝึกความจำ", "✦"],
  ["count", "นับดาวบนฟ้า", "เรียนรู้ตัวเลข", "★"],
  ["math", "ร้านขนมนับรวม", "คิดคำนวณ", "＋"],
  ["pattern", "สร้อยสายรุ้ง", "รู้จักแบบแผน", "◈"],
  ["odd", "นักสืบดอกไม้", "สังเกตสิ่งรอบตัว", "❀"],
  ["sequence", "ทำนองวิเศษ", "จำลำดับ", "♫"],
  ["order", "บันไดดวงดาว", "เรียงตัวเลข", "↗"],
  ["color", "สมุดระบายสีเจ้าหญิง", "ศิลปะและจินตนาการ", "✿"],
  ["catch", "สวนดาวตก", "ฝึกการตอบสนอง", "☄"],
  ["dress", "ห้องแต่งตัว", "สร้างสรรค์", "♕"],
].map(([id, name, skill, icon]) => ({ id, name, skill, icon }));

export const wardrobe={
 style:{label:"ทรงผม",values:["หน้าม้า","มวยผม","แกละ","ผมเปีย","ผมลอน"]},
 hair:{label:"สีผม",values:["ดำ","น้ำตาล","ทอง","แดง","ม่วง"]},
 head:{label:"เครื่องประดับหัว",values:["มงกุฎ","โบแดง","ดอกไม้","หมวก","หูกระต่าย","ไม่ใส่","หมวกคิงคอง","หมวกดรัมเมเยอร์","หมวกซานต้า","ดอกไม้ไทย","มงกุฎลาเวนเดอร์","มงกุฎหิมะ","มงกุฎมรกต","โบพาสเทล","มงกุฎจันทรา","มงกุฎอัญมณี","มงกุฎทะเล","โบสายรุ้ง"]},
 dress:{label:"ชุดเจ้าหญิงและแฟนซี",values:characters.map(c=>c.name)},
 necklace:{label:"สร้อยคอ",values:["มุก","หัวใจ","คริสตัล","ผีเสื้อ","ไม่ใส่"]},
 shoes:{label:"รองเท้า",values:["แดง","ทอง","ชมพู","ขาว","น้ำเงิน","บูทคิงคอง","บูทดรัมเมเยอร์","รองเท้าซานต้า","รองเท้าไทย"]},
 scene:{label:"ฉากหลัง",values:["ระเบียงปราสาท","ห้องบอลรูม","โลกใต้ทะเล","สวนดอกไม้","ราตรี","ป่าใหญ่","สนามกีฬาสี","คริสต์มาส","ลอยกระทง","สวนกุหลาบ","ทุ่งลาเวนเดอร์","ปราสาทหิมะ","พระราชวังทอง","ป่ามรกต","สายรุ้ง","ถ้ำอัญมณี","ปราสาทพาสเทล"]},
 skin:{label:"สีผิว",values:["ตามภาพ","โทนอุ่น","โทนเข้ม","โทนอ่อน"]}
};
// Explicit theme presets; indexes refer to existing wardrobe assets.
// Keep IDs stable for saved selections and existing tests.
export const themePresets = [
 [1,1,0,1], [2,1,2,9], [10,2,2,10], [11,2,3,11],
 [2,3,2,3], [0,1,1,12], [12,0,1,13], [16,2,4,2],
 [17,3,2,14], [15,1,0,15], [14,2,4,4], [13,0,3,16],
 [6,4,5,5], [7,2,6,6], [8,4,7,7], [9,1,8,8],
];
export function outfit(c){const i=c.id;const [head,necklace,shoes,scene]=themePresets[i];return {style:0,hair:0,head,dress:i,necklace,shoes,scene,skin:0}}
export function portrait(c,opts={}) { return drawPortrait(c,{...outfit(c),...opts}); }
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
    answer = a + b;
    prompt = a + " + " + b + " = ?";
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
