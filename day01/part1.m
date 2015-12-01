part1 ; Find Santa's final floor.
 read path
 set floor=0
 for i=1:1:$length(path) set floor=floor+$select($extract(path,i)="(":1,1:-1)
 write floor,!
 quit
