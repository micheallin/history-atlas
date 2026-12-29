import re
from ch import c,H
SY={'去世':'卒薨殂崩','病死':'卒薨殂','病逝':'卒薨','殺':'殺斬誅弒','處死':'誅斬死','賜死':'賜死殺','自殺':'自殺死自縊','攻下':'拔克陷','攻陷':'拔克陷','攻破':'破拔克','攻入':'入克','奪取':'取拔','收復':'復克','取得':'取得','任宰':'同平章事','宰相':'同平章事相','任':'以為拜','繼位':'即位立即皇帝位','稱帝':'即皇帝位稱帝','即位':'即皇帝位','建立':'國號','擊敗':'破敗擊','大破':'大破','大敗':'大敗破','起兵':'反起兵亂','叛':'反叛','反':'反叛','廢':'廢','改立':'立','立':'立','遷都':'遷都徙','俘':'擒獲虜','擒':'擒獲執','投奔':'奔降','投降':'降','降':'降','圍':'圍','修築':'築城','修':'築作','遣使':'遣使','請和':'請和','入寇':'寇','罷':'罷','被貶':'貶','大旱':'旱','饑':'饑','滅':'滅亡降','平定':'平斬克','受封':'封為','封':'封'}
import functools
@functools.lru_cache(64)
def clean(x):
    x=re.sub(r'\{\{[^{}]*\}\}|category:\S+|\{\{.*','',x);x=re.sub(r'-{3,}','。',x);x=re.sub(r'(?<![\u3400-\u9fff])\d+[　\s]*','',x);return re.sub(r'\s','',x)
def bg(s):s=c(re.sub(H,'',s));return {s[i:i+2] for i in range(len(s)-1)}|set(s)
STOP=set('的了是在與和被把後前中之一不有人年為於以其者也而等')
def best(txt,key,zh,lim=44):
    """Best quotation for the first Chinese sentence: contains key, else ranked by shared names plus the verbs a chronicle would use."""
    t=clean(txt);k=c(re.sub(H,'',key));pos=[i for i,ch in enumerate(t) if '\u3400'<=ch<='\u9fff'];s=c(''.join(t[i] for i in pos))
    z1=zh.split('。')[0];Z=bg(zh);V=set();
    for a,b in SY.items():
        if a in zh:V|=set(c(b))
    Z1=bg(z1);j=s.find(k);B=None
    while j>=0:
        a,b=pos[j],pos[j+len(k)-1]+1
        lo=max(t.rfind(x,0,a) for x in '。；：「」『』！？')+1;his=[x for x in (t.find(x,b) for x in '。；：」』！？「') if x>=0];hi=min(his) if his else len(t)
        cuts=[lo]+[lo+m.end() for m in re.finditer('，',t[lo:hi])]+[hi+1]
        cands=[(x,y-1) for x in cuts for y in cuts if x<=a and y-1>=b and y-1-x<=lim] or [(a,b)]
        for x,y in cands:
            q=t[x:y];g=bg(q);names={w for w in g&Z if not set(w)<=STOP};v=set(c(q))&V
            sc=len(names)*1.0+0.6*len(names&Z1)+2.2*min(len(v),3)-0.09*len(q)-4*q.count('□')
            if B is None or sc>B[0]:B=(sc,q,len(v),bool(V))
        j=s.find(k,j+1)
    return B and (B[0]-(2.5 if B[3] and not B[2] else 0),B[1].strip('，。、：； '))
