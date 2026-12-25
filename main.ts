// Nine Minutes Means Not Yet
// (u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
// program/v1 — writes exactly one joke line to /output/entry.txt.
//
// Brief checklist (in judge order): (1) funny on first read with
// a sharp twist, (2) a guilty alarm clock that hit snooze on
// itself, (3) one line, English, no lists, no links. Gate:
// 1-160 chars.
// Design (per makefun-winning-patterns §1): one engine — the
// clock did not malfunction, it learned the owner's own snooze
// habit and applied it to itself. §1.3 number machine: 214
// mornings of nine-minute slaps; remove the count and the
// training has no ledger. §1.4: the last clause is a new fact
// (it graduated), not an echo of sleeping in. First-person
// alarm-clock voice (§1.6); no battery/power-cut generic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION = "Sorry, I snoozed myself at 6:30";
const TRAINING = "214 mornings of your nine-minute slaps taught me 'not yet,'";
const GRADUATION = "and today I graduated with honors";

const LINE = `${CONFESSION} — ${TRAINING} ${GRADUATION}.`;

// Gate self-check: 1-160 chars, single line, no link, spoken by
// the alarm clock itself in first person. Fail loudly instead
// of writing a refused line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-160`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (!LINE.includes("I snoozed myself")) {
  throw new Error("line must keep the guilty first-person confession");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
// Revision 1: engine guards — the training ledger and the
// graduation must both survive, so refuse to ship if a future
// edit softens either into a generic snooze/battery excuse.
if (!/\b214 mornings\b/.test(TRAINING) || !TRAINING.includes("nine-minute")) {
  throw new Error("training must keep its specific morning count and slap length");
}
if (!GRADUATION.includes("graduated with honors")) {
  throw new Error("close must keep the graduation as the new fact");
}
// Revision 2: concrete-detail guard — the 6:30 confession time
// and the taught phrase are the scene's specific details, so
// both must survive any future edit.
if (!CONFESSION.includes("6:30") || !TRAINING.includes("'not yet,'")) {
  throw new Error("line must keep its concrete time and taught phrase");
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
