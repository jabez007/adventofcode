import { fuel, totalFuel } from "./part1";

function launchFuel(mass: number): number {
    let total = 0;
    for (let extra = fuel(mass); extra > 0; extra = fuel(extra)) {
        total += extra;
    }
    return total;
}

console.log(totalFuel(launchFuel));
