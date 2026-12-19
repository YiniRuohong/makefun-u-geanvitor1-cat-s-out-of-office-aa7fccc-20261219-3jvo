// Writes a validated out-of-office sentence to the path named by
// MAKEFUN_OUTPUT, or to output/entry.txt under the current working directory
// when that environment variable is unset.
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

async function main(): Promise<void> {
  const sentence = validateSentence(SENTENCE);

  for (const line of describeSentence(sentence)) {
    console.log(`${tag("entry")} ${line}`);
  }

  const target = outputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${sentence}\n`, "utf8");

  console.log(`${tag("entry")} wrote ${formatCount(sentence.length)} to ${formatPath(target)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
