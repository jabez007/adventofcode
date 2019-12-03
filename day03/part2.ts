import { readFileSync } from "fs";
import { crossings } from "./part1";

let fastest = Infinity;
for (const { delay } of crossings(readFileSync(0, "utf8"))) {
    fastest = Math.min(fastest, delay);
}
console.log(fastest);
