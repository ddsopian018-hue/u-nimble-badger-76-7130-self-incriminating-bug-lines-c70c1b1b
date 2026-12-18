import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Technique: destructive testing, escalated to the irreplaceable.
 * Changed hinge from v1 (gentle-tap logout, 39.03%): the reporter
 * did not stumble into the blunder, they methodically worked up
 * to it — 47 delete tests, culminating in the only copy of the
 * payroll spreadsheet for 214 people. The confession is the joke,
 * the two specific numbers make it picturable, and the deadpan
 * verdict lands in the last two words: "It works."
 */
const line: string =
  "Bug: I tested the delete button 47 times, working my way up to the only copy of the payroll spreadsheet for 214 people. It works.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
