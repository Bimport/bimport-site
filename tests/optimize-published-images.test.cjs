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

test('only paired AI LINE photos are compacted; shared files and source photos survive',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'bimport-line-'));
  try {
    fs.mkdirSync(path.join(root,'src/_data/vehicles'),{recursive:true});
    const put=(file,text)=>{const f=path.join(root,'dist',file);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,text)};
    const panel=(name,cls='lp-line__photo')=>{
      const asset='assets/images/demo/'+name;
      for(const width of [1000,1536])put(asset+'-'+width+'.webp','image');
      return `<picture class="${cls}"><source srcset="../${asset}-1000.webp 1000w, ../${asset}-1536.webp 1536w"><img src="../${asset}-1536.webp"></picture>`;
    };
    const base='assets/images/demo/line-ai-';
    fs.writeFileSync(path.join(root,'src/_data/vehicles/demo.json'),JSON.stringify({
      images:{line:{fallback:base+'1536.jpg', webp:[1000,1536].map(width=>({width,src:base+width+'.webp'}))}}
    }));
    const untouched=panel('line-photo')+panel('hero-ai','hero');
    put('index.html',panel('line-ai')+panel('line-image-ai')+untouched);
    put('other.css','url(/assets/images/demo/line-image-ai-1536.webp)');
    assert.equal(optimize(root).removedFiles,1);
    const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
    assert.ok(html.endsWith(untouched));
    assert.equal(html.match(/1000w"/g).length,2);
    assert.ok(!html.includes('line-ai-1536'));
    assert.ok(fs.existsSync(path.join(root,'dist/assets/images/demo/line-image-ai-1536.webp')));
    assert.equal(optimize(root).changedFiles,0);
  }finally{fs.rmSync(root,{recursive:true,force:true})}
});
