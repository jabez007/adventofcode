# Hex Ed, part 2

The child's trail can double back. After each move, measure the shortest distance from the starting hex to the current hex.

Report the largest distance reached anywhere on the trail. In the example, the child gets two steps away, then walks back to the start.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day11/Day11.csproj -- 2 < day11/part2.example.txt
```

Expected output is `2`.

[Advent of Code 2017, Day 11](https://adventofcode.com/2017/day/11#part2)
