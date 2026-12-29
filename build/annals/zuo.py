import re,json
S={'隱公':722,'桓公':711,'莊公':693,'閔公':661,'僖公':659,'文公':626,'宣公':608,'成公':590,'襄公':572,'昭公':541,'定公':509,'哀公':494}
N={c:i for i,c in enumerate('〇一二三四五六七八九')}
def num(s):
    if s=='元':return 1
    s=s.replace('廿','二十').replace('卅','三十')
    if '十' in s:a,b=s.split('十');return (N[a] if a else 1)*10+(N[b] if b else 0)
    return N[s]
cl=lambda x:re.sub(r'\s+','',re.sub(r"\{\{YL\|([^|}]*)[^}]*\}\}|\{\{[!*]*\w*\+?\|([^{}|]*)[^{}]*\}\}|<[^>]*>|\[\[(?:[^|\]]*\|)?|\]\]|-\{|\}-|'''?",lambda m:(m[1] or m[2] or ''),x))
Y={}
for d,b in S.items():
    t=open('ws/春秋左氏傳_'+d).read();t=re.sub(r"\{\{YL\|([^|}]*)[^}]*\}\}",r'\1',t)
    for m in re.finditer(r'^==\s*(?:魯)?'+d+r'([元〇一二三四五六七八九十廿卅]+)年\s*==\s*$(.*?)(?=^==[^=]|\Z)',t,re.M|re.S):
        y=b-num(m[1])+1;sec=m[2]
        j=''.join(re.findall(r'^===\s*(?:春秋)?[經经].*?===\s*$(.*?)(?=^===|\Z)',sec,re.M|re.S));z=''.join(re.findall(r'^===\s*(?:左)?[傳传].*?===\s*$(.*?)(?=^===|\Z)',sec,re.M|re.S))
        Y[-y]={'d':d+m[1]+'年','j':cl(j),'z':cl(z)}
json.dump(Y,open('zuo.json','w'),ensure_ascii=False)
if __name__=='__main__':
    mis=[y for y in range(722,467,-1) if -y not in Y];print(len(Y),'missing',mis,'nojing',[y for y in Y if not Y[y]['j']],'nozhuan',[y for y in Y if not Y[y]['z']])
