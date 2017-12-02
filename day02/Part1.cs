using System.Linq;

namespace AdventOfCode.Day02
{
    internal static class Part1
    {
        internal static int Solve(string[] lines)
        {
            return lines.Select(ParseRow).Sum(row => row.Max() - row.Min());
        }

        internal static int[] ParseRow(string line)
        {
            return line.Split((char[])null, System.StringSplitOptions.RemoveEmptyEntries)
                       .Select(int.Parse).ToArray();
        }
    }
}
