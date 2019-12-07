import { readFileSync } from "fs";
import { ancestors, orbitMap } from "./part1";

function transfers(parents: Map<string, string>): number {
    const distances = new Map<string, number>();
    for (const body of ancestors(parents, "YOU")) {
        distances.set(body, distances.size);
    }

    let steps = 0;
    for (const body of ancestors(parents, "SAN")) {
        const distance = distances.get(body);
        if (distance !== undefined) return distance + steps;
        steps++;
    }
    throw new Error("No shared orbit");
}

console.log(transfers(orbitMap(readFileSync(0, "utf8"))));
