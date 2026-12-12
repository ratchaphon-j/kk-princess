import {test} from "node:test";
import assert from "node:assert/strict";
import {characters,outfit,wardrobe,games,portrait} from "../site/catalog.mjs";
import {vectorLayers,vectorColoring,anchors} from "../site/wardrobe-vector.mjs";
import {palette} from "../site/coloring.mjs";
const layerNames=["scene","hair-back","skin","shoes","dress","face","hair-front","necklace","head"];
test("V3.2: same coordinate registration, 16 unique garments and coloring sheets",()=>{
 assert.equal(characters.length,16);assert.equal(games.length,10);assert.equal(palette.length,24);
 assert.equal(anchors.viewBox,"0 0 420 640");
 const colored=new Set(), garments=new Set(), ink=new Set();
 for(const c of characters){const o=outfit(c),layers=vectorLayers(o),svg=portrait(c),sheet=decodeURIComponent(vectorColoring(c.id));
 assert.deepEqual(Object.keys(layers),layerNames);assert.ok(layers.face&&layers.dress&&layers.skin&&layers.shoes);
 assert.doesNotMatch(svg,/undefined|NaN|<image\b/);assert.match(svg,/viewBox="0 0 420 640"/);
 assert.match(sheet,/stroke="#202027"/);assert.doesNotMatch(sheet,/undefined|NaN|<image\b/);
 assert.equal((svg.match(/data-layer=/g)||[]).length,9);
 colored.add(svg);garments.add(layers.dress);ink.add(sheet);
 }
 assert.equal(colored.size,16);assert.equal(garments.size,16);assert.equal(ink.size,16);
});
test("V3.2: each accessory remains independent and none clears its own layer",()=>{
 const o=outfit(characters[0]);
 for(const [key,layer] of [["head","head"],["necklace","necklace"],["shoes","shoes"],["style","hair-front"],["hair","hair-front"],["skin","skin"],["scene","scene"]]){
 const variants=wardrobe[key].values.map((_,i)=>vectorLayers({...o,[key]:i})[layer]);
 assert.equal(new Set(variants).size,variants.length,key);
 }
 assert.equal(vectorLayers({...o,head:5}).head,"");assert.equal(vectorLayers({...o,necklace:4}).necklace,"");
 for(const c of characters)for(let style=0;style<5;style++)for(let h=0;h<10;h++){
 const s=portrait(c,{...outfit(c),style,head:h});assert.doesNotMatch(s,/undefined|NaN/);
 }
});
