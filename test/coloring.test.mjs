import {test} from "node:test";
import assert from "node:assert/strict";
import {palette,flood} from "../site/coloring.mjs";
test("24 distinct named colors",()=>{assert.equal(palette.length,24);assert.equal(new Set(palette.map(c=>c[1])).size,24)});
test("fill does not cross outline and supports recoloring",()=>{const data=new Uint8ClampedArray(5*3*4).fill(255),barrier=new Uint8Array(15);for(let y=0;y<3;y++)barrier[y*5+2]=1;assert.equal(flood(data,barrier,5,3,0,1,[255,0,0]),6);assert.equal(data[(1*5+3)*4+1],255);assert.equal(data[(1*5+1)*4+1],0);assert.equal(flood(data,barrier,5,3,1,1,[0,0,255]),6);assert.equal(data[(1*5+1)*4+2],255);assert.equal(flood(data,barrier,5,3,2,1,[0,0,0]),0)});
