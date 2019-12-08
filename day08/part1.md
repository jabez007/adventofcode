# Space Image Format, part 1

The Elves send an image as a strip of digits. Each group of 150 digits makes one layer, 25 pixels across and 6 rows tall.

Choose the layer with the fewest zeroes. Multiply its count of ones by its count of twos. In this example the first layer is all zeroes and the second contains 50 ones and 100 twos.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day08/part1.js < day08/part1.example.txt
```

Expected output

```text
5000
```

[Advent of Code 2019, Day 8](https://adventofcode.com/2019/day/8)
