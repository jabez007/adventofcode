part1 ; Each box needs two of each face and one extra smallest face.
 set total=0
 for  read box quit:$zeof  do
 . set a=$piece(box,"x",1),b=$piece(box,"x",2),c=$piece(box,"x",3)
 . set ab=a*b,ac=a*c,bc=b*c
 . set slack=$select(ab<ac:ab,1:ac)
 . if bc<slack set slack=bc
 . set total=total+(2*(ab+ac+bc))+slack
 write total,!
 quit
