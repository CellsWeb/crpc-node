// Shared by the packaged CLI and SDK. Never merge into an existing target.
const fs = require("node:fs");
const path = require("node:path");

function conflict(target) {
  return new Error(`Refusing to scaffold: target already exists or conflicts: ${target}. Manually review, remove, or rename the existing target, then rerun the generator.`);
}
function stat(target) {
  try { return fs.lstatSync(target); } catch (e) { if (e.code === "ENOENT") return null; throw e; }
}
function within(parent, child) {
  const rel = path.relative(parent, child);
  return rel === "" || (!rel.startsWith(`..${path.sep}`) && rel !== ".." && !path.isAbsolute(rel));
}
function checkParents(dir) {
  const parent = path.dirname(dir);
  if (parent !== dir) checkParents(parent);
  const s = stat(dir);
  if (s && (!s.isDirectory() || s.isSymbolicLink())) throw conflict(dir);
}
function identifier(name, label, pattern) {
  if (typeof name !== "string" || !pattern.test(name)) throw new Error(`Invalid ${label}: use a name, not a path.`);
  return name;
}
exports.functionSegments = (namespace, name) => {
  identifier(namespace, "namespace", /^[A-Za-z_$][A-Za-z0-9_$-]*(\.[A-Za-z_$][A-Za-z0-9_$-]*)*$/);
  identifier(name, "function name", /^[A-Za-z_$][A-Za-z0-9_$.-]*$/);
  return [...namespace.split("."), name];
};
exports.middlewareSegments = (name) => [identifier(name, "middleware name", /^[A-Za-z_$][A-Za-z0-9_$]*$/)];

exports.planScaffold = (root, segments, files, projectRoot) => {
  let resolved = path.resolve(root);
  if (projectRoot) {
    const project = path.resolve(projectRoot);
    if (!within(project, resolved)) throw new Error("Scaffold destination must stay inside the configured project directory.");
    resolved = path.join(fs.realpathSync(project), path.relative(project, resolved));
    checkParents(resolved);
  } else {
    // An explicit SDK targetDir is the configured root; canonicalize its existing
    // parent (including OS aliases such as /tmp), never an untrusted child link.
    const missing = []; let ancestor = resolved;
    while (!stat(ancestor)) { missing.unshift(path.basename(ancestor)); ancestor = path.dirname(ancestor); }
    const s = stat(ancestor);
    if (!s.isDirectory() || s.isSymbolicLink()) throw conflict(ancestor);
    resolved = path.join(fs.realpathSync(ancestor), ...missing);
  }
  for (const segment of segments) {
    identifier(segment, "destination component", /^[^/\\\0]+$/);
    if (segment === "." || segment === "..") throw new Error("Invalid destination component.");
  }
  const target = path.join(resolved, ...segments);
  if (!within(resolved, target) || target === resolved) throw new Error("Invalid scaffold destination.");
  checkParents(path.dirname(target));
  if (stat(target)) throw conflict(target); // lstat also detects dangling links.
  const names = new Set();
  const output = files.map(([name, content]) => {
    if (path.isAbsolute(name) || name.split(/[\\/]/).some(p => !p || p === "." || p === "..") || names.has(name)) throw new Error("Invalid generated filename.");
    names.add(name);
    return [name, Buffer.from(content)];
  });
  return { target, displayTarget: path.join(root, ...segments), files: output };
};
function same(a, b) { return a && b && a.dev === b.dev && a.ino === b.ino; }
function preflight(plans) {
  const key = p => process.platform === "darwin" || process.platform === "win32" ? p.toLowerCase() : p;
  const targets = [];
  for (const p of plans) {
    checkParents(path.dirname(p.target));
    if (stat(p.target)) throw conflict(p.target);
    const target = key(p.target);
    if (targets.some(t => within(t, target) || within(target, t))) throw conflict(p.target);
    targets.push(target);
  }
}
exports.writeScaffolds = (plans) => {
  preflight(plans); // Entire batch validates before the first mkdir/write.
  const dirs = [], files = [];
  function mkdir(dir, final = false) {
    if (!final) {
      const s = stat(dir);
      if (s) { if (!s.isDirectory() || s.isSymbolicLink()) throw conflict(dir); return; }
      mkdir(path.dirname(dir));
    }
    try { fs.mkdirSync(dir); }
    catch (e) {
      const s = stat(dir);
      if (!final && e.code === "EEXIST" && s?.isDirectory() && !s.isSymbolicLink()) return;
      if (e.code === "EEXIST") throw conflict(dir);
      throw e;
    }
    dirs.push({ path: dir, info: fs.lstatSync(dir) });
  }
  try {
    for (const p of plans) {
      mkdir(path.dirname(p.target));
      mkdir(p.target, true); // Exclusive reservation, never recursive on final.
      const owned = dirs[dirs.length - 1];
      for (const [name, content] of p.files) {
        checkParents(p.target);
        if (!same(stat(p.target), owned.info)) throw conflict(p.target);
        const dest = path.join(p.target, name);
        mkdir(path.dirname(dest));
        let fd;
        try { fd = fs.openSync(dest, "wx", 0o644); }
        catch (error) { if (error.code === "EEXIST") throw conflict(dest); throw error; }
        const file = { path: dest, info: fs.fstatSync(fd), content, complete: false };
        files.push(file);
        try { fs.writeFileSync(fd, content); file.complete = true; } finally { fs.closeSync(fd); }
      }
    }
  } catch (error) {
    // No recursive removal. Preserve injected/replaced/edited developer files.
    for (const f of files.reverse()) {
      try {
        checkParents(path.dirname(f.path));
        const s = stat(f.path);
        if (same(s, f.info) && s.isFile() && s.size <= f.content.length) {
          const actual = fs.readFileSync(f.path);
          const unchanged = f.complete ? actual.equals(f.content) : actual.equals(f.content.subarray(0, actual.length));
          if (actual.length <= f.content.length && unchanged) fs.unlinkSync(f.path);
        }
      } catch { /* Conservative: leave an artifact when ownership is uncertain. */ }
    }
    for (const d of dirs.reverse()) {
      try { checkParents(path.dirname(d.path)); if (same(stat(d.path), d.info)) fs.rmdirSync(d.path); } catch { /* Nonempty/replaced directories are retained. */ }
    }
    throw error;
  }
  return plans.map(p => p.displayTarget ?? p.target);
};
