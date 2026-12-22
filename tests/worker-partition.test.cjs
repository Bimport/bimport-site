const {test}=require('node:test');
const assert=require('node:assert/strict');
const {prefixes,partition,checkCapacity}=require('../lib/worker-partition.cjs');
test('only specific regional URL prefixes are moved',()=>{
  assert.equal(new Set(prefixes).size,25);
  for(const p of prefixes) assert.equal(partition(p+'-bmw-x1/index.html'),'regions');
  for(const key of ['index.html','privacy.html','sitemap.xml','assets/js/test.js','aichi2-x/index.html','okayama-bmw-x1/index.html','audi-a3/index.html']) assert.equal(partition(key),'site');
  assert.equal(partition('assets/images/aichi-x/test.webp'),'images');
  assert.throws(()=>partition('aichi-x/private.txt'));
});
test('free limit enforced for each destination with controls included',()=>{
  checkCapacity({images:20000,site:20000,regions:20000});
  for(const n of [1,20001,NaN]) assert.throws(()=>checkCapacity({site:2,images:2,regions:n}));
});
