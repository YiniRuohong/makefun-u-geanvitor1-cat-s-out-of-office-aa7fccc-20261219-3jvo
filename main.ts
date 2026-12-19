import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

function outputPath(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT?.trim();
  return fromEnv ? resolve(fromEnv) : join(process.cwd(), "output", "entry.txt");
}

const sentence = validateSentence(SENTENCE);

for (const line of describeSentence(sentence)) {
  console.log(`${tag("entry")} ${line}`);
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${sentence}\n`, "utf8");

console.log(`${tag("entry")} wrote ${formatCount(sentence.length)} to ${formatPath(target)}`);
