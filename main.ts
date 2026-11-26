import { writeFileSync, mkdirSync } from "node:fs";

// Funniest Forecast for a City That Isn't
// u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf
// One line, 114 characters, inside the 120-character gate.
// Upside Falls: an invented city whose name fits its absurd weather.
// Flat bulletin phrasing ("Residents should...") that breaks on the
// umbrella detail — the laugh comes from the weather itself.
const entry =
  "In Upside Falls, rain will fall upward all afternoon. Residents should hold their umbrellas underneath themselves.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry is ${entry.length} characters, must be 1-120`);
}
if (entry.trim() !== entry || entry.split("\n").length !== 1) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
