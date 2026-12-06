// What You'd Do With Your Last $100 — make.fun entry.
// Writes exactly one line (<= 280 characters) to /output/entry.txt
// and self-validates it before emitting anything.
//
// Deterministic: no network, no clock, no randomness. The line is a
// fixed string literal below; this program only checks it and writes it.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

// The line: every dollar accounted for, and the turn at the end.
const LINE =
  "$63 for my daughter's school shoes, $27 for her birthday cake, $10 for candles — because the last $100 isn't mine, it never was.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `line is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

function main(): void {
  validate(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
}

main();
