# Space Police, part 1

The ship needs a registration marking. A robot starts facing up on a black hull. Feed the current panel color to its Intcode program. Each output pair gives the new color (0 black, 1 white) and a turn (0 left, 1 right). After turning, move forward one panel.

Count distinct panels painted before the program stops. The example paints a square and returns to repaint its first panel. Five paint operations cover four panels.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day11/part1.js < day11/part1.example.txt
```

Expected output

```text
4
```

[Advent of Code 2019, Day 11](https://adventofcode.com/2019/day/11)
