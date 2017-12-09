# Stream Processing, part 2

The stream processor now measures how much garbage it discarded. Ignore the opening and closing delimiters, each cancellation mark, and the character it cancels. An extra `<` inside garbage counts as ordinary data.

Count the remaining garbage characters. In the example the first `>` is canceled, so the letters `a`, `b`, and `c` all count.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day09/Day09.csproj -- 2 < day09/part2.example.txt
```

Expected output is `3`.

[Advent of Code 2017, Day 9](https://adventofcode.com/2017/day/9#part2)
