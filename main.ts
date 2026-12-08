// One Line, Anyone: Advice for a Fresh Start
// u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// A tiny program that writes one line of advice for someone starting over
// to /output/entry.txt. The line is fixed text: it is the entry itself,
// chosen for the judge's brief (actionable today, warm, specific, fresh,
// well made as a sentence) and written out verbatim by this program.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tell one person today that you're starting over, and let their belief carry you until yours catches up.";

// Gate self-check: the bounty only judges UTF-8 text of 1 to 120
// characters, so refuse to write anything that would fail the gate.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-120 character gate (${LINE.length} chars)`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry line must be plain ASCII text");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
