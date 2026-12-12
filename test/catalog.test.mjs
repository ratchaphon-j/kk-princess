import { test } from "node:test";
import assert from "node:assert/strict";
import {
  characters,
  games,
  question,
  move,
  maze,
  portrait,
  shuffle, wardrobe, outfit,
} from "../site/catalog.mjs";
test("catalog has 12 unique characters and 10 unique games", () => {
  assert.equal(new Set(characters.map((c) => c.name)).size, 12);
  assert.equal(new Set(games.map((g) => g.id)).size, 10);
  characters.forEach((c) => assert.ok(portrait(c).includes("<svg")));
});
test("questions contain exactly one correct answer, including zero subtraction", () => {
  for (const mode of ["count", "math", "pattern"])
    for (let r = 0; r < 20; r++) {
      const q = question(mode, r, () => 0.5);
      assert.equal(q.choices.filter((v) => v === q.answer).length, 1);
      assert.equal(new Set(q.choices).size, 3);
    }
  assert.equal(question("math", 1, () => 0).answer, 0);
});
test("maze is reachable and walls block movement", () => {
  let p = { x: 1, y: 1 };
  assert.equal(move(p, -1, 0), p);
  const path = [[1,0],[1,0],[0,1],[0,1]];
  for (const d of path) p = move(p, ...d);
  assert.equal(maze[p.y][p.x], "G");
});
test("shuffle preserves items and source", () => {
  const a = [1, 2, 3, 4];
  assert.deepEqual(shuffle(a).sort(), a);
  assert.deepEqual(a, [1, 2, 3, 4]);
});

test("all wardrobe choices render",()=>{assert.equal(Object.keys(wardrobe).length,8);for(const [k,g] of Object.entries(wardrobe))for(let i=0;i<g.values.length;i++){const s=portrait(characters[0],{...outfit(characters[0]),[k]:i});assert.match(s,/data-layer="face"/);assert.doesNotMatch(s,/<image\b|data:image/);assert.doesNotMatch(s,/undefined/)}});