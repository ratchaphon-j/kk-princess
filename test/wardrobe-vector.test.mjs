import {test} from "node:test";
import assert from "node:assert/strict";
import {characters,outfit,wardrobe,games,portrait} from "../site/catalog.mjs";
import {referenceScenes} from "../site/reference-scenes.mjs";
import {referenceDresses,referenceColoring,referenceLooks} from "../site/reference-assets.mjs";
import {coloringImage} from "../site/art.mjs";
import {palette} from "../site/coloring.mjs";
test("V3.3: 64 unique approved-reference and garment assets",()=>{
 assert.equal(characters.length,16);assert.equal(games.length,10);assert.equal(palette.length,24);
 for(const list of [referenceDresses,referenceColoring,referenceLooks,referenceScenes]){
 assert.equal(list.length,16);assert.equal(new Set(list).size,16);
 for(const value of list){assert.match(value,/^data:image\/webp;base64,/);const b=Buffer.from(value.split(",")[1],"base64");assert.equal(b.subarray(0,4).toString(),"RIFF");assert.equal(b.subarray(8,12).toString(),"WEBP");assert.equal(b.readUInt32LE(4)+8,b.length)}
 }
 for(const c of characters){const s=portrait(c);assert.match(s,/viewBox="0 0 420 640"/);assert.match(s,/kk-body-33/);assert.match(s,/height="205"/);assert.equal((s.match(/data-layer=/g)||[]).length,9);assert.ok(s.includes(referenceDresses[c.id]));assert.ok(s.includes(referenceScenes[c.id]));const line=decodeURIComponent(coloringImage(c.id));assert.match(line,/data-art="original-vector"/);assert.doesNotMatch(line,/<image|data:image\/webp/);assert.ok((line.match(/<path /g)||[]).length>25);}
});
test("independent wardrobe variants remain distinct; no missing layers",()=>{
 const o=outfit(characters[0]);
 for(const [key,group] of Object.entries(wardrobe)){const v=group.values.map((_,i)=>portrait(characters[0],{...o,[key]:i}).replace(/kk\d+-kk-/g,"kk-"));assert.equal(new Set(v).size,v.length,key);}
 for(const c of characters)for(let style=0;style<5;style++)for(let h=0;h<18;h++){const s=portrait(c,{...outfit(c),style,head:h});assert.doesNotMatch(s.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,''),/undefined|NaN/);}
});

test("V3.4 clip IDs are isolated and variant headpieces are not hue filters",()=>{const one=portrait(characters[0]),two=portrait(characters[0]);const ids=s=>[...s.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids(one).filter(x=>ids(two).includes(x)).length,0);for(let h=10;h<18;h++){const s=portrait(characters[0],{head:h});const head=s.split('data-layer="head"')[1];assert.match(head,/<path/);assert.doesNotMatch(head,/hue-rotate|<image/);}});
