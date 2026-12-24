import re,json
KEY=re.compile(r'^[A-Za-z_$][A-Za-z0-9_$]*$')
def s(v):
    return "'"+v.replace('\\','\\\\').replace("'","\\'").replace('\n','\\n')+"'"
def lit(o):
    if isinstance(o,str): return s(o)
    if isinstance(o,bool): return 'true' if o else 'false'
    if isinstance(o,(int,float)): return json.dumps(o)
    if o is None: return 'null'
    if isinstance(o,list): return '['+','.join(lit(x) for x in o)+']'
    if isinstance(o,dict): return '{'+','.join((k if KEY.match(k) else s(k))+':'+lit(v) for k,v in o.items())+'}'
    raise TypeError(o)
def event(e):
    order=['id','grp','ph','date','at','side','who','trad','src','zoom']
    head=','.join(k+':'+lit(e[k]) for k in order if k in e)
    rest=[k for k in e if k not in order]
    lines=['{'+head+',']
    for k in rest: lines.append(' '+k+':'+lit(e[k])+',')
    lines[-1]=lines[-1].rstrip(',')+'}'
    return '\n'.join(lines)
