// The Funniest Deadline Excuse — one-line entry.
// A chain of small disasters ending in absurd blame-shifting:
// the cat deletes the file, then blames the printer.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late - my cat sat on the keyboard, deleted the file, and blamed the printer.";

if (!ENTRY.trim() || ENTRY.length > 120) {
  throw new Error("entry must be 1-120 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
