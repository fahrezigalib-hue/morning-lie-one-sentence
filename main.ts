import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Every morning I tell myself today I will answer messages, eat lunch before 4, and become a person whose laundry chair is just a chair.";

// Write the exact one-sentence entry to the output directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
