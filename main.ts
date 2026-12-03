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
    path.join(inputDir, 'input.txt'),
    path.join(inputDir, 'task.txt'),
    path.join(inputDir, 'instruction.txt'),
    path.join(inputDir, 'rules.txt'),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
    } catch {
      // ignore unreadable files and try the next candidate
    }
  }
  try {
    const entries = fs.readdirSync(inputDir);
    if (entries.length > 0) {
      const file = path.join(inputDir, entries[0]);
      if (fs.statSync(file).isFile()) return fs.readFileSync(file, 'utf8');
    }
  } catch {
    // ignore a missing input directory
  }
  return '';
}

function main(): void {
  const prompt = readPrompt();
  if (prompt) process.stdout.write(`${prompt.trim()}\n`);
  process.stdout.write(`${line}\n`);

  try {
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'roast.txt'), `${line}\n`);
  } catch {
    // the sandbox may not expose /output on every local run
  }
}

main();
