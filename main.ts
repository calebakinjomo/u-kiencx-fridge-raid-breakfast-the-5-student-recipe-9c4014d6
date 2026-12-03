import { mkdirSync, writeFileSync } from "node:fs";

// "The 7am Power Pan" — a 10-minute, high-protein student breakfast.
// One pan, one hob, basic-fridge ingredients only. Deterministic output:
// the same entry text is written on every run.
const ENTRY = `The 7am Power Pan

One pan, one hob, ten minutes, ~31g protein. Built from whatever is in a student fridge.

You need (1 serving):
- 2 eggs
- 40g oats
- 100g Greek yogurt
- 80g frozen mixed veg
- 1 slice of bread
- 1 tsp oil, a pinch of salt, a pinch of pepper, a pinch of chilli flakes

1. Heat the oil in a pan over medium-high heat. Tip in the frozen veg and fry for 2 minutes, stirring once.
2. While it cooks, beat the eggs with the oats, a pinch of salt and pepper. Pop the bread in the toaster.
3. Pour the egg and oat mix over the veg and swirl to cover the pan. Cook 2 minutes until the edges set.
4. Flip or fold it once and cook 1 more minute until the egg is set through.
5. Slide onto a plate, dollop the yogurt on top, sprinkle chilli flakes. Eat with the toast.

Protein: 2 eggs ~12g + yogurt ~10g + oats ~5g + bread ~4g = ~31g. The oats make it filling, the yogurt cools the chilli, and the whole thing costs pennies. One pan to wash.`;

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
