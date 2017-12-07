namespace AdventOfCode.Day06
{
    internal static class Part2
    {
        internal static int Solve(int[] banks)
        {
            var loop = Part1.DetectLoop(banks);
            return loop.Cycles - loop.FirstSeen;
        }
    }
}
