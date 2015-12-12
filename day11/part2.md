# Corporate Policy, part 2

Santa's new password has already expired. Apply the same rules again, starting the second search strictly after the first valid password.

Report the second valid password after the input. For the example, the first change gives `abcdffaa`. The second keeps the straight and replaces the final pair.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
docker compose run --rm -T --workdir /work/day11 m -run part2 < day11/part2.example.txt
```

Expected output is `abcdffbb`.

[Advent of Code 2015, Day 11](https://adventofcode.com/2015/day/11#part2)
