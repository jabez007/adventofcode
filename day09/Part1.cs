namespace AdventOfCode.Day09
{
    internal static class Part1
    {
        internal static int Solve(string stream) => Scan(stream).Score;

        internal static (int Score, int Garbage) Scan(string stream)
        {
            int depth = 0, score = 0, garbage = 0;
            bool insideGarbage = false;

            for (int i = 0; i < stream.Length; i++)
            {
                char c = stream[i];
                if (insideGarbage)
                {
                    if (c == '!') i++;
                    else if (c == '>') insideGarbage = false;
                    else garbage++;
                    continue;
                }

                switch (c)
                {
                    case '<': insideGarbage = true; break;
                    case '{': depth++; score += depth; break;
                    case '}': depth--; break;
                }
            }
            return (score, garbage);
        }
    }
}
