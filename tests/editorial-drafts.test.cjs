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

test('approved case explanations produce exactly four approved indexable production pages', () => {
  const published = stories.filter(s => !s.draft);
  assert.equal(published.length, 4);
  assert(published.every(s => s.draft === false));
  assert.deepEqual(published.map(s => s.slug).sort(), ['alfa-romeo-stelvio-q4-veloce-2021', 'audi-a7-s-line-2018', 'bmw-m3-manual-2010', 'tesla-model-3-2021']);
  inMode(false, () => assert.equal(pages().length, 4));
  for (const story of published) {
    const dom = new JSDOM(fs.readFileSync(path.join(root, 'dist/stories', story.slug, 'index.html'), 'utf8'));
    try {
      assert.equal(dom.window.document.querySelector('meta[name="robots"]'), null);
      assert.equal(dom.window.document.querySelector('link[rel="canonical"]').href, `https://bimport.jp/stories/${story.slug}/`);
      assert.equal(dom.window.document.querySelector('time').dateTime, story.publishedOn);
    } finally { dom.window.close(); }
  }
});

test('each explanation retains the complete original public case, including condition and missing accessories', () => {
  inMode(true, () => {
    const actual = pages();
    assert.equal(actual.length, stories.length);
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

test('historical case metadata uses fixed publication dates without becoming a current offer or rating', () => {
  inMode(true, () => {
    for (const story of pages()) {
      const data = JSON.parse(story.pageData), crumbs = JSON.parse(story.breadcrumbData);
      assert.equal(data['@type'], 'WebPage');
      assert.equal(data.isBasedOn, `https://bimport.jp/${story.vehicleSlug}/#cases`);
      assert.equal(data.datePublished, story.draft ? undefined : story.publishedOn);
      assert.equal(data.dateModified, story.draft ? undefined : story.sitemap.lastmod);
      for (const key of ['offers', 'aggregateRating', 'review', 'price']) assert.equal(data[key], undefined);
      assert.equal(crumbs.itemListElement.at(-1).item, story.url);
    }
  });
});

test('approved model links target published explanations and leave unrelated drafts unpublished', () => {
  for (const slug of ['bmw-m3', 'tesla-model-3', 'audi-a7', 'alfa-romeo-stelvio']) {
    const base = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/vehicles', slug + '.json')));
    assert.equal(base.draft, false);
    assert.equal(base.sitemap.lastmod, ['bmw-m3', 'alfa-romeo-stelvio'].includes(slug) ? '2026-12-19' : '2026-12-15');
    assert(base.readingLinks.length > 0);
    const revisionFile = path.join(root, 'src/_data/vehicleDraftOverrides', slug + '.json');
    if (fs.existsSync(revisionFile)) {
      const revision = JSON.parse(fs.readFileSync(revisionFile));
      assert.equal(revision.draft, true);
      for (const key of ['cases', 'form', 'images', 'sitemap']) assert.deepEqual(revision[key], base[key]);
    }
  }
  assert.equal(fs.existsSync(path.join(root, 'dist/audi-a3-form-review/index.html')), false);
});

test('the production guide and sitemap expose the four approved public explanations', () => {
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'dist/guides/okayama-import-car-selling/index.html'), 'utf8'));
  try {
    assert.equal(dom.window.document.querySelector('meta[name="robots"]'), null);
    assert(dom.window.document.querySelector('#stories'));
    const sitemap = fs.readFileSync(path.join(root, 'dist/sitemap.xml'), 'utf8');
    for (const story of stories.filter(s => !s.draft)) {
      assert(dom.window.document.querySelector(`a[href="../../stories/${story.slug}/"]`));
      assert(sitemap.includes(`https://bimport.jp/stories/${story.slug}/`));
    }
    for (const story of stories.filter(s => s.draft)) {
      assert.equal(dom.window.document.querySelector(`a[href="../../stories/${story.slug}/"]`), null);
      assert.equal(sitemap.includes(`https://bimport.jp/stories/${story.slug}/`), false);
      assert.equal(fs.existsSync(path.join(root, 'dist/stories', story.slug, 'index.html')), false);
    }
  } finally { dom.window.close(); }
});

test('a rendered publication candidate records bounded consultation clicks and never an enquiry on click', () => {
  const nunjucks = require('nunjucks');
  const env = nunjucks.configure(path.join(root, 'src/_includes'), { autoescape: false });
  const template = fs.readFileSync(path.join(root, 'src/case-study.njk'), 'utf8').split('---').slice(2).join('---');
  const site = require('../src/_data/site.json');
  const story = inMode(true, () => pages()[0]);
  // In-memory analytics verification: no network or real submission.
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


test('case explanation visible dates follow the explicit record rather than a fixed old publication day', () => {
  const nunjucks = require('nunjucks');
  const env = nunjucks.configure(path.join(root, 'src/_includes'), { autoescape: false });
  const template = fs.readFileSync(path.join(root, 'src/case-study.njk'), 'utf8').split('---').slice(2).join('---');
  const site = require('../src/_data/site.json');
  const source = inMode(true, () => pages().find(s => s.vehicleSlug === 'alfa-romeo-stelvio'));
  // Explicit date fixture rendered through the real shared template.
  const html = env.renderString(template, { story: { ...source, draft: false, publishedOn: '2026-12-19', publishedLabel: '2026年12月19日' }, site });
  const dom = new JSDOM(html);
  try {
    assert.equal(dom.window.document.querySelector('time').dateTime, '2026-12-19');
    assert.equal(dom.window.document.querySelector('time').textContent, '2026年12月19日');
    assert(!dom.window.document.querySelector('meta[name="robots"]'));
    inMode(false, () => { for (const s of pages()) assert.equal(s.publishedLabel, s.vehicleSlug === 'alfa-romeo-stelvio' ? '2026年12月19日' : '2026年12月15日'); });
  } finally { dom.window.close(); }
});
