using System.Linq;

namespace AdventOfCode.Day11
{
    internal static class Part2
    {
        internal static int Solve(string path)
        {
            return Part1.Distances(path).Max();
        }
    }
}
