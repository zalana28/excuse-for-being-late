import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const text =
  "Sorry I'm late — I got ready in ten minutes, then spent twenty looking for the phone that was already in my hand.";

function validateEntry(value: string): number {
  if (value.trim().length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (/[\r\n]/.test(value)) {
    throw new Error("entry text must be a single line");
  }
  // Spread counts Unicode code points, so the em dash counts as one char.
  const count = [...value].length;
  if (count > MAX_CHARS) {
    throw new Error(`entry text is ${count} chars, over the ${MAX_CHARS}-char cap`);
  }
  return count;
}

const charCount = validateEntry(text);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
