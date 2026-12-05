// Bitcoin Price Tomorrow: One Number, One Reason.
//
// The program writes one exact Bitcoin price call plus one sentence of
// reasoning to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The call is fixed in the source: no network, no clock, no randomness,
// so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, built from its two scored parts: one exact price, one reason.
const PRICE = "$42,700";
const REASON =
  "After the 17.7% flush to the $40,833 low wiped out $3.8B of leveraged longs, " +
  "short-covering carries the bounce through the $42,500 breakdown level, " +
  "where it stalls into the 00:00 UTC close on thin weekend books.";

function buildEntry(): string {
  return `${PRICE} — ${REASON}`;
}

function main(): void {
  const entry = buildEntry().trim();

  // The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
