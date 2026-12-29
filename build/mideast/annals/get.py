import sys,os,subprocess,urllib.parse,time
from concurrent.futures import ThreadPoolExecutor
def g(t):
    f='/root/w/wiki/'+t.replace(' ','_').replace('/','%2F')+'.txt'
    for i in range(4):
        if os.path.exists(f):
            b=open(f,'rb').read()
            if b[:9].lower()==b'#redirect' and b'[[' in b:
                t2=b.split(b'[[')[1].split(b']]')[0].split(b'#')[0].decode(); r=g(t2); return f'{t} -> {r}'
            if len(b)>400 and b'Wikimedia Error' not in b[:600]: return t
        r=subprocess.run(['curl','-sL','--max-time','20','https://en.wikipedia.org/w/index.php?title='+urllib.parse.quote(t.replace(' ','_'))+'&action=raw'],capture_output=True).stdout
        open(f,'wb').write(r); time.sleep(1.2*(i+1))
        if not r: return 'MISSING '+t
    return 'FAIL '+t
with ThreadPoolExecutor(3) as ex:
    for t,r in zip(L:=[l.strip() for l in open(sys.argv[1]) if l.strip()],ex.map(g,L)):
        if r!=t: print(r)
