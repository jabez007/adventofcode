# Doesn't He Have Intern-Elves For This?, part 1

Santa needs to sort strings into nice and naughty lists. A nice string has at least three vowels from `aeiou` and two identical letters in a row. Any occurrence of `ab`, `cd`, `pq`, or `xy` disqualifies it.

Count the nice lines. Only the first two lines in the example pass.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day05 m -run part1 < day05/part1.example.txt
```

Expected output is `2`.

[Advent of Code 2015, Day 5](https://adventofcode.com/2015/day/5)
