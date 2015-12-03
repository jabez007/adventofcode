part1 ; The starting house already has a present.
 read path
 set x=0,y=0,seen(0,0)=1,count=1
 for i=1:1:$length(path) do
 . do move($extract(path,i),.x,.y)
 . if '$data(seen(x,y)) set seen(x,y)=1,count=count+1
 write count,!
 quit
 ;
move(direction,x,y)
 if direction=">" set x=x+1
 if direction="<" set x=x-1
 if direction="^" set y=y+1
 if direction="v" set y=y-1
 quit
