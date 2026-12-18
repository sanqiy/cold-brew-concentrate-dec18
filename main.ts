import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one cold brew concentrate recipe, cap 180 characters.
// It has to carry exact grams, a grind cue, a steep time, a
// dilution ratio and one anti-bitterness secret, so every word
// that is not a number or a step was cut. The 1:8 coffee-to-water
// ratio makes a true concentrate; diluting 1:1 lands near normal
// drinking strength. The secret (never squeeze the grounds) is
// the step home brewers most often get wrong, and squeezing is
// exactly what pushes bitter fines through the filter.
const LINE =
  "100g coarse coffee (sea-salt grind) + 800g cold filtered water in a jar; stir, cover, steep 16h, filter. Dilute 1:1 with water. Secret: never squeeze the grounds.";

const CAP = 180;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Recipe must not be empty.");
  }
  if (line !== line.trim()) {
    throw new Error("Recipe must not have leading or trailing whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Recipe must be a single line with no line breaks.");
  }
  // The recipe contract: grams of coffee and water, a steep time
  // and a dilution ratio must all be present as numbers.
  for (const needed of ["100g", "800g", "16h", "1:1"]) {
    if (!line.includes(needed)) {
      throw new Error(`Recipe is missing required detail: ${needed}`);
    }
  }
  if (line.length > CAP) {
    throw new Error(
      `Recipe is ${line.length} characters, over the ${CAP}-character cap.`
    );
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outPath =
    process.env.MAKEFUN_OUTPUT ??
    (outDir ? `${outDir}/entry.txt` : "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length}-character recipe to ${outPath}`);
}

main();
