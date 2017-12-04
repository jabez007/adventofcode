# High-Entropy Passphrases, part 2

The system tightens its rules. Two words now conflict if they use the same letters with the same counts, even if those letters appear in a different order.

Count passphrases with no such pair. For example, `abcde` conflicts with `ecdab`, but adding an extra letter makes `xyz` and `xyzz` distinct.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day04/Day04.csproj -- 2 < day04/part2.example.txt
```

Expected output is `3`.

[Advent of Code 2017, Day 4](https://adventofcode.com/2017/day/4#part2)
