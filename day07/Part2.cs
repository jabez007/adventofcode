using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day07
{
    internal static class Part2
    {
        internal static int Solve(string[] lines)
        {
            var tower = Part1.Parse(lines);
            string root = Part1.Root(tower);
            var totals = new Dictionary<string, int>();

            int Weigh(string name)
            {
                var disc = tower[name];
                int total = disc.Weight + disc.Children.Sum(Weigh);
                totals.Add(name, total);
                return total;
            }

            Weigh(root);
            string current = root;
            int correction = 0;
            while (true)
            {
                var disc = tower[current];
                var groups = disc.Children.GroupBy(child => totals[child]).ToArray();
                if (groups.Length <= 1)
                    return disc.Weight + correction;

                // With two children, the imbalance inherited from above breaks the tie.
                if (correction == 0)
                {
                    int expected = groups.Single(group => group.Count() > 1).Key;
                    int actual = groups.Single(group => group.Count() == 1).Key;
                    correction = expected - actual;
                }
                var wrong = groups.Single(group =>
                    groups.Any(other => other.Key == group.Key + correction));
                current = wrong.Single();
            }
        }
    }
}
