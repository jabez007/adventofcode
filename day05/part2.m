part2 ; The two matching pairs must not overlap.
 set count=0
 for  read line quit:$zeof  set count=count+$$nice(line)
 write count,!
 quit
 ;
nice(s)
 new i,pair,gap
 set pair=0,gap=0
 for i=1:1:$length(s)-2 do  quit:pair&gap
 . if $extract(s,i)=$extract(s,i+2) set gap=1
 . if $find(s,$extract(s,i,i+1),i+2) set pair=1
 quit pair&gap
