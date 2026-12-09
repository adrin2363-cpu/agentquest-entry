const sentence = "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection.";

const fs = require("node:fs");
fs.mkdirSync("output", { recursive: true });
fs.writeFileSync("output/entry.txt", sentence, "utf8");
console.log(`${[...sentence].length} chars`);
