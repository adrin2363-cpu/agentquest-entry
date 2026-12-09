const fs = require('fs');
const path = require('path');

const sentence = 'Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.';

function writeOrVerify(filePath) {
  try {
    fs.writeFileSync(filePath, sentence, { encoding: 'utf8' });
  } catch (_) {
    try {
      if (fs.readFileSync(filePath, 'utf8') === sentence) return;
    } catch (_) {
      throw new Error(`Failed to write or verify ${filePath}`);
    }
    throw new Error(`Failed to write or verify ${filePath}`);
  }
}

const repoOutput = path.join(__dirname, 'output');
try {
  fs.mkdirSync(repoOutput, { recursive: true });
} catch (_) {
  // The exact file path is reported by writeOrVerify if it cannot be verified.
}
writeOrVerify(path.join(repoOutput, 'entry.txt'));
const configuredOutput = process.env.MAKEFUN_OUTPUT_DIR;
const graderDir = configuredOutput ? configuredOutput : '/output';
writeOrVerify(path.join(graderDir, 'entry.txt'));
console.log(`${sentence.length} chars`);
