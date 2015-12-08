part2 ; Replace b with the original signal on a.
 do load^part1
 set gate("b")=$$signal^part1("a")
 kill cache
 write $$signal^part1("a"),!
 quit
