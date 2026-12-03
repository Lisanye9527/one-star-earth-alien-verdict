import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "The breathable atmosphere was complimentary, but standing on the surface required buying a coffee. " +
  "One star: nowhere to land without becoming a customer.";

const sentences = review.split(".").filter((part) => part.trim().length > 0);
if (review.length < 1 || review.length > 250) {
  throw new Error(`entry must be 1-250 characters, got ${review.length}`);
}
if (review.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (sentences.length !== 2) {
  throw new Error(`entry must be two sentences, got ${sentences.length}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, review, "utf8");
console.log(`wrote ${review.length} characters (${sentences.length} sentences) to ${outFile}`);
