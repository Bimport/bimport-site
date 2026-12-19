const { test } = require('node:test');
const assert = require('node:assert/strict');
const schema = require('../lib/vehicle-page-schema.cjs');
const fs = require('node:fs'), path = require('node:path');
const site = require('../src/_data/site.json');
const source = () => JSON.parse(fs.readFileSync(path.join(__dirname, '../src/_data/vehicles/bmw-m3.json')));
test('structured page metadata is opt-in, including when a flag is accidentally a string', () => {
  for (const flag of [undefined, false, 'true', 'false', 1]) {
    const v = source();v.seo.pageSchema = flag;assert.equal(schema(v, site), undefined);
  }
});
test('enabled metadata follows the real canonical/navigation and visible SEO copy', () => {
  const v = source();v.seo.pageSchema = true;const data=JSON.parse(schema(v, site));
  const [page, trail]=data['@graph'];assert.equal(page.url, 'https://bimport.jp/bmw-m3/');
  assert.equal(page.name, v.seo.title);assert.equal(page.description, v.seo.description);
  assert.equal(page.breadcrumb['@id'], trail['@id']);
  assert.deepEqual(trail.itemListElement.map(i=>i.item), ['https://bimport.jp/', 'https://bimport.jp/cars/', page.url]);
});
test('metadata serialization cannot close its script, while retaining text after JSON parsing', () => {
  const v=source();v.seo.pageSchema=true;v.seo.title='</script><img src=x onerror="FAIL">';
  const text=schema(v, site);assert.equal(text.includes('<'),false);assert.equal(JSON.parse(text)['@graph'][0].name,v.seo.title);
});
test('page metadata does not turn historical cases into offers, ratings or publication dates', () => {
  const v=source();v.seo.pageSchema=true;const data=JSON.parse(schema(v, site));
  const forbidden=new Set(['Offer','AggregateOffer','AggregateRating','Review','FAQPage']);
  const walk=value=>{if(!value||typeof value!=='object')return;assert(!forbidden.has(value['@type']));
    for(const [key,item]of Object.entries(value)){assert(!['price','offers','aggregateRating','datePublished','dateModified'].includes(key));walk(item);}};
  walk(data);
});
test('building page metadata leaves all source cases, forms, dates and images untouched', () => {
  const v=source();v.seo.pageSchema=true;const before=JSON.stringify(v);schema(v, site);assert.equal(JSON.stringify(v),before);
});
test('metadata rejects a non-public origin or a path masquerading as a model slug', () => {
  const v=source();v.seo.pageSchema=true;
  for(const siteUrl of ['http://bimport.jp','https://user:pass@bimport.jp','https://bimport.jp/?secret=fixture','https://bimport.jp/path/']) {
    assert.throws(()=>schema(v,{siteUrl}));
  }
  for(const slug of ['../bmw-m3','bmw-m3?x=1','cars/'])assert.throws(()=>schema({...v,slug},site));
});
