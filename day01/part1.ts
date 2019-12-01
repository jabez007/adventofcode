import { readFileSync } from "fs";

export function fuel(mass: number): number {
    return Math.floor(mass / 3) - 2;
}

export function totalFuel(requirement: (mass: number) => number): number {
    const masses = readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
    return masses.reduce((sum, mass) => sum + requirement(mass), 0);
}

if (require.main === module) {
    console.log(totalFuel(fuel));
}
