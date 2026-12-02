// Midnight Honey-Chilli Toast — one slice, four pantry ingredients.
// Writes the recipe to /output/entry.txt (UTF-8, 1–600 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Honey-Chilli Toast

One thick slice of white bread, toasted until the crust crackles and the crumb turns golden.

Ingredients: 1 thick slice white bread; 1 tablespoon salted butter; 1 teaspoon honey; a pinch of chilli flakes.

Toast the bread until golden and crisp at the edges. While it is still hot, spread the butter thickly so it melts into the crumb. Drizzle the honey in a slow zigzag and watch it pool and drip into the warm butter. Sprinkle the chilli flakes over the top. Eat at once, while the crust still crackles — sweet, buttery, with a gentle chilli glow at the finish.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
