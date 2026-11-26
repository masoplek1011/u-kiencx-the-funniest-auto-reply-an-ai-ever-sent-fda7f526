// The Funniest Auto-Reply an AI Ever Sent
// Writes a single one-line out-of-office auto-reply to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: /output).
// Node 22 stdlib only. Deterministic. No network, no secrets,
// no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REPLY =
  "Out of office: I'm hallucinating a weekend in the countryside. Please don't fact-check me until Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REPLY, "utf8");
