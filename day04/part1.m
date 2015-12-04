part1 ; Find the first positive suffix with five leading zeroes.
 read key
 write $$mine(key,"00000"),!
 quit
 ;
mine(key,prefix)
 new pipe,command,first,i,hashes,answer,start
 ; Batch candidates through one Digest::MD5 process. Only data goes over the pipe.
 set pipe="md5",command="perl -MDigest::MD5=md5_hex -lane 'BEGIN{$|=1} print join q(),map {md5_hex($_)} @F'"
 open pipe:(command=command)::"PIPE"
 use pipe:(width=32767:nowrap)
 set answer=0
 for first=1:256 do  quit:answer
 . for i=first:1:first+255 write key,i," "
 . write !
 . read hashes
 . if $length(hashes)'=(256*32) use $principal write "MD5 batch failed",! zhalt 1
 . for i=0:1:255 do  quit:answer
 . . set start=i*32+1
 . . if $extract(hashes,start,start+$length(prefix)-1)=prefix set answer=first+i
 close pipe
 use $principal
 quit answer
