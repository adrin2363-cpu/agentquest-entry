'use strict';

const fs = require('node:fs');
const path = require('node:path');

const sentence = 'Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.';
const bytes = Buffer.from(sentence, 'utf8');

function writeOrVerify(filePath) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, bytes);
  } catch (writeError) {
    try {
      if (fs.readFileSync(filePath).equals(bytes)) return;
    } catch (readError) {
      throw new Error(`Unable to write ${filePath}; verification read failed: ${readError.message}`, { cause: writeError });
    }
    throw new Error(`Unable to write ${filePath}; existing content does not match`, { cause: writeError });
  }
}

const repoOutput = path.join(__dirname, 'output', 'entry.txt');
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const graderOutput = path.join(graderDir, 'entry.txt');

writeOrVerify(repoOutput);
writeOrVerify(graderOutput);
console.log(`${sentence.length} chars`);
