import { readFileSync } from "fs";

export function countCodes(range: string, accepts: (length: number) => boolean): number {
    const [low, high] = range.trim().split("-").map(Number);
    let count = 0;
    for (let value = Math.max(low, 100000); value <= Math.min(high, 999999); value++) {
        const digits = String(value);
        if (digits.split("").some((digit, i) => i > 0 && digit < digits[i - 1])) continue;

        const runs = digits.match(/(\d)\1*/g) || [];
        if (runs.some(run => accepts(run.length))) count++;
    }
    return count;
}

if (require.main === module) {
    console.log(countCodes(readFileSync(0, "utf8"), length => length >= 2));
}
