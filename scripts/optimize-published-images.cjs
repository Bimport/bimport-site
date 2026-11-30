#!/usr/bin/env node
'use strict';
// Keep original source images. Only optimize the disposable production output.
const fs = require('node:fs');
const path = require('node:path');
function files(dir) {
  return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? files(path.join(dir,e.name)) : e.isFile() ? [path.join(dir,e.name)] : []);
}
function optimize(root=process.cwd()) {
  const dist=path.join(root,'dist');
  const mappings=new Map();
  function walk(value) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value.webp) && value.webp.length) {
      const best=[...value.webp].sort((a,b)=>(b.width||0)-(a.width||0))[0];
      for (const key of ['src','fallback']) {
        const original=value[key];
        if (typeof original==='string' && /^assets\/images\/[^?#]+\.jpg$/.test(original) && /^assets\/images\/[^?#]+\.webp$/.test(best.src||'')) {
          if (original.includes('..') || best.src.includes('..')) throw Error('Unsafe image path');
          if (!fs.existsSync(path.join(dist,best.src))) throw Error('Missing WebP: '+best.src);
          if (mappings.has(original) && mappings.get(original)!==best.src) throw Error('Conflicting image mapping: '+original);
          mappings.set(original,best.src);
        }
      }
    }
    Object.values(value).forEach(walk);
  }
  files(path.join(root,'src/_data/vehicles')).filter(p=>p.endsWith('.json')).forEach(p=>walk(JSON.parse(fs.readFileSync(p,'utf8'))));
  const textFiles=files(dist).filter(p=>/\.(html|css|js|json|xml|svg|txt)$/.test(p));
  const texts=new Map(textFiles.map(p=>[p,fs.readFileSync(p,'utf8')]));
  let changedFiles=0;
  for (const [p,original] of texts) {
    let output=original;
    output=output.replace(/assets\/images\/[^\s\"'<>),;]+\.jpg/g, from=>mappings.get(from)||from);
    if(output!==original) {fs.writeFileSync(p,output);changedFiles++;}
    texts.set(p,output);
  }
  const combined=[...texts.values()].join('\n');
  let removedFiles=0, removedBytes=0;
  for (const from of mappings.keys()) {
    const p=path.join(dist,from);
    if(fs.existsSync(p) && !combined.includes(from)) {removedBytes+=fs.statSync(p).size;fs.unlinkSync(p);removedFiles++;}
  }
  return {changedFiles,removedFiles,removedBytes};
}
if(require.main===module) console.log(JSON.stringify(optimize()));
module.exports={optimize};
