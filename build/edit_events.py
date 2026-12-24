"""Tiny helpers to edit an atlas data file in place: events are lines starting '{id:'."""
import re
class Doc:
    def __init__(s,path): s.path=path; s.t=open(path).read()
    def save(s): open(s.path,'w').write(s.t)
    def span(s,eid):
        i=s.t.index("\n{id:'%s',"%eid)+1
        m=re.compile(r"\n(\{id:|/\* -|\]\n\};)").search(s.t,i+1)
        return i,m.start()+1
    def ev(s,eid): i,j=s.span(eid); return s.t[i:j]
    def sub(s,eid,a,b):
        i,j=s.span(eid); e=s.t[i:j]; assert a in e,(eid,a); s.t=s.t[:i]+e.replace(a,b,1)+s.t[j:]
    def addfield(s,eid,f): s.sub(eid,"{id:'%s',"%eid,"{id:'%s',%s"%(eid,f))
    def after(s,eid,text):
        i,j=s.span(eid); e=s.t[i:j]
        if not e.rstrip().endswith(','): e=e.rstrip()+',\n'
        s.t=s.t[:i]+e+text.strip()+',\n'+s.t[j:]
    def before(s,eid,text):
        i,j=s.span(eid); s.t=s.t[:i]+text.strip()+',\n'+s.t[i:]
    def rep(s,a,b,cnt=1):
        assert s.t.count(a)==cnt,(s.t.count(a),a[:80]); s.t=s.t.replace(a,b)
    def emblem(s,key,em):
        m=re.compile(r"(\n  "+re.escape(key)+r":\{n:.*?)\},?\n").search(s.t)
        assert m,key
        line=m.group(0); new=line.replace(m.group(1)+'}',m.group(1)+','+em+'}',1)
        s.t=s.t.replace(line,new,1)
