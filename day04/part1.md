# Secure Container, part 1

The Elves left a range of possible codes for a locked container. A code must have six digits, its digits must never decrease from left to right, and at least two adjacent digits must match.

Count qualifying numbers, including both endpoints. In the example, 111111 through 111119 qualify, along with 111122 and 111123.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day04/part1.js < day04/part1.example.txt
```

Expected output

```text
11
```

[Advent of Code 2019, Day 4](https://adventofcode.com/2019/day/4)
