// The Cat's One-Line Resignation Letter
// One line, under 25 words, in which a house cat formally resigns
// from living with its human. Writes the line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Dear Human, I hereby resign: you closed the bathroom door, served yesterday's chicken, and called my 3 a.m. sprint 'a problem.'`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n");
console.log(text);
