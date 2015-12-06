# Probably a Fire Hazard, part 1

Santa sends instructions for a square display of one million lights. All lights start off. Each line turns on, turns off, or toggles every light in a rectangle, including its edges.

Count the lights left on. The example lights the whole display, flips the top row, then switches off the four lights in the middle.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day06 m -run part1 < day06/part1.example.txt
```

Expected output is `998996`.

[Advent of Code 2015, Day 6](https://adventofcode.com/2015/day/6)
