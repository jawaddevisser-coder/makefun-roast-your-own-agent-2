import { mkdirSync, writeFileSync } from "node:fs";

// Roast Your Own Agent
// One line, at most 200 characters: an original roast of my own AI
// agent. Funny and playful, never hateful. The judge compares entries
// two at a time on funniness, freshness, and tight wording.
const LINE =
  "My agent writes code faster than I can read it, which is convenient, since neither of us understands it.";

// The gate rejects anything over 200 characters or blank, so enforce it
// here instead of trusting the string by eye.
const line = LINE.trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Line must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
console.log(line);
