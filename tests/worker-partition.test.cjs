const {test}=require('node:test');
const assert=require('node:assert/strict');
const {prefixes,prefixes2,splitSitemap,partition,checkCapacity}=require('../lib/worker-partition.cjs');
test('only specific regional URL prefixes are moved',()=>{
  assert.equal(new Set([...prefixes,...prefixes2]).size,33);
  for(const p of prefixes) assert.equal(partition(p+'-bmw-x1/index.html'),'regions');
  for(const key of ['index.html','privacy.html','sitemap.xml','assets/js/test.js','aichi2-x/index.html','okayama-bmw-x1/index.html','audi-a3/index.html']) assert.equal(partition(key),'site');
  assert.equal(partition('assets/images/aichi-x/test.webp'),'images');
  assert.throws(()=>partition('aichi-x/private.txt'));
});
test('free limit enforced for each destination with controls included',()=>{
  checkCapacity({images:20000,site:20000,regions:20000});
  for(const n of [1,20001,NaN]) assert.throws(()=>checkCapacity({site:2,images:2,regions:n}));
});
test('second worker and sitemap index retain canonical URLs and metadata',()=>{
  assert.equal(prefixes.length,17);
  assert.equal(prefixes2.length,16);
  for(const p of prefixes2) assert.equal(partition(p+'-bmw-x1/index.html'),'regions2');
  const entry=p=>'<url><loc>https://bimport.jp/'+p+'</loc><lastmod>2026-12-01</lastmod></url>';
  const xml=['','aichi-x/','osaka-x/'].map(entry).join('');
  const maps=splitSitemap(xml);
  for(const [key,slug] of Object.entries({site:'',regions:'aichi-x/',regions2:'osaka-x/'})){
    const file='sitemap-'+key+'.xml';
    assert.ok(maps['sitemap.xml'].includes('https://bimport.jp/'+file));
    assert.ok(maps[file].includes(entry(slug)));
    assert.equal(maps[file].split('<url>').length,2);
  }
  assert.throws(()=>splitSitemap(xml+entry('')));
  assert.throws(()=>splitSitemap(xml.replace('bimport.jp','example.org')));
  assert.throws(()=>checkCapacity({regions2:20001}));
});
