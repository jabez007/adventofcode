# Matchsticks, part 1

Santa wants to know how much space the spelling of each string takes up compared with the characters it represents. Ignore the outer quotes when counting characters in memory. An escaped quote, an escaped backslash, and a hexadecimal escape each represent one character.

Subtract the total length in memory from the total length of the source lines. The example uses 23 source characters for 11 characters in memory.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day08 m -run part1 < day08/part1.example.txt
```

Expected output is `12`.

[Advent of Code 2015, Day 8](https://adventofcode.com/2015/day/8)
