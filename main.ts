// Rename the Planet — one funny line: Mercury gets a new name,
// earned by its 88-day year, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mercury is now 'The 88-Day Commuter' — it laps the Sun before your gym membership expires.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
