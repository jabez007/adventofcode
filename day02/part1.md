# Corruption Checksum, part 1

A spreadsheet in the computer's storage may be corrupt. To check it, find the largest and smallest number on each row and subtract the smaller from the larger.

Add the differences. The three example rows contribute 8, 4, and 6.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day02/Day02.csproj -- 1 < day02/part1.example.txt
```

Expected output is `18`.

[Advent of Code 2017, Day 2](https://adventofcode.com/2017/day/2)
