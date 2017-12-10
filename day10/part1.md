# Knot Hash, part 1

The computer ties knots in a circular list of numbers from 0 through 255. Start at position zero with a skip size of zero. For each input length, reverse that many entries, move forward by the length plus the skip size, then increase the skip size by one.

Multiply the first two values after one round. The example uses the full 256 entries, so its first two values are 2 and 1. The puzzle's smaller five-entry demonstration gives a different result.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day10/Day10.csproj -- 1 < day10/part1.example.txt
```

Expected output is `2`.

[Advent of Code 2017, Day 10](https://adventofcode.com/2017/day/10)
