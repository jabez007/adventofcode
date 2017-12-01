# adventofcode-2017

Using [C#](https://learn.microsoft.com/dotnet/csharp/) for [2017's Advent of Code](https://adventofcode.com/2017).

Use C# 7.2, the last stable C# language version available by December 31, 2017.
See [Microsoft's C# version history](https://learn.microsoft.com/dotnet/csharp/whats-new/csharp-version-history#c-version-72).

`global.json` selects .NET Core SDK 2.1.3, listed in [Microsoft's 2017 release metadata](https://github.com/dotnet/core/blob/main/release-notes/2.0/releases.json).
This SDK includes the .NET Core 2.0.4 runtime. The SDK version differs from the runtime and language versions.
Each `.csproj` sets `LangVersion` to `7.2` and targets `netcoreapp2.0` to keep language features and framework APIs within 2017.

Install the [.NET Core SDK 2.1.3 archive](https://builds.dotnet.microsoft.com/dotnet/Sdk/2.1.3/dotnet-sdk-2.1.3-linux-x64.tar.gz) for Linux x64.
Microsoft's release metadata also lists Windows and macOS downloads.
On Linux, this historical SDK needs OpenSSL 1.0.x and compatible ICU libraries.
Use a compatible environment when those libraries are unavailable on your host.

## Run a puzzle

Each day has one console project. Pass the part number after `--` and redirect the puzzle input to standard input.
Run the Day 1 example from the repository root.

```sh
dotnet --version
dotnet restore day01/Day01.csproj
dotnet build day01/Day01.csproj --no-restore
dotnet run --project day01/Day01.csproj --no-build -- 1 < day01/part1.example.txt
```

`dotnet --version` must report `2.1.3`. The example prints `3`.

Each part has a C# source file, a Markdown explanation, and a labeled example input.
See [Day 1, Part 1](day01/part1.md) for the puzzle rules and expected result.
To use your own input, replace the example path with your input file.
