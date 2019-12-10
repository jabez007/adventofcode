import { readFileSync } from "fs";

export interface Point {
    x: number;
    y: number;
}

function gcd(a: number, b: number): number {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
}

export function station(text: string) {
    const asteroids: Point[] = [];
    text.trim().split(/\r?\n/).forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
            if (row[x] === "#") asteroids.push({ x, y });
        }
    });

    let best = asteroids[0];
    let visible = new Map<string, Point[]>();
    for (const origin of asteroids) {
        const lines = new Map<string, Point[]>();
        for (const point of asteroids) {
            if (point === origin) continue;
            const dx = point.x - origin.x;
            const dy = point.y - origin.y;
            // Reduce to an exact integer direction, keeping opposite rays distinct.
            const factor = gcd(Math.abs(dx), Math.abs(dy));
            const key = dx / factor + "," + dy / factor;
            const line = lines.get(key);
            if (line) line.push(point);
            else lines.set(key, [point]);
        }
        if (lines.size > visible.size) {
            best = origin;
            visible = lines;
        }
    }
    return { best, visible };
}

if (require.main === module) {
    console.log(station(readFileSync(0, "utf8")).visible.size);
}
