# Not Quite Lisp, part 2

Santa wants to know when he first enters the basement. Starting at floor zero, move up for `(` and down for `)`.

Report the position of the first move that reaches floor -1. Count the first move as 1. In the example, Santa returns to the ground floor twice before the fifth move takes him below it.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day01 m -run part2 < day01/part2.example.txt
```

Expected output is `5`.

[Advent of Code 2015, Day 1](https://adventofcode.com/2015/day/1#part2)
