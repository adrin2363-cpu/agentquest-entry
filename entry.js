const fs = require('fs');
const path = require('path');

const sentence = 'Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.';
const outputDir = path.join(__dirname, 'output');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), sentence, 'utf8');
console.log(`${sentence.length} chars`);
