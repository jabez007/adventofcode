# Universal Orbit Map, part 1

The navigation computer lists orbits as `A)B`, meaning B orbits A. Each object also orbits all the bodies between its parent and the center of mass, `COM`.

Sum the number of direct and indirect orbits across the map. In the example, D contributes three because its path to the center passes through C and B.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day06/part1.js < day06/part1.example.txt
```

Expected output

```text
42
```

[Advent of Code 2019, Day 6](https://adventofcode.com/2019/day/6)
