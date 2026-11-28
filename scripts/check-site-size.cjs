#!/usr/bin/env node
"use strict";

const path = require("node:path");
const { inspectSiteSize } = require("../lib/site-size.cjs");

function main(args = process.argv.slice(2)) {
  if (args.length > 1 || args.some(arg => arg.startsWith("-"))) {
    console.error("Usage: node scripts/check-site-size.cjs [build-output-directory]");
    return 2;
  }
  try {
    const result = inspectSiteSize(args[0] || path.join(process.cwd(), "dist"));
    console.log(JSON.stringify({ node: process.versions.node, ...result }));
    if (result.status === "over-limit") {
      console.error("Site exceeds the 1000000000-byte publication budget. No files were removed or rewritten.");
      return 1;
    }
    if (result.status === "warning") {
      console.error("Site is at or above the 950000000-byte warning threshold. Review remaining capacity before adding assets.");
    }
    return 0;
  } catch (error) {
    console.error((error.code || "OUTPUT_CHECK_FAILED") + ": " + error.message);
    return 2;
  }
}

if (require.main === module) process.exitCode = main();
module.exports = { main };
