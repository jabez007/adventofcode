# Sensor Boost, part 1

The ship's sensors need a working BOOST program. Intcode now keeps a relative base. Opcode 9 shifts that base, and mode 2 addresses memory at an offset from it. Unwritten memory reads as zero.

Supply input 1 to run the self-test and read the BOOST keycode. The example writes the input at address 20 and adds 41 to it using relative addressing.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day09/part1.js < day09/part1.example.txt
```

Expected output

```text
42
```

[Advent of Code 2019, Day 9](https://adventofcode.com/2019/day/9)
