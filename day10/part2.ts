import { readFileSync } from "fs";
import { Point, station } from "./part1";

function* clockwise(text: string) {
    const { best, visible } = station(text);
    const distance = (p: Point) => Math.hypot(p.x - best.x, p.y - best.y);
    const angle = (p: Point) => {
        const radians = Math.atan2(p.x - best.x, best.y - p.y);
        return radians < 0 ? radians + 2 * Math.PI : radians;
    };

    const lines = Array.from(visible.values());
    lines.sort((a, b) => angle(a[0]) - angle(b[0]));
    for (const line of lines) line.sort((a, b) => distance(b) - distance(a));

    while (lines.some(line => line.length > 0)) {
        for (const line of lines) {
            const point = line.pop();
            if (point) yield point;
        }
    }
}

function code(text: string, index: number): number {
    let count = 0;
    for (const { x, y } of clockwise(text)) {
        if (++count === index) return 100 * x + y;
    }
    throw new Error("Too few asteroids");
}

console.log(code(readFileSync(0, "utf8"), 200));
