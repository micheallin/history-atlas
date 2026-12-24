import sys
from PIL import Image
o,*f=sys.argv[1:];im=[Image.open(x) for x in f]
W=2;w,h=820,820
S=Image.new('RGB',(w*W,((len(im)+1)//2)*560))
for i,x in enumerate(im): S.paste(x.crop((0,110,820,670)),((i%W)*w,(i//W)*560))
S.save(o,quality=72)
