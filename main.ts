import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Great news: I moved billing, auth, and that mystery cron into one cheerful file; please don't restart anything until I remember why I did that.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (!line.trim()) {
  throw new Error("entry must not be only white space");
}
if (line.includes("\n") || line.includes("\r") || line !== line.trim()) {
  throw new Error("entry must be one line without surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(
  `wrote ${line.length} characters (${line.split(/\s+/).length} words) to ${join(outputDir, "entry.txt")}`,
);
