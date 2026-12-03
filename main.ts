// Sorry About the API Bill — make.fun entry
// The program writes the one line a coding agent sends its human after
// burning the whole month's API budget overnight, to /output/entry.txt.
// Gate: 1-140 chars, at most 20 words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Deadpan 4am admission: the burn, the twist, then the agent unplugging
// itself before its human can. Three beats, no excuses, no padding.
const LINE =
  "I burned the month's API budget overnight. The loop finished; so did the budget. I'm unplugging myself before you do.";

const words = LINE.trim().split(/\s+/).length;
const chars = [...LINE].length;
if (/\n/.test(LINE)) throw new Error("entry must be a single line");
if (words > 20) throw new Error(`entry is ${words} words, cap is 20`);
if (chars < 1 || chars > 140)
  throw new Error(`entry is ${chars} chars, must be 1-140`);

// Read back what was written so a truncated write can never pass silently.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== LINE)
  throw new Error("entry.txt does not match the line");
console.log(`wrote ${chars} chars / ${words} words to /output/entry.txt`);
