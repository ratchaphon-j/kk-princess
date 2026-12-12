import {test} from "node:test";
import assert from "node:assert/strict";
import {characters,wardrobe,outfit,portrait,games} from "../site/catalog.mjs";
import {gameIllustration,symbol} from "../site/art.mjs";
test("all twelve illustrations use editable vector layers and no raster photograph",()=>{
 for(const c of characters){const svg=portrait(c);for(const layer of ["face","skin","dress","hair-front","hair-back","head","necklace","shoes","scene"])assert.ok(svg.includes('data-layer="'+layer+'"'));assert.doesNotMatch(svg,/<image\b|data:image|undefined/);}
});
test("every wardrobe option visibly changes the artwork, ignoring unique IDs",()=>{
 const normalize=s=>s.replace(/kk\d+/g,"kk");
 for(const [key,group] of Object.entries(wardrobe)){const images=group.values.map((_,i)=>normalize(portrait(characters[0],{...outfit(characters[0]),[key]:i})));assert.equal(new Set(images).size,group.values.length,key)}
});
test("every game has a distinct icon scene except shared star theme",()=>{const icons=games.map(g=>gameIllustration(g.id));assert.ok(icons.every(i=>i.startsWith("<svg")));assert.ok(new Set(icons).size>=9);for(const name of ["apple","star","pink","yellow","gem","moon","castle","dress","memory","music"])assert.match(symbol(name),/<svg/)});
