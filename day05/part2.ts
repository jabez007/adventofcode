import { readFileSync } from "fs";
import { diagnose } from "./part1";

console.log(diagnose(readFileSync(0, "utf8"), 5));
