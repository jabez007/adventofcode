using System.Linq;
using System.Text;

namespace AdventOfCode.Day10
{
    internal static class Part2
    {
        internal static string Solve(string input)
        {
            int[] lengths = Encoding.ASCII.GetBytes(input)
                .Select(b => (int)b)
                .Concat(new[] { 17, 31, 73, 47, 23 })
                .ToArray();
            int[] sparse = Part1.Twist(lengths, 64);
            var hash = new StringBuilder(32);
            for (int start = 0; start < sparse.Length; start += 16)
            {
                int value = 0;
                for (int i = start; i < start + 16; i++)
                    value ^= sparse[i];
                hash.Append(value.ToString("x2"));
            }
            return hash.ToString();
        }
    }
}
