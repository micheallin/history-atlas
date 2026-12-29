import sys
from PIL import Image
fs=sys.argv[2:];ims=[Image.open(f).resize((900,543)) for f in fs]
W=Image.new('RGB',(1800,543*((len(ims)+1)//2)))
for i,m in enumerate(ims): W.paste(m,(900*(i%2),543*(i//2)))
W.save(sys.argv[1],quality=75)
