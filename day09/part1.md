# Stream Processing, part 1

The stream contains groups inside braces. A group scores its depth, starting at 1 for the outermost group. Angle brackets enclose garbage. Inside garbage, `!` cancels the next character, even if it would close the garbage.

Add the group scores. In the example the outer group contributes 1 and its two children contribute 2 each. Braces inside the garbage have no effect.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day09/Day09.csproj -- 1 < day09/part1.example.txt
```

Expected output is `5`.

[Advent of Code 2017, Day 9](https://adventofcode.com/2017/day/9)
