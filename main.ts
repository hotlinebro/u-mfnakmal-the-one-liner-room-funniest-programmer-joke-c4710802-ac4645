// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke to /output/entry.txt,
// then self-checks it against the official gate in RULES.txt:
// UTF-8 text, 1 to 140 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My code passed every test, so I shipped it Friday at 4:59 PM. Then I remembered I wrote the tests too.";

function fail(message: string): never {
  console.error(`self-check FAILED: ${message}`);
  process.exit(1);
}

function selfCheck(text: string): void {
  // Gate 1: length in characters (code points), 1 to 140.
  const length = [...text].length;
  if (length < 1 || length > 140) {
    fail(`length ${length} is outside the 1-140 character range`);
  }
  // Gate 2: not only whitespace.
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  // Gate 3: exactly one line, no line breaks, no trailing newline.
  if (/[\r\n]/.test(text)) {
    fail("entry contains a line break; it must be a single line");
  }
  // Gate 4: valid UTF-8 round-trip (encode then decode must be identical).
  const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  if (roundTrip !== text) {
    fail("entry is not valid UTF-8 text");
  }
  // Gate 5: no forbidden/control characters — only printable characters
  // plus space are allowed (no C0/C1 controls, no DEL, no zero-width
  // or format characters that could hide content from the judge).
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    const isControl = cp < 0x20 || (cp >= 0x7f && cp <= 0x9f);
    const isInvisibleFormat =
      cp === 0x200b || // zero-width space
      cp === 0x200c || // zero-width non-joiner
      cp === 0x200d || // zero-width joiner
      cp === 0xfeff; // byte-order mark
    if (isControl || isInvisibleFormat) {
      fail(
        `entry contains forbidden character U+${cp.toString(16).toUpperCase().padStart(4, "0")}`,
      );
    }
  }
}

selfCheck(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`entry written (${[...ENTRY].length} chars): ${ENTRY}`);
console.log("self-check passed: 1-140 chars, non-blank, single line, valid UTF-8");
