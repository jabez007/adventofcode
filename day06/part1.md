# Memory Reallocation, part 1

A routine keeps redistributing blocks among memory banks. Empty the fullest bank, breaking ties by choosing the lowest index. Hand out its blocks one at a time, starting at the next bank and wrapping around.

Count redistributions until a layout appears for the second time. Include the starting layout among those already seen. In the example, `2 4 1 2` appears after cycles 1 and 5.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day06/Day06.csproj -- 1 < day06/part1.example.txt
```

Expected output is `5`.

[Advent of Code 2017, Day 6](https://adventofcode.com/2017/day/6)
