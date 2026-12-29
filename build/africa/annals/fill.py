import sys,re
f=sys.argv[1];R={}
for l in sys.stdin:
    l=l.rstrip('\n')
    if l: R[l.split('|')[0]]=l
o=[]
for l in open(f):
    l=l.rstrip('\n')
    if '|xx|' in l: l=R.pop(l.split('|')[0],None)
    if l:o.append(l)
o+=R.values();open(f,'w').write('\n'.join(o)+'\n')
