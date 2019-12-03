import { readFileSync } from "fs";

const moves: { [direction: string]: [number, number] } = {
    R: [1, 0], L: [-1, 0], U: [0, 1], D: [0, -1]
};

function* trace(wire: string) {
    let x = 0, y = 0, steps = 0;
    for (const instruction of wire.split(",")) {
        const [dx, dy] = moves[instruction[0]];
        const length = Number(instruction.slice(1));
        for (let i = 0; i < length; i++) {
            x += dx;
            y += dy;
            steps++;
            if (x !== 0 || y !== 0) {
                yield { x, y, steps, key: x + "," + y };
            }
        }
    }
}

export function* crossings(input: string) {
    const [first, second] = input.trim().split(/\r?\n/);
    const arrivals = new Map<string, number>();
    for (const { key, steps } of trace(first)) {
        if (!arrivals.has(key)) arrivals.set(key, steps);
    }
    for (const { key, x, y, steps } of trace(second)) {
        const arrival = arrivals.get(key);
        if (arrival !== undefined) {
            yield { x, y, delay: steps + arrival };
        }
    }
}

if (require.main === module) {
    let closest = Infinity;
    for (const { x, y } of crossings(readFileSync(0, "utf8"))) {
        closest = Math.min(closest, Math.abs(x) + Math.abs(y));
    }
    console.log(closest);
}
