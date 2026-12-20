// One line from a houseplant that has given up.
// The surrender is declared in the first two words, then the evidence:
// the owner's holiday care notes ranked the cat and even the bins
// above watering the plant.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm done. Your holiday notes: three pages for the cat, a bin schedule, and for me, 'water plants if you remember.' Nobody did.";

const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`line is ${chars} characters; the gate allows 1-160`);
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error("line must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Round-trip: what landed on disk must be exactly the line, byte for byte,
// with no trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("round-trip mismatch: file contents differ from the line");
}

console.log(`wrote ${chars} chars (${Buffer.byteLength(line, "utf8")} bytes) to ${outPath}`);
