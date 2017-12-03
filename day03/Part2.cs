using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day03
{
    internal static class Part2
    {
        internal static int Solve(int limit)
        {
            var values = new Dictionary<(int, int), int> { [(0, 0)] = 1 };
            if (limit < 1)
                return 1;

            foreach (var square in Part1.Spiral().Skip(1))
            {
                int sum = 0;
                for (int x = square.X - 1; x <= square.X + 1; x++)
                {
                    for (int y = square.Y - 1; y <= square.Y + 1; y++)
                    {
                        if (values.TryGetValue((x, y), out int value))
                            sum += value;
                    }
                }
                if (sum > limit)
                    return sum;
                values[square] = sum;
            }
            throw new InvalidOperationException("Spiral ended unexpectedly.");
        }
    }
}
