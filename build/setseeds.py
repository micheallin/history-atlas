import re,sys,json
f=sys.argv[1]; seeds=json.load(open(sys.argv[2]))
s=open(f).read()
for k,v in seeds.items():
    reach=''
    if isinstance(v,dict): reach=f"reach:{v['reach']},"; v=v['s']
    pat=re.compile(r"(\n  "+re.escape(k)+r":\{ll:\[[^\]]*\],k:'region',)(?:r:[0-9.]+,)?(?:seeds:\[\[.*?\]\],)?(?:reach:[0-9.]+,)?")
    s,n=pat.subn(lambda m:m.group(1)+'seeds:'+json.dumps(v,separators=(',',':'))+','+reach,s)
    if n!=1: print('MISS',k,n)
open(f,'w').write(s)
