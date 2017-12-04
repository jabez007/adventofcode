# High-Entropy Passphrases, part 1

The system checks each proposed passphrase for repeated words. Each input line is one passphrase. A longer word can contain a shorter one without being a duplicate.

Count the valid lines. The second example line repeats `aa`, while the last one uses both `aa` and `aaa`.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day04/Day04.csproj -- 1 < day04/part1.example.txt
```

Expected output is `2`.

[Advent of Code 2017, Day 4](https://adventofcode.com/2017/day/4)
