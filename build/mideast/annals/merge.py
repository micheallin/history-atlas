import sys
# merge.py out base... -- fix  : fix rows replace base rows of the same year
i=sys.argv.index('--'); rows=lambda fs:[l.rstrip('\n') for f in fs for l in open(f) if l.count('|')==7]
b=rows(sys.argv[2:i]); f=rows(sys.argv[i+1:]); ys={l.split('|')[0].strip('~') for l in f}
o=sorted([l for l in b if l.split('|')[0].strip('~') not in ys]+f,key=lambda l:(int(l.split('|')[0].strip('~')),int(l.split('|')[1] or 0)))
open(sys.argv[1],'w').write('\n'.join(o)+'\n'); print(len(o))
