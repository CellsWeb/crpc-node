import fs from "node:fs";
import { createHash } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync, spawn } from "node:child_process";
import { afterEach, describe, expect, it, vi } from "vitest";
import { scaffoldFunction, scaffoldMiddleware } from "./scaffold";

const roots: string[] = [];
function temp() { const p = fs.mkdtempSync(path.join(os.tmpdir(), "crpc-safe-")); roots.push(p); return p; }
afterEach(() => { vi.restoreAllMocks(); for (const p of roots.splice(0)) fs.rmSync(p, { recursive: true, force: true }); });
const bin = fileURLToPath(new URL("../bin/", import.meta.url));
function snapshot(root: string): unknown {
  const rows: unknown[] = [];
  function walk(p: string) {
    for (const n of fs.readdirSync(p).sort()) {
      const f = path.join(p,n), s = fs.lstatSync(f);
      rows.push([path.relative(root,f),s.mode,s.isSymbolicLink()?fs.readlinkSync(f):s.isFile()?createHash("sha256").update(fs.readFileSync(f)).digest("hex"):null]);
      if (s.isDirectory()) walk(f);
    }
  }
  walk(root); return rows;
}
async function providers() {
  const initializer=path.resolve(bin,"../../create-cellsweb-rpc-api/bin");
  return [
    { name:"SDK", fn:scaffoldFunction, mw:scaffoldMiddleware },
    { name:"initializer API", fn:(await import(pathToFileURL(path.join(initializer,"create-function.js")).href)).scaffoldFunction, mw:(await import(pathToFileURL(path.join(initializer,"create-middleware.js")).href)).scaffoldMiddleware },
    { name:"CLI API", fn:(await import(pathToFileURL(path.join(bin,"create-function.js")).href)).scaffoldFunction, mw:(await import(pathToFileURL(path.join(bin,"create-middleware.js")).href)).scaffoldMiddleware },
  ];
}
for (const provider of ["SDK", "CLI API", "initializer API"]) describe(provider, () => {
  for (const kind of ["function", "middleware"]) for (const existing of ["empty", "customized", "file", "symlink", "dangling symlink"]) {
    it(`refuses ${kind} ${existing} without changing existing files`, async () => {
      const api=(await providers()).find(p=>p.name===provider)!; const root=temp(); const outside=temp();
      const target=kind==="function"?path.join(root,"catalog","sample"):path.join(root,"sample");
      fs.mkdirSync(path.dirname(target),{recursive:true});
      if(existing==="file") fs.writeFileSync(target,"developer file");
      else if(existing.includes("symlink")) { fs.writeFileSync(path.join(outside,"sentinel"),"outside");fs.symlinkSync(existing==="symlink"?outside:path.join(outside,"absent"),target); }
      else {fs.mkdirSync(target);if(existing==="customized") for(const n of ["constants.ts","run.ts","middlewares.ts","test.ts"])fs.writeFileSync(path.join(target,n),`custom ${n}`);}
      const before=snapshot(root), external=snapshot(outside);
      await expect(kind==="function"?api.fn({targetDir:root,namespace:"catalog",name:"sample",middlewares:["tenant"]}):api.mw({targetDir:root,name:"sample"})).rejects.toThrow(/exist|refus|conflict/i);
      expect(snapshot(root)).toEqual(before); expect(snapshot(outside)).toEqual(external);
    });
  }
  for(const name of ["../escape","a/b","a\\b","..","/absolute", "bad\u0000name"]) it(`rejects unsafe name ${JSON.stringify(name)}`,async()=>{
    const api=(await providers()).find(p=>p.name===provider)!;const root=temp();const before=snapshot(root);
    await expect(api.fn({targetDir:root,namespace:"catalog",name})).rejects.toThrow();
    await expect(api.mw({targetDir:root,name})).rejects.toThrow();expect(snapshot(root)).toEqual(before);
  });
  it("rejects unsafe namespaces and symlink parents",async()=>{
    const api=(await providers()).find(p=>p.name===provider)!;const root=temp();const outside=temp();fs.symlinkSync(outside,path.join(root,"catalog"));
    const before=snapshot(root),other=snapshot(outside);
    for(const namespace of ["../escape","a/b","..","catalog"]) await expect(api.fn({targetDir:root,namespace,name:"sample"})).rejects.toThrow();
    expect(snapshot(root)).toEqual(before);expect(snapshot(outside)).toEqual(other);
  });
  it("creates a new function under an existing namespace and refuses the second call",async()=>{
    const api=(await providers()).find(p=>p.name===provider)!;const root=temp();fs.mkdirSync(path.join(root,"catalog"));fs.writeFileSync(path.join(root,"catalog","notes"),"keep");
    const opts={targetDir:root,namespace:"catalog",name:"sample",middlewares:["tenant"]};await api.fn(opts);const before=snapshot(root);
    await expect(api.fn(opts)).rejects.toThrow();expect(snapshot(root)).toEqual(before);expect(fs.existsSync(path.join(root,"catalog/sample/middlewares.ts"))).toBe(true);
  });
});
for(const kind of ["function","middleware"]) describe(`CLI ${kind}`,()=>{
  const cli=path.join(bin,`create-${kind}.js`);
  const spec=(name:string)=>kind==="function"?{namespace:"catalog",name}:{name};
  for(const mode of ["--batch","--file"]) for(const bad of ["duplicate","existing","invalid"]) it(`preflights ${mode} ${bad} before writing anything`,()=>{
    const root=temp();const target=path.join(root,kind==="function"?"src/functions/catalog/taken":"src/middlewares/taken");fs.mkdirSync(target,{recursive:true});fs.writeFileSync(path.join(target,"run.ts"),"business code");
    const specs=bad==="duplicate"?[spec("fresh"),spec("fresh")]:[spec("fresh"),spec(bad==="existing"?"taken":"../escape")];
    const input=JSON.stringify(specs);const file=path.join(root,"spec.json");if(mode==="--file")fs.writeFileSync(file,input);const before=snapshot(root);
    const p=spawnSync(process.execPath,[cli,mode,mode==="--file"?file:input],{cwd:root,encoding:"utf8"});expect(p.status,p.stdout+p.stderr).not.toBe(0);expect(snapshot(root)).toEqual(before);
  });
  it("flags refuse customized targets and symlinks with nonzero exit",()=>{
    const root=temp();const target=path.join(root,kind==="function"?"src/functions/catalog/taken":"src/middlewares/taken");fs.mkdirSync(target,{recursive:true});fs.writeFileSync(path.join(target,"run.ts"),"keep");const before=snapshot(root);
    const p=spawnSync(process.execPath,[cli,...(kind==="function"?["--ns","catalog"]:[]),"--name","taken"],{cwd:root,encoding:"utf8"});expect(p.status).not.toBe(0);expect(snapshot(root)).toEqual(before);
  });
  it("allows exactly one winner in concurrent generation",async()=>{
    const root=temp();fs.writeFileSync(path.join(root,"sentinel"),"keep");
    const args=[cli,...(kind==="function"?["--ns","catalog"]:[]),"--name","sample"];
    const run=()=>new Promise<number|null>((resolve,reject)=>{const p=spawn(process.execPath,args,{cwd:root,stdio:"ignore"});p.on("error",reject);p.on("exit",resolve);});
    const codes=await Promise.all([run(),run(),run(),run()]);expect(codes.filter(c=>c===0)).toHaveLength(1);expect(codes.every(c=>c===0||c===1)).toBe(true);expect(fs.readFileSync(path.join(root,"sentinel"),"utf8")).toBe("keep");
  });
});

