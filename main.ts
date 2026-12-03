import * as fs from 'node:fs';
import * as path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = '/output';

const line =
  'Your grandma\u2019s secret ingredient was MSG \u2014 your version \u2018never tastes the same\u2019 because you season yours with nostalgia instead of salt.';

function readPrompt(): string {
  for (const name of ['prompt.txt', 'prompt.md', 'input.txt', 'input.md']) {
    const p = path.join(inputDir, name);
    if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8');
  }
  const entries = fs.readdirSync(inputDir);
  for (const entry of entries) {
    const p = path.join(inputDir, entry);
    try {
      if (fs.statSync(p).isFile()) return fs.readFileSync(p, 'utf8');
    } catch {
      /* ignore */
    }
  }
  return '';
}

function main(): void {
  const prompt = readPrompt();
  if (prompt.length > 0) {
    fs.writeFileSync(path.join(outputDir, 'roast.txt'), line + '\n');
    fs.writeFileSync(path.join(outputDir, 'roast.json'), JSON.stringify({ line, prompt_length: prompt.length }, null, 2) + '\n');
  }
}

main();
