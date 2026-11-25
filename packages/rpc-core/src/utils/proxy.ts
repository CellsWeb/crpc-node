import { BlockList, isIP } from "node:net";

const compiled = new WeakMap<readonly string[], BlockList>();
const webPeers = new WeakMap<Request, string>();

export function normalizeIp(value: unknown): string | undefined {
  if (typeof value !== "string" || value.includes("%")) return;
  const ip = value.trim(); const family = isIP(ip);
  if (!family) return;
  if (family === 4) return ip;
  // WHATWG URL canonicalizes IPv6 consistently in Node and Bun. SocketAddress
  // currently preserves different textual mapped-address forms in those runtimes.
  const canonical = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
  const mapped = /^::ffff:([0-9a-f]+):([0-9a-f]+)$/.exec(canonical);
  if (!mapped) return canonical;
  const high = parseInt(mapped[1], 16), low = parseInt(mapped[2], 16);
  return [high >> 8, high & 255, low >> 8, low & 255].join(".");
}

export function compileTrustedProxies(rules: readonly string[]): BlockList {
  const cached = compiled.get(rules); if (cached) return cached;
  const list = new BlockList();
  for (const rule of rules) {
    const [source, bits, ...extra] = rule.trim().split("/");
    const address = normalizeIp(source);
    if (!address || extra.length || rule.includes("/") && bits === undefined) throw new Error(`Invalid trusted proxy address/CIDR: ${rule}`);
    const family = isIP(address) === 4 ? "ipv4" : "ipv6";
    if (bits !== undefined) {
      // Use IPv4 CIDRs for mapped addresses; do not reinterpret a /104 as /8.
      if (source.includes(":") && family === "ipv4" || !/^\d+$/.test(bits) || Number(bits) > (family === "ipv4" ? 32 : 128)) throw new Error(`Invalid trusted proxy CIDR: ${rule}`);
      list.addSubnet(address, Number(bits), family);
    } else list.addAddress(address, family);
  }
  compiled.set(rules, list); return list;
}

export function proxyClientIp(peerValue: unknown, forwarded: string | undefined, real: string | undefined, trust: boolean, rules: readonly string[] = []): string {
  const peer = normalizeIp(peerValue);
  if (!peer || peer === "0.0.0.0" || peer === "::") return "unknown";
  if (!trust || rules.length === 0) return peer;
  const allowed = compileTrustedProxies(rules);
  const trusted = (ip: string) => allowed.check(ip, isIP(ip) === 4 ? "ipv4" : "ipv6");
  if (!trusted(peer)) return peer;
  if (forwarded !== undefined) {
    if (forwarded.length > 4096) return "unknown";
    const hops = forwarded.split(","); if (hops.length > 64) return "unknown";
    let current = peer;
    for (let index = hops.length - 1; index >= 0 && trusted(current); index--) {
      const hop = normalizeIp(hops[index]); if (!hop) return "unknown";
      current = hop;
    }
    return current;
  }
  return real !== undefined ? normalizeIp(real) ?? "unknown" : peer;
}

// Runtime-provided transport metadata only; never populate this from headers.
export function setWebPeer(request: Request, address: unknown): void {
  const ip = normalizeIp(address); if (ip) webPeers.set(request, ip);
}
export function getWebPeer(request: Request): unknown {
  return webPeers.get(request) ?? (request as Request & { ip?: string }).ip;
}
