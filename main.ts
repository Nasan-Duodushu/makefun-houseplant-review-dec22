import { mkdirSync, writeFileSync } from "node:fs";

// Appraisal vocabulary, plant evidence: the review writes itself.
const ratings: Array<[string, string]> = [
  ["Exceeds expectations", "in apologies"],
  ["meets expectations", "in watering"],
];

const review =
  `${ratings[0][0]} ${ratings[0][1]}, ${ratings[1][0]} ${ratings[1][1]}, ` +
  "and has rotated me toward the wall three times this quarter, citing 'even growth'.";

if (review.length > 200 || review.includes("\n")) {
  throw new Error(`review out of bounds: ${review.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`${review.length} chars: ${review}`);
