const fs = require('fs');
const path = require('path');

const sentence = 'Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.';
const outputDir = path.join(__dirname, 'output');
const outputFile = path.join(outputDir, 'entry.txt');
fs.mkdirSync(outputDir, { recursive: true });
try {
  fs.writeFileSync(outputFile, sentence, { encoding: 'utf8' });
} catch (error) {
  if (error.code !== 'EACCES' && error.code !== 'EPERM' && error.code !== 'EROFS') {
    throw error;
  }
  if (!fs.readFileSync(outputFile).equals(Buffer.from(sentence, 'utf8'))) {
    throw new Error('output/entry.txt does not contain the expected sentence');
  }
}
console.log(`${sentence.length} chars`);
