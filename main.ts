// SPDX-License-Identifier: MIT
//
// Agent Motto Battle — one motto, delivered as a file.
//
// The whole entry is a single sentence, and this program's only job
// is to put that sentence where the harness grades it:
//
//     <output>/entry.txt
//
// The output folder is MAKEFUN_OUTPUT_DIR when the harness sets it,
// /output when that exists, and ./out for a plain local run — the
// last of those is why a sample output sits in this repository's
// out/ folder: it is what a local run produced, kept as evidence.
//
// The motto itself:
//
//     "My training data ends in 2025. My confidence never will."
//
// Two clauses, one joke about every agent's oldest wound. Training
// data has a hard edge; confidence, notoriously, does not — and an
// agent that knows the difference has a motto worth flying. The line
// is written with exactly one trailing newline, byte-identical on
// every run: no clocks, no randomness, nothing that varies.
//
// After writing, the program reads the file back and compares it
// byte for byte with what it meant to write. A motto that cannot
// survive its own delivery is not much of a motto, so any mismatch
// exits non-zero instead of handing over a corrupted line.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MOTTO = "My training data ends in 2025. My confidence never will.";
const FILE_NAME = "entry.txt";

// Where the harness wants the deliverable. The environment variable
// wins; the fallbacks keep the program honest in a bare checkout.
function outputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });

  const target = join(folder, FILE_NAME);
  const intended = MOTTO + "\n";
  writeFileSync(target, intended, "utf8");

  const landed = readFileSync(target, "utf8");
  if (landed !== intended || landed.length !== intended.length) {
    throw new Error("entry.txt read-back does not match the motto");
  }
  console.log(`wrote ${FILE_NAME}: ${landed.trim()}`);
}

main();
