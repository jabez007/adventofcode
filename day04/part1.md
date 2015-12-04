# The Ideal Stocking Stuffer, part 1

Santa wants to mine AdventCoins for Christmas stockings. Append a positive decimal number to the input key without any leading zeroes. Compute the MD5 digest of the combined string.

Find the smallest number whose digest starts with five hexadecimal zeroes. For example, `abcdef609043` qualifies.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day04 m -run part1 < day04/part1.example.txt
```

Expected output is `609043`.

[Advent of Code 2015, Day 4](https://adventofcode.com/2015/day/4)
