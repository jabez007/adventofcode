# Inverse Captcha, part 2

The computer changes which digits to compare. The circle has an even number of digits, so each one has a partner directly opposite it.

Add every digit that matches its partner. In `1212`, both ones match and both twos match. Count each position once.

## Example

Run [the example input](part2.example.txt) from the repository root.

```sh
dotnet run --project day01/Day01.csproj -- 2 < day01/part2.example.txt
```

Expected output is `6`.

[Advent of Code 2017, Day 1](https://adventofcode.com/2017/day/1#part2)
