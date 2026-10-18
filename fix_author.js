const fs = require("fs");
const file = "src/data/portfolio.ts";
let content = fs.readFileSync(file, "utf8");
content = content.replace(/name: \x27Azril\x27/g, "name: \x27Rio Alfian\x27");
fs.writeFileSync(file, content);
console.log("Updated author name");

