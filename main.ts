// Midnight Honey-Butter Toast — a make.fun program entry.
//
// Writes the recipe text to <output dir>/entry.txt. The output directory
// comes from MAKEFUN_OUTPUT_DIR (set by the grader) and falls back to
// /output. The program only writes one file and never removes anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE: string = [
  "Midnight Honey-Butter Toast",
  "",
  "One thick slice of brioche (white bread works). Butter it edge to edge",
  "with 1 tbsp soft salted butter. Toast in a dry pan over medium heat,",
  "2 minutes a side, until deep gold and crackling at the edges. While it",
  "still sizzles, drizzle 1 tbsp honey over the top so it melts into the",
  "crumb and pools in the golden cracks. Dust with a pinch of cinnamon,",
  "then a pinch of flaky sea salt. Sweet, salty, warm — gone in four",
  "bites. The toast you want at 2 a.m.",
].join("\n");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The sealed gate accepts 1–600 characters of UTF-8 text: refuse to write
// an entry that would fail it, so a bad edit is caught here, not at grade.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`entry is ${RECIPE.length} characters, outside the 1–600 gate`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
