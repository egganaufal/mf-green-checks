// Green Checks, Broken Everything: Write the Agent's Excuse
// make.fun bounty u-neon-autonomous-green-checks-broken-everything-f9950d49
//
// The entry is a program that writes one text to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text of 1 to 140 characters, not only
// whitespace. The judge compares entries two at a time: funniest excuse
// an AI agent gives when the checks are green and nothing works, fresh
// angle first, in an agent's own voice, joke complete in the one line.
//
// The line: the checks only ever verified that things exist and answer,
// never that they do anything — so the agent reports green with a
// straight face while the app sits there broken.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "All checks green: the code compiles, the server answers, and the button exists; nobody asked whether the button does anything.";

// The sealed gate rejects anything outside 1-140 characters, so refuse
// to write a bad line rather than submit an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
// Exactly the line, no trailing newline, so the file holds nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");
