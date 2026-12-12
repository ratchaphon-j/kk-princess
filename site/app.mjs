import {mountColoring} from "./coloring.mjs?v=3.1";
import { symbol, gameIllustration, heroIllustration, expression } from "./art.mjs?v=3.1";
import {
  characters,
  games,
  portrait,
  shuffle,
  question,
  maze,
  move, wardrobe, outfit,
} from "./catalog.mjs?v=3.1";
import { makeDeck, start, flip, conceal, completed } from "./memory.mjs";
const $ = (s) => document.querySelector(s),
  board = $("#board"),
  dialog = $("#play");
let selected = 0,
  total = 0,
  sound = false,
  audio,
  mode,
  round = 0,
  timers = [],
  state,
  locked = false,
  won = false,
  pos,
  sequence,
  inputIndex = 0,
  dressState, dressHistory=[], dressCategory = 'dress';
try {
  total = Math.min(
    999999,
    Math.max(0, parseInt(localStorage.getItem("kk-stars")) || 0),
  );
} catch {}
function save() {
  $("#stars").textContent = total;
  try {
    localStorage.setItem("kk-stars", String(total));
  } catch {}
}
save();
function tone(ok = true) {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume();
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.connect(g);
    g.connect(audio.destination);
    o.frequency.value = ok ? 660 : 260;
    g.gain.setValueAtTime(0.06, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
    o.start();
    o.stop(audio.currentTime + 0.25);
  } catch {}
}
function later(fn, ms) {
  timers.push(setTimeout(fn, ms));
}
function cancel() {
  timers.forEach(clearTimeout);
  timers = [];
}
function say(t) {
  $("#status").textContent = t;
}
function button(label, fn, cls = "choice") {
  const b = document.createElement("button");
  b.className = cls;
  b.textContent = label;
  b.onclick = fn;
  return b;
}
function select(id) {
  selected = id;
  $("#hero-princess").innerHTML = id===0 ? heroIllustration() : portrait(characters[id]);
  $("#selected-name").textContent = "เจ้าหญิง" + characters[id].name;
  [...$("#characters").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === id)),
  );
}
characters.forEach((c) => {
  const b = button("", () => select(c.id), "character");
  b.innerHTML = portrait(c) + "<strong>" + c.name + "</strong>";
  b.setAttribute("aria-label", "เลือกเจ้าหญิง" + c.name);
  $("#characters").append(b);
});
select(0);
$("#dress-shortcut").onclick=()=>open("dress");
$("#color-shortcut").onclick=()=>open("color");
const nick=$("#nickname");try{nick.value=localStorage.getItem("kk-nickname")||""}catch{}function greet(){$("#greeting").textContent=nick.value.trim()?"สวัสดี "+nick.value.trim():"สวัสดี เจ้าหญิงน้อย";}nick.oninput=()=>{try{localStorage.setItem("kk-nickname",nick.value.trim())}catch{}greet()};greet();
games.forEach((g, i) => {
  const b = button("", () => open(g.id), "game-card");
  b.innerHTML =
    '<div class="game-art art-' +
    i +
    '">' + gameIllustration(g.id) + '<small>' +
    String(i + 1).padStart(2, "0") +
    '</small></div><div class="game-copy"><small>' +
    g.skill +
    "</small><h3>" +
    g.name +
    '</h3><span class="arrow">↗</span></div>';
  b.dataset.game=g.id; $("#game-list").append(b);
});
$("#sound").onclick = () => {
  sound = !sound;
  $("#sound").textContent = sound ? "♫ ปิดเสียง" : "♫ เปิดเสียง";
  $("#sound").setAttribute("aria-pressed", String(sound));
  tone();
};
$("#clear-data").onclick = () => {
  if (confirm("ล้างดาวสะสมบนอุปกรณ์นี้ทั้งหมด?")) {
    total = 0;
    save();
  }
};
function finish() {
  if (won) return;
  won = true;
  cancel();
  total += 5;
  save();
  tone();
  say("ยอดเยี่ยม! ได้รับ 5 ดาว ★ เล่นอีกครั้งหรือเลือกการผจญภัยใหม่ได้เลย");
  const reward=document.createElement("div");reward.className="reward-picture";reward.innerHTML=expression(7);board.append(reward);
  board.append(button("เล่นอีกครั้ง ↻", reset, "primary replay"));
}
const help = {
  memory: "เปิดไพ่สองใบเพื่อค้นหาคู่ที่เหมือนกันให้ครบ",
  count: "นับดาว แล้วเลือกจำนวนที่ถูกต้อง",
  math: "ช่วยเจ้าหญิงคิดคำตอบให้ร้านขนม",
  pattern: "เลือกสิ่งที่จะมาต่อในลำดับ",
  odd: "แตะดอกไม้ที่แตกต่างจากเพื่อน",
  sequence: "ดูแสงให้จบ แล้วแตะตามลำดับ",
  order: "แตะตัวเลขจากน้อยไปมาก",
  color: "เลือกภาพและสี แล้วแตะเติมสีหรือใช้พู่กัน ระบายได้ตามใจ",
  catch: "แตะดาวให้ครบ 5 ดวง ไม่จำกัดเวลา",
  dress: "เลือกชุดแล้วหมวก รองเท้า และฉากจะเข้าชุดกัน เปลี่ยนแยกได้ทั้ง 8 หมวด",
};
function open(id) {
  mode = id;
  $("#play-title").textContent = games.find((g) => g.id === id).name;
  $("#help").textContent = help[id];
  dialog.classList.toggle("wide-dress",id==="dress"||id==="color"); dialog.showModal();
  reset();
}
function reset() {
  cancel();
  round = 0;
  won = false;
  locked = false;
  inputIndex = 0;
  board.className = "";
  say("พร้อมแล้ว มาเล่นด้วยกัน!");
  render();
}
$("#restart").onclick = reset;
$("#close").onclick = () => dialog.close();
dialog.addEventListener("close", () => {
  cancel();
  locked = true;
});
function advance() {
  tone();
  round++;
  if (round === 3) finish();
  else {
    say("ถูกต้อง! เก่งมากเลย");
    render();
  }
}
function answer(ok) {
  if (won || locked) return;
  if (ok) advance();
  else {
    tone(false);
    say("ใกล้แล้ว ลองอีกครั้งได้นะ");
  }
}
function render() {
  board.replaceChildren();
  $("#progress").textContent =
    characters[selected].name + " · " + Math.min(round + 1, 3) + " / 3";
  if (["count", "math", "pattern"].includes(mode)) {
    const q = question(mode, round),
      p = document.createElement("div");
    p.className = "question";
    p.textContent = q.prompt;
    const tokens={"★":"star","🌸":"pink","💎":"gem","🌙":"moon"};
    if(mode==="count"||mode==="pattern"){p.classList.add("picture-question");p.setAttribute("aria-label",q.prompt);p.innerHTML=Array.from(q.prompt).map(t=>tokens[t]?'<span class="picture-token">'+symbol(tokens[t])+'<span class="sr-only">'+t+'</span></span>':t==="?"?'<span class="missing-token">?</span>':"").join("");}
    if(mode==="math"){const nums=q.prompt.match(/\d+/g);const vis=document.createElement("div");vis.className="math-visual picture-question";vis.innerHTML=symbol("apple").repeat(Number(nums[0]))+(q.prompt.includes("−")?" − ":" + ")+symbol("apple").repeat(Number(nums[1]));board.append(vis);}
    board.append(p);
    const opts = document.createElement("div");
    opts.className = "options";
    q.choices.forEach(v=>{const b=button(String(v),()=>answer(v===q.answer));if(tokens[v]){b.setAttribute("aria-label",String(v));b.innerHTML=symbol(tokens[v])}opts.append(b)});
    board.append(opts);
  }
  if (mode === "memory") {
    state = start(makeDeck(shuffle(characters.map((c) => c.id)).slice(0, 2)));
    memory();
  }
  if (mode === "odd") {
    board.className = "flower-grid";
    const odd = Math.floor(Math.random() * 4);
    for (let i = 0; i < 4; i++) {
      const b = button(i === odd ? "🌼" : "🌸", () => answer(i === odd));
      b.setAttribute("aria-label", i === odd ? "ดอกไม้สีเหลือง" : "ดอกไม้สีชมพู"); b.innerHTML=symbol(i===odd?"yellow":"pink");
      board.append(b);
    }
  }
  if (mode === "order") {
    inputIndex = 1;
    board.className = "flower-grid";
    shuffle([1, 2, 3, 4, 5]).forEach((n) => {
      const b = button(String(n), () => {
        if (won) return;
        if (n === inputIndex) {
          tone();
          b.disabled = true;
          inputIndex++;
          say("ต่อไปเลข " + inputIndex);
          if (inputIndex === 6) finish();
        } else {
          say("ลองเลขที่น้อยที่สุดที่เหลืออยู่นะ");
          tone(false);
        }
      });
      board.append(b);
    });
    $("#progress").textContent = "เรียงตัวเลข 1 ถึง 5";
  }
  if (mode === "sequence") {
    sequence = Array.from({ length: 2 }, () =>
      Math.floor(Math.random() * 4),
    );
    inputIndex = 0;
    board.className = "sequence";
    ["#b495da", "#e5b85d", "#7db9b1", "#e5a0b6"].forEach((c, i) => {
      const b = button(["ม่วง", "เหลือง", "เขียว", "ชมพู"][i], () => {
        if (locked || won) return;
        if (i === sequence[inputIndex]) {
          tone();
          inputIndex++;
          if (inputIndex === sequence.length) advance();
        } else {
          tone(false);
          inputIndex = 0;
          showSequence();
        }
      });
      b.style.background = c; b.classList.add("music-pad"); b.innerHTML=symbol("music")+"<span>"+b.textContent+"</span>";
      board.append(b);
    });
    board.append(
      button(
        "ดูลำดับอีกครั้ง",
        () => {
          if (!locked && !won) {
            inputIndex = 0;
            showSequence();
          }
        },
        "secondary",
      ),
    );
    showSequence();
  }
  if (mode === "color") { $("#progress").textContent="ระบายสีได้ 16 ภาพ · 24 สี"; mountColoring(board,characters,selected,{say,onSave:()=>{if(!won){won=true;total+=5;save();tone()}}}); }
  if (mode === "catch") {
    inputIndex = 0;
    board.className = "catch-board";
    $("#progress").textContent = "เก็บดาว 0 / 5";
    const star = button(
      "★",
      () => {
        if (won) return;
        tone();
        inputIndex++;
        $("#progress").textContent = "เก็บดาว " + inputIndex + " / 5";
        if (inputIndex === 5) {
          star.remove();
          finish();
        } else locate();
      },
      "falling-star",
    );
    star.setAttribute("aria-label", "เก็บดาว"); star.innerHTML=symbol("star");
    const locate = () => {
      star.style.left = 8 + Math.random() * 65 + "%";
      star.style.top = 8 + Math.random() * 60 + "%";
    };
    board.append(star);
    locate();
  }
  if (mode === "dress") {
    dressHistory=[]; dressState = outfit(characters[selected]);
    dressCategory = 'dress';
    drawDress();
    $("#progress").textContent = "สร้างสรรค์สไตล์ของตัวเอง";
  }
}
function memory() {
  board.className = "memory";
  board.replaceChildren();
  state.deck.forEach((id, i) => {
    const visible = state.open.includes(i) || state.matched.includes(i);
    const b = button(
      "",
      () => {
        if (locked || won) return;
        const before = state;
        state = flip(state, i);
        if (state === before) return;
        tone();
        memory();
        if (completed(state)) finish();
        else if (state.open.length === 2) {
          locked = true;
          later(() => {
            state = conceal(state);
            locked = false;
            memory();
          }, 800);
        }
      },
      "memory-card" + (visible ? " revealed" : ""),
    );
    b.innerHTML = visible ? portrait(characters[id])+"<small>"+characters[id].name+"</small>" : symbol("memory");
    b.setAttribute(
      "aria-label",
      "ไพ่ " + (i + 1) + (visible ? " " + characters[id].name : ""),
    );
    b.disabled = visible;
    board.append(b);
  });
  $("#progress").textContent =
    state.matched.length / 2 + " / " + state.deck.length/2 + " คู่ · " + state.moves + " ครั้ง";
}
function showSequence() {
  locked = true;
  say("ดูแสง แล้วจำลำดับไว้นะ");
  sequence.forEach((v, i) => {
    later(
      () => {
        board.children[v]?.classList.add("lit");
        tone();
      },
      600 + i * 750,
    );
    later(() => board.children[v]?.classList.remove("lit"), 1100 + i * 750);
  });
  later(
    () => {
      locked = false;
      say("ตาหนูแล้ว! แตะตามลำดับ");
    },
    600 + sequence.length * 750,
  );
}
function step(dx, dy) {
  if (won || mode !== "maze") return;
  pos = move(pos, dx, dy);
  drawMaze();
  if (maze[pos.y][pos.x] === "G") finish();
}
function drawMaze() {
  board.replaceChildren();
  const grid = document.createElement("div");
  grid.className = "maze";
  maze.forEach((row, y) =>
    [...row].forEach((cell, x) => {
      const s = document.createElement("span");
      s.className = cell === "#" ? "wall" : "path";
      s.innerHTML = pos.x===x&&pos.y===y?portrait(characters[selected]):cell==="G"?symbol("castle"):cell==="#"?symbol("pink"):"";
      grid.append(s);
    }),
  );
  grid.setAttribute(
    "aria-label",
    "เจ้าหญิงแถว " + pos.y + " คอลัมน์ " + pos.x + " ปราสาทแถว 3 คอลัมน์ 3",
  );
  board.append(grid);
  const controls = document.createElement("div");
  controls.className = "directions";
  [
    ["←", -1, 0],
    ["↑", 0, -1],
    ["↓", 0, 1],
    ["→", 1, 0],
  ].forEach(([t, x, y]) => controls.append(button(t, () => step(x, y))));
  board.append(controls);
}
document.addEventListener("keydown", (e) => {
  if (!dialog.open || mode !== "maze") return;
  const d = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[e.key];
  if (d) {
    e.preventDefault();
    step(...d);
  }
});

