import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was halfway to the gym when my lower back reminded me it still hasn't forgiven me for the deadlift I never actually did.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 5) {
    throw new Error("entry is too short to land as an excuse");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validateEntry(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
