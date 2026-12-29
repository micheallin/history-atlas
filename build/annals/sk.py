import sys
f=f'src/{sys.argv[1]}.txt';L=open(f).read().split('\n');M=dict(p.split('=') for p in sys.argv[2:])
for i,l in enumerate(L):
    a=l.split('|')
    if a[0] in M:a[3]=M[a[0]];L[i]='|'.join(a)
open(f,'w').write('\n'.join(L))
