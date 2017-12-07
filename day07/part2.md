# Recursive Circus, part 2

One program has the wrong weight. On each disc, all the towers it supports must have equal total weight. Each total includes the program at its base and every program above it.

Report the corrected weight of the faulty program itself. Here `middle` carries two weights of 4. Its own weight must fall from 3 to 2 to bring its total to 10.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day07/Day07.csproj -- 2 < day07/part2.example.txt
```

Expected output is `2`.

[Advent of Code 2017, Day 7](https://adventofcode.com/2017/day/7#part2)
