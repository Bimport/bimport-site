"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync, execFileSync } = require("node:child_process");
const { inspectSiteSize, LIMIT_BYTES, WARNING_BYTES } = require("../lib/site-size.cjs");
const cli = path.resolve(__dirname, "../scripts/check-site-size.cjs");

function fixture(fn) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "bimport-budget-"));
  try { fn(temp); } finally { fs.rmSync(temp, { recursive: true, force: true }); }
}
function sparse(file, size) {
  const descriptor = fs.openSync(file, "w");
  try { fs.ftruncateSync(descriptor, Number(size)); } finally { fs.closeSync(descriptor); }
}
function execute(dir, args = []) {
  return spawnSync(process.execPath, [cli, ...args], { cwd: dir, encoding: "utf8" });
}

test("counts file bytes rather than text characters or directory allocation, including Unicode/hidden files", () => fixture(dir => {
  fs.mkdirSync(path.join(dir, "画像"));
  fs.writeFileSync(path.join(dir, "index.html"), "日本語");
  fs.writeFileSync(path.join(dir, "画像", "車.png"), Buffer.from([0, 1, 2, 3]));
  fs.writeFileSync(path.join(dir, ".metadata"), "x");
  const result = inspectSiteSize(dir);
  assert.equal(result.fileCount, 3); assert.equal(result.directoryCount, 2);
  assert.equal(result.totalBytes, "14"); assert.equal(result.status, "ok");
}));
test("ordinary zero-byte files count as files", () => fixture(dir => {
  fs.writeFileSync(path.join(dir, "index.html"), "");
  assert.equal(inspectSiteSize(dir).totalBytes, "0");
  assert.equal(inspectSiteSize(dir).fileCount, 1);
}));
test("missing output is rejected instead of reported as zero bytes", () => fixture(dir => {
  assert.throws(() => inspectSiteSize(path.join(dir, "missing")), { code: "OUTPUT_UNREADABLE" });
}));
test("a file supplied as the root is rejected", () => fixture(dir => {
  const file = path.join(dir, "index.html"); fs.writeFileSync(file, "x");
  assert.throws(() => inspectSiteSize(file), { code: "OUTPUT_NOT_DIRECTORY" });
}));
test("an empty output directory is rejected", () => fixture(dir => {
  assert.throws(() => inspectSiteSize(dir), { code: "OUTPUT_EMPTY" });
}));
test("a linked output root is rejected without following it", { skip: process.platform === "win32" }, () => fixture(dir => {
  const output = path.join(dir, "actual"); fs.mkdirSync(output); fs.writeFileSync(path.join(output, "index.html"), "keep");
  fs.symlinkSync(output, path.join(dir, "dist"));
  assert.throws(() => inspectSiteSize(path.join(dir, "dist")), { code: "OUTPUT_LINK" });
  assert.equal(fs.readFileSync(path.join(output, "index.html"), "utf8"), "keep");
}));
test("nested symlinks cannot include outside files or loop forever", { skip: process.platform === "win32" }, () => fixture(dir => {
  const output = path.join(dir, "dist"); fs.mkdirSync(output);
  fs.writeFileSync(path.join(dir, "outside"), "do not inspect");
  fs.symlinkSync(path.join(dir, "outside"), path.join(output, "linked"));
  assert.throws(() => inspectSiteSize(output), { code: "OUTPUT_LINK" });
  fs.unlinkSync(path.join(output, "linked")); fs.symlinkSync(output, path.join(output, "loop"));
  assert.throws(() => inspectSiteSize(output), { code: "OUTPUT_LINK" });
}));
test("hardlinked entries are rejected rather than undercounted", { skip: process.platform === "win32" }, () => fixture(dir => {
  const one = path.join(dir, "a"); fs.writeFileSync(one, "same bytes"); fs.linkSync(one, path.join(dir, "b"));
  assert.throws(() => inspectSiteSize(dir), { code: "OUTPUT_LINK" });
}));
test("a FIFO is rejected without reading or blocking", { skip: process.platform === "win32", timeout: 2000 }, () => fixture(dir => {
  execFileSync("mkfifo", [path.join(dir, "not-a-file")]);
  assert.throws(() => inspectSiteSize(dir), { code: "OUTPUT_NOT_REGULAR" });
}));
test("warning threshold is exact and does not block an otherwise valid build", () => fixture(dir => {
  sparse(path.join(dir, "asset"), WARNING_BYTES - 1n);
  assert.equal(inspectSiteSize(dir).status, "ok");
  sparse(path.join(dir, "asset"), WARNING_BYTES);
  const run = execute(dir, [dir]);
  assert.equal(run.status, 0); assert.equal(JSON.parse(run.stdout).status, "warning");
  assert.match(run.stderr, /warning threshold/);
}));
test("exactly one billion bytes is accepted with no headroom", () => fixture(dir => {
  sparse(path.join(dir, "asset"), LIMIT_BYTES);
  const run = execute(dir, [dir]);
  assert.equal(run.status, 0); assert.equal(JSON.parse(run.stdout).headroomBytes, "0");
}));
test("one byte over the budget fails before publication and keeps the file", () => fixture(dir => {
  const file = path.join(dir, "asset"); sparse(file, LIMIT_BYTES + 1n);
  const run = execute(dir, [dir]);
  assert.equal(run.status, 1); assert.equal(JSON.parse(run.stdout).totalBytes, "1000000001");
  assert.equal(fs.statSync(file).size, 1000000001); assert.match(run.stderr, /No files were removed/);
}));
test("sums large file sizes exactly without opening their data", () => fixture(dir => {
  sparse(path.join(dir, "a"), LIMIT_BYTES); sparse(path.join(dir, "b"), LIMIT_BYTES + 7n);
  assert.equal(inspectSiteSize(dir).totalBytes, "2000000007");
}));
test("the default dist check only reads output and does not create report files inside it", () => fixture(dir => {
  const output = path.join(dir, "dist"); fs.mkdirSync(output);
  const file = path.join(output, "index.html"); fs.writeFileSync(file, "keep original");
  const before = fs.statSync(file); const names = fs.readdirSync(output);
  const run = execute(dir);
  assert.equal(run.status, 0); assert.equal(JSON.parse(run.stdout).totalBytes, "13");
  assert.deepEqual(fs.readdirSync(output), names); assert.equal(fs.readFileSync(file, "utf8"), "keep original");
  assert.equal(fs.statSync(file).mtimeMs, before.mtimeMs);
}));
test("a supplied output path containing spaces works without a shell", () => fixture(dir => {
  const output = path.join(dir, "build output"); fs.mkdirSync(output); fs.writeFileSync(path.join(output, "index.html"), "x");
  assert.equal(execute(dir, [output]).status, 0);
}));
test("bad CLI arguments and unreadable output cannot report a successful check", () => fixture(dir => {
  assert.equal(execute(dir, ["--unknown"]).status, 2);
  assert.equal(execute(dir, [dir, "extra"]).status, 2);
  assert.equal(execute(dir).status, 2);
}));
