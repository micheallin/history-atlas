import sys
from PIL import Image
o=sys.argv[1];f=sys.argv[2:];W,H=1000,603
im=Image.new('RGB',(W*2,H*((len(f)+1)//2)))
for i,p in enumerate(f): im.paste(Image.open(p).resize((W,H)),((i%2)*W,(i//2)*H))
im.save(o,quality=72)