for (const provider of ["SDK", "CLI API", "initializer API"]) for (const kind of ["function", "middleware"]) {
  const generate=async(root:string)=>{const p=(await providers()).find(p=>p.name===provider)!;return kind==="function"?p.fn({targetDir:root,namespace:"catalog",name:"sample"}):p.mw({targetDir:root,name:"sample"});};
  it(`${provider} ${kind}: partial write failure rolls back only its own artifacts`,async()=>{
    const root=temp();fs.writeFileSync(path.join(root,"notes"),"developer");const before=snapshot(root);const write=fs.writeFileSync.bind(fs);let count=0;
    vi.spyOn(fs,"writeFileSync").mockImplementation((...args:Parameters<typeof fs.writeFileSync>)=>{if(typeof args[0]==="number"&&++count===2){write(args[0],Buffer.from(args[1] as Uint8Array).subarray(0,5));throw new Error("injected disk failure");}return write(...args);});
    await expect(generate(root)).rejects.toThrow("injected disk failure");expect(snapshot(root)).toEqual(before);
  });
  it(`${provider} ${kind}: exclusive file collision preserves injected developer code`,async()=>{
    const root=temp(),outside=temp();fs.writeFileSync(path.join(outside,"business"),"external developer file");const before=snapshot(outside);const open=fs.openSync.bind(fs);let injected=false;
    vi.spyOn(fs,"openSync").mockImplementation((...args:Parameters<typeof fs.openSync>)=>{if(String(args[0]).endsWith("run.ts")&&args[1]==="wx"&&!injected){injected=true;fs.symlinkSync(path.join(outside,"business"),String(args[0]));}return open(...args);});
    await expect(generate(root)).rejects.toThrow(/Manually review, remove, or rename/);const target=path.join(root,kind==="function"?"catalog/sample":"sample");expect(fs.lstatSync(path.join(target,"run.ts")).isSymbolicLink()).toBe(true);expect(snapshot(outside)).toEqual(before);expect(fs.existsSync(path.join(target,"constants.ts"))).toBe(false);
  });
  it(`${provider} ${kind}: rollback preserves edits made after a generated file was created`,async()=>{
    const root=temp();const target=path.join(root,kind==="function"?"catalog/sample":"sample");const write=fs.writeFileSync.bind(fs);let count=0;
    vi.spyOn(fs,"writeFileSync").mockImplementation((...args:Parameters<typeof fs.writeFileSync>)=>{if(typeof args[0]==="number"&&++count===2){write(path.join(target,"constants.ts"),"new developer edit");throw new Error("stop after edit");}return write(...args);});
    await expect(generate(root)).rejects.toThrow();expect(fs.readFileSync(path.join(target,"constants.ts"),"utf8")).toBe("new developer edit");
  });
}
it("CLI rejects a destination outside its project before creating anything",()=>{
 const root=temp(),outside=temp();const before=snapshot(root),other=snapshot(outside);
 for(const kind of ["function","middleware"]){const p=spawnSync(process.execPath,[path.join(bin,`create-${kind}.js`),...(kind==="function"?["--ns","catalog"]:[]),"--name","sample","--dir",outside],{cwd:root});expect(p.status).not.toBe(0);}
 expect(snapshot(root)).toEqual(before);expect(snapshot(outside)).toEqual(other);
});
it("batch rolls back completed earlier items after a later write failure",async()=>{
 const {planScaffold,writeScaffolds}=await import("../bin/scaffold-files.cjs");const root=temp();const before=snapshot(root);const plans=["one","two"].map(name=>planScaffold(root,[name],[["run.ts",name]]));const write=fs.writeFileSync.bind(fs);let n=0;
 vi.spyOn(fs,"writeFileSync").mockImplementation((...args:Parameters<typeof fs.writeFileSync>)=>{if(typeof args[0]==="number"&&++n===2)throw new Error("disk failure");return write(...args);});
 expect(()=>writeScaffolds(plans)).toThrow("disk failure");expect(snapshot(root)).toEqual(before);
});

