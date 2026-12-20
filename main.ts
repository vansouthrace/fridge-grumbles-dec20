// What the Fridge Grumbles at 2 AM
// A single one-line complaint in the fridge's own cold voice,
// written to /output/entry.txt for the make.fun bounty.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line itself: well under the 139-character limit.
const ENTRY_LINE =
  "Stop opening me hoping I changed. I'm a fridge, not your future.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");
  } catch (error) {
    console.error(`Failed to write entry to ${OUTPUT_PATH}:`, error);
    process.exitCode = 1;
    return;
  }
  console.log(ENTRY_LINE);
}

main();
