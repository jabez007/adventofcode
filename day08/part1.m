part1 ; Count the source characters removed by decoding.
 set total=0
 for  read line quit:$zeof  do
 . set total=total+2
 . for i=2:1:$length(line)-1 if $extract(line,i)="\" do
 . . set extra=$select($extract(line,i+1)="x":3,1:1)
 . . set total=total+extra,i=i+extra
 write total,!
 quit
