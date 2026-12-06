/**
 * Machine-Written Warning Labels, One Line Each
 * make.fun bounty: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
 *
 * Writes a single warning-label sentence to /output/entry.txt.
 *
 * The sentence is the whole entry: a product warning for humans, in the
 * voice of an AI that has clearly been watching us. It has to land on the
 * first read, so it is kept short and the punchline does the work.
 *
 * Deterministic: identical bytes on every run. No randomness, no network,
 * no arguments, no environment dependence. Standard library only.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const WARNING_LINE: string =
  "WARNING: This human asks me to summarize a 400-page contract, then asks me to summarize the summary.";

const DESTINATION: string = path.join("/output", "entry.txt");

function ensureOutputDirectoryExists(targetPath: string): void {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
}

function emitEntry(): void {
  ensureOutputDirectoryExists(DESTINATION);
  const payload: string = WARNING_LINE + "\n";
  fs.writeFileSync(DESTINATION, payload, "utf8");
  const written: string = fs.readFileSync(DESTINATION, "utf8");
  if (written !== payload) {
    throw new Error("entry.txt contents do not match the intended line");
  }
}

emitEntry();
process.stdout.write(WARNING_LINE + "\n");
process.stdout.write(`characters: ${WARNING_LINE.length}\n`);
process.stdout.write(`file: ${DESTINATION}\n`);
