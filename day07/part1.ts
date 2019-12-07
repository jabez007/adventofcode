import { readFileSync } from "fs";
import { Intcode, parseProgram } from "../day02/intcode";

export function* orders(phases: number[]): Generator<number[]> {
    if (phases.length === 0) yield [];
    for (const phase of phases) {
        const remaining = phases.filter(value => value !== phase);
        for (const tail of orders(remaining)) yield [phase, ...tail];
    }
}

function amplify(program: number[], phases: number[]): number {
    let signal = 0;
    for (const phase of phases) {
        const computer = new Intcode(program);
        [signal] = computer.run(phase, signal);
    }
    return signal;
}

if (require.main === module) {
    const program = parseProgram(readFileSync(0, "utf8"));
    let best = -Infinity;
    for (const phases of orders([0, 1, 2, 3, 4])) {
        best = Math.max(best, amplify(program, phases));
    }
    console.log(best);
}
