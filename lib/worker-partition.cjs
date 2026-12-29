'use strict';
// Each prefix must have a matching Cloudflare route before the main copy is removed.
const prefixes = 'aichi akita aomori chiba ehime fukui fukuoka fukushima gifu gunma hiroshima hokkaido hyogo ibaraki ishikawa iwate kagawa'.split(' ');
const fromRegions = 'kagoshima kanagawa kochi kumamoto kyoto mie miyagi miyazaki'.split(' ');
const fromSite = 'nagano nagasaki nara niigata oita okinawa osaka saga'.split(' ');
const prefixes2 = [...fromRegions,...fromSite];
const regions2 = new Set(prefixes2);
const regions = new Set(prefixes);
function partition(relative) {
  if(relative.startsWith('assets/images/')) return 'images';
  const head = relative.split('/')[0];
  const prefix = head.split('-')[0];
  if(head.includes('-') && (regions.has(prefix) || regions2.has(prefix))) {
    if(!/^[a-z0-9]+(-[a-z0-9]+)+\/index\.html$/.test(relative)) throw Error('Unexpected regional path '+relative);
    return regions2.has(prefix) ? 'regions2' : 'regions';
  }
  return 'site';
}
function checkCapacity(counts) {
  for(const [name,n] of Object.entries(counts)) {
    if(!Number.isInteger(n) || n < 2 || n > 20000) throw Error(name+' invalid file count '+n);
  }
}
function splitSitemap(xml) {
  const base = 'https://bimport.jp/';
  const parts = {site:[],regions:[],regions2:[]};
  const seen = new Set();
  for(const [entry] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if(!loc?.startsWith(base) || seen.has(loc)) throw Error('Unexpected or duplicate URL: '+loc);
    seen.add(loc);
    const rel = loc.slice(base.length);
    parts[partition(rel === '' || rel.endsWith('/') ? rel+'index.html' : rel)].push(entry);
  }
  if(seen.size !== xml.split('<loc>').length-1) throw Error('Sitemap entry missing');
  const write = (tag,entries) => {
    const out = '<?xml version="1.0" encoding="UTF-8"?>\n<'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join('\n')+'\n</'+tag+'>\n';
    if(!entries.length || entries.length>50000 || Buffer.byteLength(out)>25*1024*1024) throw Error('Invalid sitemap size');
    return out;
  };
  const files = {};
  for(const [key,entries] of Object.entries(parts)) files['sitemap-'+key+'.xml']=write('urlset',entries);
  files['sitemap.xml']=write('sitemapindex',Object.keys(files).map(name=>'<sitemap><loc>'+base+name+'</loc></sitemap>'));
  return files;
}
module.exports={prefixes,prefixes2,fromRegions,splitSitemap,partition,checkCapacity};
