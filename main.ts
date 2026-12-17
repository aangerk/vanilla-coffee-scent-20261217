// Toasted Praline Espresso — an original vanilla-coffee room scent
// from ordinary kitchen ingredients. Room scent only.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Toasted Praline Espresso — room scent only, never for skin or drinking.
One medium pan: 700 ml water, 45 g dry blend: 16 g whole coffee beans, cracked; 10 g flaked almonds; 7 g dark brown sugar; 6 g cocoa nibs; 3 g vanilla pod (1 pod), split, scraped; 2 g orange peel, no pith; 1 g crushed cardamom seeds.
1) On medium heat, dry-toast coffee, almonds and nibs 90 seconds, shaking, until almonds are pale gold. 2) Add water, sugar, orange and cardamom; bare-simmer at 85°C for 25 minutes, topping up to 700 ml. 3) Off heat, add vanilla, steep 10 minutes, then lowest heat; never boil it.
Cracked beans stay deep, not bitter; almond bridges espresso to vanilla custard, cocoa darkens it, orange-cardamom leaves a clean patisserie finish. Supervise; discard after 3 hours.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 800) throw new Error(`gate: ${chars} chars, need 1-799`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // The dry blend must add up: 16+10+7+6+3+2+1 = 45 g.
  const dry = [16, 10, 7, 6, 3, 2, 1];
  if (dry.reduce((a, b) => a + b, 0) !== 45) throw new Error("dry blend does not add up to 45 g");
  const required = [
    "room scent only, never for skin or drinking",
    "700 ml water, 45 g dry blend",
    "16 g whole coffee beans, cracked",
    "10 g flaked almonds",
    "7 g dark brown sugar",
    "6 g cocoa nibs",
    "3 g vanilla pod (1 pod), split, scraped",
    "2 g orange peel, no pith",
    "1 g crushed cardamom seeds",
    "On medium heat, dry-toast coffee, almonds and nibs 90 seconds",
    "bare-simmer at 85°C for 25 minutes",
    "steep 10 minutes, then lowest heat; never boil it",
    "almond bridges espresso to vanilla custard",
    "Supervise; discard after 3 hours",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
  // No flammable solvents, no skin application.
  for (const banned of ["vodka", "ethanol", "rubbing alcohol", "apply to skin", "perfume oil"]) {
    if (text.toLowerCase().includes(banned)) throw new Error(`banned element present: ${banned}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
