// SPDX-License-Identifier: MIT
// The One-Liner Room: Funniest Programmer Joke
// make.fun competition: u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
//
// Writes one programmer one-liner to /output/entry.txt.
// The joke is chosen against the published judge brief, in the brief's
// own order of importance:
//   1. A one-line programmer joke a programmer recognises from their own
//      week (deleting code to "fix" a bug, green tests, angry users, and
//      a manager rebranding it).
//   2. It turns on the last few words: nothing before "called it a
//      refactor" announces where the laugh is coming from.
//   3. Clear on first read, no footnote or explanation needed.
//   4. Sounds like something a person would actually say out loud.
//   5. Every word works; nothing can be cut without losing the joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const JOKE =
  "I fixed the bug by deleting the feature. The tests pass, the users are furious, and my manager called it a refactor.";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only white space");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  // Self-check gate: read the file back and confirm it is byte for byte
  // the joke the gate will score, so a partial or mangled write can never
  // pass silently.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("self-check failed: /output/entry.txt does not match the joke");
  }
  if (written.length > 140 || written.trim().length === 0) {
    throw new Error("self-check failed: entry fails the 1-140 character gate");
  }
  if (written.includes("\n") || written !== JOKE) {
    throw new Error("self-check failed: entry must be exactly one line, the JOKE constant");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
  console.log(text);
}

main();
