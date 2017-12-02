using System;
using System.Linq;

namespace AdventOfCode.Day02
{
    internal static class Part2
    {
        internal static int Solve(string[] lines)
        {
            return lines.Select(Part1.ParseRow).Sum(Quotient);
        }

        private static int Quotient(int[] row)
        {
            for (int i = 0; i < row.Length; i++)
            {
                for (int j = i + 1; j < row.Length; j++)
                {
                    int larger = Math.Max(row[i], row[j]);
                    int smaller = Math.Min(row[i], row[j]);
                    if (larger % smaller == 0)
                        return larger / smaller;
                }
            }
            throw new InvalidOperationException("Row has no evenly divisible pair.");
        }
    }
}
