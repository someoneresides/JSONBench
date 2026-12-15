import test from "node:test";
import assert from "node:assert/strict";
import { formatJson, getStats, minifyJson, parseJson } from "../src/jsonbench.js";
import { run } from "../src/cli.js";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const sample = '{"name":"demo","items":[1,true,null],"meta":{"ok":false}}';

test("parses valid JSON", () => {
  assert.deepEqual(parseJson('{"ok":true}'), { ok: true });
});

test("rejects invalid JSON", () => {
  assert.throws(() => parseJson('{oops}'), SyntaxError);
});

test("formats JSON with the requested indentation", () => {
  assert.equal(formatJson('{"a":1}', 4), '{\n    "a": 1\n}');
});

test("rejects invalid indentation", () => {
  assert.throws(() => formatJson('{}', 9), RangeError);
});

test("minifies JSON", () => {
  assert.equal(minifyJson('{ "a": 1 }'), '{"a":1}');
});

test("counts nested JSON values", () => {
  assert.deepEqual(getStats(sample), {
    values: 8, objects: 2, arrays: 1, keys: 4,
    strings: 1, numbers: 1, booleans: 2, nulls: 1,
  });
});


test("CLI validates the bundled example", () => {
  const output = { value: "", write(chunk) { this.value += chunk; } };
  const errors = { value: "", write(chunk) { this.value += chunk; } };
  const example = resolve(dirname(fileURLToPath(import.meta.url)), "../examples/sample.json");
  assert.equal(run(["validate", example], { stdout: output, stderr: errors }), 0);
  assert.equal(output.value, "Valid JSON\n");
  assert.equal(errors.value, "");
});
