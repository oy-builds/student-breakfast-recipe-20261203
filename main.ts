// Fridge Raid Breakfast: The $5 Student Recipe
// Generates the entry text (a complete 10-minute, high-protein, one-pan
// student breakfast recipe) and writes it to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `THE GOLDEN DORM SCRAMBLE — one pan, 10 minutes.
Protein: ~21 g per serving. Cost: about $1.50.

Ingredients (1 serving):
- 2 eggs
- 1 slice bread
- 1 tbsp butter or oil
- 60 g frozen spinach
- 2 tbsp Greek yogurt
- Salt, pepper, chilli flakes

Steps:
1. Melt the butter in a pan over medium heat. Toast the bread 1 min per side, then set aside.
2. Toss the frozen spinach into the same pan and cook 2 min until wilted.
3. Beat the eggs with a pinch of salt, pour in, and stir gently for 2 min until just set and creamy.
4. Pile the eggs onto the toast, dollop the yogurt on top, and finish with pepper and chilli flakes.

Why it works: eggs and yogurt bring the protein, spinach and toast bring the greens and carbs, and there is only one pan to wash — a proper breakfast for less than a third of a fiver.
`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  const trimmed = ENTRY.trim();
  if (trimmed.length < 1 || trimmed.length > 1000) {
    throw new Error(`entry length ${trimmed.length} is outside 1-1000 characters`);
  }
  if (!/\S/.test(ENTRY)) {
    throw new Error("entry is only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match generated entry");
  }
  console.log(`wrote ${outPath} (${Buffer.byteLength(ENTRY, "utf8")} bytes, ${trimmed.length} chars)`);
}

main();
