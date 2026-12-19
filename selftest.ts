import { EntryError } from "./errors.ts";
import { validateSentence } from "./validate.ts";

type Case = { name: string; text: string; shouldThrow: boolean };

const cases: Case[] = [
  { name: "empty", text: "", shouldThrow: true },
  { name: "too long", text: "x".repeat(200), shouldThrow: true },
  { name: "trailing space", text: "Out of office. ", shouldThrow: true },
  { name: "valid", text: "Out of office.", shouldThrow: false },
  { name: "exact 199", text: "y".repeat(199), shouldThrow: false },
];

let passed = 0;

for (const testCase of cases) {
  let threw: unknown = null;
  try {
    validateSentence(testCase.text);
  } catch (err) {
    threw = err;
  }

  const isEntryError = threw instanceof EntryError;
  const ok = testCase.shouldThrow ? isEntryError : threw === null;
  if (ok) passed += 1;
  console.log(`${ok ? "ok" : "FAIL"} ${testCase.name}`);
}

console.log(passed === cases.length ? "PASS" : `FAIL ${cases.length - passed} of ${cases.length}`);
process.exitCode = passed === cases.length ? 0 : 1;
