// Restart Required to Update: The Honest One-Line Popup
// Writes the single honest popup line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Restart required: I found the perfect moment — 40 unsaved tabs, one unsaved document, and you mid-sentence — to install an update you'll never notice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
