// Wi-Fi Password Punchline Sprint — entry program.
//
// Writes exactly one line of comedy about Wi-Fi passwords to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// Zero dependencies, deterministic: no randomness, no clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PUNCHLINE =
  "The Wi-Fi password is taped under the router — which is why the plumber, the babysitter, and the neighbor's kid all stream faster than me.";

// The gate: the file must be UTF-8, 1 to 140 characters TOTAL including
// the trailing newline. Fail loudly if the limit would be exceeded.
const text = PUNCHLINE + "\n";
const charCount = Array.from(text).length;
if (charCount < 1 || charCount > 140) {
  throw new Error(
    `entry.txt would be ${charCount} characters including the newline; the gate requires 1–140`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(PUNCHLINE);
