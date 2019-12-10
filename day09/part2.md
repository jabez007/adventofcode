# Sensor Boost, part 2

With the self-test complete, switch BOOST to sensor mode by supplying input 2. Run the program until it halts and report the coordinates it returns for the distress signal.

The example stores the mode at address 1000 and multiplies it by 12345 before returning the result.

## Example

After `npm run build`, run [the example input](part2.example.txt) from the repository root.

```sh
node dist/day09/part2.js < day09/part2.example.txt
```

Expected output

```text
24690
```

[Advent of Code 2019, Day 9](https://adventofcode.com/2019/day/9#part2)
