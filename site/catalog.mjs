export const characters = [
  "ลูน่า",
  "โรซี่",
  "มารีน",
  "ซันนี่",
  "ไอวี่",
  "สโนว์",
  "แอมเบอร์",
  "ไวโอเล็ต",
  "สเตลล่า",
  "พีช",
  "เจด",
  "เพิร์ล",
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
export function portrait(c, flower = false) {
  return (
    '<svg viewBox="0 0 160 190" role="img" aria-label="เจ้าหญิง' +
    c.name +
    '"><ellipse cx="80" cy="178" rx="54" ry="8" fill="#332847" opacity=".1"/><path d="M40 91Q19 12 80 20Q143 12 120 107Z" fill="' +
    c.hair +
    '"/><path d="M65 101L95 101 135 176Q80 192 25 176Z" fill="' +
    c.color +
    '"/><path d="M69 106L80 150 91 106" fill="white" opacity=".4"/><path d="M52 119L32 145M108 119L128 145" stroke="#eac0a2" stroke-width="12" stroke-linecap="round"/><rect x="69" y="84" width="22" height="25" rx="9" fill="#eac0a2"/><ellipse cx="80" cy="65" rx="34" ry="38" fill="#f4cfb1"/><path d="M43 64Q38 21 80 24Q119 20 118 59Q88 57 72 38Q68 60 43 64" fill="' +
    c.hair +
    '"/><g fill="#352d40"><circle cx="67" cy="68" r="3"/><circle cx="93" cy="68" r="3"/></g><path d="M73 83Q80 89 87 83" fill="none" stroke="#a9616a" stroke-width="2.5" stroke-linecap="round"/><g fill="#e8a1a4" opacity=".5"><ellipse cx="58" cy="79" rx="7" ry="4"/><ellipse cx="102" cy="79" rx="7" ry="4"/></g>' +
    (flower
      ? '<g fill="#f5a7c5"><circle cx="54" cy="35" r="10"/><circle cx="105" cy="35" r="10"/></g>'
      : '<path d="M58 29L54 10 70 19 80 4 90 19 106 10 102 29Z" fill="#edc56f"/><circle cx="80" cy="20" r="4" fill="#fff5d7"/>') +
    "</svg>"
  );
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
  const n = () => 1 + Math.floor(random() * 8);
  let answer, prompt, choices;
  if (mode === "count") {
    answer = n();
    prompt = "★ ".repeat(answer);
    choices = [answer, answer + 1, answer + 2, answer - 1];
  } else if (mode === "math") {
    const a = n(),
      b = n();
    answer = round % 2 ? Math.abs(a - b) : a + b;
    prompt =
      round % 2
        ? Math.max(a, b) + " − " + Math.min(a, b) + " = ?"
        : a + " + " + b + " = ?";
    choices = [answer, answer + 1, answer + 2, answer + 3];
  } else {
    const s = ["🌸", "💎", "🌙"],
      len = 2 + (round % 2);
    answer = s[5 % len];
    prompt = Array.from({ length: 5 }, (_, i) => s[i % len]).join("  ") + "  ?";
    choices = [...s, "⭐"];
  }
  return { answer, prompt, choices: shuffle(choices) };
}
export const maze = [
  "#######",
  "#S#...#",
  "#.#.#.#",
  "#...#.#",
  "###.#.#",
  "#...#G#",
  "#######",
];
export function move(p, dx, dy) {
  const x = p.x + dx,
    y = p.y + dy;
  return maze[y]?.[x] && maze[y][x] !== "#" ? { x, y } : p;
}
