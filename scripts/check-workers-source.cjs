'use strict';
const fs = require('node:fs');
if (process.env.LP_PREVIEW === '1') throw Error('Preview mode cannot be deployed.');
if (process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== 'main') {
  throw Error('Only main can publish the production Worker.');
}
for (const dir of ['dist', 'dist-workers', 'dist-images', 'dist-regions', 'dist-regions2']) {
  if (fs.existsSync(dir)) throw Error('Use a clean checkout. Existing '+dir+' was left untouched.');
}
