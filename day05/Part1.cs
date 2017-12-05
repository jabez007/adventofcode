using System;

namespace AdventOfCode.Day05
{
    internal static class Part1
    {
        internal static int Solve(int[] offsets) => Escape(offsets, jump => 1);

        internal static int Escape(int[] offsets, Func<int, int> adjustment)
        {
            int position = 0, steps = 0;
            while (position >= 0 && position < offsets.Length)
            {
                int jump = offsets[position];
                offsets[position] += adjustment(jump);
                position += jump;
                steps++;
            }
            return steps;
        }
    }
}
