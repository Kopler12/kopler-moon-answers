// SPDX-License-Identifier: MIT
// The Moon Finally Answers Back — make.fun entry.
// Writes a single line, in the voice of the Moon, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of wishes, howls, and 2 a.m. promises — and not one of you ever wished me a night off. So here's my answer: no. It was always no.";

if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${[...LINE].length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to /output/entry.txt`);
