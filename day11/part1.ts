import { readFileSync } from "fs";
import { Intcode, parseProgram } from "../day02/intcode";

const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export function paint(program: number[], startColor: number): Map<string, number> {
    const computer = new Intcode(program);
    const panels = new Map<string, number>();
    let x = 0, y = 0, heading = 0;

    while (true) {
        const key = x + "," + y;
        const current = panels.get(key) ?? (panels.size === 0 ? startColor : 0);
        const color = computer.nextOutput([current]);
        if (color === undefined) return panels;

        const turn = computer.nextOutput([]);
        if ((color !== 0 && color !== 1) || (turn !== 0 && turn !== 1)) {
            throw new Error("Invalid paint and turn pair");
        }
        panels.set(key, color);
        heading = (heading + (turn === 0 ? 3 : 1)) % 4;
        x += directions[heading][0];
        y += directions[heading][1];
    }
}

if (require.main === module) {
    const program = parseProgram(readFileSync(0, "utf8"));
    console.log(paint(program, 0).size);
}
