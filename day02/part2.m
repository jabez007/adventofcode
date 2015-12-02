part2 ; Wrap the shortest perimeter and add the volume for the bow.
 set total=0
 for  read box quit:$zeof  do
 . set a=$piece(box,"x",1),b=$piece(box,"x",2),c=$piece(box,"x",3)
 . set longest=$select(a>b:a,1:b)
 . if c>longest set longest=c
 . set total=total+(2*(a+b+c-longest))+(a*b*c)
 write total,!
 quit
