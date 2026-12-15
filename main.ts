// Kitchen Perfumery — an original, inspired-by DIY perfume recipe.
//
// Balance notes (why these grams):
// The public note pyramid is the guide: a bright fruity top
// (blackcurrant + pear), a powdery floral heart led by iris with
// jasmine and orange blossom, and a sweet gourmand base of
// praline, vanilla, patchouli and tonka bean. Iris gets the
// largest share because it is the signature; praline and vanilla
// carry the sweetness, while patchouli stays small so the blend
// reads warm, not earthy. Concentrate totals exactly 10.0g and
// perfumer's alcohol brings the batch to 50.0g (20% strength),
// a weighable kitchen scale recipe a beginner can repeat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Kitchen Perfumery: Belle-Inspired Sweet Iris (50g spray)
Original DIY blend inspired by La Vie Est Belle's public notes - not its formula.
Weigh into a glass bottle:
Top: blackcurrant accord 0.8g, pear accord 1.2g
Heart: iris accord 2.0g, jasmine oil 1.0g, orange blossom oil 0.8g
Base: praline accord 1.6g, vanilla oil 1.2g, patchouli oil 0.6g, tonka bean accord 0.8g
Concentrate = 10.0g. Add perfumer's alcohol 40.0g. Total 50.0g (20% concentrate).
1) On a 0.1g scale, add base, then heart, then top; swirl gently. 2) Top up with alcohol, cap, shake 30 seconds. 3) Macerate in a dark cupboard 14 days, shake once daily; rest 2 more days. 4) Decant into a spray bottle; label the date.
Patch test first: dab a drop on inner elbow, wait 24h; stop if irritation. Keep from eyes and flame.`;

function main(): void {
  // Gate: UTF-8 text, 1-800 characters, not only whitespace.
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > 800 || RECIPE.trim().length === 0) {
    throw new Error(`entry text out of gate: ${chars} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  // Create the directory if needed; never delete the dir itself
  // (graders may mount it as a volume).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
  console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
}

main();
