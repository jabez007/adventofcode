import { readFileSync } from "fs";
import { Intcode, parseProgram } from "../day02/intcode";
import { orders } from "./part1";

function feedback(program: number[], phases: number[]): number {
    const amplifiers = phases.map(() => new Intcode(program));
    const queues = phases.map(phase => [phase]);
    queues[0].push(0);

    let last = 0;
    while (true) {
        for (let i = 0; i < amplifiers.length; i++) {
            const signal = amplifiers[i].nextOutput(queues[i]);
            if (signal === undefined) {
                if (i === amplifiers.length - 1) return last;
                continue;
            }
            const next = (i + 1) % amplifiers.length;
            queues[next].push(signal);
            if (next === 0) last = signal;
        }
    }
}

const program = parseProgram(readFileSync(0, "utf8"));
let best = -Infinity;
for (const phases of orders([5, 6, 7, 8, 9])) {
    best = Math.max(best, feedback(program, phases));
}
console.log(best);
