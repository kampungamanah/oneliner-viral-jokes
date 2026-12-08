// Viral AI One-Line Jokes — make.fun bounty entry.
// Writes one original one-line joke (single line, at most 280 characters)
// as plain text to /output/entry.txt, where the house judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const joke =
  "I asked an AI to write my apology text; it was so sincere my girlfriend thanked the chatbot for finally listening, forgave it, and dumped me.";

// Fail loudly rather than write an entry the gate would refuse: the bounty
// takes one line of 1–280 characters, never only white space.
if (joke.trim().length === 0 || joke.length > 280 || joke.includes("\n")) {
  throw new Error(`joke breaks the gate: ${joke.length} characters`);
}

// The grader reads /output/entry.txt; honour MAKEFUN_OUTPUT_DIR when the
// harness provides one so local runs can write somewhere writable.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, joke + "\n", "utf8");
