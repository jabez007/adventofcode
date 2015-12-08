part2 ; Two outer quotes plus one escape per original quote or backslash.
 set total=0
 for  read line quit:$zeof  do
 . set plain=$translate(line,$char(34,92))
 . set total=total+2+$length(line)-$length(plain)
 write total,!
 quit
