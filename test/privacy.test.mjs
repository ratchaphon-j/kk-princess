import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import {assets} from "../site/assets-pack.mjs";
const forbidden=/AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[0-9A-Za-z]{20,}|-----BEGIN .*PRIVATE KEY-----|firebase|google-analytics|<img[^>]+https:/i;
function reviewSource(source, isAssetPack=false, expected=Object.keys(assets).length) {
  if(isAssetPack){
    let count=0;
    source=source.replace(/data:image\/webp;base64,([A-Za-z0-9+/]+={0,2})(?=["'])/g,(uri,b64)=>{
      const bytes=Buffer.from(b64,"base64");
      assert.equal(bytes.subarray(0,4).toString(),"RIFF");
      assert.equal(bytes.subarray(8,12).toString(),"WEBP");
      assert.equal(bytes.readUInt32LE(4)+8,bytes.length);
      count++;
      return "verified-webp-image";
    });
    assert.equal(count,expected);
  }
  assert.doesNotMatch(source,forbidden);
}
test("publish artifact contains only reviewed static files and no remote services or secrets", async () => {
  const files = await readdir("site");
  assert.deepEqual(files.sort(), [
    "app.mjs","art.mjs","assets-pack.mjs","catalog.mjs","coloring-art.mjs","coloring.mjs","index.html","reference-assets.mjs","reference-scenes.mjs","style.css","visual-qa.html","wardrobe-vector.mjs",
  ]);
  for (const file of files) reviewSource(await readFile("site/"+file,"utf8"),file==="assets-pack.mjs"||file==="reference-assets.mjs"||file==="reference-scenes.mjs",file==="reference-assets.mjs"?48:file==="reference-scenes.mjs"?16:Object.keys(assets).length);
});
test("privacy check still rejects credentials outside image payloads and invalid image payloads",()=>{
  assert.throws(()=>reviewSource("const credential = 'ghp_"+"a".repeat(36)+"';"));
  assert.throws(()=>reviewSource('const a="data:image/webp;base64,QUJDRA=="',true));
});
