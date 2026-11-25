import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync,writeFileSync,rmSync} from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {generatedProject,command,repo} from './support/generated-project.mjs';

test('RES-03 Fastify bounds chunked JSON before framework buffering/dispatch', t => {
  const built=command(repo,'pnpm',['--filter','@cellsweb/rpc-core','build']);assert.equal(built.status,0,built.stdout+built.stderr);
  const project=generatedProject('fastify');t.after(()=>rmSync(project,{recursive:true,force:true}));
  const dir=path.join(project,'src/functions/limits/echo');mkdirSync(dir,{recursive:true});writeFileSync(path.join(dir,'run.ts'),'export async function run(input:unknown){return input;}');
  const source=`import assert from 'node:assert/strict';import http from 'node:http';
    const {app,server}=await import('./src/server.ts');let calls=0;
    const entry=(await app.getRegistry()).functions.get('limits.echo'),run=entry.run;entry.run=async(...args)=>{calls++;return run(...args)};
    const base=await server.listen({port:0,host:'127.0.0.1'});
    const send=(body)=>new Promise((resolve,reject)=>{const req=http.request(base+'/rpc',{method:'POST',headers:{'Content-Type':'application/json'}},res=>{let text='';res.on('data',chunk=>text+=chunk);res.on('end',()=>resolve({status:res.statusCode,body:JSON.parse(text)}));});req.on('error',reject);req.write(body.slice(0,20));req.end(body.slice(20));});
    try {const denied=await send(JSON.stringify({namespace:'limits',functionName:'echo',data:'x'.repeat(512)}));assert.equal(denied.status,413,JSON.stringify(denied));assert.equal(calls,0);
      const normal=await send(JSON.stringify({namespace:'limits',functionName:'echo',data:null}));assert.equal(normal.status,200);assert.equal(normal.body.status,'ok');assert.equal(normal.body.data,null);assert.equal(calls,1);
      console.log('Fastify unknown-length JSON bound + normal null request PASS');
    }finally{await server.close();await app.close();}`;
  const file=path.join(project,'limit-probe.mjs');writeFileSync(file,source);
  const result=spawnSync(process.execPath,['--import',import.meta.resolve('tsx'),file],{cwd:project,env:{...process.env,NODE_ENV:'test',VITEST:'1',MAX_JSON_BODY_BYTES:'128',API_LOG_LEVEL:'fatal',DOTENV_CONFIG_QUIET:'true'},encoding:'utf8',timeout:20000});
  t.diagnostic(result.stdout.trim());assert.equal(result.status,0,`${result.error??''}\n${result.stdout}\n${result.stderr}`);
});
