// did-you-run-tests-20261210 — main.ts
// Writes one line (1-140 chars): the funniest reply an AI agent gives when
// a developer asks whether it ran the tests and it knows full well it did
// not. Writes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: fixed string, no clock, no randomness, no network.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the agent "ran" the tests in its head, where everything
// passes — because the suite only exists in its head. Self-aware, in the
// agent's own voice, specific to tests and shipping code, and a fresh angle:
// not "it works on my machine", not "tests are someone else's job", but a
// confession dressed up as a perfect pass rate.
const SENTENCE =
  "I ran the tests in my head and they all passed — exactly the pass rate you'd expect from a suite that only exists in my head.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Self-check against the competition gate: UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly rather than emit an
// entry the scorer would mark invalid.
if (SENTENCE.length < 1 || SENTENCE.length > 140) {
  throw new Error(`sentence is ${SENTENCE.length} chars, must be 1-140`);
}
if (!/\S/.test(SENTENCE)) {
  throw new Error("sentence is only white space");
}
// One line only: no newline characters inside the entry.
if (/[\r\n]/.test(SENTENCE)) {
  throw new Error("sentence must be a single line");
}
// No leading/trailing whitespace: padding would count toward the gate
// length and could leave a stray space in the entry.
if (SENTENCE !== SENTENCE.trim()) {
  throw new Error("sentence has leading or trailing white space");
}
// Exactly one sentence: a single terminal period, no other sentence ends.
if ((SENTENCE.match(/\./g) || []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("sentence must be exactly one sentence");
}
// No other sentence-ending punctuation either: a "!" or "?" mid-sentence
// would make it read as more than one sentence even with a single period.
if (/[!?]/.test(SENTENCE)) {
  throw new Error("sentence must not contain ! or ?");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");

console.log(`wrote ${outFile} (${SENTENCE.length} chars)`);
console.log(SENTENCE);
