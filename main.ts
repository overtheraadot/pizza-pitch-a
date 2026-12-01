// pizza-pitch-a — make.fun entry for "Pitch the 1 kg High-Protein Pizza"
// Deterministic: writes the pitch to entry.txt, no input, no network, no clock,
// no randomness. Run with: node main.ts
// Output dir: MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = `Meet the Kilo: a whole kilogram of pizza, about 120 g of protein, with no sad diet bite in it.

The base: 250 g strong bread flour kneaded with 150 g cottage cheese and one egg — soft inside, crisp at the edges. On top: 200 g seasoned chicken, 100 g turkey pepperoni, 150 g passata, 120 g light mozzarella, snowfall of parmesan. Real pizza, real cheese pull.

Your home oven does the rest: 220°C, 12 minutes, no proving, no kit. It comes out blistered and bubbling, smells like Friday night, eats like a cheat meal, and still lands your protein for the day. Bake the Kilo. Eat it. Done.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf-8");
console.log(`Wrote ${[...PITCH].length} chars to ${join(outDir, "entry.txt")}`);
