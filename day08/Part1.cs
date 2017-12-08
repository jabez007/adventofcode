using System;
using System.Collections.Generic;
using System.Linq;

namespace AdventOfCode.Day08
{
    internal static class Part1
    {
        internal static int Solve(string[] instructions) => Execute(instructions).Final;

        internal static (int Final, int Peak) Execute(string[] instructions)
        {
            var registers = new Dictionary<string, int>();
            int peak = 0;
            foreach (string line in instructions)
            {
                var fields = line.Split(' ');
                string target = fields[0], source = fields[4];
                if (!registers.ContainsKey(target)) registers[target] = 0;
                if (!registers.ContainsKey(source)) registers[source] = 0;

                if (!Matches(registers[source], fields[5], int.Parse(fields[6])))
                    continue;

                int amount = int.Parse(fields[2]);
                registers[target] += fields[1] == "inc" ? amount : -amount;
                peak = Math.Max(peak, registers[target]);
            }
            return (registers.Values.Max(), peak);
        }

        private static bool Matches(int value, string comparison, int operand)
        {
            switch (comparison)
            {
                case "<": return value < operand;
                case ">": return value > operand;
                case "<=": return value <= operand;
                case ">=": return value >= operand;
                case "==": return value == operand;
                case "!=": return value != operand;
                default: throw new FormatException("Unknown comparison: " + comparison);
            }
        }
    }
}
