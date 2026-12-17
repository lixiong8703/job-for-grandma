// Entry point: writes the one-line job explanation to /output/entry.txt.
// Deterministic, self-contained, no dependencies, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { LINE, checkLine } from "./entry.ts";

function main(): void {
  checkLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(LINE);
}

main();
