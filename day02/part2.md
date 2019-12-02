# 1202 Program Alarm, part 2

The navigation system needs the value 19690720 at address zero. Try each noun and verb from 0 through 99 in positions 1 and 2, starting with fresh memory each time.

Return 100 times the noun plus the verb. The example searches in ascending order, so it finds addresses 5 and 6 before the reversed pair.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day02/part2.js < day02/part2.example.txt
```

Expected output

```text
506
```

[Advent of Code 2019, Day 2](https://adventofcode.com/2019/day/2#part2)
