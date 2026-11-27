import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('coordinated v2 package versions and generated SDK', () => {
 for (const p of ['rpc-core','rpc-client','create-cellsweb-rpc-api']) {
  const m=JSON.parse(readFileSync(new URL('../../'+p+'/package.json', import.meta.url)));
  assert.equal(m.version,'2.0.0');
 }
 const source=readFileSync(new URL('../bin/create.js', import.meta.url),'utf8');
 assert.match(source, /"@cellsweb\/rpc-core": "\^2\.0\.0"/);
 assert.doesNotMatch(source, /"@cellsweb\/rpc-(?:core|client)": "\^1\./);
});
