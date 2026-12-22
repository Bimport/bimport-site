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
  // Limit only matched AI illustrations in the LINE panel, never hero or actual case photos.
  const retired=new Set();
  function compactLine(picture) {
    const pair=picture.match(/srcset="((?:\.\.\/|\/)?(assets\/images\/[a-z0-9-]+\/line-(?:image-)?ai-))1000\.webp 1000w, \1(?:1536\.webp) 1536w"/);
    if (!pair) return picture;
    const [,prefix,asset]=pair;
    const small=prefix+'1000.webp', large=prefix+'1536.webp';
    if (!picture.includes('src="'+large+'"')) return picture;
    if (!fs.existsSync(path.join(dist,asset+'1000.webp'))) throw Error('Missing LINE image: '+small);
    retired.add(asset+'1536.webp');
    return picture.replace(pair[0], 'srcset="'+small+' 1000w"')
                  .replace('src="'+large+'"','src="'+small+'"');
  }
  function walk(value) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value.webp) && value.webp.length) {
      let best=[...value.webp].sort((a,b)=>(b.width||0)-(a.width||0))[0];
      // On repeat runs the larger LINE artwork may already have been removed.
      if (/^assets\/images\/[a-z0-9-]+\/line-(?:image-)?ai-1536\.webp$/.test(best.src)
          && !fs.existsSync(path.join(dist,best.src))) {
        const small=best.src.replace('-1536.webp','-1000.webp');
        best=value.webp.find(item=>item.width===1000 && item.src===small) || best;
      }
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
  const references=new Set();
  let changedFiles=0;
  for (const p of textFiles) {
    const original=fs.readFileSync(p,'utf8');
    let output=original;
    output=output.replace(/assets\/images\/[^\s\"'<>),;]+\.jpg/g, from=>mappings.get(from)||from);
    if (p.endsWith('.html')) {
      output=output.replace(/<picture class="lp-line__photo">[\s\S]*?<\/picture>/g, compactLine);
    }
    if(output!==original) {fs.writeFileSync(p,output);changedFiles++;}
    // Track image references per file to avoid creating a single giant string.
    for (const match of output.matchAll(/assets\/images\/[^\s"'<>),;?#]+?\.(?:jpg|webp)/g)) references.add(match[0]);
  }
  let removedFiles=0, removedBytes=0;
  for (const from of [...mappings.keys(),...retired]) {
    const p=path.join(dist,from);
    if(fs.existsSync(p) && !references.has(from) && /^assets\/images\/[a-zA-Z0-9_./-]+$/.test(from)) {removedBytes+=fs.statSync(p).size;fs.unlinkSync(p);removedFiles++;}
  }
  return {changedFiles,removedFiles,removedBytes};
}
if(require.main===module) console.log(JSON.stringify(optimize()));
module.exports={optimize};
