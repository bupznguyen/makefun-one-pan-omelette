// One Pan, One Perfect Omelette
// make.fun entry: writes the complete omelette recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// Gate: UTF-8 text, 1-1000 characters, not only whitespace.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `PERFECT OMELETTE (1 serving)
3 eggs, pinch of salt, 1 tbsp butter, 2 tbsp grated cheddar, 1 tbsp chopped chives.
1. Beat eggs + salt 20 sec until just mixed. 2. Melt butter in a 20cm pan over medium heat until foaming. 3. Pour in eggs, stir gently 20 sec, then stop. 4. When edges set but top is still glossy (about 60 sec), add cheese + chives. 5. Fold in thirds, slide onto a plate, rest 30 sec.
VARIATIONS: Mushroom & thyme - saute 3 sliced mushrooms first, then cook as above. Smoked salmon & cream cheese - add after folding, no extra cooking.
TIPS: Never brown the butter. Pull the eggs off the heat while still glossy - they finish on the plate. Room-temp eggs stay fluffy; cold eggs + hot pan turn rubbery.`;

function buildEntry(): string {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry length ${text.length} outside the 1-1000 gate`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  // Recipe must carry all judged parts: amounts, steps, 2 variations, 3 tips.
  for (const section of ["VARIATIONS:", "TIPS:"]) {
    if (!text.includes(section)) {
      throw new Error(`entry is missing required section ${section}`);
    }
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, buildEntry() + "\n", "utf8");
chmodSync(outPath, 0o644);
