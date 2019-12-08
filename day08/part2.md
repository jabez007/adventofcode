# Space Image Format, part 2

Stack the 25-by-6 layers in input order with the first layer in front. A zero is black, a one is white, and a two lets the next layer show through.

Display the first opaque pixel at each position. The example spells AOC using `#` for white and `.` for black.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day08/part2.js < day08/part2.example.txt
```

Expected output

```text
.....##...##...##........
....#..#.#..#.#..#.......
....#..#.#..#.#..........
....####.#..#.#..........
....#..#.#..#.#..#.......
....#..#..##...##........
```

[Advent of Code 2019, Day 8](https://adventofcode.com/2019/day/8#part2)
