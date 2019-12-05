import { readFileSync } from "fs";
import { countCodes } from "./part1";

console.log(countCodes(readFileSync(0, "utf8"), length => length === 2));
