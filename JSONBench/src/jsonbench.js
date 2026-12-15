/** Parse JSON text and return its value. */
export function parseJson(input) {
  if (typeof input !== "string") {
    throw new TypeError("JSON input must be a string.");
  }
  return JSON.parse(input);
}

/** Return a formatted JSON string. */
export function formatJson(input, indent = 2) {
  if (!Number.isInteger(indent) || indent < 0 || indent > 8) {
    throw new RangeError("Indent must be an integer from 0 to 8.");
  }
  return JSON.stringify(parseJson(input), null, indent);
}

/** Return compact JSON text. */
export function minifyJson(input) {
  return JSON.stringify(parseJson(input));
}

/** Count JSON value types and object keys recursively. */
export function getStats(input) {
  const value = typeof input === "string" ? parseJson(input) : input;
  const stats = {
    values: 0,
    objects: 0,
    arrays: 0,
    keys: 0,
    strings: 0,
    numbers: 0,
    booleans: 0,
    nulls: 0,
  };

  function visit(item) {
    stats.values += 1;
    if (item === null) {
      stats.nulls += 1;
    } else if (Array.isArray(item)) {
      stats.arrays += 1;
      for (const child of item) visit(child);
    } else if (typeof item === "object") {
      stats.objects += 1;
      const entries = Object.entries(item);
      stats.keys += entries.length;
      for (const [, child] of entries) visit(child);
    } else if (typeof item === "string") {
      stats.strings += 1;
    } else if (typeof item === "number") {
      stats.numbers += 1;
    } else if (typeof item === "boolean") {
      stats.booleans += 1;
    }
  }

  visit(value);
  return stats;
}
