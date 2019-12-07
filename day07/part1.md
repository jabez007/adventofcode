# Amplification Circuit, part 1

Five Intcode amplifiers feed the ship's thrusters. Assign each a different phase from 0 through 4. Each amplifier reads its phase first and then the previous signal. Start the chain with a signal of zero.

Try all 120 phase orders and report the largest final signal. For the example, the best order is 4, 3, 2, 1, 0.

## Example

After `npm run build`, run [the example input](part1.example.txt) from the repository root.

```sh
node dist/day07/part1.js < day07/part1.example.txt
```

Expected output

```text
43210
```

[Advent of Code 2019, Day 7](https://adventofcode.com/2019/day/7)
