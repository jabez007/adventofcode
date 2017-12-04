using System.Linq;

namespace AdventOfCode.Day04
{
    internal static class Part2
    {
        internal static int Solve(string[] lines)
        {
            return Part1.CountValid(lines, word => new string(word.OrderBy(c => c).ToArray()));
        }
    }
}
