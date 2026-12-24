import glob,os,sys;sys.path.insert(0,'/root/w')
from q import norm
open('/root/w/norm/維基單篇.txt','w').write(''.join('\x01'+os.path.basename(f)+'\x02'+norm(open(f).read()) for f in sorted(glob.glob('/root/w/ws/*.txt'))))
