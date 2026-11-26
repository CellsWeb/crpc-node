// Keep binary identity cheap: Blob/File are immutable, but equal metadata does
// not imply equal contents. Weak keys do not retain files after their owners do.
const identities = new WeakMap<object, number>();
let nextIdentity = 0;
function identity(value: object): number {
  let id = identities.get(value);
  if (id === undefined) { id = ++nextIdentity; identities.set(value, id); }
  return id;
}

export function queryKey(value: unknown): string {
  const ancestors = new Set<object>();
  const visit = (item: unknown, key = ""): unknown => {
    if (item === null) return ["null"];
    if (item === undefined) return ["undefined"];
    if (typeof item !== "object") return [typeof item, String(item)];
    if (typeof Blob !== "undefined" && item instanceof Blob) return ["binary", identity(item)];
    if (ancestors.has(item)) return ["circular", identity(item)];
    ancestors.add(item);
    try {
      const toJSON = (item as { toJSON?: unknown }).toJSON;
      if (typeof toJSON === "function") {
        const replacement: unknown = toJSON.call(item, key);
        if (replacement !== item) return visit(replacement, key);
      }
      if (Array.isArray(item)) return ["array", Array.from(item, (entry, index) => visit(
        entry === undefined || typeof entry === "function" || typeof entry === "symbol" ? null : entry, String(index),
      ))];
      if (item instanceof Date) return ["date", item.toJSON()];
      // Includes RN URI-file descriptors: name/type/uri all affect identity.
      return ["object", Object.keys(item).sort().filter(key => {
        const value = (item as Record<string, unknown>)[key];
        return value !== undefined && typeof value !== "function" && typeof value !== "symbol";
      }).map(key => [key, visit((item as Record<string, unknown>)[key], key)])];
    } finally { ancestors.delete(item); }
  };
  try { return JSON.stringify(visit(value)); }
  catch {
    // Invalid/non-JSON inputs still fail at request serialization, not rendering.
    return JSON.stringify(["opaque", value !== null && typeof value === "object" ? identity(value) : String(value)]);
  }
}
