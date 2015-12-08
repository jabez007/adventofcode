# Some Assembly Required, part 2

Bobby changes one connection. Read the first signal on `a`, use it to replace the input to `b`, and clear all previously computed signals.

Find the new signal on `a`. In the example the first circuit doubles 123 to get 246. Feeding that value back into `b` doubles it again.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day07 m -run part2 < day07/part2.example.txt
```

Expected output is `492`.

[Advent of Code 2015, Day 7](https://adventofcode.com/2015/day/7#part2)
