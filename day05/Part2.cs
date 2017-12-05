namespace AdventOfCode.Day05
{
    internal static class Part2
    {
        internal static int Solve(int[] offsets)
        {
            return Part1.Escape(offsets, jump => jump >= 3 ? -1 : 1);
        }
    }
}
