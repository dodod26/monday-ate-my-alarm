// One funny excuse line for a Monday morning disaster, written to
// the grader's output file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: coffee left in the machine was flat; coffee poured on the
// cereal is the small disaster you can see, and "Monday is driving"
// lands the joke at the end instead of trailing into an ETA.
const line =
  "Monday ate my alarm, hid my keys in yesterday's jeans, and watched " +
  "me pour coffee on my cereal — I'm on my way, but Monday is driving.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`line is ${line.length} characters, outside 1-160`);
}
if (line.includes('\n')) throw new Error('entry must be a single line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line, 'utf8');
console.log(`Wrote ${line.length}-character Monday excuse.`);
