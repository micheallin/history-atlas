import json,sys
s=set(json.load(open('/tmp/w/cov.json')));a,b=int(sys.argv[1]),int(sys.argv[2])
for f in sys.argv[3:]:s|={int(l.split('|')[0]) for l in open('/tmp/w/an/%s.txt'%f) if l.strip()}
print([y for y in range(a,b+1) if y and y not in s])
