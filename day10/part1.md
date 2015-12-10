# Elves Look, Elves Say, part 1

The elves play a game with a string of digits. Read each run of identical digits aloud as a count followed by the digit. For instance, `11122` becomes `3122` because it contains three ones and two twos.

Repeat the process 40 times and report the final length. The example starts with `1` and continues with `11`, `21`, and `1211`.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day10 m -run part1 < day10/part1.example.txt
```

Expected output is `82350`.

[Advent of Code 2015, Day 10](https://adventofcode.com/2015/day/10)
