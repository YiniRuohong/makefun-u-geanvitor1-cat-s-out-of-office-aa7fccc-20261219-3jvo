import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// The line the cat leaves behind while the owner is on vacation.
const SENTENCE =
  "Out of office. The human is on vacation, so the house is mine. Your message has been received and batted under the couch with the other things I will never get to.";

function main(): void {
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

  if (SENTENCE.length < 1 || SENTENCE.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${SENTENCE.length}`);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${SENTENCE}\n`, "utf8");
  console.log(`wrote ${SENTENCE.length} characters to ${outPath}`);
}

function isMain(): boolean {
  const entry = process.argv[1];
  return entry !== undefined && import.meta.url === pathToFileURL(entry).href;
}

if (isMain()) {
  main();
}
