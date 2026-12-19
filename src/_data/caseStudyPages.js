const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const definitions = require('./caseStudies.json');
const site = require('./site.json');
const safeJSON = value => JSON.stringify(value).replace(/</g, '\\u003c');

module.exports = () => definitions
  .filter(story => !story.draft || process.env.LP_PREVIEW === '1')
  .map(story => {
    const vehicle = JSON.parse(fs.readFileSync(path.join(__dirname, 'vehicles', story.vehicleSlug + '.json'), 'utf8'));
    const record = vehicle.cases?.[story.caseIndex];
    if (!record || vehicle.draft) throw new Error('Case study must refer to an existing public vehicle case: ' + story.slug);
    for (const field of ['year', 'mileage', 'price', 'purchasedAt', 'area', 'image']) {
      if (record[field] === undefined || record[field] === '') throw new Error('Missing public case field: ' + field);
    }
    const sourceCaseSHA256 = createHash('sha256').update(JSON.stringify(record)).digest('hex');
    if (story.sourceCaseSHA256 !== sourceCaseSHA256) throw new Error('Public case changed; recheck the explanation: ' + story.slug);
    if (!story.draft && (!/^\d{4}-\d{2}-\d{2}$/.test(story.publishedOn || '') || !/^\d{4}-\d{2}-\d{2}$/.test(story.sitemap?.lastmod || ''))) throw new Error('Published case explanation requires explicit publication dates: ' + story.slug);
    const url = site.siteUrl + '/stories/' + story.slug + '/';
    return { ...story, vehicle, record, sourceCaseSHA256, url,
      publishedLabel: !story.draft ? story.publishedOn.split('-').map(Number).map((v, i) => v + ['年', '月', '日'][i]).join('') : undefined,
      pageData: safeJSON({ '@context': 'https://schema.org', '@type': 'WebPage', name: story.title, url, inLanguage: 'ja',
        isBasedOn: site.siteUrl + '/' + vehicle.slug + '/#cases',
        ...(!story.draft ? { datePublished: story.publishedOn, dateModified: story.sitemap.lastmod } : {}),
        publisher: { '@type': 'Organization', name: 'Bimport', url: site.siteUrl + '/' } }),
      breadcrumbData: safeJSON({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Bimport', item: site.siteUrl + '/' },
        { '@type': 'ListItem', position: 2, name: vehicle.maker + ' ' + vehicle.model, item: site.siteUrl + '/' + vehicle.slug + '/' },
        { '@type': 'ListItem', position: 3, name: '掲載事例の解説', item: url },
      ] }),
    };
  });
