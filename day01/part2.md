# The Tyranny of the Rocket Equation, part 2

Fuel adds mass to the spacecraft. For each module, apply the same formula to its fuel, then to the extra fuel, until the next calculation gives zero or less.

Add only positive amounts. In the example, the module of mass 1969 needs 966 units in total and the module of mass 100756 needs 50346.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day01/part2.js < day01/part2.example.txt
```

Expected output

```text
51316
```

[Advent of Code 2019, Day 1](https://adventofcode.com/2019/day/1#part2)
