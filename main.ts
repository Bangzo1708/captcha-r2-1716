import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I believe you. No robot needs 4.7 seconds and two clicks to remember it isn't one.";

if (line.length > 200 || line.includes("\n")) {
  throw new Error("Entry must be a single line of at most 200 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
