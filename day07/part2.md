# Amplification Circuit, part 2

The five amplifiers now form a loop. Give each one a distinct phase from 5 through 9 just once. Send zero into the first amplifier, then pass each output to the next amplifier, including from E back to A.

Keep each amplifier's memory between turns. Maximize the last signal E sends before it halts. In the example, phases 9, 8, 7, 6, 5 give the largest signal.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day07/part2.js < day07/part2.example.txt
```

Expected output

```text
139629729
```

[Advent of Code 2019, Day 7](https://adventofcode.com/2019/day/7#part2)
