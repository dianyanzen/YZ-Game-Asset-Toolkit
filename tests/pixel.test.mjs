import assert from 'node:assert/strict';
import {pixelLine,brushPixels,hasVisiblePixels,draftMatches} from '../studio/pixel.mjs';
const tests=[
 ['horizontal',()=>assert.deepEqual(pixelLine(0,0,3,0,4,4),[[0,0],[1,0],[2,0],[3,0]])],
 ['vertical',()=>assert.deepEqual(pixelLine(2,3,2,0,4,4),[[2,3],[2,2],[2,1],[2,0]])],
 ['diagonal',()=>assert.deepEqual(pixelLine(0,0,3,3,4,4),[[0,0],[1,1],[2,2],[3,3]])],
 ['reverse line endpoints',()=>{const p=pixelLine(7,3,0,1,8,8);assert.deepEqual(p[0],[7,3]);assert.deepEqual(p.at(-1),[0,1]);assert.equal(p.length,8)}],
 ['connected bounded strokes',()=>{for(let x=0;x<8;x++)for(let y=0;y<8;y++){const p=pixelLine(0,0,x,y,8,8);assert.ok(p.every(([a,b])=>a>=0&&a<8&&b>=0&&b<8));assert.ok(p.slice(1).every(([a,b],i)=>Math.abs(a-p[i][0])<=1&&Math.abs(b-p[i][1])<=1));}}],
 ['reject invalid pixel',()=>assert.throws(()=>pixelLine(-1,0,0,0,8,8))],
 ['reject oversized editor',()=>assert.throws(()=>pixelLine(0,0,0,0,129,8))],
 ['brush clipping',()=>assert.deepEqual(brushPixels(0,0,3,4,4),[[0,0],[1,0],[0,1],[1,1]])],
 ['brush center',()=>assert.equal(brushPixels(4,4,5,9,9).length,25)],
 ['reject bad brush',()=>assert.throws(()=>brushPixels(0,0,6,4,4))],
 ['transparent rejected',()=>assert.equal(hasVisiblePixels(new Uint8ClampedArray([255,255,255,0])),false)],
 ['visible accepted',()=>assert.equal(hasVisiblePixels(new Uint8ClampedArray([0,0,0,1])),true)],
 ['draft identity',()=>{const f={};assert.equal(draftMatches(f,0,[f],0),true);assert.equal(draftMatches(f,0,[{}],0),false);assert.equal(draftMatches(f,0,[f,{}],1),false)}]
];
for(const [name,fn] of tests){fn();console.log('PASS',name)}console.log(`${tests.length}/${tests.length} PASS`);
