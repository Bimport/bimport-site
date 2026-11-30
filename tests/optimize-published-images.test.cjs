const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const {optimize}=require('../scripts/optimize-published-images.cjs');
test('production reuses WebP, keeps originals and unrelated assets, and is repeatable',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'bimport-images-'));
 try {
  const put=(p,s)=>{fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s)};
  put('src/_data/vehicles/demo.json',JSON.stringify({images:{hero:{src:'assets/images/demo.jpg',webp:[{src:'assets/images/demo.webp',width:1000}]}}}));
  put('src/assets/images/demo.jpg','original');put('dist/assets/images/demo.jpg','original');put('dist/assets/images/demo.webp','webp');put('dist/assets/images/other.jpg','other');
  put('dist/index.html','<img src="/assets/images/demo.jpg"><img src="/assets/images/other.jpg">');
  assert.equal(optimize(root).removedFiles,1);
  assert.match(fs.readFileSync(path.join(root,'dist/index.html'),'utf8'),/demo.webp/);
  assert.equal(fs.readFileSync(path.join(root,'src/assets/images/demo.jpg'),'utf8'),'original');
  assert.ok(fs.existsSync(path.join(root,'dist/assets/images/other.jpg')));
  assert.equal(optimize(root).removedFiles,0);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});
