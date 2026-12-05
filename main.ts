import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Bitcoin tops $150,000 in 2027 when AI agents start holding BTC treasuries - code buying code's money, no human signature required.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
