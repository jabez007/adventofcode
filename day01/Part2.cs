namespace AdventOfCode.Day01
{
    internal static class Part2
    {
        internal static int Solve(string digits)
        {
            return Part1.SumMatches(digits, digits.Length / 2);
        }
    }
}
