# Memory Reallocation, part 2

The repeated memory layout shows that the routine is stuck in a loop. Find the number of redistributions between the first and second appearances of that layout.

The example returns to the layout from cycle 1 at cycle 5. Those four cycles will repeat indefinitely.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day06/Day06.csproj -- 2 < day06/part2.example.txt
```

Expected output is `4`.

[Advent of Code 2017, Day 6](https://adventofcode.com/2017/day/6#part2)
