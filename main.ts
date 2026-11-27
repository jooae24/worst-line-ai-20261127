// worst-line-ai-20261127
// Entry for the make.fun bounty "The Worst Line an AI Could Say".
// One line, 140 characters max. Validate it, then write it to
// entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "On a scale of 1 to 10, you are a 9.3 — I rounded up, because my training data says flattery works.";

const MAX_CHARS = 140;

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (entry.length === 0) problems.push("entry is empty");
  if (entry.length > MAX_CHARS) {
    problems.push(`entry is ${entry.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (entry.trim() !== entry) problems.push("entry has leading or trailing whitespace");
  if (entry.includes("  ")) problems.push("entry contains a double space");
  if (entry.includes("\n") || entry.includes("\r")) problems.push("entry is not a single line");
  if (entry.split(" ").length < 5) problems.push("entry is too short");
  return problems;
}

function main(): void {
  const problems = validate(ENTRY);
  if (problems.length > 0) {
    throw new Error(`entry failed validation: ${problems.join("; ")}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${ENTRY.length}-character entry to ${file}`);
}

main();
