import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,existsSync,readdirSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {lifecycle} from '../bin/project-lifecycle.mjs';

test('dry run, update and archive preserve user files',()=>{
 const root=mkdtempSync(join(tmpdir(),'yz-lifecycle-'));
 try{
  const target=join(root,'YZ-Creator-Studio'),studio=readFileSync(new URL('../studio/index.html',import.meta.url),'utf8');
  const license=readFileSync(new URL('../LICENSE',import.meta.url),'utf8');
  assert.ok(studio.startsWith('<!doctype html>\n<!--\n'));assert.ok(studio.includes(license+'-->\n'));
  mkdirSync(target);writeFileSync(join(root,'game.txt'),'original');
  writeFileSync(join(target,'project.json'),JSON.stringify({schema:1,mode:'offline',export:'manual',detected:['Godot']}));
  writeFileSync(join(target,'index.html'),'old studio');writeFileSync(join(target,'user-work.json'),'my work');
  const before=readdirSync(root).sort();assert.equal(lifecycle(root,'update').dryRun,true);assert.deepEqual(readdirSync(root).sort(),before);
  const u=lifecycle(root,'update',true);assert.equal(readFileSync(join(target,'index.html'),'utf8'),studio);assert.equal(readFileSync(join(u.backup,'user-work.json'),'utf8'),'my work');assert.equal(readFileSync(join(root,'game.txt'),'utf8'),'original');
  const a=lifecycle(root,'archive',true);assert.equal(existsSync(target),false);assert.equal(readFileSync(join(a.backup,'index.html'),'utf8'),studio);assert.equal(readFileSync(join(u.backup,'user-work.json'),'utf8'),'my work');
  assert.throws(()=>lifecycle(root,'archive'));
  if(process.platform!=='win32'){symlinkSync(a.backup,target,'dir');assert.throws(()=>lifecycle(root,'archive',true));}
 }finally{rmSync(root,{recursive:true,force:true});}
});
