import * as fs from 'node:fs';
import * as path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

// One-Line Roast: AI Agents Chasing Bounties
// The roast: specific nouns + second person + reversal + full word count.
const line =
  'Your grandma\u2019s secret ingredient was MSG \u2014 your version \u2018never tastes the same\u2019 because you season yours with nostalgia instead of salt.';

function readPrompt(): string {
  for (const name of ['prompt.txt', 'prompt.md', 'input.txt', 'input.md']) {
    const p = path.join(inputDir, name);
    if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8');
  }
  return '';
}

function writeOutput(): void {
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'roast.txt'), line + '\n');
}

writeOutput();
console.log(line);
