# Inverse Captcha, part 1

The computer guarding the network asks you to solve a captcha. Read the digits in a circle so that the first digit follows the last one.

Add each digit that matches its neighbor on the right. In `1122`, the first 1 and the first 2 contribute to the sum.

## Example

Run [the example input](part1.example.txt) from the repository root.

```sh
dotnet run --project day01/Day01.csproj -- 1 < day01/part1.example.txt
```

Expected output is `3`.

[Advent of Code 2017, Day 1](https://adventofcode.com/2017/day/1)
