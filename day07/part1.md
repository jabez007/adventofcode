# Recursive Circus, part 1

Programs have stacked themselves into a tower. Each line gives a program's name, its weight, and the names of any programs it supports directly. The lines arrive out of order.

Find the program that nobody else holds up. In this example, `middle` supports two programs but is itself held up by `base`.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day07/Day07.csproj -- 1 < day07/part1.example.txt
```

Expected output is `base`.

[Advent of Code 2017, Day 7](https://adventofcode.com/2017/day/7)
