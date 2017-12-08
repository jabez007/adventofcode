# I Heard You Like Registers, part 1

The processor updates named registers that all start at zero. Check the condition after `if` before applying an instruction. An `inc` adds its operand and a `dec` subtracts it, even when the operand is negative.

Report the largest register value after the last instruction. In the example, `x` ends at -2 and `y` stays at 3 because the last condition fails.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day08/Day08.csproj -- 1 < day08/part1.example.txt
```

Expected output is `3`.

[Advent of Code 2017, Day 8](https://adventofcode.com/2017/day/8)
