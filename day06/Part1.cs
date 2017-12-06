using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day06
{
    internal static class Part1
    {
        internal static int Solve(int[] banks) => DetectLoop(banks).Cycles;

        internal static (int Cycles, int FirstSeen) DetectLoop(int[] banks)
        {
            var seen = new Dictionary<string, int>();
            for (int cycle = 0; ; cycle++)
            {
                string layout = string.Join(",", banks);
                if (seen.TryGetValue(layout, out int firstSeen))
                    return (cycle, firstSeen);
                seen.Add(layout, cycle);
                Redistribute(banks);
            }
        }

        private static void Redistribute(int[] banks)
        {
            int blocks = banks.Max();
            int start = Array.IndexOf(banks, blocks);
            banks[start] = 0;
            for (int i = 1; i <= blocks; i++)
                banks[(start + i) % banks.Length]++;
        }
    }
}
