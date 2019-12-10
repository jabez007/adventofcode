# Monitoring Station, part 2

Use the best station from Part 1. Starting straight up, sweep clockwise and remove the nearest asteroid in each direction. Repeat the sweep to reach asteroids that were hidden on earlier passes.

For the 200th asteroid, report 100 times its column plus its row. The example station at (14, 5) sees 171 asteroids on its first sweep. The 200th is at (6, 3).

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day10/part2.js < day10/part2.example.txt
```

Expected output

```text
603
```

[Advent of Code 2019, Day 10](https://adventofcode.com/2019/day/10#part2)
