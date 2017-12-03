using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day03
{
    internal static class Part1
    {
        internal static int Solve(int address)
        {
            var square = Spiral().ElementAt(address - 1);
            return Math.Abs(square.X) + Math.Abs(square.Y);
        }

        internal static IEnumerable<(int X, int Y)> Spiral()
        {
            int x = 0, y = 0;
            yield return (x, y);

            // Each pair of legs is one square longer than the previous pair.
            for (int length = 1; ; length += 2)
            {
                for (int i = 0; i < length; i++) yield return (++x, y);
                for (int i = 0; i < length; i++) yield return (x, ++y);
                for (int i = 0; i <= length; i++) yield return (--x, y);
                for (int i = 0; i <= length; i++) yield return (x, --y);
            }
        }
    }
}
