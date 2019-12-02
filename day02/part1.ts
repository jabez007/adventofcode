import { readFileSync } from "fs";
import { Intcode, parseProgram } from "./intcode";

export function alarm(program: number[], noun: number, verb: number): number {
    const computer = new Intcode(program);
    computer.write(1, noun);
    computer.write(2, verb);
    computer.run();
    return computer.read(0);
}

if (require.main === module) {
    console.log(alarm(parseProgram(readFileSync(0, "utf8")), 12, 2));
}
