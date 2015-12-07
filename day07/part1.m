part1 ; Resolve only the wires needed for a.
 do load
 write $$signal("a"),!
 quit
 ;
load
 new line
 for  read line quit:$zeof  set gate($piece(line," -> ",2))=$piece(line," -> ")
 quit
 ;
signal(wire) ; Cache each wire until the circuit changes.
 new expr,left,op,right,value
 if wire?1.N quit +wire
 if $data(cache(wire)) quit cache(wire)
 set expr=gate(wire)
 if $length(expr," ")=1 set value=$$signal(expr)
 if $length(expr," ")=2 set value=65535-$$signal($piece(expr," ",2))
 if $length(expr," ")=3 do
 . set left=$$signal($piece(expr," ")),op=$piece(expr," ",2),right=$$signal($piece(expr," ",3))
 . if op="LSHIFT" set value=left*(2**right)#65536 quit
 . if op="RSHIFT" set value=left\(2**right) quit
 . set value=$$combine(left,op,right)
 set cache(wire)=value
 quit value
 ;
combine(left,op,right)
 new bit,i,value,x,y
 set bit=1,value=0
 for i=1:1:16 do
 . set x=left#2,y=right#2
 . if $select(op="AND":x&y,1:x!y) set value=value+bit
 . set left=left\2,right=right\2,bit=bit*2
 quit value
