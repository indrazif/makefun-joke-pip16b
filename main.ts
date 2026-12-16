import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One-Liner Laughs: A Beginner's Joke Bounty (gate: 1-200 characters)
// Tested locally: writes one 106-character line to entry.txt.
const joke =
  'My houseplant and I have an agreement: it pretends to thrive, and I pretend the brown leaf is just autumn.';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), joke + '\n');
} catch {
  // local run: stdout still shows the line
}
console.log(joke);
