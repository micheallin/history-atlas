import re,sys,glob,json,importlib
sys.path.insert(0,'/root/w'); from clean import clean
n=lambda s:re.sub(r'[^a-z0-9]','',re.sub(r'<[^>]+>|&nbsp;|\{\{nbsp\}\}|\{\{sfn[^}]*\}\}','',s).lower())
C=''.join(n(clean(open(f).read()))+'|' for f in glob.glob('/root/w/wiki/*.txt'))+''.join(n(' '.join(v['text'] for c in json.load(open(f))['chapters'] for v in c['verses'])) for f in glob.glob('/root/w/dl/kjv/*.json'))
C+=''.join(n(open(f).read()) for f in glob.glob('/root/w/dl/txt/*'))
m=importlib.import_module(sys.argv[1])
for e in m.S.EV:
    for w in e.get('works',[]):
        if 'quote' in w:
            for part in re.split(r'…|\.\.\.|\[.*?\]',w['quote'][0]):
                if n(part) and n(part) not in C: print('NOT FOUND',e['id'],':',part)
