import {afterEach,describe,it,expect,vi} from 'vitest';
import {rawRpcRequest} from './client';
class NativeForm {append(){}getParts(){return []}}
class XHR {status=200;responseText='';timeout=0;onload:Function|null=null;onerror:Function|null=null;ontimeout:Function|null=null;onabort:Function|null=null;open(){}setRequestHeader(){}abort(){this.onabort?.()}send(){this.responseText=payload;queueMicrotask(()=>this.onload?.())}}
let payload='';
afterEach(()=>vi.unstubAllGlobals());
for(const transport of ['json','multipart','xhr'])describe(`COR-04 ${transport}`,()=>{
 const call=()=>{if(transport==='xhr'){vi.stubGlobal('FormData',NativeForm);vi.stubGlobal('XMLHttpRequest',XHR)}return rawRpcRequest({baseUrl:'http://localhost',namespace:'test',functionName:'echo',data:{},multipart:transport!=='json',fetchFn:vi.fn(async()=>new Response(payload,{status:200}))})};
 it.each([null,[],42,'value',{}, {status:'unknown'}, {status:'error'}, {status:'error',code:3,message:'bad'}, {status:'error',code:'bad',message:[]}, {status:'ok',meta:[]}, {status:'ok',meta:{requestId:1}}, {status:'ok',meta:{durationMs:'bad'}}, {status:'error',code:'denied',message:'Denied',meta:{requestId:[]}}, {status:'error',code:'denied',message:'Denied',meta:{durationMs:null}}])('rejects malformed envelope %j',async value=>{payload=JSON.stringify(value);await expect(call()).rejects.toMatchObject({name:'RpcError',code:'protocol_error',status:200})});
 it.each([null,false,0,'',[],{}])('preserves successful data %j',async data=>{payload=JSON.stringify({status:'ok',data});await expect(call()).resolves.toEqual(data)});
 it('accepts a legitimate omitted result',async()=>{payload='{"status":"ok"}';await expect(call()).resolves.toBeUndefined()});
 it('preserves valid error fields and unknown operational codes',async()=>{payload=JSON.stringify({status:'error',code:'app_denied',message:'Denied',details:{field:'role'},meta:{requestId:'test'}});await expect(call()).rejects.toMatchObject({code:'app_denied',message:'Denied',details:{field:'role'},meta:{requestId:'test'}})});
 it('preserves malformed JSON parse errors',async()=>{payload='{';await expect(call()).rejects.toMatchObject({code:'parse_error'})});
});
