import { readFileSync } from "fs";

export const width = 25;
export const height = 6;

export function layers(text: string): string[] {
    const data = text.trim();
    const size = width * height;
    if (!data || data.length % size !== 0) throw new Error("Incomplete image");

    const result: string[] = [];
    for (let i = 0; i < data.length; i += size) {
        result.push(data.slice(i, i + size));
    }
    return result;
}

function count(layer: string, digit: string): number {
    return layer.split(digit).length - 1;
}

if (require.main === module) {
    const image = layers(readFileSync(0, "utf8"));
    const best = image.reduce((a, b) => count(a, "0") <= count(b, "0") ? a : b);
    console.log(count(best, "1") * count(best, "2"));
}
