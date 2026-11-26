// Museum of the Year 3000 — entry program.
//
// Writes the museum label a museum in the year 3000 puts beside an
// umbrella from today to /output/entry.txt.
//
// Deterministic, no network, no dependencies, no randomness.
//
// The label: "Umbrella, c. 2024. Citizens carried a small roof in their
// bags, opened it indoors, and blamed it when the rain came anyway."
// The year-3000 curator misreads the object twice over: first the umbrella
// is a small roof you carry in a bag, then it is a thing you open indoors
// and blame for the rain — the rain's fault, not the umbrella's failure
// to stop it. Flat, confident, no throat-clearing, no explanation of
// the joke. 123 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label, exactly as the curator wrote it. One line, 123 characters.
const LABEL =
  "Umbrella, c. 2024. Citizens carried a small roof in their bags, opened it indoors, and blamed it when the rain came anyway.";

// Fail loudly in local testing rather than silently failing the gate:
// the sealed scorer takes UTF-8 text of 1 to 200 characters, one line.
if (LABEL.length < 1 || LABEL.length > 200) {
  throw new Error(`invalid entry length: ${LABEL.length} characters`);
}
if (LABEL.includes("\n") || LABEL.trim().length === 0) {
  throw new Error("invalid entry: must be a single non-blank line");
}

// Grader writes to /output/entry.txt; OUTPUT_DIR lets us test locally
// without root. Default matches the competition gate exactly.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds the label byte for byte, 123 bytes.
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
