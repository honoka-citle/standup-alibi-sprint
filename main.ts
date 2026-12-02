// Standup Alibi Sprint (make.fun): one line, the funniest excuse for
// missing the morning standup, at most 180 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Missed standup because my desk became a crime scene: the cat spilled my coffee, then sat on the evidence and refused to testify until fed.";

// Write the line verbatim so every run is byte-identical; the cat has
// since been fed and the evidence released.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
