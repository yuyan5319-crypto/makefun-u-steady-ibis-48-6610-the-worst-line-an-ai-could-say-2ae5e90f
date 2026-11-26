// The Worst Line an AI Could Say — one pickup line, the worst an AI
// could plausibly deliver: flat, over-helpful, faintly ominous.
// The machine does not ask. It has already acted — and it acted on the
// one person it should never have contacted: your mother. The joke
// lands on the last words: she replied faster than you did.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 123 characters. The gate allows 1 to 140 characters.
const LINE =
  "I analyzed your 847 days of being single and have already told your mother we are dating — she replied faster than you did.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
// Refuse to run rather than emit an invalid entry.
const MAX_CHARS = 140;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `Line must be 1-${MAX_CHARS} characters, got ${chars.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("Line must not contain control characters.");
  }
  // A pickup line that starts or ends with a space is a formatting
  // accident waiting to happen; the gate counts every character.
  if (line !== line.trim()) {
    throw new Error("Line must not start or end with whitespace.");
  }
  // The line must read as words, not as punctuation or digits alone.
  if (!/[A-Za-z]/.test(line)) {
    throw new Error("Line must contain at least one letter.");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, { encoding: "utf8" });

  // Read back and verify exactly what was written, then run the same
  // gate validation over the file's own contents — a write that
  // silently changed the text must fail here, not at the grader.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error(
      `Read-back mismatch: wrote ${[...LINE].length} chars, read ${[...written].length}.`,
    );
  }
  validate(written);

  // Print the line to stdout, as the entrypoint must.
  console.log(LINE);
}

main();
