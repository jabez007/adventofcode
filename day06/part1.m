part1 ; Store each row as a string of switches.
 set blank=$translate($justify("",1000)," ","0")
 for y=0:1:999 set row(y)=blank
 for  read line quit:$zeof  do
 . do parse(line,.action,.left,.top,.right,.bottom)
 . for y=top:1:bottom do
 . . set section=$extract(row(y),left+1,right+1)
 . . set bits=$select(action="on":"11",action="off":"00",1:"10")
 . . set $extract(row(y),left+1,right+1)=$translate(section,"01",bits)
 set count=0
 for y=0:1:999 set count=count+$length($translate(row(y),"0"))
 write count,!
 quit
 ;
parse(line,action,left,top,right,bottom)
 new start,end
 if $piece(line," ")="turn" set line=$piece(line," ",2,5)
 set action=$piece(line," "),start=$piece(line," ",2),end=$piece(line," ",4)
 set left=+start,top=$piece(start,",",2),right=+end,bottom=$piece(end,",",2)
 quit
