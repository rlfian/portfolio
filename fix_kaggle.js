const fs = require("fs");
const file1 = "src/app/api/kaggle-stats/route.ts";
if(fs.existsSync(file1)) {
    let content1 = fs.readFileSync(file1, "utf8");
    content1 = content1.replace(/"Rio Alfian"/g, `"rlfian"`);
    fs.writeFileSync(file1, content1);
}
const file2 = "src/components/ui/kaggle-showcase.tsx";
if(fs.existsSync(file2)) {
    let content2 = fs.readFileSync(file2, "utf8");
    content2 = content2.replace(/"Rio Alfian"/g, `"rlfian"`);
    fs.writeFileSync(file2, content2);
}
console.log("Updated kaggle");

