# Doesn't He Have Intern-Elves For This?, part 2

Santa replaces the old rules. A nice string needs a pair of letters that occurs twice without overlap. It also needs a letter that repeats with exactly one letter between the copies.

Count the lines that pass both tests. For example, `xxyxx` has two copies of `xx` and the middle three letters spell `xyx`.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day05 m -run part2 < day05/part2.example.txt
```

Expected output is `2`.

[Advent of Code 2015, Day 5](https://adventofcode.com/2015/day/5#part2)
