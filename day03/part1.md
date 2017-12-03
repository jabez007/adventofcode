# Spiral Memory, part 1

Memory addresses wind around a square grid. Address 1 sits at the center. The path starts to the right, turns up, and continues counterclockwise in wider rings.

Find the fewest horizontal and vertical steps back to address 1. Address 12 is two squares right and one square up.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day03/Day03.csproj -- 1 < day03/part1.example.txt
```

Expected output is `3`.

[Advent of Code 2017, Day 3](https://adventofcode.com/2017/day/3)
