import { readFileSync } from "fs";
import { parseProgram } from "./intcode";
import { alarm } from "./part1";

function findInputs(program: number[]): number {
    for (let noun = 0; noun <= 99; noun++) {
        for (let verb = 0; verb <= 99; verb++) {
            if (alarm(program, noun, verb) === 19690720) {
                return 100 * noun + verb;
            }
        }
    }
    throw new Error("No matching noun and verb");
}

console.log(findInputs(parseProgram(readFileSync(0, "utf8"))));
