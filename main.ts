// Left on read final rewrite after round two.
// Sixteen candidates, grocery store scene won.
// Answering out loud is a specific human error.
// Avocados as secret keepers is the reversal.
// One sentence, apology first, punchline last.
// Revision one: avocados confirmed as witnesses.
// Revision two: final excuse locked for submission.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry — I read it in the grocery store, answered out loud to the avocados, and they have been keeping your secret ever since.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
