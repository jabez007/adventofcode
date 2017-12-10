using System.Linq;

namespace AdventOfCode.Day10
{
    internal static class Part1
    {
        internal static int Solve(string input)
        {
            int[] lengths = input.Split(',').Select(int.Parse).ToArray();
            int[] numbers = Twist(lengths, 1);
            return numbers[0] * numbers[1];
        }

        internal static int[] Twist(int[] lengths, int rounds)
        {
            var numbers = Enumerable.Range(0, 256).ToArray();
            int position = 0, skip = 0;
            for (int round = 0; round < rounds; round++)
            {
                foreach (int length in lengths)
                {
                    for (int i = 0; i < length / 2; i++)
                    {
                        int left = (position + i) % numbers.Length;
                        int right = (position + length - 1 - i) % numbers.Length;
                        int temp = numbers[left];
                        numbers[left] = numbers[right];
                        numbers[right] = temp;
                    }
                    position = (position + length + skip) % numbers.Length;
                    skip++;
                }
            }
            return numbers;
        }
    }
}
