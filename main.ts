import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse works because the delay is tiny, specific, and impossible to argue with: everyone has watched that parking lesson crawl.
const entry =
  "Sorry I'm late, I got stuck behind a dad teaching his toddler to parallel park.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
