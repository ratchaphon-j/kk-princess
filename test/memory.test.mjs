import { test } from "node:test";
import assert from "node:assert/strict";
import { makeDeck, start, flip, conceal, completed } from "../src/memory.mjs";
test("shuffle creates two of each identity without mutating input", () => {
  const ids = ["a", "b", "c"];
  const deck = makeDeck(ids, () => 0.25);
  assert.deepEqual(deck.slice().sort(), ["a", "a", "b", "b", "c", "c"]);
  assert.deepEqual(ids, ["a", "b", "c"]);
});
test("rejects invalid decks", () => {
  assert.throws(() => makeDeck(["a", "a"]));
  assert.throws(() => start(["a", "b"]));
});
test("mismatch blocks a third flip until conceal", () => {
  let s = start(["a", "b", "a", "b"]);
  s = flip(flip(s, 0), 1);
  assert.equal(s.moves, 1);
  assert.equal(flip(s, 2), s);
  s = conceal(s);
  assert.deepEqual(s.open, []);
  assert.deepEqual(s.matched, []);
});
test("matches, repeated clicks, and completion", () => {
  let s = start(["a", "b", "a", "b"]);
  s = flip(s, 0);
  assert.equal(flip(s, 0), s);
  s = flip(s, 2);
  assert.deepEqual(s.matched, [0, 2]);
  assert.equal(flip(s, 2), s);
  assert.equal(completed(s), false);
  s = flip(flip(s, 1), 3);
  assert.equal(completed(s), true);
  assert.equal(s.moves, 2);
});
test("invalid indexes are ignored", () => {
  const s = start(["a", "a"]);
  for (const i of [-1, 2, NaN, 0.1]) assert.equal(flip(s, i), s);
});
