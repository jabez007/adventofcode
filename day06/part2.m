part2 ; Track the total as each bulb changes.
 set total=0
 for  read line quit:$zeof  do
 . do parse^part1(line,.action,.left,.top,.right,.bottom)
 . set change=$select(action="on":1,action="off":-1,1:2)
 . for y=top:1:bottom for x=left:1:right do
 . . set level=$get(light(y,x),0)+change
 . . if level'<0 set light(y,x)=level,total=total+change
 write total,!
 quit
