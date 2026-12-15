"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const script = fs.readFileSync(path.join(__dirname, "../src/assets/js/vehicle-catalog.js"), "utf8");
const vehicles = [
  ["maker-1", "BMW BMW X1", "bmw-x1"], ["maker-1", "BMW BMW X2", "bmw-x2"], ["maker-1", "BMW BMW iX1", "bmw-ix1"],
  ["maker-2", "ポルシェ PORSCHE ポルシェ911 911", "porsche-911"],
  ["maker-3", "CITROËN CITROEN シトロエン C3", "citroen-c3"],
  ["maker-4", "メルセデス・ベンツ MERCEDES-BENZ メルセデス・ベンツGクラス G-Class", "mercedes-benz-g-class"],
];
function fixture(extra = []) {
  const source = vehicles.concat(extra), groups = [...new Set(source.map(row => row[0]))];
  const markup = '<div class="catalog-search" hidden><input id="catalog-query"><select id="catalog-maker"><option value="">all</option>' + groups.map(k => `<option value="${k}">${k}</option>`).join("") + '</select><button id="catalog-reset" type="button">clear</button></div><p id="catalog-count"></p><div id="catalog-empty" hidden>empty</div>' + groups.map((key, i) => `<details class="catalog-group" data-maker="${key}"${i === 0 ? ' open' : ''}><summary><span class="catalog-group-count"></span></summary><ul>` + source.filter(v => v[0] === key).map(([, text, slug]) => `<li data-catalog-row data-search="${text}"><a href="../${slug}/">${slug}</a></li>`).join("") + '</ul></details>').join("");
  const dom = new JSDOM(markup, { url: "https://bimport.jp/cars/", runScripts: "outside-only" });
  const w = dom.window, d = w.document; let requests = 0, events = 0, storage = 0;
  w.fetch = () => { requests++; throw Error("No outbound search"); }; w.BimportAnalytics = { track: () => events++ };
  for (const name of ["localStorage", "sessionStorage"]) Object.defineProperty(w, name, { get() { storage++; throw Error("No saved query"); } });
  w.eval(script);
  return { w, d, query: d.getElementById("catalog-query"), run(value, maker = "") { const q = d.getElementById("catalog-query"); q.value = value; d.getElementById("catalog-maker").value = maker; q.dispatchEvent(new w.Event("input")); return [...d.querySelectorAll("[data-catalog-row]")].filter(r => !r.hidden).map(r => r.querySelector("a").textContent); }, state: () => ({ requests, events, storage }), close: () => w.close() };
}
for (const query of ["X1 BMW", "Ｘ１　ｂｍｗ", " X1  BMW ", "BMW\tX1"]) test(`word order/whitespace: ${JSON.stringify(query)}`, () => {
  const f = fixture(); try { assert.deepEqual(f.run(query), ["bmw-x1"]); } finally { f.close(); }
});
for (const query of ["ぽるしぇ 911", "911 ぽるしぇ", "ﾎﾟﾙｼｪ　９１１", "911 PORSCHE"]) test(`kana and English source names: ${query}`, () => {
  const f = fixture(); try { assert.deepEqual(f.run(query), ["porsche-911"]); } finally { f.close(); }
});
test("voiced kana and segmented names match without dropping the voiced mark", () => {
  const f = fixture(); try {
    assert.deepEqual(f.run("G めるせです べんつ"), ["mercedes-benz-g-class"]);
    assert.deepEqual(f.run("めるせてす G"), []);
  } finally { f.close(); }
});
test("all query terms must be in the same row and selected maker remains an AND condition", () => {
  const f = fixture(); try {
    assert.deepEqual(f.run("X1 BMW", "maker-1"), ["bmw-x1"]);
    assert.deepEqual(f.run("X1 BMW", "maker-2"), []);
    assert.deepEqual(f.run("BMW C3"), []);
    assert.deepEqual(f.run("BMW X1 unavailable"), []);
  } finally { f.close(); }
});
test("reordered whole model/maker words outrank accidental matches crossing a different maker name", () => {
  const f = fixture([["maker-5", "MG MG MG MG SA SA", "mg-sa"], ["maker-6", "メルセデスAMG MERCEDES-AMG MERCEDES-AMG メルセデス・ベンツAMGGT GT", "mercedes-amg-gt"]]);
  try { assert.deepEqual(f.run("SA MG"), ["mg-sa"]); assert.deepEqual(f.run("MG SA"), ["mg-sa"]); }
  finally { f.close(); }
});
test("previous concatenated, punctuation and Latin diacritic matching stays available", () => {
  const f = fixture(); try {
    for (const query of ["BMWX1", "bmw-x1", "ＢＭＷ・Ｘ１"]) assert.deepEqual(f.run(query), ["bmw-x1"]);
    for (const query of ["CITROËN C3", "C3 citroen", "しとろえん C3"]) assert.deepEqual(f.run(query), ["citroen-c3"]);
  } finally { f.close(); }
});
test("no-match and punctuation input use literal matching without regular-expression injection", () => {
  const f = fixture(); try {
    for (const query of [".*", "[BMW]", "BMW|PORSCHE", '<img src=x onerror="SYNTHETIC_PRIVATE">']) {
      assert.deepEqual(f.run(query), []); assert.equal(f.d.getElementById("catalog-empty").hidden, false);
    }
    assert.equal(f.d.querySelectorAll("img").length, 0);
    assert.equal(f.w.location.href, "https://bimport.jp/cars/");
    assert.deepEqual(f.state(), { requests: 0, events: 0, storage: 0 });
  } finally { f.close(); }
});
test("clearing a multi-term search restores disclosure state, native links, counters and focus", () => {
  const f = fixture(); try {
    const links = [...f.d.querySelectorAll('a')].map(a => a.getAttribute('href'));
    f.run("911 ぽるしぇ"); assert.equal(f.d.querySelectorAll('.catalog-group')[1].open, true);
    f.d.getElementById("catalog-reset").click();
    assert.equal(f.d.activeElement, f.query); assert.equal(f.d.getElementById("catalog-count").textContent, "公開中の6ページ");
    assert.deepEqual([...f.d.querySelectorAll('.catalog-group')].map(g => g.open), [true, false, false, false]);
    assert.deepEqual([...f.d.querySelectorAll('a')].map(a => a.getAttribute('href')), links);
    assert.equal(f.d.getElementById("catalog-empty").hidden, true);
    assert.equal(f.run("　 \t").length, 6);
  } finally { f.close(); }
});
