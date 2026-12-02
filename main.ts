// The Alarm Clock's Funniest Excuse — the clock blames its snooze button,
// which has unionised and now permits exactly one ring per hour.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Gate: 1-100 characters, single line, the excuse itself, not a description.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My snooze button unionised — one ring per hour, take it up with management.";

if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
