import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY_TEXT = `Bitcoin trades near $47,000 on 7 December, up from a $40,833 low on 5 December, its lowest since January 2024. The flush was driven by fears that AI advances threaten current encryption, plus forced selling after the fall from $53,000 on 4 December. The bounce reclaimed $47,300 on 6 December on $46bn of daily volume, and buyers are defending $43,000. Into Christmas, two drivers matter: whether spot ETF flows turn positive again after the December redemptions, and whether the encryption fear fades or spreads. Call: $49,000 on Christmas Day, range $44,000-$54,000, confidence 55%. Wrong if BTC closes below $43,000 before 20 December or ETF outflows exceed $1bn in a week.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), 'output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY_TEXT, 'utf8');

// Read-back validation: confirm the written file is exactly the entry text.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written.length !== 676) {
  throw new Error(`entry.txt length ${written.length}, expected 676`);
}
if (written !== ENTRY_TEXT) {
  throw new Error('entry.txt content does not match the expected entry text');
}
console.log(`Wrote entry.txt (${ENTRY_TEXT.length} chars) to ${outDir}`);
