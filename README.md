# adventofcode-2015

Using [M](https://en.wikipedia.org/wiki/MUMPS) for [2015's Advent of Code](https://adventofcode.com/2015).

Run routines in Docker with GT.M V6.2-002A, available in June 2015.
See the [GT.M release notes](https://fis-gtm.sourceforge.io/releasenotes/GTM_V6.2-002_Release_Notes.html).
The Dockerfile pins the runtime archive by SHA-256 and the Ubuntu base image by digest.
The base is [Ubuntu 14.04 LTS](https://lists.ubuntu.com/archives/ubuntu-announce/2014-April/000182.html), released April 17, 2014.
The published base image includes later Trusty maintenance updates. GT.M itself is pinned to the 2015 release.
The container uses M character mode for byte-oriented puzzle input.

## Run a routine

Install Docker Engine or Docker Desktop with the Compose plugin. Build the image from the repository root and try Day 1 with a sample input.

```sh
docker compose build
printf '(())\n' | docker compose run --rm -T m -run part1
```

Each routine reads puzzle input from standard input and prints one answer.
The sample prints `0`. GT.M compiles routines when you run them.

Save your input in the day's directory. Select the day with `--workdir` and the part with `-run part1` or `-run part2`.

```sh
docker compose run --rm -T --workdir /work/day01 m -run part1 < day01/input.txt
```

The working directory also controls relative file paths opened by your routines.

## Open an interactive prompt

```sh
docker compose run --rm m
```

At the `GTM>` prompt, enter:

```text
write $zversion,!
halt
```

## Container files

Compose mounts this checkout read-only at `/work` and starts in `/work/day01`.
Source edits on the host are available on the next run without rebuilding the image.
The image runs as a non-root user and needs no host M installation.

Each container initializes its own temporary database for M globals.
Compiled objects and database files stay inside the container and disappear when you remove it with `--rm`.
Containers do not share globals. Keep puzzle inputs in files in your checkout.
To save answers, redirect standard output to a host file with `docker compose run --rm -T m -run part1 < day01/input.txt > day01/output.txt`.
The runtime container has no network access.

The image uses the historical Linux x86-64 runtime, so Compose selects `linux/amd64`.
Other host architectures require Docker's support for that platform.

If an existing Linux login session lacks your configured Docker group, refresh the session or run commands through `sg`:

```sh
sg docker -c 'docker compose build'
sg docker -c 'docker compose run --rm -T m -run part1 < day01/input.txt'
```
