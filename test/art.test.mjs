import {test} from "node:test";
import assert from "node:assert/strict";
import {characters,wardrobe,outfit,portrait,games} from "../site/catalog.mjs";
import {assets,assetMeta} from "../site/assets-pack.mjs";
import {gameIllustration,symbol,heroIllustration,expression} from "../site/art.mjs";
test("all required approved-art assets exist and are valid WebP files",()=>{
 assert.equal(Object.keys(assets).length,97);
 for(const [key,value] of Object.entries(assets)){assert.match(value,/^data:image\/webp;base64,/);const b=Buffer.from(value.split(",")[1],"base64");assert.equal(b.subarray(0,4).toString(),"RIFF");assert.equal(b.subarray(8,12).toString(),"WEBP");assert.ok(assetMeta[key].width>0&&assetMeta[key].height>0)}
});
test("every portrait contains the registered artwork layers",()=>{for(const c of characters){const s=portrait(c);for(const layer of ["scene","skin","shoes","dress","face","hair-front","head","necklace"])assert.ok(s.includes('data-layer="'+layer+'"'));assert.doesNotMatch(s,/undefined/)}});
test("all eight categories change artwork independently",()=>{for(const [key,group] of Object.entries(wardrobe)){const pics=group.values.map((_,i)=>portrait(characters[0],{...outfit(characters[0]),[key]:i}));assert.equal(new Set(pics).size,group.values.length,key)}});
test("ten illustrated activity icons and eight expressions",()=>{assert.equal(new Set(games.map(g=>gameIllustration(g.id))).size,10);for(const name of ["apple","star","pink","yellow","gem","moon","castle","dress","memory","music","crown","wand"])assert.match(symbol(name),/data:image\/webp/);for(let i=0;i<8;i++)assert.match(expression(i),/data:image\/webp/);assert.match(heroIllustration(),/data:image\/webp/)});
