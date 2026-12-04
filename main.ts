// One Line Only: Your Cat's Honest Review of You — entry program.
//
// Writes one line of text, at most 120 characters, and nothing else:
// the honest review its cat would give it as its human, covering
// the food service, the closed doors, the laptop that is now a bed,
// and the 3am zoomies policy. Node 22, no dependencies, no network;
// run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "Food: slow. Doors: closed. Laptop: warm bed. 3am zoomies: non-negotiable. Two stars — still knocking glasses off tables.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
