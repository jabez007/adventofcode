# Probably a Fire Hazard, part 2

The same display has dimmers. Each light starts at brightness zero. Turning it on adds one, toggling adds two, and turning it off subtracts one without going below zero.

Add the final brightness of all lights. The example brightens one light and then adds two to every light.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day06 m -run part2 < day06/part2.example.txt
```

Expected output is `2000001`.

[Advent of Code 2015, Day 6](https://adventofcode.com/2015/day/6#part2)
