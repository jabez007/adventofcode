# I Heard You Like Registers, part 2

The processor needs to know how high any register climbed, including values that later instructions overwrote.

Record the largest value seen at any point, starting at zero. The example puts 8 in `x` on the first instruction. No later value exceeds it.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day08/Day08.csproj -- 2 < day08/part2.example.txt
```

Expected output is `8`.

[Advent of Code 2017, Day 8](https://adventofcode.com/2017/day/8#part2)
