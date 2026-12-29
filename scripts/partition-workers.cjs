'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {prefixes,prefixes2,fromRegions,splitSitemap, partition, checkCapacity}=require('../lib/worker-partition.cjs');

function prepare(root, active) {
  const dist=path.join(root,'dist');
  const targets={site:'dist-workers',images:'dist-images',regions:'dist-regions',regions2:'dist-regions2'};
  const counts={site:1,images:1,regions:1,regions2:1}; // Include each control file conservatively.
  for(const dir of Object.values(targets)) if(fs.existsSync(path.join(root,dir))) throw Error('Existing output: '+dir);
  const files=[];
  const seen=new Set();
  const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
  const maps=splitSitemap(sitemap);
  counts.site+=Object.keys(maps).length;
  const urls=new Set([...sitemap.matchAll(/<loc>https:\/\/bimport\.jp\/([a-z0-9-]+)\/<\/loc>/g)].map(m=>m[1]));
  for(const name of fs.readdirSync(dist,{recursive:true})) {
    const src=path.join(dist,name);
    if(fs.lstatSync(src).isDirectory()) continue;
    const relative=name.split(path.sep).join('/');
    if(relative==='sitemap.xml') continue;
    const bucket=partition(relative);
    const destinations=[bucket];
    if(bucket==='regions' || bucket==='regions2') {
      const slug=relative.split('/')[0];
      if(!urls.has(slug)) throw Error('Missing regional URL: '+slug);
      seen.add(slug.split('-')[0]);
      if(!active && bucket==='regions2') destinations.push(fromRegions.includes(slug.split('-')[0]) ? 'regions' : 'site');
    }
    for(const dest of destinations) {
      counts[dest]++;
      files.push([src,path.join(root,targets[dest],name)]);
    }
  }
  if(![...prefixes,...prefixes2].every(p=>seen.has(p))) throw Error('Missing regional prefix');
  checkCapacity(counts);
  for(const [src,out] of files) {
    fs.mkdirSync(path.dirname(out),{recursive:true});
    fs.copyFileSync(src,out,fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE);
  }
  for(const [name,xml] of Object.entries(maps)) fs.writeFileSync(path.join(root,targets.site,name),xml,{flag:'wx'});
  for(const [source,dir,name] of [['_redirects','site','_redirects'],['image-headers','images','_headers'],['region2-headers','regions2','_headers'],['region-headers','regions','_headers']])
    fs.copyFileSync(path.join(root,'cloudflare',source),path.join(root,targets[dir],name));
  console.log({active,counts});
}
module.exports={prepare};