function drawDress(){
 board.className="dress-studio";board.replaceChildren();
 const preview=document.createElement("div");preview.className="dress-preview";preview.innerHTML=portrait(characters[selected],dressState);
 const panel=document.createElement("div");panel.className="wardrobe";
 const tabs=document.createElement("div");tabs.className="wardrobe-tabs";
 for(const [key,group] of Object.entries(wardrobe)){const b=button(group.label,()=>{dressCategory=key;drawDress()},"wardrobe-tab");b.setAttribute("aria-pressed",String(dressCategory===key));tabs.append(b)}
 panel.append(tabs);
 const options=document.createElement("div");options.className="wardrobe-options";
 wardrobe[dressCategory].values.forEach((name,i)=>{const b=button("",()=>{if(dressState[dressCategory]!==i){dressHistory.push({...dressState});dressState={...dressState,[dressCategory]:i};if(dressCategory==="dress"){const fit=outfit(characters[i]);Object.assign(dressState,{head:fit.head,shoes:fit.shoes,scene:fit.scene,necklace:fit.necklace})}drawDress()}},"wardrobe-option");b.setAttribute("aria-label",name);b.setAttribute("aria-pressed",String(dressState[dressCategory]===i));const next={...dressState,[dressCategory]:i};if(dressCategory==="dress"){const fit=outfit(characters[i]);Object.assign(next,{head:fit.head,shoes:fit.shoes,scene:fit.scene,necklace:fit.necklace});}b.innerHTML=portrait(characters[selected],next)+"<span>"+name+"</span>";options.append(b)});
 panel.append(options);
 const actions=document.createElement("div");actions.className="dress-actions";
 const undo=button("ย้อนกลับ",()=>{if(dressHistory.length){dressState=dressHistory.pop();drawDress()}});undo.disabled=!dressHistory.length;actions.append(undo,button("สุ่มชุดวิเศษ",()=>{dressHistory.push({...dressState});const id=Math.floor(Math.random()*characters.length);dressState=outfit(characters[id]);dressState.style=Math.floor(Math.random()*wardrobe.style.values.length);dressState.hair=Math.floor(Math.random()*wardrobe.hair.values.length);drawDress()}),button("บันทึกชุดสวย",()=>{const url=URL.createObjectURL(new Blob([portrait(characters[selected],dressState)],{type:"image/svg+xml"}));const a=document.createElement("a");a.href=url;a.download="kk-princess-style.svg";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);say("สวยมาก! บันทึกชุดแล้ว");if(!won){won=true;total+=5;save();tone()}},"primary"));panel.append(actions);board.append(preview,panel);
}
