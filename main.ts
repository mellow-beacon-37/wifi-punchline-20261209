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

// The gate: the file must be UTF-8, between MIN_CHARS and MAX_CHARS
// characters TOTAL including the trailing newline. Fail loudly if the
// limit would be exceeded — a punchline that does not fit the gate is
// a bug in this program, not something to trim silently at runtime.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

const text = PUNCHLINE + "\n";
const charCount = Array.from(text).length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry.txt would be ${charCount} characters including the newline; the gate requires ${MIN_CHARS}–${MAX_CHARS}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(PUNCHLINE);
