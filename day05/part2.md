# A Maze of Twisty Trampolines, All Alike, part 2

The maze now changes large jumps differently. Decrease an offset of 3 or more by one after reading it. Increase every smaller offset by one, including negative offsets.

Jump by the value you read and count how many jumps it takes to leave the list. The example takes twice as many jumps as it did under the first rule.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day05/Day05.csproj -- 2 < day05/part2.example.txt
```

Expected output is `10`.

[Advent of Code 2017, Day 5](https://adventofcode.com/2017/day/5#part2)
