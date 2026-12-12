import { drawPortrait } from "./art.mjs";
export const characters = [
  "คลาสสิก","กุหลาบ","ลาเวนเดอร์","หิมะ","สวนดอกไม้","ทอง","เวทมนตร์","พาสเทล","จันทรา","มรกต","อัญมณี","สายรุ้ง",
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

export const wardrobe={
 style:{label:"ทรงผม",values:["หน้าม้า","มวยผม","แกละ","ผมเปีย","ผมลอน"]},
 hair:{label:"สีผม",values:["ดำ","น้ำตาล","ทอง","แดง","ม่วง"]},
 head:{label:"เครื่องประดับหัว",values:["มงกุฎ","โบแดง","ดอกไม้","หมวก","หูกระต่าย","ไม่ใส่"]},
 dress:{label:"ชุดเจ้าหญิง",values:["คลาสสิก","กุหลาบ","ลาเวนเดอร์","หิมะ","สวนดอกไม้","ทอง","เวทมนตร์","พาสเทล","จันทรา","มรกต","อัญมณี","สายรุ้ง"]},
 necklace:{label:"สร้อยคอ",values:["มุก","หัวใจ","คริสตัล","ผีเสื้อ","ไม่ใส่"]},
 shoes:{label:"รองเท้า",values:["แดง","ทอง","ชมพู","ขาว","น้ำเงิน"]},
 scene:{label:"ฉากหลัง",values:["ระเบียงปราสาท","ห้องบอลรูม","ป่าวิเศษ","สวนดอกไม้","ราตรี"]},
 skin:{label:"สีผิว",values:["ตามภาพ","โทนอุ่น","โทนเข้ม","โทนอ่อน"]}
};
export function outfit(c){return {style:0,hair:0,head:c.id===0?1:c.id%4,dress:c.id,necklace:1,shoes:c.id%5,scene:c.id%5,skin:0}}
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
