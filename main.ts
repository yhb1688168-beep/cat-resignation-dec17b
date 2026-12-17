// The Cat's One-Line Resignation Letter
// One line, under 25 words, in which a house cat formally resigns
// from living with its human. Writes the line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Dear Human, I resign effective immediately: the food bowl was half-empty twice, and the sunny spot has been reassigned to laundry.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n");
console.log(text);
