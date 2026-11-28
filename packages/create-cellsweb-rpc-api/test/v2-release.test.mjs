import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('v2.0.1 affects only core and initializer; client stays at v2.0.0', () => {
 for (const [p, version] of [['rpc-core','2.0.1'],['rpc-client','2.0.0'],['create-cellsweb-rpc-api','2.0.1']]) {
  const m=JSON.parse(readFileSync(new URL('../../'+p+'/package.json', import.meta.url)));
  assert.equal(m.version, version, p);
  for (const range of Object.values(m.dependencies || {})) {
   assert.doesNotMatch(range, /^(?:workspace:|file:|link:|\/)/, p);
  }
 }
});
test('initializer requires the fixed SDK minimum', () => {
 const source=readFileSync(new URL('../bin/create.js', import.meta.url),'utf8');
 assert.match(source, /"@cellsweb\/rpc-core": "\^2\.0\.1"/);
 assert.doesNotMatch(source, /"@cellsweb\/rpc-(?:core|client)": "\^1\./);
});
