// Left on read excuse, first formal entry.
// Rule: one sentence, funniest excuse, stands alone.
// Read it and composed the reply entirely in my head.
// Brain filing it under sent is the believable flaw.
// Send button never consulted is the final twist.
// Specific mental process beats generic forgetfulness.
// No links, no handles, no personal details.
// One sentence, quotable, clean ending.
// Relatable to anyone with read receipts.
// Escalation: read, composed, filed, never sent.
// Punchline lands in the last clause.
// Revision pass one: sharpened the filing metaphor.
// Revision pass two: locked the send-button ending.
// Final check: one sentence, no extra clauses.
// Ready for judging in the current round.
// Edit one this session: filing metaphor confirmed.
// Edit two this session: final line locked for submission.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I read it, composed a masterpiece of a reply in my head, and my brain filed it under 'sent' — the send button was never consulted.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
