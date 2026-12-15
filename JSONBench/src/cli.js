#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { formatJson, getStats, minifyJson, parseJson } from "./jsonbench.js";

function usage() {
  return [
    "Usage: jsonbench <validate|format|minify|stats> <file|-> [--indent 2]",
    "Use '-' as the file to read from standard input.",
  ].join("\n");
}

function readInput(path) {
  return path === "-" ? readFileSync(0, "utf8") : readFileSync(path, "utf8");
}

export function run(argv, io = {}) {
  const stdout = io.stdout ?? process.stdout;
  const stderr = io.stderr ?? process.stderr;
  const command = argv[0];
  const file = argv[1];

  if (command === "--help" || command === "-h" || argv.length === 0) {
    stdout.write(`${usage()}\n`);
    return 0;
  }
  if (!(["validate", "format", "minify", "stats"].includes(command)) || !file) {
    stderr.write(`${usage()}\n`);
    return 2;
  }

  try {
    const input = readInput(file);
    if (command === "validate") {
      parseJson(input);
      stdout.write("Valid JSON\n");
    } else if (command === "format") {
      const index = argv.indexOf("--indent");
      const indent = index === -1 ? 2 : Number(argv[index + 1]);
      stdout.write(`${formatJson(input, indent)}\n`);
    } else if (command === "minify") {
      stdout.write(`${minifyJson(input)}\n`);
    } else if (command === "stats") {
      stdout.write(`${JSON.stringify(getStats(input), null, 2)}\n`);
    }
    return 0;
  } catch (error) {
    stderr.write(`jsonbench: ${error.message}\n`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = run(process.argv.slice(2));
}
