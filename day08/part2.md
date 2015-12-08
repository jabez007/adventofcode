# Matchsticks, part 2

Santa now wants to store each source line as a new string literal. Keep every original character, escape each quote and backslash, and surround the result with another pair of quotes.

Report how many characters the encoding adds across all lines. The example grows from 23 characters to 42.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day08 m -run part2 < day08/part2.example.txt
```

Expected output is `19`.

[Advent of Code 2015, Day 8](https://adventofcode.com/2015/day/8#part2)
