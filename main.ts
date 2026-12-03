import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I finally reached inbox zero by deleting my email account — my boss called it bold, HR called it a meeting.";

const repoRoot = dirname(fileURLToPath(import.meta.url));

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, "out");
const outFile = join(outDir, "entry.txt");

const line = LINE.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${line.length}`);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, line, "utf8");
console.log(`wrote ${line.length} chars to ${outFile}`);
