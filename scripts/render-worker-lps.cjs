'use strict';
const fs = require('node:fs');
const path = require('node:path');
const njk = require('nunjucks');
const site = require('../src/_data/site.json');
const estimateForm = require('../src/_data/estimateForm.json');
const reviews = require('../src/_data/reviews.json');
if (process.env.LP_PREVIEW === '1') throw Error('Preview is not allowed');
const env = new njk.Environment(new njk.FileSystemLoader('src/_includes'), {autoescape:true});
const template = env.getTemplate('vehicle-lp/page.njk');
const vehicleCatalog = {enabled:site.catalogEnabled === true};
const pages = require('../src/_data/vehiclePages.js')();
for (const v of pages) {
  const dir = path.join('dist',v.slug);
  const html = template.render({v,site,estimateForm,reviews,vehicleCatalog})+'\n';
  if (v.draft || !html.includes('rel="canonical" href="'+site.siteUrl+'/'+v.slug+'/"') ||
      !html.includes('id="estimate-form"') || html.includes('noindex')) throw Error('Invalid public LP '+v.slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),html,{flag:'wx'});
}
console.log('Vehicle pages:',pages.length);
