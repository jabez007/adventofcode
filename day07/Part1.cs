using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day07
{
    internal static class Part1
    {
        internal static string Solve(string[] lines)
        {
            var tower = Parse(lines);
            return Root(tower);
        }

        internal sealed class Disc
        {
            internal int Weight { get; }
            internal string[] Children { get; }

            internal Disc(string[] fields)
            {
                Weight = int.Parse(fields[1].Trim('(', ')'));
                Children = fields.Skip(3).ToArray();
            }
        }

        internal static Dictionary<string, Disc> Parse(string[] lines)
        {
            return lines.Select(line => line.Split(new[] { ' ', ',' }, StringSplitOptions.RemoveEmptyEntries))
                        .ToDictionary(fields => fields[0], fields => new Disc(fields));
        }

        internal static string Root(Dictionary<string, Disc> tower)
        {
            return tower.Keys.Except(tower.Values.SelectMany(disc => disc.Children)).Single();
        }
    }
}
