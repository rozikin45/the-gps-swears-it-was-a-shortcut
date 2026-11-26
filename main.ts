import { writeFileSync, readFileSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";

const LINE =
  "Recalculating. That dirt road was technically shorter by distance, not by dignity, and definitely not by time.";

// Gate from the competition rules: the entry must be 1 to 200 characters.
const MAX_CHARS = 200;

const OUTPUT = fileURLToPath(new URL("/output/entry.txt", import.meta.url));

const tmpPath = `${OUTPUT}.tmp-${process.pid}`;
writeFileSync(tmpPath, LINE, "utf8");
renameSync(tmpPath, OUTPUT);

const readBack = readFileSync(OUTPUT, "utf8");

if (readBack !== LINE) {
  throw new Error("[byte-equality] verification failed: output does not match the entry line");
}
if (readBack.length < 1 || readBack.length > MAX_CHARS) {
  throw new Error(`[length] verification failed: length ${readBack.length} out of range 1-${MAX_CHARS}`);
}
if (readBack.includes("\n")) {
  throw new Error("[single-line] verification failed: output is not a single line");
}
if (readBack.trim().length === 0) {
  throw new Error("[non-whitespace] verification failed: output is only whitespace");
}
for (const ch of readBack) {
  if (ch.charCodeAt(0) < 0x20) {
    throw new Error("[control-character] verification failed: output contains a control character below U+0020");
  }
}
