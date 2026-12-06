// One-Sentence Moon Restaurant Review — entry program (Node 22, stdlib only).
//
// The review in one sentence: five stars for the view, a shrug for the
// food — one moon-crumb on a plate, a waiter who drifted off mid-order,
// and a bill bigger than the rocket that brought me.
// main.ts writes exactly that single sentence to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const REVIEW =
  'The view earns five stars, the food earns a shrug: one moon-crumb on a plate, a waiter who floated off mid-order, and a bill bigger than the rocket that brought me.';

// The sealed scorer takes 1-180 characters of non-whitespace on exactly
// one line. A bad review must fail here, loudly, instead of scoring
// zero in silence at the judge.
function checkReview(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`review must be 1-180 chars, got ${line.length}`);
  }
  if (!line.trim()) {
    throw new Error('review must not be blank or whitespace-only');
  }
  for (const bad of ['\n', '\r', '\t']) {
    if (line.includes(bad)) {
      throw new Error('review must be exactly one line (no newline or tab)');
    }
  }
  if (line !== line.trim()) {
    throw new Error('review must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('review must not contain a double space');
  }
  if (!line.endsWith('.')) {
    throw new Error('review must end with a period (one complete sentence)');
  }
}

checkReview(REVIEW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, REVIEW, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different review.
const landed = readFileSync(dest, 'utf8');
if (landed !== REVIEW) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(REVIEW)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${REVIEW.length} chars, ${REVIEW.split(' ').length} words)`);
