# The Ideal Stocking Stuffer, part 2

Santa raises the difficulty for mining an AdventCoin. The MD5 digest of the key followed by a positive decimal number must now begin with six hexadecimal zeroes.

Report the smallest qualifying number. For the example key, the first five-zero result fails this stricter test.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day04 m -run part2 < day04/part2.example.txt
```

Expected output is `6742839`.

[Advent of Code 2015, Day 4](https://adventofcode.com/2015/day/4#part2)
