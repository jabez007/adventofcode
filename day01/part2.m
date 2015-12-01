part2 ; Positions start at one.
 read path
 set floor=0
 for i=1:1:$length(path) do  quit:floor<0
 . set floor=floor+$select($extract(path,i)="(":1,1:-1)
 write $select(floor<0:i,1:0),!
 quit
