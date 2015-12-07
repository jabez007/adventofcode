# Some Assembly Required, part 1

Bobby needs help wiring his circuit. Each instruction connects a value, a wire, or a logic gate to the wire after `->`. Signals are unsigned 16-bit values. The instructions can arrive in any order.

Find the signal on wire `a`. In this example, the last connection sends the result of `x AND y` to `a`.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day07 m -run part1 < day07/part1.example.txt
```

Expected output is `72`.

[Advent of Code 2015, Day 7](https://adventofcode.com/2015/day/7)
