'use strict';
// Run after a clean production build. Keep the private preview away from GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const { inspectSiteSize } = require('../lib/site-size.cjs');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const production = process.argv[2] === '--production';
if (process.argv.length > (production ? 3 : 2)) throw Error('Unexpected arguments');
const target = path.join(root, production ? 'dist-workers' : 'dist-workers-preview');
const report = inspectSiteSize(dist);
if (!production && report.fileCount > 20000) throw Error('Workers Free: over 20,000 files.');
for (const file of ['index.html','privacy.html','robots.txt','sitemap.xml']) {
  if (!fs.statSync(path.join(dist,file)).isFile()) throw Error('Missing '+file);
}
for (const d of fs.readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (d.isDirectory()) continue;
  if (!d.isFile()) throw Error('Not a regular file: '+d.name);
  if (['_headers','_redirects','_worker.js','.assetsignore'].includes(d.name)) throw Error('Unexpected control file in dist');
  if (fs.statSync(path.join(d.parentPath,d.name)).size > 25*1024*1024) throw Error('Workers: file larger than 25 MiB: '+d.name);
}
if (fs.existsSync(target)) throw Error('Move the previous output aside before rebuilding.');
if (production) {
  const mode = process.env.BIMPORT_SECONDARY_ROUTES || 'active';
  if (!['active','mirror'].includes(mode)) throw Error('Invalid regional routing mode');
  require('./partition-workers.cjs').prepare(root, mode === 'active');
} else {
  fs.cpSync(dist,target,{recursive:true});
  fs.copyFileSync(path.join(root,'cloudflare/_redirects'),path.join(target,'_redirects'));
  fs.copyFileSync(path.join(root,'cloudflare/preview-headers'),path.join(target,'_headers'));
}
const published = inspectSiteSize(target);
console.log({files:published.fileCount,bytes:published.totalBytes,remaining:20000-published.fileCount});
