using System;

namespace AdventOfCode.Day02
{
    internal static class Program
    {
        private static void Main(string[] args)
        {
            var input = Console.In.ReadToEnd().Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
            switch (args.Length == 1 ? args[0] : "")
            {
                case "1": Console.WriteLine(Part1.Solve(input)); break;
                case "2": Console.WriteLine(Part2.Solve(input)); break;
                default: throw new ArgumentException("Specify part 1 or 2.");
            }
        }
    }
}
