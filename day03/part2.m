part2 ; Both routes share the same set of visited houses.
 read path
 set x(0)=0,y(0)=0,x(1)=0,y(1)=0,seen(0,0)=1,count=1
 for i=1:1:$length(path) do
 . set who=i#2,x=x(who),y=y(who)
 . do move^part1($extract(path,i),.x,.y)
 . set x(who)=x,y(who)=y
 . if '$data(seen(x,y)) set seen(x,y)=1,count=count+1
 write count,!
 quit
