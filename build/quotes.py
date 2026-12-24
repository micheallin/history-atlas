"""Check every Chinese quotation of a story word for word against the corpus.
Usage: python3 quotes.py data/<id>.js <id> [--says]   (needs q.py / corpus, see china-atlas-build notes)"""
import sys,json,subprocess,os
sys.path.insert(0,os.path.expanduser('~/w'));import q
MAP=json.load(open(os.path.expanduser('~/w/books.json')))
f,i=sys.argv[1:3]
W=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.ATLAS_DATA[process.argv[2]].events.flatMap(e=>(e.works||[]).map(w=>[e.id,w.work[1],w.quote?(Array.isArray(w.quote)?w.quote[1]:w.quote):null]))))",f,i]))
ok=bad=0
for e,w,z in W:
    if not z: continue
    b=next((v for k,v in sorted(MAP.items(),key=lambda x:-len(x[0])) if k in w),None)
    if not b:
        import glob
        hit=next((os.path.basename(x)[:-4] for x in glob.glob(q.C+'/*.txt') if q.find(os.path.basename(x)[:-4],z)),None)
        if hit: ok+=1
        else: print('NOBOOK',e,w,z);bad+=1
        continue
    if any(q.find(x,z) for x in b): ok+=1
    else:
        alt=next((x+' '+r for v in MAP.values() for x in v if (r:=q.find(x,z))),None); print('MISSING',e,w,z,'| found in',alt);bad+=1
print(i,'quotes ok',ok,'bad',bad,'no quote',sum(1 for x in W if not x[2]))
