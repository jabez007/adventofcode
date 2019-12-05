# Secure Container, part 2

The container has one more rule. At least one group of equal digits must be exactly two digits long. A longer group elsewhere in the code is fine.

Count six-digit codes in the range that satisfy this rule and never decrease. Only 111122 in the example has a separate pair.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day04/part2.js < day04/part2.example.txt
```

Expected output

```text
1
```

[Advent of Code 2019, Day 4](https://adventofcode.com/2019/day/4#part2)
