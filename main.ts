import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Technique: the gentle-tap logout.
 * The reporter treats politeness as a patch: they keep tapping
 * "Log Out", get logged out, and their only debugging step is
 * tapping it more gently — as if the button were startled.
 * The blunder needs no tech knowledge to see, the reporter
 * plainly never notices it, and the turn lands on the last
 * two words: "really gently".
 * One sentence, 92 characters, no setup and no explanation:
 * the subject line convicts its own reporter.
 */
const line: string =
  "Bug: the app logs me out every time I tap Log Out, even when I tap it really, really gently.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
