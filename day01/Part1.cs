namespace AdventOfCode.Day01
{
    internal static class Part1
    {
        internal static int Solve(string digits) => SumMatches(digits, 1);

        internal static int SumMatches(string digits, int offset)
        {
            int sum = 0;
            for (int i = 0; i < digits.Length; i++)
            {
                if (digits[i] == digits[(i + offset) % digits.Length])
                    sum += digits[i] - '0';
            }
            return sum;
        }
    }
}
