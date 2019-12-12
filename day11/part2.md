# Space Police, part 2

Start the robot on a white panel. All other panels start black. Follow the same paint, turn, and move instructions, using each panel's latest color when the robot returns.

Read the registration from the finished hull. The example copies the starting color and paints the next two panels white. The display uses `#` for white and `.` for black, with the top row first.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day11/part2.js < day11/part2.example.txt
```

Expected output

```text
##
.#
```

[Advent of Code 2019, Day 11](https://adventofcode.com/2019/day/11#part2)
