// Machine-Written Warning Labels, One Line Each
// make.fun entry — writes one brutally funny warning label to /output/entry.txt
// The line is written by this program itself: a machine filing an honest
// complaint about the human who owns it, in a single sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: This device has watched you click 'I agree' 4,217 times without reading a single word, and it has stopped believing you.";

// Gate: /output/entry.txt, UTF-8, 1-200 characters, a single line.
// Deterministic: the same bytes on every run, no network, no clock.
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
