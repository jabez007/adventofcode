part1 ; Check each line independently.
 set count=0
 for  read line quit:$zeof  set count=count+$$nice(line)
 write count,!
 quit
 ;
nice(s)
 new i,double
 if (s["ab")!(s["cd")!(s["pq")!(s["xy") quit 0
 if ($length(s)-$length($translate(s,"aeiou")))<3 quit 0
 set double=0
 for i=2:1:$length(s) if $extract(s,i)=$extract(s,i-1) set double=1 quit
 quit double
