"use strict";

const fs = require("node:fs");
const path = require("node:path");

// Conservative decimal interpretation of the published GitHub Pages 1 GB limit.
const LIMIT_BYTES = 1_000_000_000n;
const WARNING_BYTES = 950_000_000n;

class SiteSizeError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "SiteSizeError";
    this.code = code;
  }
}

function inspectSiteSize(directory) {
  const root = path.resolve(directory);
  let total = 0n;
  let files = 0;
  let directories = 0;
  const stack = [root];

  while (stack.length) {
    const current = stack.pop();
    let stat;
    try {
      stat = fs.lstatSync(current, { bigint: true });
    } catch (error) {
      throw new SiteSizeError("OUTPUT_UNREADABLE", "Cannot inspect build output (" + error.code + ").");
    }
    if (stat.isSymbolicLink()) {
      throw new SiteSizeError("OUTPUT_LINK", "Build output contains a symbolic link; no linked target was followed.");
    }
    if (stat.isDirectory()) {
      directories++;
      let names;
      try {
        names = fs.readdirSync(current);
      } catch (error) {
        throw new SiteSizeError("OUTPUT_UNREADABLE", "Cannot list build output (" + error.code + ").");
      }
      for (const name of names.sort().reverse()) stack.push(path.join(current, name));
    } else if (stat.isFile()) {
      if (current === root) throw new SiteSizeError("OUTPUT_NOT_DIRECTORY", "Build output must be a directory.");
      if (stat.nlink > 1n) throw new SiteSizeError("OUTPUT_LINK", "Build output contains a hard link; use ordinary copied files.");
      files++;
      total += stat.size;
    } else {
      throw new SiteSizeError("OUTPUT_NOT_REGULAR", "Build output contains a non-regular filesystem entry.");
    }
  }
  if (!files) throw new SiteSizeError("OUTPUT_EMPTY", "Build output contains no files.");

  return {
    status: total > LIMIT_BYTES ? "over-limit" : total >= WARNING_BYTES ? "warning" : "ok",
    fileCount: files,
    directoryCount: directories,
    // Decimal strings preserve exact bytes without JSON/Number rounding.
    totalBytes: total.toString(),
    limitBytes: LIMIT_BYTES.toString(),
    warningBytes: WARNING_BYTES.toString(),
    headroomBytes: (LIMIT_BYTES - total).toString()
  };
}

module.exports = { inspectSiteSize, SiteSizeError, LIMIT_BYTES, WARNING_BYTES };
