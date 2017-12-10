# Knot Hash, part 2

Read the input line as ASCII characters, including commas and spaces. Append the lengths 17, 31, 73, 47, and 23. Twist the circular list for 64 rounds, carrying the position and skip size across rounds.

Combine each block of 16 entries with bitwise XOR. Write each result as two lowercase hexadecimal digits, keeping leading zeroes.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day10/Day10.csproj -- 2 < day10/part2.example.txt
```

Expected output is `33efeb34ea91902bb2f59c9920caa6cd`.

[Advent of Code 2017, Day 10](https://adventofcode.com/2017/day/10#part2)
