# A Maze of Twisty Trampolines, All Alike, part 1

The computer routes you through a maze of jump instructions. Start at the first offset. Read its value, increase that entry by one, and jump by the original value. Negative numbers take you backward.

Count the jumps until you leave the list in either direction. In the example the initial zero keeps you in place for one jump.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day05/Day05.csproj -- 1 < day05/part1.example.txt
```

Expected output is `5`.

[Advent of Code 2017, Day 5](https://adventofcode.com/2017/day/5)
