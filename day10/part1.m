part1 ; Count digits after 40 descriptions.
 read seed
 write $$length(seed,40),!
 quit
 ;
length(seed,rounds)
 new sequence,round,i,total
 set sequence(1)=seed
 for round=1:1:rounds do describe(.sequence)
 set total=0
 for i=1:1 quit:'$data(sequence(i))  set total=total+$length(sequence(i))
 quit total
 ;
describe(sequence) ; Keep runs intact across GT.M string boundaries.
 new chunk,i,j,digit,previous,count,buffer,blocks,output
 set count=0,buffer="",blocks=0,previous=""
 for i=1:1 quit:'$data(sequence(i))  do
 . set chunk=sequence(i)
 . for j=1:1:$length(chunk) do
 . . set digit=$extract(chunk,j)
 . . if digit=previous set count=count+1 quit
 . . if count set buffer=buffer_count_previous
 . . if $length(buffer)>=4096 set blocks=blocks+1,output(blocks)=buffer,buffer=""
 . . set previous=digit,count=1
 if count set output(blocks+1)=buffer_count_previous
 kill sequence
 merge sequence=output
 quit
