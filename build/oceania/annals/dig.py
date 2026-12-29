import sys,re,json
g,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);n=int(sys.argv[4]) if len(sys.argv)>4 else 10
c=json.load(open('cov.json'))[{'Australia':'aus','New Zealand':'nz'}[g]]
for y in range(a,b+1):
    if str(y) in c and y<1946: continue
    try:x=open(f'/tmp/w/wiki/{y}_in_{g.replace(" ","_")}.txt').read()
    except: print('##',y,'NOFILE');continue
    m=re.search(r'==+ *(Events?|Main events|Unknown dates).*?(?=\n==+ *(Births|Deaths|Arts|Sport|Art|Film|Television|Science|Exploration|Literature|See also|Ref|Notable))',x,re.S|re.I)
    t=m[0] if m else x
    ls=[re.sub(r'\{\{[^{}]*\}\}|<[^>]*>|\[http\S*|\s+',' ',l).strip('* ').strip() for l in t.split('\n') if l.startswith('*')]
    ls=[l for l in ls if len(l)>25]
    if len(ls)>n:
        k=lambda l:-sum(w in l.lower() for w in 'election elected prime minister referendum act war kill die flood cyclone bushfire strike aborig indigen māori maori opens first founded treaty independ killed crash earthquake massacre'.split())
        ls=[l for _,l in sorted(sorted(enumerate(ls),key=lambda q:k(q[1]))[:n])]
    print('##',y,'\n'+'\n'.join('-'+l[:165] for l in ls))
