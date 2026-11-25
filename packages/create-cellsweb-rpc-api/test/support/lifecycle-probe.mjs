import assert from 'node:assert/strict';import fs from 'node:fs';import http from 'node:http';import path from 'node:path';import {pathToFileURL} from 'node:url';
const [project,adapter]=process.argv.slice(2);const module=await import(pathToFileURL(path.join(project,'src/server.ts')).href);const {app,server}=module;let base,stop;
if(adapter==='bun'){const listener=Bun.serve({port:0,hostname:'127.0.0.1',fetch:module.fetchHandler});base=`http://127.0.0.1:${listener.port}`;stop=()=>listener.stop(true)}
else if(adapter==='elysia'){server.listen({port:0,hostname:'127.0.0.1'});base=`http://127.0.0.1:${server.server.port}`;stop=()=>server.stop(true)}
else if(adapter==='hono'){const {serve}=await import(pathToFileURL(path.join(project,'node_modules/@hono/node-server/dist/index.mjs')).href);const listener=serve({fetch:server.fetch,port:0,hostname:'127.0.0.1'});if(!listener.listening)await new Promise(r=>listener.once('listening',r));base=`http://127.0.0.1:${listener.address().port}`;stop=()=>new Promise(r=>{listener.closeAllConnections();listener.close(r)})}
else if(adapter==='fastify'){base=await server.listen({port:0,host:'127.0.0.1'});stop=()=>server.close()}
else{let listener;await new Promise(r=>listener=server.listen(0,'127.0.0.1',r));base=`http://127.0.0.1:${listener.address().port}`;stop=()=>new Promise(r=>{listener.closeAllConnections?.();listener.close(r)})}
const done=path.join(project,'completed.json'),started=path.join(project,'started.json'),tmp=process.env.UPLOAD_TMP_DIR;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const until=async fn=>{const deadline=Date.now()+3000;while(!fn()){if(Date.now()>deadline)throw Error('lifecycle condition timed out: '+phase);await sleep(5)}};
const body=()=>{const f=new FormData();f.set('namespace','lifecycle');f.set('functionName','upload');f.set('file',new Blob([new Uint8Array([0,255,13,10,128])]),'input.bin');return f};
let phase='timeout';const completed=async()=>{await until(()=>fs.existsSync(done)&&fs.readFileSync(done,'utf8').length>0);const result=JSON.parse(fs.readFileSync(done,'utf8'));assert.equal(result.hex,'00ff0d0a80',JSON.stringify(result));assert.equal(result.aborted,true,JSON.stringify(result));await until(()=>!fs.existsSync(result.path));fs.unlinkSync(done);fs.unlinkSync(started)};
try{
 const peer=await(await fetch(base+'/rpc',{method:'POST',headers:{'content-type':'application/json','x-forwarded-for':'198.51.100.1, 203.0.113.7'},body:'{"namespace":"lifecycle","functionName":"peer"}'})).json();assert.equal(peer.status,'ok');assert.equal(peer.data.ip,'203.0.113.7',adapter+': '+JSON.stringify(peer));assert.equal(peer.data.aborted,false);
 const timeout=await fetch(base+'/rpc',{method:'POST',body:body()});assert.equal(timeout.status,200);assert.equal((await timeout.json()).code,'timeout');await completed();
 phase='disconnect';process.env.API_REQUEST_TIMEOUT_MS='0';
 const source=new Request(base+'/rpc',{method:'POST',body:body()}),contentType=source.headers.get('content-type'),bytes=Buffer.from(await source.arrayBuffer());
 const request=http.request(base+'/rpc',{method:'POST',headers:{'content-type':contentType,'content-length':bytes.length}});request.on('error',()=>{});request.end(bytes);
 await until(()=>fs.existsSync(started));phase='disconnect completion';request.socket?.destroy();request.destroy();await completed();
 await until(()=>!fs.existsSync(tmp)||fs.readdirSync(tmp).length===0);console.log(adapter+': verified peer, timeout ownership, disconnect ownership and zero remaining uploads PASS');
}finally{await stop();await app.close()}
