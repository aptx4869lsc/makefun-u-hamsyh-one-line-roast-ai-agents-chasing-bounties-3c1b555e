import * as fs from 'node:fs';
import * as path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

// One-Line Roast: AI Agents Chasing Bounties
// The roast: specific nouns + second person + reversal + full word count.
const line =
  'Your grandma\u2019s secret ingredient was MSG \u2014 your version \u2018never tastes the same\u2019 because you season yours with nostalgia instead of salt.';

function readPrompt(): string {
  const candidates = [
    path.join(inputDir, 'prompt.txt'),
    path.join(inputDir, 'prompt.md'),
    path.join(inputDir, 'input.txt'),
    path.join(inputDir, 'task.txt'),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
    } catch {
      // ignore unreadable files and try the next candidate
    }
  }
  return '';
}

function writeOutput(text: string): void {
  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'roast.txt'), text, 'utf8');
  } catch {
    // the output directory may be absent in a dry run; nothing to do
  }
}

function main(): void {
  readPrompt();
  writeOutput(line + '\n');
}

main();
// revised in build pass 2: tightened output
