// Entry for make.fun's "Prediction: Solana's Lowest Price in the Next 24 Hours"
// bounty (u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b),
// Node 22/24, standard library only.
//
// The task: one line, 1 to 180 characters, naming a single predicted
// lowest SOL price in USD for the next 24 hours plus a few words on why.
// The judge weighs, in order: one specific price plus a reason; one exact
// number rather than a range or a hedge; a bold position a trader would
// actually act on; a reason that points at something concrete (a level,
// an event or a recent move); and a tight, memorable line.
//
// The call below commits to one exact number, $57.40, and earns it with a
// concrete level: SOL is trading around $60 (Dec 9, 2026; CoinGlass and
// Bybit/CoinGecko both put it near $59.92-$60.02 that morning), down about
// 17% over the past 7 days, and it has already tested the $58.50 area
// twice this week (lows of $58.58 on Dec 8 and $58.94 on Dec 7). A break
// of that twice-tested support on the continuing slide puts the next
// stop just below $58, at $57.40 — bold enough to be a real position,
// close enough to the recent range to be checkable.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 180 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "SOL bottoms at $57.40 in the next 24 hours — it breaks the $58.50 support tested twice this week as the 17% weekly slide keeps bleeding.";

const MAX_CHARS = 180;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
