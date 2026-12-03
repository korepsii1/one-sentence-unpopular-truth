// One Sentence, One Unpopular Truth (u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
// Writes the entry — exactly one sentence — to the output directory.
// The gate allows 1–200 UTF-8 characters, not whitespace only; this entry
// is 111 characters including its trailing newline, one sentence, no list.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your inbox is not full of urgent work; it is full of other people's priorities wearing an urgent subject line.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")}`);
