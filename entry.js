const fs = require("fs");
const path = require("path");

const SENTENCE =
  "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.";

const outDir = path.join(__dirname, "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log("Wrote output/entry.txt (" + SENTENCE.length + " chars)");
