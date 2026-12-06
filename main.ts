// Last Slice, One Line — make.fun bounty entry.
//
// Writes a single one-liner, spoken by the last slice of pizza left
// in the box that nobody took, to /output/entry.txt.
//
// The line: the people who left the slice behind are already blaming
// each other for eating it, while the slice is still sitting in the
// box, taking notes. Setup and punch in one breath, punch at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "They blamed each other for eating me \u2014 I'm still in the box, taking notes.";

// The gate: /output/entry.txt must be UTF-8, 1-140 characters, not
// only whitespace. Refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line fails the gate (${LINE.length} chars).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters (${Buffer.byteLength(LINE, "utf8")} bytes) to /output/entry.txt`);
