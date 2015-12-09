part1 ; Try each city as a starting point.
 do routes
 write shortest,!
 quit
 ;
routes
 new line,a,b,distance,city,count,visited
 set count=0
 for  read line quit:$zeof  do
 . set a=$piece(line," "),b=$piece(line," ",3)
 . if '$data(distance(a)) set count=count+1
 . if '$data(distance(b)) set count=count+1
 . set distance(a,b)=$piece(line," ",5),distance(b,a)=distance(a,b)
 set city="",shortest="",longest=0
 for  set city=$order(distance(city)) quit:city=""  do visit(city,count-1,0)
 quit
 ;
visit(city,remaining,total)
 new next
 if remaining=0 do  quit
 . if (shortest="")!(total<shortest) set shortest=total
 . if total>longest set longest=total
 set visited(city)=1,next=""
 for  set next=$order(distance(city,next)) quit:next=""  do
 . if '$data(visited(next)) do visit(next,remaining-1,total+distance(city,next))
 kill visited(city)
 quit
