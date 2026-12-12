import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
test("publish artifact contains only reviewed static files and no remote services or secrets", async () => {
  const files = await readdir("site");
  assert.deepEqual(files.sort(), [
    "app.mjs",
    "art.mjs",
    "assets-pack.mjs",
    "catalog.mjs",
    "coloring.mjs",
    "index.html",
    "style.css",
  ]);
  for (const file of files) {
    const text = await readFile("site/" + file, "utf8");
    assert.doesNotMatch(
      text,
      /AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[0-9A-Za-z]{20,}|-----BEGIN .*PRIVATE KEY-----|firebase|google-analytics|<img[^>]+https:/i,
    );
  }
});
