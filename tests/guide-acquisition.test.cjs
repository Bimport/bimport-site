const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const root = path.join(__dirname, '..');
const slug = 'guides/okayama-import-car-selling';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

// Real compiled guide and existing analytics. Outside-only prevents all network
// requests; preventDefault stops LINE/tel navigation. These are synthetic clicks.
function setup(options = {}) {
  const dom = new JSDOM(read(`dist/${slug}/index.html`), {
    url: `${options.origin || 'https://bimport.jp'}/${slug}/?name=PRIVATE-GUIDE&phone=09000000000#private`,
    referrer: 'https://www.google.com/search?q=PRIVATE-QUERY', runScripts: 'outside-only',
  });
  const w = dom.window;
  w.document.addEventListener('click', event => event.preventDefault());
  const tag = w.document.querySelector('script[data-ga4-id]');
  if (options.draft) tag.setAttribute('data-draft', 'true');
  if (options.optOut) w.localStorage.setItem('bimport_analytics_opt_out', '1');
  Object.defineProperty(w.document, 'currentScript', { value: tag });
  w.eval(read('src/assets/js/analytics.js'));
  const events = () => Array.from(w.dataLayer || [], args => Array.from(args)).filter(args => args[0] === 'event');
  return { w, dom, events, close: () => w.close() };
}

test('guide: all four contact links send only existing bounded click fields', () => {
  const t = setup();
  try {
    const links = [...t.w.document.querySelectorAll('#contact a[data-cta]')];
    assert.equal(links.length, 4);
    for (const link of links) link.click();
    assert.deepEqual(t.events().map(event => event[1]), Array(4).fill('cta_click'));
    assert.deepEqual(t.events().map(event => event[2].cta_type), ['tel', 'estimate', 'line', 'tel']);
    for (const [, , event] of t.events()) {
      assert.deepEqual(Object.keys(event).sort(), ['cta_location', 'cta_type', 'form_id', 'page_type', 'vehicle_slug']);
      assert.equal(event.cta_location, 'guide-contact');
      assert.equal(event.page_type, 'other');
    }
    const configs = Array.from(t.w.dataLayer, args => Array.from(args)).filter(args => args[0] === 'config');
    assert.equal(configs.length, 1);
    assert.equal(configs[0][2].page_location, `https://bimport.jp/${slug}/`);
    assert.equal(configs[0][2].page_referrer, 'https://www.google.com/');
    const sent = JSON.stringify(t.w.dataLayer);
    for (const privateText of ['PRIVATE-', '09000000000', '#private', 'lin.ee', 'tel:']) assert.equal(sent.includes(privateText), false);
    assert.equal(t.events().some(args => args[1] === 'generate_lead'), false);
  } finally { t.close(); }
});

test('guide: article/model and company-information links are not contacts or leads', () => {
  const t = setup();
  try {
    const links = [...t.w.document.querySelectorAll('a:not([data-cta])')];
    assert.ok(links.length >= 15);
    for (const link of links) link.click();
    assert.equal(t.events().length, 0);
    assert.equal(t.w.document.querySelectorAll('form').length, 0);
  } finally { t.close(); }
});

for (const options of [{ optOut: true }, { draft: true }, { origin: 'http://localhost:8096' }, { origin: 'https://preview.example.com' }]) {
  test(`guide: exclusions remain active ${JSON.stringify(options)}`, () => {
    const t = setup(options);
    try {
      for (const link of t.w.document.querySelectorAll('#contact a')) link.click();
      assert.equal(t.events().length, 0);
      assert.equal(t.w.document.querySelector('script[src*="googletagmanager.com"]'), null);
    } finally { t.close(); }
  });
}

test('guide: fixed truthful dates agree in visible text, WebPage data and sitemap', () => {
  const dom = new JSDOM(read(`dist/${slug}/index.html`));
  try {
    const doc = dom.window.document;
    const data = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal(data.datePublished, '2026-12-14');
    assert.equal(data.dateModified, '2026-12-19');
    assert.deepEqual([...doc.querySelectorAll('time')].map(el => el.dateTime), ['2026-12-19']);
    assert.equal(doc.querySelector('time').textContent, '2026年12月19日');
    const xml = new JSDOM(read('dist/sitemap.xml'), { contentType: 'text/xml' });
    try {
      const urls = [...xml.window.document.querySelectorAll('url')];
      const guide = urls.find(el => el.querySelector('loc').textContent === `https://bimport.jp/${slug}/`);
      assert.equal(guide.querySelector('lastmod').textContent, data.dateModified);
      const updated = ['mercedes-benz-c-class', 'mercedes-benz-g-class', 'porsche-911', 'ford-mustang', 'defender', 'alpine-a110', 'jaguar-xk', 'jeep-avenger'];
      for (const model of updated) {
        const row = urls.find(el => el.querySelector('loc').textContent === `https://bimport.jp/${model}/`);
        assert.equal(row.querySelector('lastmod').textContent, '2026-12-14');
      }
      // These four existing LPs were updated again with the approved editorial release.
      for (const model of ['bmw-m3', 'tesla-model-3', 'alfa-romeo-stelvio', 'audi-a7']) {
        const row = urls.find(el => el.querySelector('loc').textContent === `https://bimport.jp/${model}/`);
        assert.equal(row.querySelector('lastmod').textContent, ['bmw-m3', 'alfa-romeo-stelvio'].includes(model) ? '2026-12-19' : '2026-12-15');
      }
    } finally { xml.window.close(); }
  } finally { dom.window.close(); }
});

test('guide: shared-link metadata matches the page and uses the existing public image', () => {
  const dom = new JSDOM(read(`dist/${slug}/index.html`));
  try {
    const doc = dom.window.document;
    const meta = key => doc.querySelector(`meta[property="${key}"], meta[name="${key}"]`)?.content;
    assert.equal(meta('og:description'), doc.querySelector('meta[name="description"]').content);
    assert.equal(meta('og:url'), doc.querySelector('link[rel="canonical"]').href);
    assert.equal(meta('og:locale'), 'ja_JP');
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert.equal(meta('og:image'), 'https://bimport.jp/assets/images/home/hero-1536.jpg');
    assert.equal(meta('og:image:type'), 'image/jpeg');
    assert.equal(meta('og:image:width'), '1536');
    assert.equal(meta('og:image:height'), '1024');
    assert.match(meta('og:image:alt'), /イメージ/);
    assert.ok(fs.statSync(path.join(root, 'dist/assets/images/home/hero-1536.jpg')).size > 0);
    assert.equal(doc.querySelectorAll('meta[property="og:image"]').length, 1);
  } finally { dom.window.close(); }
});
