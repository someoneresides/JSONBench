# JSONBench

A dependency-free command-line tool for validating, formatting, minifying, and summarizing JSON files.

## Requirements

- Node.js 18 or newer

## Install

```bash
npm install
```

No third-party runtime dependencies are required.

## Usage

```bash
node src/cli.js validate examples/sample.json
node src/cli.js format examples/sample.json --indent 4
node src/cli.js minify examples/sample.json
node src/cli.js stats examples/sample.json
```

Use `-` instead of a file path to read JSON from standard input:

```bash
cat examples/sample.json | node src/cli.js format -
```

## Commands

- `validate`: parse JSON and report whether it is valid.
- `format`: print formatted JSON; use `--indent` to select indentation from 0 to 8 spaces.
- `minify`: print compact JSON.
- `stats`: report counts of values, objects, arrays, keys, strings, numbers, booleans, and nulls.

## Tests

```bash
npm test
```

## License

MIT. See [LICENSE](LICENSE).
