import fs from "fs";
import path from "path";
const temp = "./temp";
if (!fs.existsSync(temp)) {
  fs.mkdirSync(temp);
}
const filePath = path.join(temp, "example.txt");
fs.writeFileSync(filePath, "hello world");
// console.log("File written:", filePath);

fs.appendFileSync(filePath, "\n this is apended");

const content = fs.readFileSync(filePath, "utf-8");

console.log(content);

const stats = fs.statSync(filePath);
console.log(stats);
