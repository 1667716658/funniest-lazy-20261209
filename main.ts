// funniest-lazy — one-line lazy joke entry for make.fun
// Writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output).
// Node standard library only; runs directly with Node >= 22 type stripping,
// and also works as plain JavaScript-compatible TypeScript.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "My spirit animal is a phone at 1%: technically awake, but refusing to do anything until somebody plugs me in.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
const length: number = [...entry].length;
if (length < 1 || length > 200) {
  throw new Error(`entry length ${length} is outside 1-200 characters`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${length} characters) to ${outputDir}`);
