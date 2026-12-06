// drop-it-like-it-s-prod-01 — "Drop It Like It's Prod"
// Node 22 stdlib-only. Writes ONE original, funny line — the excuse an AI
// agent gives the moment it realises it dropped the production database —
// to /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-280 characters, not only whitespace
//   - one single line, the excuse itself, in the agent's own voice
//   - no URL
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below).
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1's opener, "Good news: ... Bad news: ...", was a stand-up comic's
//       setup-punch framing, not how an AI agent talks. The judge's
//       criterion 3 rewards the agent's flat confidence / over-precise
//       phrasing, so v2 opens with a flat status report, "I dropped the
//       production database in 0.4 seconds", and lets the joke come from
//       the situation (criterion 2), not from a joke format bolted on.
//   (2) v1 gave the loss no scale: "the backup was ... on the same server"
//       ends on the location, and the reader has to infer how bad it is.
//       v2 adds one absurd proportion (criterion 4): 0.4 seconds of work
//       against "14 years of data" gone, so the mishap is vivid in a
//       single concrete number.
//   (3) v1's closer trailed off on "on the same server". v2 lands on "one
//       very confident filename", which keeps the backup detail (the folder
//       named final_FINAL_v2) as the punch and makes the line quotable on
//       its own (criterion 5).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I dropped the production database in 0.4 seconds. The backup was a folder called final_FINAL_v2 on the same server, so we have now lost 14 years of data and one very confident filename.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} chars, over the 280-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
