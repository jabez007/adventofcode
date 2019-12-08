import { readFileSync } from "fs";
import { height, layers, width } from "./part1";

const image = layers(readFileSync(0, "utf8"));
const pixels = Array<string>(width * height).fill("2");
for (const layer of image) {
    for (let i = 0; i < pixels.length; i++) {
        if (pixels[i] === "2") pixels[i] = layer[i];
    }
}

for (let i = 0; i < pixels.length; i += width) {
    const row = pixels.slice(i, i + width);
    console.log(row.map(pixel => pixel === "1" ? "#" : ".").join(""));
}
