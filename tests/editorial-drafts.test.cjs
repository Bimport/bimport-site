const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const stories = require('../src/_data/caseStudies.json');
const pages = require('../src/_data/caseStudyPages.js');
function inMode(preview, callback) {
  const before = process.env.LP_PREVIEW;
  if (preview) process.env.LP_PREVIEW = '1'; else delete process.env.LP_PREVIEW;
  try { return callback(); } finally { if (before === undefined) delete process.env.LP_PREVIEW; else process.env.LP_PREVIEW = before; }
}

test('new case explanations stay drafts and produce no normal production pages', () => {
  assert.equal(stories.length, 3);
  assert(stories.every(s => s.draft === true));
  inMode(false, () => assert.deepEqual(pages(), []));
  assert.equal(fs.existsSync(path.join(root, 'dist/stories')), false);
});

test('each explanation retains the complete original public case, including condition and missing accessories', () => {
  inMode(true, () => {
    const actual = pages();
    assert.equal(actual.length, 3);
    for (const story of actual) {
      const original = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/vehicles', story.vehicleSlug + '.json'))).cases[story.caseIndex];
      assert.deepEqual(story.record, original);
      assert.equal(story.sourceCaseSHA256, stories.find(s => s.slug === story.slug).sourceCaseSHA256);
    }
    assert(actual.find(s => s.vehicleSlug === 'bmw-m3').record.details.includes('ドアミラーキズ'));
    assert(actual.find(s => s.vehicleSlug === 'tesla-model-3').record.details.includes('充電ケーブル欠品'));
    for (const condition of ['カーペット焦げ', 'ホイール削れ', 'タイヤ切れ']) assert(actual.find(s => s.vehicleSlug === 'audi-a7').record.details.includes(condition));
  });
});

test('unpublished historical case metadata does not become a current offer, rating or dated publication', () => {
  inMode(true, () => {
    for (const story of pages()) {
      const data = JSON.parse(story.pageData), crumbs = JSON.parse(story.breadcrumbData);
      assert.equal(data['@type'], 'WebPage');
      assert.equal(data.isBasedOn, `https://bimport.jp/${story.vehicleSlug}/#cases`);
      for (const key of ['datePublished', 'dateModified', 'offers', 'aggregateRating', 'review', 'price']) assert.equal(data[key], undefined);
      assert.equal(crumbs.itemListElement.at(-1).item, story.url);
    }
  });
});

test('the four model draft overrides retain the published facts, forms, SEO and actual update dates', () => {
  for (const slug of ['bmw-m3', 'tesla-model-3', 'audi-a7', 'alfa-romeo-stelvio']) {
    const base = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/vehicles', slug + '.json')));
    const draft = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/vehicleDraftOverrides', slug + '.json')));
    assert.equal(draft.draft, true);
    for (const key of ['cases', 'form', 'images', 'faq', 'seo', 'sitemap']) assert.deepEqual(draft[key], base[key]);
    assert.notEqual(draft.hero.lead, base.hero.lead);
  }
});

test('the normal guide remains indexable and has no links to unpublished explanations', () => {
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'dist/guides/okayama-import-car-selling/index.html'), 'utf8'));
  try {
    assert.equal(dom.window.document.querySelector('meta[name="robots"]'), null);
    assert.equal(dom.window.document.querySelector('#stories'), null);
    assert.equal(dom.window.document.querySelector('a[href*="/stories/"]'), null);
    const sitemap = fs.readFileSync(path.join(root, 'dist/sitemap.xml'), 'utf8');
    assert.equal(sitemap.includes('/stories/'), false);
  } finally { dom.window.close(); }
});

test('a rendered publication candidate records bounded consultation clicks and never an enquiry on click', () => {
  const nunjucks = require('nunjucks');
  const env = nunjucks.configure(path.join(root, 'src/_includes'), { autoescape: false });
  const template = fs.readFileSync(path.join(root, 'src/case-study.njk'), 'utf8').split('---').slice(2).join('---');
  const site = require('../src/_data/site.json');
  const story = inMode(true, () => pages()[0]);
  // This in-memory rendering does not promote any source draft or publish a file.
  const html = env.renderString(template, { story: { ...story, draft: false }, site, page: { url: `/stories/${story.slug}/` } });
  const dom = new JSDOM(html, { url: `https://bimport.jp/stories/${story.slug}/?name=PRIVATE-DRAFT&phone=09000000000#private`, runScripts: 'outside-only' });
  try {
    const w = dom.window, d = w.document, tag = d.querySelector('script[data-ga4-id]');
    assert.equal(tag.getAttribute('data-page-type'), 'other');
    d.addEventListener('click', event => event.preventDefault());
    Object.defineProperty(d, 'currentScript', { value: tag });
    w.eval(fs.readFileSync(path.join(root, 'src/assets/js/analytics.js'), 'utf8'));
    for (const a of d.querySelectorAll('a[data-cta]')) a.click();
    const calls = Array.from(w.dataLayer, args => Array.from(args));
    const events = calls.filter(args => args[0] === 'event');
    assert.deepEqual(events.map(e => e[1]), Array(4).fill('cta_click'));
    assert.deepEqual(events.map(e => e[2].cta_type), ['estimate', 'estimate', 'tel', 'line']);
    assert(events.every(e => e[2].cta_location === 'case-study-contact'));
    const config = calls.find(args => args[0] === 'config')[2];
    assert.equal(config.page_location, `https://bimport.jp/stories/${story.slug}/`);
    const sent = JSON.stringify(calls);
    for (const value of ['PRIVATE-DRAFT', '09000000000', '#private']) assert.equal(sent.includes(value), false);
  } finally { dom.window.close(); }
});
