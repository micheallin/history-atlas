import sys,os,subprocess,re
L=[l.rstrip('\n').split('|') for l in open(sys.argv[1]) if l.strip()]
need=[a for a in dict.fromkeys(x[1] for x in L) if not os.path.exists('/tmp/w/wiki/'+a.replace('/','_')+'.txt') or os.path.getsize('/tmp/w/wiki/'+a.replace('/','_')+'.txt')<1500]
open('/tmp/w/ann/need.lst','w').write('\n'.join(need))
subprocess.run(['split','-n','l/3','/tmp/w/ann/need.lst','/tmp/w/ann/nd_'])
ps=__import__('os').system('rm -f /tmp/w/ann/nd_*') if 0 else [subprocess.Popen(['python3','/tmp/w/src/wk.py','/tmp/w/ann/nd_a'+c],stdout=subprocess.DEVNULL) for c in 'abc' if __import__('os').path.exists('/tmp/w/ann/nd_a'+c)]
[p.wait() for p in ps]
N=int(sys.argv[2]) if len(sys.argv)>2 else 2
for x in L:
    y,a,ks=x[0],x[1],[k for k in x[2:] if k]
    t=open('/tmp/w/wiki/'+a.replace('/','_')+'.txt').read()
    if len(t)<1500: print('##',y,a,'!! NO ARTICLE',len(t)); continue
    out=[]
    for line in t.split('\n'):
        if re.search(r'(?i)mw-body-content|categories:|isbn|university press|^died|↑',line): continue
        if '{"' in line or 'Retrieved' in line: continue
        ss=re.split(r'(?<=[.;])\s+(?=[A-Z"“])',line)
        for i,s in enumerate(ss):
            if len(s)<35: continue
            if y in s:
                sc=1+3*sum(k.lower() in s.lower() for k in ks)-(len(s)>500)
                out.append((sc,-len(out),(s+' '+(ss[i+1] if i+1<len(ss) and len(s)<120 else ''))[:270]))
    out.sort(reverse=True)
    print('##',y,a); [print('  -',o[2]) for o in out[:N]]
    if not out: print('  !! none')
