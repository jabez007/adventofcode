# 1202 Program Alarm, part 1

The gravity assist computer needs its Intcode program restored. Set memory positions 1 and 2 to 12 and 2. Opcode 1 adds two values, opcode 2 multiplies them, and 99 stops the program.

Report the value at position zero after the program stops. The example adds the 40 at address 12 to the 2 at address 2.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day02/part1.js < day02/part1.example.txt
```

Expected output

```text
42
```

[Advent of Code 2019, Day 2](https://adventofcode.com/2019/day/2)
