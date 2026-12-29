import sys;sys.path.insert(0,'/root/w/ann');import ws
for t in open(sys.argv[1]):
    t=t.strip()
    if t: print(len(ws.raw(t)),t,flush=True)
