# Not Quite Lisp, part 1

Santa starts on the ground floor of an apartment building. His directions contain only parentheses. Each `(` takes him up one floor and each `)` takes him down one.

Start at floor zero and report the floor after the last move. In the example, Santa goes down three times and up twice.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day01 m -run part1 < day01/part1.example.txt
```

Expected output is `-1`.

[Advent of Code 2015, Day 1](https://adventofcode.com/2015/day/1)
