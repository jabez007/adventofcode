# Corporate Policy, part 1

Santa needs a new eight-letter password. Advance the last letter first, carrying from `z` to `a` as needed. Skip any candidate that contains `i`, `o`, or `l`.

Find the first later password with three consecutive increasing letters and two different, non-overlapping pairs. In the example result, `abc` forms the straight and `ff` and `aa` form the pairs.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day11 m -run part1 < day11/part1.example.txt
```

Expected output is `abcdffaa`.

[Advent of Code 2015, Day 11](https://adventofcode.com/2015/day/11)