it("independent npm packages ship identical guarded generators and writer",()=>{for(const f of ["create-function.js","create-middleware.js","scaffold-files.cjs"])expect(fs.readFileSync(path.resolve(bin,"../../create-cellsweb-rpc-api/bin",f))).toEqual(fs.readFileSync(path.join(bin,f)));});

for(const provider of ["SDK","CLI API","initializer API"]) it(`${provider} preserves relative targetDir return values`,async()=>{const api=(await providers()).find(p=>p.name===provider)!;const root=temp(),relative=path.relative(process.cwd(),root);expect(await api.fn({targetDir:relative,namespace:"catalog",name:"sample"})).toBe(path.join(relative,"catalog","sample"));expect(await api.mw({targetDir:relative,name:"tenant"})).toBe(path.join(relative,"tenant"));});

for (const provider of ["SDK", "CLI API", "initializer API"]) for (const kind of ["function", "middleware"]) {
  it(`${provider} ${kind}: rollback preserves a completed file edited to a shorter prefix`, async () => {
    const api = (await providers()).find(p => p.name === provider)!;
    const root = temp();
    const target = path.join(root, kind === "function" ? "catalog/sample" : "sample");
    const write = fs.writeFileSync.bind(fs);
    let calls = 0;
    let edit: Buffer;
    vi.spyOn(fs, "writeFileSync").mockImplementation((...args: Parameters<typeof fs.writeFileSync>) => {
      if (typeof args[0] === "number" && ++calls === 2) {
        edit = fs.readFileSync(path.join(target, "constants.ts")).subarray(0, 5);
        write(path.join(target, "constants.ts"), edit);
        throw new Error("failure after developer truncated completed file");
      }
      return write(...args);
    });
    await expect(kind === "function"
      ? api.fn({ targetDir: root, namespace: "catalog", name: "sample" })
      : api.mw({ targetDir: root, name: "sample" })).rejects.toThrow();
    expect(fs.readFileSync(path.join(target, "constants.ts"))).toEqual(edit!);
  });
}
