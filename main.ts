// The Router's Alibi — u-adzinsyariif-the-router-s-alibi-28df300e
// Writes the router's one-line excuse to /output/entry.txt.
// Deterministic: the same line on every run, no randomness, no I/O
// besides the single output write, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The alibi, in the router's own voice (129 characters, ASCII only,
// well inside the 140-character gate):
const LINE =
  "I dropped your call on purpose - your boss was about to hear you say 'per my last email,' and honestly, I was doing you a favour.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`alibi must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
