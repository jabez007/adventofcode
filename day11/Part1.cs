using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day11
{
    internal static class Part1
    {
        internal static int Solve(string path) => Distances(path).Last();

        internal static IEnumerable<int> Distances(string path)
        {
            // Cube coordinates sum to zero. A step changes two axes by one.
            int x = 0, y = 0, z = 0;
            yield return 0;
            foreach (string step in path.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries))
            {
                switch (step)
                {
                    case "n":  y++; z--; break;
                    case "ne": x++; z--; break;
                    case "se": x++; y--; break;
                    case "s":  y--; z++; break;
                    case "sw": x--; z++; break;
                    case "nw": x--; y++; break;
                    default: throw new FormatException("Unknown direction: " + step);
                }
                yield return (Math.Abs(x) + Math.Abs(y) + Math.Abs(z)) / 2;
            }
        }
    }
}
