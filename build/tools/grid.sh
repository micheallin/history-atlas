# grid.sh story ev...
s=$1; shift; cd ~/w/t; rm -f ~/w/shots/*; python3 build/shot.py $s ~/w/shots/m "$@"; cd ~/w/shots; python3 - "$@" <<'P'
import sys
from PIL import Image
W=Image.new('RGB',(1950,410*((len(sys.argv)+1)//3)))
for i,x in enumerate(sys.argv[1:]): W.paste(Image.open(f'm-{x}.jpg').resize((650,410)),(i%3*650,i//3*410))
W.save('grid.jpg',quality=80)
P
