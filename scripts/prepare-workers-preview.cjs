'use strict';
// Run after a clean production build. Keep the private preview away from GitHub Pages.
const fs = require('node:fs');
const path = require('node:path');
const { inspectSiteSize } = require('../lib/site-size.cjs');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const target = path.join(root, 'dist-workers-preview');
const report = inspectSiteSize(dist);
if (report.fileCount > 20000) throw Error('Workers Free: over 20,000 files.');
for (const file of ['index.html','privacy.html','robots.txt','sitemap.xml']) {
  if (!fs.statSync(path.join(dist,file)).isFile()) throw Error('Missing '+file);
}
for (const d of fs.readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!d.isFile()) continue;
  if (['_headers','_redirects','_worker.js','.assetsignore'].includes(d.name)) throw Error('Unexpected control file in dist');
  if (fs.statSync(path.join(d.parentPath,d.name)).size > 25*1024*1024) throw Error('Workers: file larger than 25 MiB: '+d.name);
}
if (fs.existsSync(target)) throw Error('Move the previous dist-workers-preview aside before rebuilding.');
fs.cpSync(dist,target,{recursive:true,mode:fs.constants.COPYFILE_FICLONE});
fs.copyFileSync(path.join(root,'cloudflare/_redirects'),path.join(target,'_redirects'));
fs.copyFileSync(path.join(root,'cloudflare/preview-headers'),path.join(target,'_headers'));
console.log({files:report.fileCount,bytes:report.totalBytes,remaining:20000-report.fileCount});
