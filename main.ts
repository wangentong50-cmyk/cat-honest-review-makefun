// One Line Only: Your Cat's Honest Review of You — make.fun entry.
// The cat rates its human two stars, with itemized complaints: the
// food is late, the doors stay shut, and the laptop — the cat's bed —
// keeps getting warm and then taken away. The laptop-as-bed is the
// detail that makes it a real cat's review, not a generic one.
// Revised: 115 chars, inside the 120-char gate — two stars, itemized,
// with the laptop-as-bed as the detail that sells it.
// Writes one original review to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Two stars. The food is late, the doors stay shut, and my bed — his laptop — keeps getting warm and then taken away.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
