# Spiral Memory, part 2

The memory system runs a stress test. Write 1 in the center. Follow the spiral and fill each new square with the sum of its occupied neighbors, including diagonal neighbors.

Stop at the first value strictly greater than the input. Around the example threshold the spiral contains 747, 806, and 880.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day03/Day03.csproj -- 2 < day03/part2.example.txt
```

Expected output is `806`.

[Advent of Code 2017, Day 3](https://adventofcode.com/2017/day/3#part2)
