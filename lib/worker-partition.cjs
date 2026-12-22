'use strict';
// Each prefix must have a matching Cloudflare route before the main copy is removed.
const prefixes = 'aichi akita aomori chiba ehime fukui fukuoka fukushima gifu gunma hiroshima hokkaido hyogo ibaraki ishikawa iwate kagawa kagoshima kanagawa kochi kumamoto kyoto mie miyagi miyazaki'.split(' ');
const regions = new Set(prefixes);
function partition(relative) {
  if(relative.startsWith('assets/images/')) return 'images';
  const head = relative.split('/')[0];
  if(head.includes('-') && regions.has(head.split('-')[0])) {
    if(!/^[a-z0-9]+(-[a-z0-9]+)+\/index\.html$/.test(relative)) throw Error('Unexpected regional path '+relative);
    return 'regions';
  }
  return 'site';
}
function checkCapacity(counts) {
  for(const [name,n] of Object.entries(counts)) {
    if(!Number.isInteger(n) || n < 2 || n > 20000) throw Error(name+' invalid file count '+n);
  }
}
module.exports={prefixes,partition,checkCapacity};
