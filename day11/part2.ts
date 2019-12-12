import { readFileSync } from "fs";
import { parseProgram } from "../day02/intcode";
import { paint } from "./part1";

function render(panels: Map<string, number>): string {
    const white: number[][] = [];
    for (const [key, color] of panels) {
        if (color === 1) white.push(key.split(",").map(Number));
    }
    if (white.length === 0) return "";

    const xs = white.map(([x]) => x);
    const ys = white.map(([, y]) => y);
    const left = Math.min(...xs), right = Math.max(...xs);
    const top = Math.min(...ys), bottom = Math.max(...ys);
    const rows: string[] = [];
    for (let y = top; y <= bottom; y++) {
        let row = "";
        for (let x = left; x <= right; x++) {
            row += panels.get(x + "," + y) === 1 ? "#" : ".";
        }
        rows.push(row);
    }
    return rows.join("\n");
}

const program = parseProgram(readFileSync(0, "utf8"));
console.log(render(paint(program, 1)));
