using System;
using System.Linq;

namespace AdventOfCode.Day04
{
    internal static class Part1
    {
        internal static int Solve(string[] lines)
        {
            return CountValid(lines, word => word);
        }

        internal static int CountValid(string[] lines, Func<string, string> key)
        {
            return lines.Count(line =>
            {
                var words = line.Split((char[])null, StringSplitOptions.RemoveEmptyEntries);
                return words.Select(key).Distinct().Count() == words.Length;
            });
        }
    }
}
