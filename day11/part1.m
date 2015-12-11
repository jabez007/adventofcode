part1 ; Choose the first valid password after the input.
 read password
 write $$next(password),!
 quit
 ;
next(word)
 for  do advance(.word) quit:$$valid(word)
 quit word
 ;
advance(word)
 new i
 set i=8
 for  quit:i=0  quit:$extract(word,i)'="z"  set $extract(word,i)="a",i=i-1
 if i set $extract(word,i)=$char($ascii(word,i)+1)
 ; Skip the entire range with the same forbidden prefix.
 for i=1:1:8 if "iol"[$extract(word,i) do  quit
 . set $extract(word,i,8)=$char($ascii(word,i)+1)_$extract("aaaaaaaa",1,8-i)
 quit
 ;
valid(word)
 new first,second,straight,i,letter
 set first="",second=0,straight=0
 for i=1:1:8 do
 . set letter=$extract(word,i)
 . if i<7,"abcdefghijklmnopqrstuvwxyz"[$extract(word,i,i+2) set straight=1
 . if letter'=$extract(word,i+1) quit
 . if first="" set first=letter quit
 . if first'=letter set second=1
 quit straight&second
