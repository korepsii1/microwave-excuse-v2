import { mkdirSync, writeFileSync } from "node:fs";

// The Microwave's Best Excuse — make.fun bounty (v2)
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// One line: the excuse a microwave gives when it stops heating food
// but keeps spinning. Gate: UTF-8 text, 1-280 chars, single line.
//
// v1 ("My magnetron filed for PTO...") scored 64.0%, rank 109/1665:
// office jargon (PTO) is not a microwave's voice, two clauses, clever
// rather than repeatable. v2 is the opposite: one short sentence, first
// person, one specific kitchen detail. A lazy Susan only spins — it never
// heats — so "rebranding" as one IS the excuse for spinning cold food.
const ENTRY = "I quit heating and rebranded as a lazy Susan.";

// Defensive check: the sealed gate wants UTF-8 text of 1-280 chars,
// a single line, and not only whitespace. Fail loudly instead of
// writing an entry the gate would refuse.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.includes("\n") ||
  ENTRY.trim().length === 0
) {
  throw new Error("ENTRY violates the 1-280 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
