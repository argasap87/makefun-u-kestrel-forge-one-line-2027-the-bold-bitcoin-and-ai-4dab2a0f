import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer only accepts 1-180 UTF-8 chars of non-blank text.
const entry =
  "Bitcoin tops $150,000 in 2027 when AI agents start holding BTC treasuries - code buying code's money, no human signature required.";

if (entry.length < 1 || entry.length > 180 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-180 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
