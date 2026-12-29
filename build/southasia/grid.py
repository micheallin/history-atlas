import sys
from PIL import Image
id,l=sys.argv[1:3];f=l.split(',');im=Image.new('RGB',(2400,((len(f)+3)//4)*440))
for i,x in enumerate(f): im.paste(Image.open(f'/tmp/w/shots/{id}-{x}.jpg').crop((0,140,830,740)).resize((600,434)),(i%4*600,i//4*440))
im.save('/tmp/w/m.jpg',quality=80)
