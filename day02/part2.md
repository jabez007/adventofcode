# Corruption Checksum, part 2

The spreadsheet uses a different checksum. Each row contains exactly one pair of entries where the larger divides evenly by the smaller.

Find that pair on each row and add the quotients. The example gives 8 divided by 2, 9 divided by 3, and 6 divided by 3.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day02/Day02.csproj -- 2 < day02/part2.example.txt
```

Expected output is `9`.

[Advent of Code 2017, Day 2](https://adventofcode.com/2017/day/2#part2)
