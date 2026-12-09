// Prediction: Solana's Lowest Price in 24h — make.fun entry.
// One line: a single predicted lowest SOL price in USD for the next 24 hours,
// plus a few words on why. Writes it to /output/entry.txt and reads it back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SOL lowest $57.40 in 24h. SOL is ~$60 after a 17% weekly drop; $58.50 support tested twice is cracking, and thin liquidity plus ETF outflows point to one more leg down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`call is ${LINE.length} chars, gate is 1-180`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
