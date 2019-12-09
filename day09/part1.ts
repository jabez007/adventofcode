import { readFileSync } from "fs";
import { Intcode, parseProgram } from "../day02/intcode";

export function boost(text: string, mode: number): string {
    const computer = new Intcode(parseProgram(text));
    return computer.run(mode).join(",");
}

if (require.main === module) {
    console.log(boost(readFileSync(0, "utf8"), 1));
}
