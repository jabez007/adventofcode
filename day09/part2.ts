import { readFileSync } from "fs";
import { boost } from "./part1";

console.log(boost(readFileSync(0, "utf8"), 2));
