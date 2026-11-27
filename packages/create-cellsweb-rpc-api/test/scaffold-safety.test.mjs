import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync,spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('../bin/create.js',import.meta.url));
function snapshot(root){const out=[];function walk(p){for(const n of fs.readdirSync(p).sort()){const f=path.join(p,n),s=fs.lstatSync(f);out.push([path.relative(root,f),s.mode,s.isSymbolicLink()?fs.readlinkSync(f):s.isFile()?createHash('sha256').update(fs.readFileSync(f)).digest('hex'):null]);if(s.isDirectory())walk(f)}}walk(root);return out}
for(const collision of ['empty','customized','file','symlink','dangling'])test(`initializer refuses ${collision} without altering any existing file`,()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'crpc-project-safe-')),other=fs.mkdtempSync(path.join(os.tmpdir(),'crpc-project-outside-'));try{const target=path.join(root,'my-api');fs.writeFileSync(path.join(other,'package.json'),'external code');if(collision==='file')fs.writeFileSync(target,'developer file');else if(collision==='symlink'||collision==='dangling')fs.symlinkSync(collision==='symlink'?other:path.join(other,'absent'),target);else{fs.mkdirSync(target);if(collision==='customized')for(const f of ['package.json','tsconfig.json','README.md'])fs.writeFileSync(path.join(target,f),'custom '+f)}
 const before=snapshot(root),external=snapshot(other);const p=spawnSync(process.execPath,[cli,target,'--yes','--skip-install','--pm=npm'],{cwd:root,encoding:'utf8'});assert.notEqual(p.status,0,p.stdout+p.stderr);assert.deepEqual(snapshot(root),before);assert.deepEqual(snapshot(other),external);
 }finally{fs.rmSync(root,{recursive:true,force:true});fs.rmSync(other,{recursive:true,force:true})}
});

test('concurrent project creation has exactly one winner and preserves the resulting project',async()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'crpc-project-race-'));try{const target=path.join(root,'my-api');const args=[cli,target,'--yes','--skip-install','--pm=npm'];const run=()=>new Promise((resolve,reject)=>{const p=spawn(process.execPath,args,{cwd:root,stdio:'ignore'});p.on('error',reject);p.on('exit',resolve)});const codes=await Promise.all([run(),run(),run(),run()]);assert.equal(codes.filter(c=>c===0).length,1);assert.ok(codes.every(c=>c===0||c===1));const before=snapshot(root);assert.notEqual((await run()),0);assert.deepEqual(snapshot(root),before);assert.ok(fs.existsSync(path.join(target,'src/server.ts')));
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('a numeric project name remains supported',()=>{const root=fs.mkdtempSync(path.join(os.tmpdir(),'crpc-project-numeric-'));try{const target=path.join(root,'123-api');const p=spawnSync(process.execPath,[cli,target,'--yes','--skip-install'],{cwd:root,encoding:'utf8'});assert.equal(p.status,0,p.stdout+p.stderr);assert.equal(JSON.parse(fs.readFileSync(path.join(target,'package.json'),'utf8')).name,'123-api')}finally{fs.rmSync(root,{recursive:true,force:true})}});

test('interactive initializer refuses an existing target before asking for package options',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'crpc-project-prompt-'));
 try {
  const target=path.join(root,'my-api');fs.mkdirSync(target);const before=snapshot(root);
  const wrapper="Object.defineProperty(process.stdin,'isTTY',{value:true});process.argv=['node',"+JSON.stringify(cli)+","+JSON.stringify(target)+"];await import("+JSON.stringify(new URL('../bin/create.js',import.meta.url).href)+");";
  const p=spawnSync(process.execPath,['--input-type=module','--eval',wrapper],{cwd:root,encoding:'utf8',input:'',timeout:2000});
  assert.equal(p.status,1,p.stdout+p.stderr);assert.doesNotMatch(p.stdout,/Package name/);assert.deepEqual(snapshot(root),before);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});
