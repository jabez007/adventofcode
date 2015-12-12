part2 ; The first replacement has already expired.
 read password
 set replacement=$$next^part1(password)
 write $$next^part1(replacement),!
 quit
