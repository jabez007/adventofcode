# Sunny with a Chance of Asteroids, part 1

The ship's air conditioner needs a diagnostic check. Run the Intcode program with input 1. Parameters can now hold literal values as well as memory addresses.

Check that each preliminary output is zero and report the final diagnostic code. The example first emits zero, then adds 41 to the system ID.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day05/part1.js < day05/part1.example.txt
```

Expected output

```text
42
```

[Advent of Code 2019, Day 5](https://adventofcode.com/2019/day/5)
